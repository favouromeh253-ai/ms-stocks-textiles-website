"use client";

import { motion } from "motion/react";
import { Check, Layers, MessageCircle, HeartHandshake } from "lucide-react";

const points = [
  {
    icon: Check,
    title: "Carefully Selected Products",
    body: "Each fabric, shoe and bag is chosen with quality and style in mind.",
  },
  {
    icon: Layers,
    title: "Variety For Every Style",
    body: "A diverse range for designers, tailors, wholesale buyers and everyday shoppers.",
  },
  {
    icon: MessageCircle,
    title: "Convenient WhatsApp Ordering",
    body: "Browse, then order directly on WhatsApp in a few taps, with a pre-filled message.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Service",
    body: "We take time to understand what you need before recommending an option.",
  },
];

export default function WhyShop() {
  return (
    <section id="why" className="section bg-ivory">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10 lg:mb-14 text-center"
        >
          <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-2">
            Our Promise
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-espresso">
            Why shop with us?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className="bg-white p-6 lg:p-8 border border-espresso/5"
            >
              <div className="w-10 h-10 flex items-center justify-center border border-gold/40 text-gold mb-5">
                <p.icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg text-espresso mb-2">{p.title}</h3>
              <p className="text-espresso/65 text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
