// Central configuration for all contact details and business information.
// Replace the placeholder values below once verified with the owner.
export const site = {
  name: "MS Stocks & Textiles",
  tagline: "Premium Fashion & Textiles",
  // WhatsApp number in international format WITHOUT '+' (only digits).
  whatsappNumber: "2347043510814",
  // Instagram handle placeholder - replace with the verified handle.
  instagramUrl: "https://instagram.com/msstocksandtextiles",
  instagramHandle: "msstocksandtextiles",
  // Contact email.
  email: "favouromeh253@gmail.com",
} as const;

// Build a WhatsApp chat URL with a pre-filled message.
export function whatsappLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${encoded}`;
}
