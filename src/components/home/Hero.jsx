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
              <Link href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[5px_5px_0_0_#f6f9fd] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:shadow-[3px_3px_0_0_#f6f9fd]">
                Get a Free Inspection <ArrowRight size={16} aria-hidden />
              </Link>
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