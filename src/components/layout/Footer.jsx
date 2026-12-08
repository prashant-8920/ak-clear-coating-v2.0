import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { siteConfig as s } from "@/config/site";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";

const h = "mb-3 text-base font-semibold";
export default function Footer() {
  return (
    <footer className="bg-navy px-4 pb-6 pt-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 min-[480px]:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className={h}>Contact Info</h2>
            <ul className="space-y-2 text-sm">
              <li><a href={s.phoneHref} className="inline-flex items-center gap-2"><Phone size={15} aria-hidden />{s.phone}</a></li>
              <li><a href={`mailto:${s.email}`} className="inline-flex items-center gap-2 break-all"><Mail size={15} aria-hidden />{s.email}</a></li>
              <li className="inline-flex items-center gap-2"><MapPin size={15} aria-hidden />{s.address}</li>
            </ul>
          </div>
          <div>
            <h2 className={h}>Quick Links</h2>
            <ul className="space-y-1.5 text-sm">{navigation.map((n) => <li key={n.href}><Link href={n.href} className="transition hover:text-accent">{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className={h}>Our Services</h2>
            <ul className="space-y-1.5 text-sm">{services.map((x) => <li key={x.id}><Link href="/services" className="transition hover:text-accent">{x.title}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className={h}>Follow Us</h2>
            <div className="flex gap-3">
              {[[Facebook, "Facebook", s.social.facebook], [Instagram, "Instagram", s.social.instagram], [Youtube, "YouTube", s.social.youtube], [Linkedin, "LinkedIn", s.social.linkedin]].map(([I, l, u]) => (
                <a key={l} href={u} aria-label={l} className="grid h-9 w-9 place-items-center rounded-full bg-sky text-navy transition hover:-translate-y-0.5 hover:bg-accent hover:text-white"><I size={17} /></a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-2 border-t border-white/20 pt-4 text-xs">
          <p>&copy; {new Date().getFullYear()} {s.name}. All Rights Reserved.</p>
          <p><Link href="/privacy-policy" className="transition hover:text-accent">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  );
}
