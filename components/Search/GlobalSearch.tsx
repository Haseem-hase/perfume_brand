"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useDebounce } from "@/hooks/useDebounce";
import { QUICK_LINKS, searchStaticPages } from "@/lib/search/staticPages";
import QuickLinks from "./QuickLinks";
import SearchResults, { buildFlatNavigableTargets } from "./SearchResults";
import type { GlobalSearchResponse } from "@/types/search.types";

const MIN_QUERY_LENGTH = 2;
const MAX_QUERY_LENGTH = 100;
const DEBOUNCE_MS = 350;
const CACHE_TTL_MS = 30_000;
const MAX_CACHE_ENTRIES = 30;

interface CacheEntry {
  timestamp: number;
  data: GlobalSearchResponse;
}

interface SearchResultState {
  query: string;
  data: GlobalSearchResponse | null;
  error: string | null;
}

const EMPTY_SEARCH_STATE: SearchResultState = {
  query: "",
  data: null,
  error: null,
};

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLButtonElement | null>;
}

export default function GlobalSearch({
  isOpen,
  onClose,
  triggerRef,
}: GlobalSearchProps) {
  const router = useRouter();
  const reducedMotion = Boolean(useReducedMotion());

  const [query, setQuery] = useState("");
  const [searchResultState, setSearchResultState] =
    useState<SearchResultState>(EMPTY_SEARCH_STATE);
  const [activeIndex, setActiveIndex] = useState(-1);

  const debouncedQuery = useDebounce(query, DEBOUNCE_MS);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);
  const cacheRef = useRef<Map<string, CacheEntry>>(new Map());
  const wasOpenRef = useRef(false);

  const normalizedInput = query.trim().replace(/\s+/g, " ");
  const normalizedDebounced = debouncedQuery.trim().replace(/\s+/g, " ");
  const isInputEmpty = normalizedInput.length === 0;
  const isSingleChar = normalizedInput.length === 1;

  const hasResultForDebounced =
    normalizedDebounced.length >= MIN_QUERY_LENGTH &&
    searchResultState.query === normalizedDebounced;

  const isLoading =
    isOpen &&
    normalizedInput.length >= MIN_QUERY_LENGTH &&
    (normalizedDebounced.length < MIN_QUERY_LENGTH || !hasResultForDebounced);

  const results = hasResultForDebounced ? searchResultState.data : null;
  const errorMessage = hasResultForDebounced ? searchResultState.error : null;

  const cancelPendingRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    requestIdRef.current += 1;
  }, []);

  const handleClose = useCallback(() => {
    cancelPendingRequest();
    setQuery("");
    setSearchResultState(EMPTY_SEARCH_STATE);
    setActiveIndex(-1);
    onClose();
  }, [cancelPendingRequest, onClose]);

  // Close search on browser back/forward navigation
  useEffect(() => {
    if (!isOpen) return;

    window.addEventListener("popstate", handleClose);
    return () => window.removeEventListener("popstate", handleClose);
  }, [isOpen, handleClose]);

  // Focus input on open and restore focus to trigger on close
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
  }, [isOpen, triggerRef]);

  // Lock background scroll while open without shifting layout
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Close on Escape anywhere in document
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  // Perform debounced search request with bounded cache + cancellation
  useEffect(() => {
    if (!isOpen || normalizedDebounced.length < MIN_QUERY_LENGTH) {
      cancelPendingRequest();
      return;
    }

    const cacheKey = normalizedDebounced.toLowerCase();
    const cached = cacheRef.current.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      cancelPendingRequest();
      let cancelled = false;
      queueMicrotask(() => {
        if (cancelled) return;
        setSearchResultState({
          query: normalizedDebounced,
          data: cached.data,
          error: null,
        });
        setActiveIndex(-1);
      });
      return () => {
        cancelled = true;
      };
    }

    cancelPendingRequest();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const requestId = requestIdRef.current;

    fetch(`/api/search?q=${encodeURIComponent(normalizedDebounced)}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Search request failed");
        }
        return (await res.json()) as GlobalSearchResponse;
      })
      .then((data) => {
        if (requestIdRef.current !== requestId) return;

        if (cacheRef.current.size >= MAX_CACHE_ENTRIES) {
          const oldestKey = cacheRef.current.keys().next().value;
          if (oldestKey) cacheRef.current.delete(oldestKey);
        }
        if (!data.partialFailure) {
          cacheRef.current.set(cacheKey, {
            timestamp: Date.now(),
            data,
          });
        }

        setSearchResultState({
          query: normalizedDebounced,
          data,
          error: null,
        });
        setActiveIndex(-1);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        if (requestIdRef.current !== requestId) return;

        // Fall back gracefully to local static pages if API fails
        const fallbackPages = searchStaticPages(normalizedDebounced, 4);
        setSearchResultState({
          query: normalizedDebounced,
          data: {
            query: normalizedDebounced,
            products: [],
            categories: [],
            pages: fallbackPages,
            totalCount: fallbackPages.length,
            partialFailure: true,
          },
          error:
            "Unable to load fragrance results right now. Please try again.",
        });
        setActiveIndex(-1);
      });

    return () => {
      controller.abort();
    };
  }, [isOpen, normalizedDebounced, cancelPendingRequest]);

  const navigableTargets = useMemo(() => {
    if (isInputEmpty) {
      return QUICK_LINKS.map((item) => ({ href: item.href }));
    }
    if (isSingleChar || isLoading) return [];
    return buildFlatNavigableTargets(results);
  }, [isInputEmpty, isSingleChar, isLoading, results]);

  const handlePanelKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (navigableTargets.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev < navigableTargets.length - 1 ? prev + 1 : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : navigableTargets.length - 1
      );
    } else if (event.key === "Enter" && activeIndex >= 0) {
      const target = navigableTargets[activeIndex];
      if (target) {
        event.preventDefault();
        handleClose();
        router.push(target.href);
      }
    }
  };

  const liveAnnouncement = useMemo(() => {
    if (!isOpen) return "";
    if (isInputEmpty) return "Quick links available.";
    if (isSingleChar) return "Enter at least 2 characters to search.";
    if (isLoading) return "Searching Olour Perfumes.";
    if (results && results.totalCount === 0) {
      return "No results found. Try a different keyword.";
    }
    if (results) {
      return `${results.totalCount} ${
        results.totalCount === 1 ? "result" : "results"
      } found for ${results.query}.`;
    }
    return "";
  }, [isOpen, isInputEmpty, isSingleChar, isLoading, results]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Desktop Dimmed Backdrop */}
          <motion.div
            key="search-backdrop"
            aria-hidden="true"
            onClick={handleClose}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.25, ease: "easeOut" }
            }
            className="hidden md:block fixed inset-0 top-[52px] z-30 bg-black/25 backdrop-blur-[2px]"
          />

          {/* Search Curtain (Desktop) / Full-Screen Overlay (Mobile) */}
          <motion.div
            id="global-search-panel"
            key="search-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Search Olour Perfumes"
            onKeyDown={handlePanelKeyDown}
            initial={reducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.28, ease: [0.32, 0.72, 0, 1] }
            }
            className="fixed inset-0 z-[60] flex h-dvh w-screen flex-col bg-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] md:inset-x-0 md:top-[52px] md:bottom-auto md:z-40 md:h-auto md:max-h-[calc(100dvh-52px)] md:border-t md:border-neutral-100 md:pt-0 md:pb-0 md:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.12)]"
          >
            {/* Input Bar */}
            <div className="mx-auto w-full max-w-[1400px] shrink-0 px-6 pt-4 pb-3 md:pt-7 md:pb-5">
              <div className="flex items-center gap-3">
                <Search
                  size={20}
                  strokeWidth={1.5}
                  className="shrink-0 text-neutral-400"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  maxLength={MAX_QUERY_LENGTH}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(-1);
                  }}
                  placeholder="Search Olour"
                  aria-label="Search Olour"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className="w-full min-w-0 appearance-none border-0 bg-transparent text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900 placeholder:text-neutral-400 outline-none focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                />

                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      cancelPendingRequest();
                      setQuery("");
                      setSearchResultState(EMPTY_SEARCH_STATE);
                      setActiveIndex(-1);
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 cursor-pointer"
                  >
                    <X size={16} strokeWidth={1.75} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close search"
                  className="flex h-10 min-w-[40px] shrink-0 items-center justify-center rounded-full px-2 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
                >
                  <span className="hidden md:inline">Esc</span>
                  <X size={20} strokeWidth={1.6} className="md:hidden" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="mx-auto w-full max-w-[1400px] px-6 pt-2 pb-8 md:pb-10">
                <span className="sr-only" role="status" aria-live="polite">
                  {liveAnnouncement}
                </span>

                {isInputEmpty ? (
                  <QuickLinks
                    activeIndex={activeIndex}
                    reducedMotion={reducedMotion}
                    onSelect={handleClose}
                    onHoverIndex={setActiveIndex}
                  />
                ) : (
                  <SearchResults
                    query={normalizedInput}
                    isSingleChar={isSingleChar}
                    isLoading={isLoading}
                    errorMessage={errorMessage}
                    results={results}
                    activeIndex={activeIndex}
                    reducedMotion={reducedMotion}
                    onSelect={handleClose}
                    onHoverIndex={setActiveIndex}
                  />
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
