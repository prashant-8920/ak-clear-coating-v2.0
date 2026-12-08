import { ArrowUpRight } from "lucide-react";
import SmartImage from "./SmartImage";

export default function ProductCard({ product }) {
  return (
    <article className="group relative h-full rounded-2xl bg-white p-3.5 text-navy transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <span className="absolute left-0 top-0 rounded-br-xl rounded-tl-2xl bg-brand px-3 py-1 text-[10px] font-semibold text-white">Recommended</span>
      <SmartImage src={product.image} alt={product.name} tone="light" className="mb-3 mt-5 h-32 rounded-xl" sizes="(max-width:768px) 78vw, 25vw" />
      <h3 className="text-sm font-semibold">{product.name}</h3>
      <p className="mt-0.5 pr-8 text-xs text-slate-600">{product.text}</p>
      <ArrowUpRight size={18} className="absolute bottom-3 right-3 text-brand transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
    </article>
  );
}
