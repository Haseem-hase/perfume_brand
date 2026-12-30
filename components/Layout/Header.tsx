"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";

const GlobalSearch = dynamic(() => import("@/components/Search/GlobalSearch"), {
  ssr: false,
});

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasOpenedSearch, setHasOpenedSearch] = useState(false);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);

  const handleCloseSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  const handleToggleSearch = () => {
    setHasOpenedSearch(true);
    setIsMobileMenuOpen(false);
    setIsSearchOpen((prev) => !prev);
  };

  const navigationItems = [
    { name: "Home", href: "/" },
    { name: "Collection", href: "/collections" },
    { name: "Gifting", href: "/#miniatures" },
    { name: "Find Your Scent", href: "/find-your-scent" },
    { name: "Our Story", href: "/our-story" },
    { name: "Contact", href: "/contact-us" },
  ];

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isMobileMenuOpen || isSearchOpen
            ? "bg-white border-transparent"
            : "bg-white/95 backdrop-blur-xl"
        }`}
      >
        <nav className="mx-auto max-w-[1400px] px-6 pt-2">
          <div className="flex h-11 items-center justify-between">
            {/* Logo - fades out slightly when menu opens just like Apple */}
            <Link
              href="/"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchOpen(false);
              }}
              className={`flex items-center text-dark transition-opacity duration-300 z-50 ${
                isMobileMenuOpen
                  ? "opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto"
                  : "opacity-100"
              }`}
              aria-label="Homepage"
            >
              <Image
                src="/assets/logo/textLogo.webp"
                alt="Olour Logo"
                width={2172}
                height={724}
                priority
                className="h-6 sm:h-7 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation Links (Unchanged on md and above) */}
            <ul className="hidden md:flex items-center gap-8">
              {navigationItems.map((item) => {
                const isFindScent = item.href === "/find-your-scent";

                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => setIsSearchOpen(false)}
                      className={`text-sm font-bold uppercase ${
                        isFindScent
                          ? "find-scent-glow inline-block transition-transform duration-300 hover:scale-105"
                          : "text-dark"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right Icons & Mobile Hamburger */}
            <div className="flex items-center gap-5 md:gap-4 z-50">
              {/* Search icon fades out on mobile when drawer opens */}
              <div
                className={`flex items-center transition-opacity duration-200 ${
                  isMobileMenuOpen
                    ? "opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto"
                    : "opacity-100"
                }`}
              >
                <button
                  ref={searchTriggerRef}
                  type="button"
                  onClick={handleToggleSearch}
                  aria-label={isSearchOpen ? "Close search" : "Open search"}
                  aria-expanded={isSearchOpen}
                  aria-controls="global-search-panel"
                  aria-haspopup="dialog"
                  className="text-dark transition-opacity hover:opacity-70 cursor-pointer"
                >
                  <Search size={18} strokeWidth={1.6} />
                </button>
              </div>

              {/* Apple-style Two-Line Animated Hamburger Button (Mobile Only) */}
              <button
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                }}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                className="relative flex md:hidden h-8 w-8 items-center justify-center text-dark focus:outline-none -mr-2"
              >
                <span
                  className={`absolute h-[1.5px] w-[17px] bg-current transition-all duration-300 ease-in-out ${
                    isMobileMenuOpen
                      ? "translate-y-0 rotate-45"
                      : "-translate-y-[3.5px]"
                  }`}
                />
                <span
                  className={`absolute h-[1.5px] w-[17px] bg-current transition-all duration-300 ease-in-out ${
                    isMobileMenuOpen
                      ? "translate-y-0 -rotate-45"
                      : "translate-y-[3.5px]"
                  }`}
                />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Apple-Style Full-Screen Solid White Mobile Drawer (Outside <header> so backdrop-blur doesn't clip it) */}
      <div
        className={`fixed inset-0 z-40 h-dvh w-screen bg-[#FFFFFF] md:hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isMobileMenuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-3 pointer-events-none"
        }`}
      >
        <div className="flex flex-col pt-20 px-10 pb-10 h-full overflow-y-auto bg-[#FFFFFF]">
          <ul className="flex flex-col space-y-4">
            {navigationItems.map((item, index) => (
              <li
                key={item.name}
                style={{
                  transitionDelay: isMobileMenuOpen ? `${index * 45}ms` : "0ms",
                }}
                className={`transition-all duration-300 ease-out ${
                  isMobileMenuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2"
                }`}
              >
                <Link
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block text-[26px] font-semibold tracking-tight uppercase transition-opacity hover:opacity-70 ${
                    item.href === "/find-your-scent"
                      ? "find-scent-glow w-fit font-bold"
                      : "text-dark"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {hasOpenedSearch && (
        <Suspense fallback={null}>
          <GlobalSearch
            isOpen={isSearchOpen}
            onClose={handleCloseSearch}
            triggerRef={searchTriggerRef}
          />
        </Suspense>
      )}
    </>
  );
}