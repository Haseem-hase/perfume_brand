"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag } from "lucide-react";

export default function Header() {
  const navigationItems = [
    { name: "Home", href: "/" },
    { name: "Collection", href: "/collections" },
    { name: "Best Sellers", href: "/ipad" },
    { name: "Our Story", href: "/iphone" },
    { name: "Find Your Scent", href: "/watch" },
    { name: "Contact", href: "/contact-us" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF] backdrop-blur-xl border-b border-white/10">
      <nav className="mx-auto max-w-[1400px] px-6 pt-2">
        <div className="flex h-11 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center text-dark"
            aria-label="Homepage"
          >
            <Image
              src="/assets/logo/greenLogo.png"
              alt="Logo"
              width={30}
              height={30}
              className="object-contain"
            />
          </Link>

          {/* Navigation Links */}
          <ul className="flex items-center gap-8">
            {navigationItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-sm font-normal text-dark uppercase"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button
              aria-label="Search"
              className="text-dark font-bold"
            >
              <Search size={16} strokeWidth={1.5} />
            </button>
            <button
              aria-label="Shopping bag"
              className="text-dark"
            >
              <ShoppingBag size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
