"use client";

import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { useState } from "react";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 4 }}
            className="bg-espresso text-white text-xs px-4 py-2.5 rounded-sm shadow-lg max-w-[200px] text-center"
          >
            Chat with us on WhatsApp to place your order!
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
        onClick={() => setShowTooltip((v) => !v)}
        aria-label="Open WhatsApp to contact MS Stocks & Textiles"
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
      >
        <MessageCircle size={26} strokeWidth={1.5} />
      </motion.button>

      {showTooltip && (
        <a
          href={whatsappLink("Hello MS Stocks & Textiles, I'd like to make an enquiry about your products.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setShowTooltip(false)}
          className="btn bg-white text-espresso border-espresso text-[11px] px-3 py-2 shadow-md whitespace-nowrap"
        >
          Open WhatsApp
        </a>
      )}
    </div>
  );
}
