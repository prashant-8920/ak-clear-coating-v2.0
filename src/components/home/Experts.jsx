import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import SmartImage from "@/components/common/SmartImage";
import { experts } from "@/data/experts";

export default function Experts() {
  return (
    <section className="px-4 py-12 sm:py-16" aria-label="Our experts">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Meet Our" accent="Experts" subtitle="Professionals with Years of Field Experience" />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {experts.map((e, i) => (
            <li key={e.id} className="w-[60%] max-w-[230px] shrink-0 snap-center md:w-auto md:max-w-none">
              <Reveal delay={i * 0.06} className="overflow-hidden rounded-2xl bg-white shadow transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <SmartImage src={e.image} tone="light" alt={`${e.name}, ${e.role}`} className="h-52" sizes="(max-width:768px) 60vw, 25vw" />
                <div className={`relative -mt-6 mx-2.5 mb-3 rounded-full px-2 py-1.5 text-center text-white ${e.highlight ? "bg-accent" : "bg-brand"}`}>
                  <b className="block text-[13px] leading-tight">{e.name}</b><span className="text-[11px]">{e.role}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
