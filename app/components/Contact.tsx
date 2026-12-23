"use client";

import { motion } from "motion/react";
import { MessageCircle, Instagram, MapPin, Mail } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const steps = [
  "Browse the collection and choose your item.",
  "Tap “Order on WhatsApp” on the product.",
  "Send the pre-filled message to confirm details.",
  "We confirm availability, delivery and payment with you.",
];

export default function Contact() {
  return (
    <section id="contact" className="section bg-espresso text-white">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-3">
            Get In Touch
          </p>
          <h2 className="font-serif text-3xl md:text-4xl leading-snug mb-5 text-balance">
            Ready to find your next style?
          </h2>
          <p className="text-white/70 mb-8 max-w-md leading-relaxed">
            Message us on WhatsApp for product availability, wholesale enquiries, or
            help choosing the right fabric or accessory.
          </p>
          <a
            href={whatsappLink("Hello MS Stocks & Textiles, I'd like to make an enquiry about your products.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-gold text-espresso border-gold px-6 py-4"
          >
            <MessageCircle size={17} className="mr-2" />
            Chat on WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-8"
        >
          <div>
            <h3 className="text-gold text-[10px] uppercase tracking-widest font-medium mb-3">
              How to order
            </h3>
            <ol className="space-y-2.5 text-white/75 text-sm">
              {steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-gold font-serif">{i + 1}.</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-white/15 pt-6 space-y-3 text-sm">
            <p className="flex items-start gap-3 text-white/75">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
              <span>
                <strong className="text-white font-medium">MS Stocks &amp; Textiles</strong>
                <br />
                Location to be confirmed
              </span>
            </p>
            <p className="flex items-center gap-3 text-white/75">
              <MessageCircle size={16} className="text-gold shrink-0" />
              <span>WhatsApp: +234 704 351 0814</span>
            </p>
            <p className="flex items-center gap-3 text-white/75">
              <Instagram size={16} className="text-gold shrink-0" />
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                @{site.instagramHandle} (Instagram)
              </a>
            </p>
            <p className="flex items-center gap-3 text-white/75">
              <Mail size={16} className="text-gold shrink-0" />
              <span className="break-all">{site.email}</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
