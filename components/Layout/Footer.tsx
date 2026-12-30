import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { INSTAGRAM_URL, WHATSAPP_NUMBER, whatsappLink } from "@/lib/olourContact";
import "./footer.css";

const shopLinks = [
  ["All perfumes", "/collections"],
  ["Best sellers", "/#best-sellers"],
  ["Miniature gift sets", "/#miniatures"],
  ["Scent families", "/#families"],
  ["Find your scent", "/find-your-scent"],
];

const orderLink = whatsappLink(
  "Hello Olour Perfumes! I’d like to place an order. Could you help me choose a fragrance and share the payment details?",
);
const deliveryLink = whatsappLink(
  "Hello Olour Perfumes! Could you help me with delivery or an existing order?",
);
const external = { target: "_blank", rel: "noopener noreferrer" };

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" width="21" height="21">
      <path fillRule="evenodd" d="M12 1.4a10.45 10.45 0 0 0-9.12 15.56L1.4 22.6l5.77-1.5A10.45 10.45 0 1 0 12 1.4Zm0 1.74a8.71 8.71 0 1 1-4.54 16.15l-3.61.95.94-3.54A8.71 8.71 0 0 1 12 3.14Zm-2.6 4c-.22-.48-.4-.48-.63-.49h-.53c-.29 0-.55.1-.77.33-.29.31-1.05 1.03-1.05 2.47s1.08 2.83 1.22 3.02c.16.19 2.13 3.25 5.2 4.43 2.59 1 3.14.67 3.72.5.56-.18 1.8-.74 2.05-1.47.25-.73.25-1.36.17-1.49-.07-.13-.27-.2-.58-.35l-2.12-1c-.29-.11-.5-.19-.71.12s-.8.99-.99 1.2c-.18.21-.36.24-.67.09-.3-.15-1.26-.48-2.39-1.47a8.71 8.71 0 0 1-1.67-2.08c-.17-.29-.01-.46.12-.61l.49-.54c.15-.18.19-.3.29-.51.11-.2.05-.37-.02-.53Z"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="olour-footer" id="footer">
      <div className="garden-scene">
        <div className="garden-picture" aria-hidden="true">
          <Image src="/assets/footer/fragrance-garden.svg" width={2172} height={539} unoptimized alt="" />
          <Image className="garden-label" src="/assets/logo/textLogo.webp" width={124} height={41} alt="" />
        </div>
        <Link href="/" className="garden-brand" aria-label="Olour Perfumes home">
          <Image src="/assets/logo/textLogo.webp" alt="Olour" width={480} height={160} />
          <span>Perfumes</span>
        </Link>
      </div>
      <div className="garden-panel">
        <div className="garden-columns">
          <div className="garden-order">
            <h2>Order on <em>WhatsApp</em></h2>
            <p>Tell us which scent you love. We’ll confirm your order and share payment details on WhatsApp.</p>
            <a className="garden-button" href={orderLink} {...external}>
              <WhatsAppIcon /> Chat on WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Shop perfumes">
            <h2>Shop</h2>
            {shopLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>

          <nav aria-label="About Olour and customer care">
            <h2>Help &amp; info</h2>
            <Link href="/our-story">Our story</Link>
            <Link href="/#questions">FAQs</Link>
            <a href={deliveryLink} {...external}>Delivery &amp; orders <ArrowUpRight size={14} aria-hidden="true" /></a>
            <Link href="/contact-us#contact-form">Contact us</Link>
          </nav>

          <div className="garden-connect">
            <h2>Connect</h2>
            <a href={INSTAGRAM_URL} {...external} aria-label="Instagram, @olour.perfumes">
              <svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                <circle cx="12" cy="12" r="4.6" />
                <circle cx="17.6" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              <span>Instagram<small>@olour.perfumes</small></span>
            </a>
            <a href={whatsappLink()} {...external} aria-label={`WhatsApp +${WHATSAPP_NUMBER}`}>
              <WhatsAppIcon /> <span>WhatsApp<small>+91 96455 50501</small></span>
            </a>
          </div>
        </div>

        <div className="garden-base">
          <small>© 2026 Olour Perfumes. All rights reserved.</small>
          <span className="garden-motto">Where Scent Meets Soul.</span>
          <a href="#top">Back to top <ArrowUp size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
