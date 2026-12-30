"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function FooterWrapper() {
  const pathname = usePathname();

  if (pathname === "/find-your-scent") {
    return null;
  }

  if (pathname === "/") {
    return <footer className="foot">
      <a href="#home">OLOUR</a>
      <div><a href="#families">Scent families</a><a href="#miniatures">Miniature gift sets</a><a href="#questions">FAQs</a></div>
      <a href="#home">Back to top ↑</a>
    </footer>
  }
  return <Footer />;
}
