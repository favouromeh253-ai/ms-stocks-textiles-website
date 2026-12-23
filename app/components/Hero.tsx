"use client";

import { motion } from "motion/react";
import { Mail, ArrowRight } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="section min-h-screen flex flex-col justify-between relative overflow-hidden"
    >
      <div className="relative z-10 flex flex-col justify-center pt-20 lg:pt-32 px-4 pb-12 lg:pb-24 max-w-2xl">
        {/* Kicker */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 bg-gold rounded-full" />
          <span className="text-gold text-[10px] uppercase tracking-widest font-medium">
            New Collection
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight text-espresso mb-6 text-balance"
        >
          Style begins with <span className="italic">the right choice.</span>
        </motion.h1>

        {/* Support text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-espresso/75 mb-10 max-w-lg leading-relaxed"
        >
          Discover beautiful fabrics, stylish shoes and elegant bags, carefully selected
          for every occasion.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <a href="#shop" className="btn-primary">
            Explore Collection <ArrowRight size={16} className="ml-2" />
          </a>
          <a href={whatsappLink("Hello MS Stocks & Textiles, I'm interested in your collection. Please share more details and prices.")} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Mail size={16} className="mr-2" />
            Shop on WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Photography: hero image on right side (desktop) / full width overlay (mobile) */}
      <div className="hidden lg:block absolute inset-0 z-0 flex items-center justify-center overflow-hidden bg-espresso">
        <img
          src={`https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1600&q=80`}
          alt="Model wearing elegant African fashion outfit"
          className="w-full h-full object-cover object-center opacity-80"
          loading="eager"
          decoding="async"
          width={1600}
          height={1000}
        />
        {/* Ivory tint overlay for text legibility */}
        <div className="absolute inset-0 bg-ivory/35 mix-blend-multiply pointer-events-none" />
      </div>

      {/* Mobile hero photography (full-bleed behind text on small screens) */}
      <div className="lg:hidden relative h-[70vh] w-full overflow-hidden bg-espresso">
        <img
          src={`https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=75`}
          alt="Stylish African fashion look"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
          loading="eager"
          decoding="async"
          width={900}
          height={600}
        />
        <div className="absolute inset-0 bg-espresso/40 mix-blend-multiply pointer-events-none" />
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-60"
      >
        <span className="text-[10px] uppercase tracking-widest text-espresso">Scroll</span>
        <div className="w-1 h-2 bg-espresso rounded-full animate-[bounce_2s_infinite]" />
      </motion.div>
    </section>
  );
}
