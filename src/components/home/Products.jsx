import SectionHeading from "@/components/common/SectionHeading";
import ProductCard from "@/components/common/ProductCard";
import Reveal from "@/components/common/Reveal";
import { products } from "@/data/products";

export default function Products() {
  return (
    <section id="products" className="bg-navy px-4 py-12 text-white sm:py-16" aria-label="Products">
      <div className="mx-auto max-w-6xl">
        <SectionHeading light title="Trusted Waterproofing" accent="Products" subtitle="Premium Quality Products for Lasting Protection" />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {products.map((p, i) => (
            <li key={p.id} className="w-[78%] max-w-[280px] shrink-0 snap-center md:w-auto md:max-w-none"><Reveal delay={i * 0.05} className="h-full"><ProductCard product={p} /></Reveal></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
