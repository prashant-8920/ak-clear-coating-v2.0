import SmartImage from "./SmartImage";

export default function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <SmartImage src={service.image} alt={`${service.title} waterproofing`} className="h-40" />
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand"><Icon size={22} aria-hidden /></span>
        <h3 className="text-base font-semibold">{service.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{service.description}</p>
      </div>
    </article>
  );
}
