"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Droplets, Facebook, Instagram, Youtube, Phone, Mail, MessageCircle } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navigation } from "@/data/navigation";
import { siteConfig as s } from "@/config/site";
import { waLink } from "@/lib/utils";
import useScrollSpy from "@/lib/useScrollSpy";

export function Logo({ light = false }) {
  return (
    <Link href="/" className={`flex items-center gap-2 text-[13px] font-bold leading-tight ${light ? "text-white" : "text-navy"}`}>
      <Droplets size={30} className={light ? "text-white" : "text-brand"} aria-hidden />
      <span>AK CLEAR COATING<br />&amp; CONSTRUCTION</span>
    </Link>
  );
}

const socials = [[Facebook, "Facebook", s.social.facebook], [Instagram, "Instagram", s.social.instagram], [Youtube, "YouTube", s.social.youtube]];
const sectionIds = navigation.map((n) => n.section);

export default function Navbar({ topBar }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const path = usePathname();
  const onHome = path === "/";
  const spy = useScrollSpy(sectionIds, onHome);
  const menuBtn = useRef(null);
  const drawer = useRef(null);

  // on the home page the active link follows the scroll; elsewhere it follows the page
  const isActive = (n) => (onHome ? spy === n.section : path === n.href);
  const hrefFor = (n) => (onHome ? `/#${n.section}` : n.href);

  function go(e, n) {
    setOpen(false);
    if (!onHome) return;
    const el = document.getElementById(n.section);
    if (!el) return;
    e.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `/#${n.section}`);
  }

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 60);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const fn = () => mq.matches && setOpen(false);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  useEffect(() => {
    if (!open) return;
    const btn = menuBtn.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const items = () => drawer.current?.querySelectorAll("a[href], button:not([disabled])") ?? [];
    items()[0]?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab") return;
      const f = items(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); btn?.focus(); };
  }, [open]);

  return (
    <>
      {/* Blue top bar with hanging logo tab (sticky on mobile only) */}
      <header className="sticky top-0 z-40 bg-brand md:static md:bg-navy">
        <div className="flex items-stretch border-b-4 border-white md:items-start md:border-b-0">
          <div className="bg-brand py-3 pl-4 pr-4 md:rounded-br-[28px] md:border-b-4 md:border-r-4 md:border-white md:pl-6 md:pr-12">
            <Logo light />
          </div>
          <div className="flex flex-1 items-center justify-end bg-brand pr-3 md:h-[38px] md:self-start md:border-b-4 md:border-white md:pr-0">
            {topBar}
            <button ref={menuBtn} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-drawer" aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-lg bg-white/15 text-white transition active:scale-95 md:hidden"><Menu size={22} /></button>
          </div>
        </div>
      </header>

      {/* White menu bar (desktop): becomes compact after scrolling */}
      <nav aria-label="Main" className={`sticky top-0 z-30 hidden bg-navy transition-[padding] duration-300 md:block ${scrolled ? "pt-0" : "pt-4"}`}>
        <div className={`bg-white transition-shadow duration-300 ${scrolled ? "shadow-lg" : "shadow"}`}>
          <ul className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2">
            {navigation.map((n) => {
              const active = isActive(n);
              return (
                <li key={n.label}>
                  <Link
                    href={hrefFor(n)}
                    onClick={(e) => go(e, n)}
                    aria-current={active ? "page" : undefined}
                    className={`group relative block rounded-md py-1.5 pl-4 pr-6 text-sm font-medium transition-[color,background-color,box-shadow] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none ${active ? "text-white" : "text-navy hover:bg-accent/15 hover:ring-2 hover:ring-accent/25 focus-visible:bg-accent/15"
                      }`}
                  >
                    {/* the orange tab: one shared element that glides between links */}
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-l-md bg-accent [clip-path:polygon(0_0,100%_0,calc(100%-12px)_100%,0_100%)]"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}

                    {/* shine streak (clipped inside its own box) */}
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-md">
                      <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[400%] group-focus-visible:translate-x-[400%] motion-reduce:hidden" />
                    </span>

                    {/* text roll */}
                    <span className="relative block h-5 overflow-hidden">
                      <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2 group-focus-visible:-translate-y-1/2 motion-reduce:transition-none">
                        <span className="flex h-5 items-center whitespace-nowrap">{n.label}</span>
                        <span aria-hidden="true" className={`flex h-5 items-center whitespace-nowrap ${active ? "text-white" : "text-brand"}`}>{n.label}</span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Right-side drawer (mobile) */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div key="bd" className="fixed inset-0 z-50 bg-black/55 md:hidden" onClick={() => setOpen(false)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true" />
            <motion.aside key="dr" id="mobile-drawer" ref={drawer} role="dialog" aria-modal="true" aria-label="Site menu"
              className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-navy p-5 text-white shadow-2xl md:hidden"
              style={{ paddingTop: "max(1.25rem, env(safe-area-inset-top))", paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}>
              <div className="mb-6 flex items-center justify-between">
                <Logo light />
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-lg bg-white/10 transition active:scale-95"><X size={22} /></button>
              </div>
              <nav aria-label="Mobile">
                <ul className="space-y-1">
                  {navigation.map((n) => (
                    <li key={n.label}>
                      <Link href={hrefFor(n)} onClick={(e) => go(e, n)} aria-current={isActive(n) ? "page" : undefined}
                        className={`block rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${isActive(n) ? "bg-accent text-white" : "hover:bg-white/10"}`}>{n.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <a href={waLink("Hello, I need a waterproofing consultation.")} target="_blank" rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#25a85a] px-5 text-sm font-semibold"><MessageCircle size={18} aria-hidden /> Chat on WhatsApp</a>
              <div className="mt-auto space-y-2 pt-8 text-sm">
                <a href={s.phoneHref} className="flex items-center gap-2"><Phone size={15} aria-hidden />{s.phone}</a>
                <a href={`mailto:${s.email}`} className="flex items-center gap-2 break-all"><Mail size={15} aria-hidden />{s.email}</a>
                <div className="flex gap-3 pt-2">{socials.map(([I, l, u]) => <a key={l} href={u} aria-label={l} className="grid h-9 w-9 place-items-center rounded-full bg-sky text-navy"><I size={17} /></a>)}</div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}