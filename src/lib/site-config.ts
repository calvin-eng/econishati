/**
 * Site-wide configuration. Update real contact info & integration keys here only.
 */

export const SITE = {
  name: "Eco-Nishati International Tanzania Ltd",
  shortName: "Eco-Nishati",
  tagline: "Trusted Renewable Energy Solutions for Tanzania and East Africa",
  phone: "+255 769 222 322",
  phoneTel: "+255769222322",
  email: "info@econishati.com",
  address: "Mwenge Tower, Mwenge, Kinondoni, Dar es Salaam, Tanzania",

  // WhatsApp — international format without leading + or spaces
  whatsappNumber: "255658290080",

  // Social
  instagram: "https://instagram.com/econishati_ltd",
  instagramHandle: "@econishati_ltd",

  // Google Maps embed
  mapCoordinates: "-6.773082,39.222138",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=-6.773082,39.222138(Mwenge+Tower)&t=m&z=17&output=embed",
};

/**
 * EmailJS configuration. https://www.emailjs.com
 */
export const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
};
export const emailConfigured = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);
