import { ShieldCheck, Clock, Award } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import SmartImage from "@/components/common/SmartImage";
import { siteConfig as s } from "@/config/site";

const facts = [
  { icon: Award, big: "25+", label: "Years of experience" },
  { icon: ShieldCheck, big: "25+", label: "Projects completed" },
  { icon: Clock, big: "24 hr", label: "Quote response" },
];

export default function About() {
  return (
    <section id="about" className="px-4 py-12 sm:py-16" aria-label="About us">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="About" accent="AK Clear Coating" subtitle="Trusted waterproofing contractors in Delhi NCR" />
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Reveal><SmartImage src={null} alt="AK Clear Coating team at work" className="h-64 rounded-2xl sm:h-80" /></Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm leading-relaxed sm:text-base">{s.name} protects homes, offices and industrial buildings from water damage. Our trained team inspects the problem first, recommends the right system, and applies it with quality materials so the result lasts.</p>
            <ul className="mt-6 grid grid-cols-3 gap-3">
              {facts.map(({ icon: I, big, label }) => (
                <li key={label} className="rounded-2xl bg-white p-3 text-center shadow">
                  <I size={20} className="mx-auto mb-1 text-brand" aria-hidden />
                  <b className="block text-lg text-navy">{big}</b><span className="text-[11px] text-slate-600">{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
