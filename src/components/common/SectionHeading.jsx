import Reveal from "./Reveal";

export default function SectionHeading({ title, accent, subtitle, light = false, as: Tag = "h2" }) {
  return (
    <Reveal className="mb-8 text-center">
      <Tag className="text-2xl font-bold leading-tight sm:text-3xl">
        {title} {accent && <span className="text-accent">{accent}</span>}
      </Tag>
      {subtitle && <p className={`mt-2 text-sm font-medium sm:text-base ${light ? "text-sky" : ""}`}>{subtitle}</p>}
    </Reveal>
  );
}
