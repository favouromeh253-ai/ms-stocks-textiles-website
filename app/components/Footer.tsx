"use client";

import { site } from "@/lib/site";

const links = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#shop" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const categories = [
  { label: "Fabrics", href: "#fabrics" },
  { label: "Shoes", href: "#shoes" },
  { label: "Bags", href: "#bags" },
];

export default function Footer() {
  return (
    <footer className="bg-ivory border-t border-espresso/15">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 mb-12">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl text-espresso mb-2">{site.name}</p>
            <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-3">
              {site.tagline}
            </p>
            <p className="text-espresso/60 text-sm leading-relaxed max-w-xs">
              Carefully selected fabrics, shoes and bags for Nigerian fashion consumers,
              designers and tailors.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-4">
              Navigate
            </p>
            <nav className="space-y-2">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="block text-sm text-espresso/70 hover:text-gold transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Categories */}
          <div>
            <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-4">
              Categories
            </p>
            <nav className="space-y-2">
              {categories.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  className="block text-sm text-espresso/70 hover:text-gold transition-colors"
                >
                  {c.label}
                </a>
              ))}
            </nav>

            <div className="mt-6">
              <p className="text-gold text-[10px] uppercase tracking-widest font-medium mb-3">
                Follow Us
              </p>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-espresso/70 hover:text-gold transition-colors"
              >
                @{site.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-espresso/12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-espresso/45 text-xs">
          <p>&copy; 2026 {site.name}. All rights reserved.</p>
          <p>Prices shown are for demonstration purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
