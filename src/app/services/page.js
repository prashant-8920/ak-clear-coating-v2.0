import SectionHeading from "@/components/common/SectionHeading";
import ServiceCard from "@/components/common/ServiceCard";
import Reveal from "@/components/common/Reveal";
import Process from "@/components/home/Process";
import Products from "@/components/home/Products";
import { services } from "@/data/services";

export const metadata = {
  title: "Waterproofing Services",
  description: "Terrace, roof, basement, bathroom, injection grouting, expansion joint and structural repair services in Delhi NCR.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading as="h1" title="Our Waterproofing" accent="Services" subtitle="Customized Services for Every Surface" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (<li key={s.id}><Reveal delay={(i % 3) * 0.06} className="h-full"><ServiceCard service={s} /></Reveal></li>))}
          </ul>
        </div>
      </section>
      <Products />
      <Process />
    </>
  );
}
