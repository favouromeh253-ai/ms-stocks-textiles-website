"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Photography */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-beige">
            <Image
              src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1000&q=70"
              alt="Textile fabrics folded and arranged"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden md:block w-2/3 aspect-[4/3] bg-espresso">
            <Image
              src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=60"
              alt="Luxury shoe craftsmanship"
              fill
              sizes="(max-width: 1024px) 40vw, 30vw"
              className="object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="order-1 lg:order-2"
        >
          <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-3">
            About Us
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-espresso leading-snug mb-6 text-balance">
            Bringing quality, style &amp; variety together.
          </h2>
          <p className="text-espresso/75 leading-relaxed mb-4">
            MS Stocks &amp; Textiles offers fabrics, shoes and bags for customers who
            value style and quality. From colourful Ankara and rich brocade for designers
            and tailors, to wearable shoes and bags for everyday life, we bring a considered
            selection together in one place.
          </p>
          <p className="text-espresso/75 leading-relaxed">
            We are focused on making it easy to find what you need and order on your own
            terms, with friendly, customer-focused service from first enquiry to delivery.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
