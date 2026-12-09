"use client";
import { useState } from "react";
import { Logo } from "@/components/layout/Navbar";
import Button from "@/components/common/Button";
import { waLink } from "@/lib/utils";

export default function Newsletter() {
  const [contact, setContact] = useState("");
  const go = (e) => {
    e.preventDefault();
    window.open(waLink(`Hello, please send me waterproofing tips and updates. My contact: ${contact || "(shared on WhatsApp)"}`), "_blank", "noopener,noreferrer");
  };
  return (
    <section className="bg-brand px-4 py-6 text-white" aria-label="Updates">
     <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-4 lg:grid-cols-[auto_1fr_auto]">
        <Logo light />
        <div><p className="text-sm font-semibold">Stay Updated with Our Latest Services</p><p className="text-xs opacity-90">Get expert tips and updates on WhatsApp.</p></div>
        <form onSubmit={go} className="flex w-full min-w-0 gap-1 rounded-full bg-white p-1 lg:w-96">
          <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Enter Your Email or Phone" aria-label="Email or phone" className="min-w-0 flex-1 bg-transparent px-3 text-base text-navy outline-none" />
          <Button type="submit" className="px-4">Subscribe</Button>
        </form>
      </div>
    </section>
  );
}
