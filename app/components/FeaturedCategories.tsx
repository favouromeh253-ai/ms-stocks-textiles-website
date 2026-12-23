"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { generalImages, resolveLocalImage } from "@/lib/image-config";
import { availableImages } from "@/lib/image-manifest";
import PlaceholderImage from "@/app/components/PlaceholderImage";

const categories = [
  {
    title: "Fabrics",
    href: "#fabrics",
    description: "Ankara, wax prints, brocade and more for designers and everyday style.",
    image: generalImages.categoryFabrics,
    alt: "Folded Ankara fabrics in vivid colours",
  },
  {
    title: "Shoes",
    href: "#shoes",
    description: "Leather loafers, boots and sneakers finished with care.",
    image: generalImages.categoryShoes,
    alt: "Leather shoes arranged for display",
  },
  {
    title: "Bags",
    href: "#bags",
    description: "Totes, clutches and crossbodies for every occasion.",
    image: generalImages.categoryBags,
    alt: "Elegant leather handbag",
  },
];

export default function FeaturedCategories() {
  return (
    <section className="section bg-ivory" id="categories">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10 lg:mb-14"
        >
          <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-2">
            Featured Categories
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-espresso">
            Shop by category
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className="group relative block overflow-hidden bg-beige aspect-[4/5]"
              aria-label={`Explore ${c.title}`}
            >
              {(() => {
                const resolved = resolveLocalImage(c.image, availableImages);
                return resolved ? (
                  <Image
                    src={resolved}
                    alt={c.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <PlaceholderImage
                    label={`${c.title} category`}
                    variant="portrait"
                    fill
                  />
                );
              })()}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6 text-white">
                <h3 className="font-serif text-2xl mb-1">{c.title}</h3>
                <p className="text-sm text-white/80 mb-3 line-clamp-2">{c.description}</p>
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest font-medium text-gold">
                  Explore <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
