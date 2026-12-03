import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/Layout/Header";
import FooterWrapper from "@/components/Layout/FooterWrapper";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Olour Perfumes | Where scent meets soul",
  description: "WHERE SCENT MEETS SOUL.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} h-full antialiased`}
    >
      <body className={`${cormorantGaramond.className} min-h-full flex flex-col`}>
        <Header />
        <main className="flex-1 pt-11">{children}</main>
        <FooterWrapper />
      </body>
    </html>
  );
}
