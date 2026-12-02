// Replace the placeholder with the complete international number, digits only.
export const WHATSAPP_NUMBER = "971XXXXXXXXX";

export const config = {
  language: "en",
  direction: "ltr" as "ltr" | "rtl",
  instagram: "https://www.instagram.com/goldenempire.ae/",
  email: "", // Add a verified mailbox to enable the mailto link.
  hours: "", // Enter the confirmed local working hours.
  address: "", // Enter a confirmed showroom address to replace the service area.
  mapQuery: "United Arab Emirates",
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export function whatsapp(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
