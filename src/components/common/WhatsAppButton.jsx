"use client";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { waLink } from "@/lib/utils";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={waLink("Hello, I need a waterproofing consultation.")}
      target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: "spring" }}
      className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25a85a] text-white shadow-lg"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <MessageCircle size={26} aria-hidden />
    </motion.a>
  );
}
