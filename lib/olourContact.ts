// Use the same WhatsApp account for the product order form and site-wide enquiries.
export const WHATSAPP_NUMBER = "919645550501";
export const INSTAGRAM_URL = "https://www.instagram.com/olour.perfumes/";

export function whatsappLink(message?: string) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}
