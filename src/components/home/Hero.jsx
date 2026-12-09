"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const r = useReducedMotion();
  const up = (d) => (r ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.5 } });
  return (
    <section className="bg-navy text-white" aria-labelledby="hero-title">
      <div className="grid lg:grid-cols-[1.05fr_1fr]">
        {/* Text */}
        <div className="flex items-center px-4 py-12 sm:px-8 lg:py-20 lg:pl-[max(2rem,calc((100vw-72rem)/2+1rem))] lg:pr-10">
          <div className="max-w-xl">
            <motion.h1 id="hero-title" {...up(0)} className="text-4xl font-bold leading-tight sm:text-5xl">
              Protect Your Property from Water Damage
            </motion.h1>
            <motion.p {...up(0.1)} className="mt-5 max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
              Expert waterproofing solutions for roofs, terraces, basements and more. Get long-lasting protection with AK Clear Coating &amp; Construction.
            </motion.p>
            <motion.div {...up(0.2)} className="mt-8">

              <Link

                href="/contact"
                className="group relative inline-flex min-h-[52px] items-center gap-3 rounded-full bg-gradient-to-r from-accent via-[#ff8a3d] to-accent bg-[length:200%_100%] bg-[position:0%_0%] py-2 pl-6 pr-2 text-sm font-bold text-navy shadow-[0_8px_24px_-8px_rgba(242,160,61,0.8)] transition-[background-position,transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[position:100%_0%] hover:shadow-[0_14px_32px_-8px_rgba(242,160,61,0.95)] focus-visible:bg-[position:100%_0%] active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:pl-7 sm:text-base"
              >

                {/* shine streak */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[400%] group-focus-visible:translate-x-[400%] motion-reduce:hidden"
                />
                
                {/* text roll: first label slides up, second slides in */}
                <span className="block h-6 overflow-hidden">
                  <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2 group-focus-visible:-translate-y-1/2 motion-reduce:transition-none">
                    <span className="flex h-6 items-center whitespace-nowrap">Get a Free Inspection</span>
                    <span className="flex h-6 items-center whitespace-nowrap" aria-hidden="true">Get a Free Inspection</span>
                  </span>
                </span>

                {/* arrow circle: flips colour and the arrow turns upward */}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-white transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:bg-white group-hover:text-navy group-focus-visible:bg-white group-focus-visible:text-navy motion-reduce:transition-none">
                  <ArrowRight size={18} aria-hidden className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45 group-focus-visible:-rotate-45 motion-reduce:transition-none" />
                </span>
              </Link>

              <p className="mt-3 text-xs text-white/70">Free site visit · Reply within 24 hours</p>
            </motion.div>
          </div>
        </div>

        {/* Photo with curved edge */}
        <div className="relative min-h-[300px] overflow-hidden rounded-tl-[100px] sm:min-h-[380px] lg:min-h-[540px] lg:rounded-tl-none lg:rounded-bl-[260px]">
          <Image
            src="/images/hero/waterproofing-hero.png"
            alt="AK Clear Coating technician applying waterproofing coating on a terrace"
            fill priority sizes="(min-width:1024px) 48vw, 100vw"
            className="object-cover object-[75%_center]"
          />
        </div>
      </div>
    </section>
  );
}