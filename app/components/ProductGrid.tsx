"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import Image from "next/image";
import { products, categoryLabels, type Category } from "@/lib/products";
import { resolveLocalImage } from "@/lib/image-config";
import { availableImages } from "@/lib/image-manifest";
import { whatsappLink } from "@/lib/site";
import PlaceholderImage, { type PlaceholderVariant } from "@/app/components/PlaceholderImage";

type Filter = Category | "all";

const placeholderVariants: Record<Category, PlaceholderVariant> = {
  fabrics: "fabric",
  shoes: "shoes",
  bags: "bags",
};

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "fabrics", label: "Fabrics" },
  { key: "shoes", label: "Shoes" },
  { key: "bags", label: "Bags" },
];

export default function ProductGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = filter === "all" || p.category === filter;
      const matchQ = !q || p.name.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [filter, query]);

  const orderMessage = (p: (typeof products)[number]) =>
    `Hello MS Stocks & Textiles, I'm interested in purchasing ${p.name} listed at ₦${p.price.toLocaleString("en-NG")} (${p.unit}). Please provide more details.`;

  return (
    <section id="shop" className="section bg-white">
      <span id="fabrics" aria-hidden="true" className="block" />
      <span id="shoes" aria-hidden="true" className="block" />
      <span id="bags" aria-hidden="true" className="block" />
      <div className="container">
        <div className="mb-10 lg:mb-12 text-center">
          <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-2">
            The Collection
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-espresso">
            Featured products
          </h2>
          <p className="text-espresso/60 text-sm mt-3 max-w-md mx-auto">
            A selection from our catalogue. Prices are illustrative demonstration
            figures and may not reflect current stock.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2 text-[11px] uppercase tracking-widest font-medium border transition-colors ${
                  filter === f.key
                    ? "bg-espresso text-white border-espresso"
                    : "border-espresso/25 text-espresso/70 hover:border-espresso hover:text-espresso"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <label className="relative block md:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-espresso/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              className="w-full pl-9 pr-9 py-2.5 bg-transparent border-b border-espresso/30 focus:border-espresso outline-none text-sm placeholder:text-espresso/35"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-espresso/40 hover:text-espresso"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </label>
        </div>

        {/* Product grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="group"
              >
                <div className="relative overflow-hidden bg-beige aspect-[4/5] mb-4">
                  {(() => {
                    const resolved = resolveLocalImage(p.image, availableImages);
                    return resolved ? (
                      <Image
                        src={resolved}
                        alt={p.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <PlaceholderImage
                        label={p.name}
                        variant={placeholderVariants[p.category]}
                        fill
                      />
                    );
                  })()}
                  <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/15 transition-colors duration-300 pointer-events-none" />
                  <span className="absolute top-3 left-3 badge bg-white/90 text-espresso border-white/0">
                    {categoryLabels[p.category]}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-lg text-espresso">{p.name}</h3>
                    <p className="text-espresso/50 text-xs uppercase tracking-wider mt-0.5">
                      {p.unit}
                    </p>
                  </div>
                  <p className="text-espresso font-medium whitespace-nowrap text-sm mt-0.5">
                    ₦{p.price.toLocaleString("en-NG")}
                  </p>
                </div>
                <p className="text-espresso/60 text-sm mt-2 line-clamp-2">{p.description}</p>

                <a
                  href={whatsappLink(orderMessage(p))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sm mt-4 w-full border-espresso text-espresso hover:bg-espresso hover:text-white"
                >
                  Order on WhatsApp
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-espresso/60">
            <p className="font-serif text-xl mb-1">No products found</p>
            <p>Try a different search or category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
