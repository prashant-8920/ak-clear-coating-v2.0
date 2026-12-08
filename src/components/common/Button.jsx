import Link from "next/link";
import { cn } from "@/lib/utils";

const styles = {
  primary: "bg-accent text-white hover:bg-[#e08f2c]",
  light: "bg-white text-navy hover:bg-paper",
  whatsapp: "bg-[#25a85a] text-white hover:bg-[#1f9250]",
};

export default function Button({ href, variant = "primary", className, children, external, ...props }) {
  const cls = cn(
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    styles[variant], className
  );
  if (!href) return <button className={cls} {...props}>{children}</button>;
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...props}>{children}</a>;
  return <Link href={href} className={cls} {...props}>{children}</Link>;
}
