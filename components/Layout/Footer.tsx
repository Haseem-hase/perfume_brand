"use client";

import Link from "next/link";
import {
  ScrollReveal,
  ScrollRevealGroup,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";

const BG = "#8A9F6A"; // footer background
const TEXT = "#FFFFFF"; // white text

export default function Footer() {
  return (
    <footer
      className="px-10 py-12 rounded-t-4xl"
      style={{ backgroundColor: BG, color: TEXT }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <ScrollRevealGroup className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Navigation */}
          <ScrollRevealItem>
            <h3 className="text-sm font-bold mb-4 opacity-80 uppercase">Navigation</h3>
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
          </ScrollRevealItem>

          {/* Customer Support */}
          <ScrollRevealItem>
            <h3 className="text-sm font-bold mb-4 opacity-80 uppercase">Customer Support</h3>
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
          </ScrollRevealItem>

          {/* Legal Information */}
          <ScrollRevealItem>
            <h3 className="text-sm font-bold mb-4 opacity-80 uppercase">Legal Information</h3>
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
          </ScrollRevealItem>

          {/* Social Media & Messengers */}
          <ScrollRevealItem>
            <h3 className="text-sm font-bold mb-4 opacity-80 uppercase">Social Media & Messengers</h3>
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
          </ScrollRevealItem>

          {/* Brand Logo */}
          <ScrollRevealItem className="flex items-center justify-end">
            <h2 className="text-5xl font-bold tracking-tight md:text-7xl uppercase text-white">
              OLOUR
            </h2>
          </ScrollRevealItem>
        </ScrollRevealGroup>

        {/* Bottom Copyright */}
        <ScrollReveal delay={0.15} className="border-t border-white/20 pt-6">
          <p className="text-sm opacity-70 font-bold">All Rights Reserved</p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
