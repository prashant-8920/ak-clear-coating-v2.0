import { Star, Quote } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import SmartImage from "@/components/common/SmartImage";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-navy px-4 py-12 text-white sm:py-16" aria-label="Client reviews">
      <div className="mx-auto max-w-6xl">
        <SectionHeading light title="What Our Clients" accent="Say" subtitle="Trusted by Homeowners & Businesses" />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {testimonials.map((t, i) => (
            <li key={t.id} className="w-[84%] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none">
              <Reveal delay={i * 0.08} className="relative h-full rounded-2xl bg-white p-4 text-navy transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <Quote size={28} className="absolute right-4 top-3 text-accent" aria-hidden />
                <div className="mb-2 flex items-center gap-3">
                  <SmartImage src={t.image} tone="light" alt={t.name} className="h-11 w-11 rounded-full" sizes="44px" />
                  <div><b className="block text-sm leading-tight">{t.name}</b><span className="text-xs text-slate-600">{t.city}</span></div>
                </div>
                <blockquote className="text-sm text-slate-700">{t.text}</blockquote>
                <div className="mt-2 flex gap-0.5 text-accent" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: t.rating }).map((_, k) => <Star key={k} size={15} fill="currentColor" />)}</div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
