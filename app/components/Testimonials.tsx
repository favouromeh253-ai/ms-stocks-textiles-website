"use client";

import { motion } from "motion/react";
import { Quote } from "lucide-react";

const samples = [
  {
    quote: "The fabric I ordered was exactly as shown. Ordering on WhatsApp was straightforward.",
    name: "Sample Quote",
    role: "Illustrative layout",
  },
  {
    quote: "Beautiful selection and helpful service. I found a bag and shoes that matched my outfit.",
    name: "Sample Quote",
    role: "Illustrative layout",
  },
  {
    quote: "A great place to source textiles for my tailoring clients. I will be ordering again.",
    name: "Sample Quote",
    role: "Illustrative layout",
  },
];

export default function Testimonials() {
  return (
    <section className="section bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-8"
        >
          <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-2">
            Testimonials (Demo)
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-espresso mb-2">
            What customers say
          </h2>
          <p className="text-espresso/55 text-sm max-w-lg">
            This is an illustrative layout to show how testimonials will appear. The
            quotes below are sample content, not verified customer feedback.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {samples.map((s, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className="border border-espresso/10 p-6 lg:p-8 flex flex-col"
            >
              <Quote size={20} className="text-gold mb-4" strokeWidth={1.5} />
              <blockquote className="text-espresso/80 text-sm leading-relaxed mb-6">
                &ldquo;{s.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto">
                <p className="font-serif text-espresso">{s.name}</p>
                <p className="text-espresso/45 text-[11px] uppercase tracking-widest mt-0.5">
                  {s.role}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
