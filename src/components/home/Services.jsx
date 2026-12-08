import { Check, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import SmartImage from "@/components/common/SmartImage";
import Button from "@/components/common/Button";
import { services } from "@/data/services";

const gallery = ["Waterproofing roller work", "Terrace waterproofing", "Basement parking coating", "Technician at site"];

export default function Services() {
  return (
    <section id="services" className="px-4 py-12 sm:py-16" aria-label="Services">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Our Waterproofing" accent="Solutions" subtitle="Customized Services for Every Surface" />
        <div className="grid items-center gap-6 lg:grid-cols-[0.8fr_1.6fr]">
          <Reveal><SmartImage src={null} tone="light" alt="Site supervisor in safety gear" className="h-64 rounded-2xl lg:h-96" /></Reveal>
          <div className="grid gap-4 sm:grid-cols-[1fr_1.1fr]">
            <Reveal delay={0.05} className="relative self-center rounded-2xl bg-brand p-5 text-white">
              <div className="absolute -right-2 -top-4 grid h-[70px] w-[70px] place-content-center rounded-full bg-accent text-center text-base font-bold leading-none">25+<small className="mt-0.5 text-[8px] font-medium">Projects<br />Completed</small></div>
              <h3 className="mb-3 font-semibold">Our Services List</h3>
              <ul className="space-y-2 text-sm font-medium">
                {services.slice(0, 5).map((x) => <li key={x.id} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0" aria-hidden />{x.title}</li>)}
              </ul>
              <Button href="/services" className="mt-4 text-xs">Explore Our Services <ArrowRight size={14} aria-hidden /></Button>
            </Reveal>
            <Reveal delay={0.1} className="grid grid-cols-2 gap-3">
              {gallery.map((g) => <SmartImage key={g} src={null} alt={g} className="h-28 rounded-xl sm:h-32" />)}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
