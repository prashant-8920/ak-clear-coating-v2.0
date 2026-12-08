import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";

const faqs = [
  { q: "How long does terrace waterproofing last?", a: "With the right system and correct application, terrace waterproofing typically lasts many years. We explain the expected life and warranty in your quote." },
  { q: "Do you provide a free inspection?", a: "Yes. We inspect the site, find the cause of the leakage and then give you a clear quote." },
  { q: "Will you break my bathroom tiles?", a: "Often not. For many bathroom and balcony leaks we use methods that avoid tile removal. We confirm this after inspection." },
  { q: "Which areas do you serve?", a: "We work across Delhi NCR including Delhi, Gurgaon, Noida, Ghaziabad and Faridabad." },
  { q: "How quickly will I get a quote?", a: "We reply within 24 hours of your enquiry on WhatsApp." },
];

export default function FAQ() {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section className="px-4 py-12 sm:py-16" aria-label="FAQ">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-3xl">
        <SectionHeading title="Frequently Asked" accent="Questions" subtitle="Quick answers before you call us" />
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white px-5 py-4 shadow transition hover:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold">{f.q}<ChevronDown size={18} className="shrink-0 transition group-open:rotate-180" aria-hidden /></summary>
              <p className="mt-2 text-sm text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
