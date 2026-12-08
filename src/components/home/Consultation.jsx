import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import SmartImage from "@/components/common/SmartImage";
import WhatsAppForm from "@/components/forms/WhatsAppForm";

const pics = ["Roller waterproofing", "Site team inspecting", "Spray application"];

export default function Consultation() {
  return (
    <section id="consultation" className="px-4 py-12 sm:py-16" aria-label="Request a consultation">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Request a Free" accent="Consultation" subtitle="We'll Get Back to You Within 24 Hours" />
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <Reveal><WhatsAppForm /></Reveal>
          <Reveal delay={0.1} className="grid grid-cols-3 gap-2.5 lg:grid-cols-1">
            {pics.map((p) => <SmartImage key={p} src={null} alt={p} className="h-24 rounded-xl sm:h-28" />)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
