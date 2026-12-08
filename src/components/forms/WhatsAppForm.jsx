"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import Button from "@/components/common/Button";
import { buildEnquiryMessage, waLink } from "@/lib/utils";

const field = "w-full transition-colors focus:border-b-2 border-0 border-b border-white/60 bg-transparent py-3 text-base text-white placeholder:text-blue-100 focus:border-white focus:outline-none";

export default function WhatsAppForm() {
  const [error, setError] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const phone = String(d.phone || "").replace(/\D/g, "");
    const form = e.currentTarget;
    if (!String(d.name || "").trim()) { setError("Please enter your name."); return form.elements.namedItem("name").focus(); }
    if (phone.length < 10) { setError("Please enter a valid phone number."); return form.elements.namedItem("phone").focus(); }
    setError("");
    window.open(waLink(buildEnquiryMessage({ ...d, phone })), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-6 gap-y-1 rounded-2xl bg-brand p-5 text-white sm:grid-cols-2 sm:p-7">
      <h3 className="mb-2 text-center text-lg font-semibold sm:col-span-2">Contact <span className="text-accent">Form</span></h3>
      <input name="name" placeholder="Name" autoComplete="name" aria-label="Name" aria-required="true" aria-invalid={error.includes("name")} aria-describedby={error ? "form-error" : undefined} className={field} />
      <input name="email" type="email" inputMode="email" placeholder="Email" autoComplete="email" aria-label="Email" className={field} />
      <input name="phone" type="tel" inputMode="tel" placeholder="Phone" autoComplete="tel" aria-label="Phone" aria-required="true" aria-invalid={error.includes("phone")} aria-describedby={error ? "form-error" : undefined} className={`${field} sm:col-span-2`} />
      <textarea name="message" rows={2} placeholder="Message" aria-label="Message" className={`${field} sm:col-span-2`} />
      <textarea name="address" rows={1} placeholder="Enter Your Full Address" autoComplete="street-address" aria-label="Address" className={`${field} sm:col-span-2`} />
      {error && <p id="form-error" role="alert" className="mt-2 text-sm text-yellow-200 sm:col-span-2">{error}</p>}
      <div className="mt-4 sm:col-span-2 sm:text-right">
        <Button type="submit" variant="whatsapp"><Send size={16} aria-hidden /> Send on WhatsApp</Button>
      </div>
    </form>
  );
}
