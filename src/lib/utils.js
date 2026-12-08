import { siteConfig } from "@/config/site";

export const cn = (...c) => c.filter(Boolean).join(" ");

/** Builds a WhatsApp click-to-chat link, optionally with a prefilled message. */
export function waLink(text) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function buildEnquiryMessage({ name, email, phone, message, address }) {
  const head = `Hello ${siteConfig.shortName}, I would like a free waterproofing consultation.`;
  const body = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    email && `Email: ${email}`,
    address && `Address: ${address}`,
    message && `Message: ${message}`,
  ].filter(Boolean).join("\n");
  return `${head}\n\n${body}`;
}
