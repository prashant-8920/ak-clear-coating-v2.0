import { MapPin } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import SmartImage from "@/components/common/SmartImage";
import { projects } from "@/data/projects";

export default function Projects({ limit, asPage = false }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <section id="projects" className="px-4 py-12 sm:py-16" aria-label="Projects">
      <div className="mx-auto max-w-6xl">
        <SectionHeading as={asPage ? "h1" : "h2"} title="Our Recent" accent="Projects" subtitle="Real waterproofing work across Delhi NCR" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={(i % 3) * 0.06} className="overflow-hidden rounded-2xl bg-white shadow transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <SmartImage src={p.image} alt={`${p.title} in ${p.location}`} className="h-44" sizes="(max-width:640px) 100vw, 33vw" />
                <div className="p-4"><h3 className="text-sm font-semibold">{p.title}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-600"><MapPin size={13} aria-hidden />{p.location} · {p.type}</p></div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
