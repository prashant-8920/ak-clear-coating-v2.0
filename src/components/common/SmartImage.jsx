import Image from "next/image";
import { cn } from "@/lib/utils";

/** Optimized next/image when `src` is set, otherwise a neutral placeholder. Zooms gently on hover. */
export default function SmartImage({ src, alt, className, sizes = "(max-width:768px) 100vw, 50vw", priority = false, tone = "blue" }) {
  const bg = tone === "light" ? "from-slate-200 to-slate-300 text-navy" : "from-sky/70 to-brand text-white";
  return (
    <div className={cn("group relative overflow-hidden", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <div role="img" aria-label={alt} className={`grid h-full w-full place-items-center bg-gradient-to-br p-2 text-center text-xs transition-transform duration-500 group-hover:scale-105 ${bg}`}>{alt}</div>
      )}
    </div>
  );
}
