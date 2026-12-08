import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Consultation from "@/components/home/Consultation";
import Button from "@/components/common/Button";
import { siteConfig as s } from "@/config/site";
import { waLink } from "@/lib/utils";

export const metadata = {
  title: "Contact Us",
  description: "Request a free waterproofing inspection. Send your enquiry directly on WhatsApp and get a reply within 24 hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="px-4 pt-12 text-center">
        <h1 className="text-3xl font-bold">Contact <span className="text-accent">Us</span></h1>
        <ul className="mx-auto mt-5 flex max-w-xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <li><a href={s.phoneHref} className="inline-flex items-center gap-2"><Phone size={16} aria-hidden />{s.phone}</a></li>
          <li><a href={`mailto:${s.email}`} className="inline-flex items-center gap-2"><Mail size={16} aria-hidden />{s.email}</a></li>
          <li className="inline-flex items-center gap-2"><MapPin size={16} aria-hidden />{s.address}</li>
        </ul>
        <Button href={waLink("Hello, I need a waterproofing consultation.")} external variant="whatsapp" className="mt-5"><MessageCircle size={16} aria-hidden /> Chat on WhatsApp</Button>
      </section>
      <Consultation />
    </>
  );
}
