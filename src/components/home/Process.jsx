import { ClipboardCheck, FileText, PaintRoller, BadgeCheck } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";

const steps = [
  { icon: ClipboardCheck, title: "Free Inspection", text: "We visit your site and find the source of the leak." },
  { icon: FileText, title: "Clear Quote", text: "You get a fixed price and a recommended system." },
  { icon: PaintRoller, title: "Application", text: "Trained technicians apply the waterproofing." },
  { icon: BadgeCheck, title: "Warranty", text: "Work is completed with a written guarantee." },
];

export default function Process() {
  return (
    <section className="bg-[#e4eefa] px-4 py-12 sm:py-16" aria-label="How it works">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="How It" accent="Works" subtitle="Four simple steps to a leak-free property" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: I, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.07} className="h-full rounded-2xl bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-accent text-white"><I size={20} aria-hidden /></span>
                <h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-slate-600">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
