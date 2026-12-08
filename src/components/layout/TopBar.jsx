import { Phone, Mail, Megaphone, Facebook, Instagram, Youtube } from "lucide-react";
import { siteConfig as s } from "@/config/site";

export default function TopBar() {
  const social = [[Facebook, "Facebook", s.social.facebook], [Instagram, "Instagram", s.social.instagram], [Youtube, "YouTube", s.social.youtube]];
  return (
    <div className="hidden flex-1 items-center justify-between gap-5 px-6 text-xs text-white md:flex">
      <a href={s.phoneHref} className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white/80"><Phone size={13} aria-hidden />{s.phone}</a>
      <a href={`mailto:${s.email}`} className="hidden items-center gap-1.5 hover:text-white/80 lg:inline-flex"><Mail size={13} aria-hidden />{s.email}</a>
      <span className="hidden items-center gap-1.5 xl:inline-flex"><Megaphone size={13} aria-hidden />Celebrating 25 Years of Excellence – {s.tagline}</span>
      <span className="flex gap-3">
        {social.map(([I, l, u]) => <a key={l} href={u} aria-label={l} className="transition hover:-translate-y-0.5"><I size={14} /></a>)}
      </span>
    </div>
  );
}