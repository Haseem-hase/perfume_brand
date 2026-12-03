"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function FooterWrapper() {
  const pathname = usePathname();

  if (pathname === "/find-your-scent") {
    return null;
  }

  return <Footer />;
}
