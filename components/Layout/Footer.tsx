"use client";

import Link from "next/link";
import { Bebas_Neue, Outfit } from "next/font/google";
import { Creepster } from "next/font/google";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const creepster = Creepster({ weight: "400", subsets: ["latin"] });

const BG = "#8A9F6A"; // footer background
const TEXT = "#FFFFFF"; // white text

export default function Footer() {
  return (
    <footer
      className={`px-10 py-12 rounded-t-4xl ${outfit.className}`}
      style={{ backgroundColor: BG, color: TEXT }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold mb-4 opacity-80 uppercase">Navigation</h3>
            <ul className="space-y-2 text-sm opacity-70">
              <li>
                <Link href="/collections" className="hover:opacity-100 transition-opacity">
                  Catalog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:opacity-100 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:opacity-100 transition-opacity">
                  Contacts
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-sm font-semibold mb-4 opacity-80 uppercase">Customer Support</h3>
            <ul className="space-y-2 text-sm opacity-70">
              <li>
                <Link href="/delivery" className="hover:opacity-100 transition-opacity">
                  Delivery
                </Link>
              </li>
              <li>
                <Link href="/payment" className="hover:opacity-100 transition-opacity">
                  Payment
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:opacity-100 transition-opacity">
                  Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Information */}
          <div>
            <h3 className="text-sm font-semibold mb-4 opacity-80 uppercase">Legal Information</h3>
            <ul className="space-y-2 text-sm opacity-70">
              <li>
                <Link href="/public-offer" className="hover:opacity-100 transition-opacity">
                  Public Offer
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:opacity-100 transition-opacity">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/consent" className="hover:opacity-100 transition-opacity">
                  Consent to Personal Data Processing
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media & Messengers */}
          <div>
            <h3 className="text-sm font-semibold mb-4 opacity-80 uppercase">Social Media & Messengers</h3>
            <ul className="space-y-2 text-sm opacity-70">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
                  Telegram
                </a>
              </li>
              <li>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>

          {/* Brand Logo */}
          <div className="flex items-center justify-end">
            <h2 className={`${creepster.className} text-7xl uppercase text-white tracking-wider`}>
              OLOUR
            </h2>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/20 pt-6">
          <p className="text-sm opacity-70">All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
}
