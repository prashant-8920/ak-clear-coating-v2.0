import { siteConfig as s } from "@/config/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How AK Clear Coating & Construction handles the information you share with us.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 text-sm leading-relaxed">
      <h1 className="mb-4 text-3xl font-bold">Privacy Policy</h1>
      <p className="mb-3">This website does not store your details on our servers. When you use the contact form, your message is prepared in WhatsApp on your own device and is sent only when you press send there.</p>
      <p className="mb-3">Messages you send reach {s.name} on WhatsApp and are used only to reply to your enquiry and provide a quote. WhatsApp&apos;s own privacy policy applies to messages sent through it.</p>
      <p>For questions, contact us at {s.email} or {s.phone}.</p>
    </section>
  );
}
