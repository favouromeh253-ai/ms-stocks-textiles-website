export type Category = "fabrics" | "shoes" | "bags";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number; // in Nigerian Naira (NGN). Illustrative demo price.
  unit: string;
  image: string;
  alt: string;
  description: string;
}

export const categoryLabels: Record<Category, string> = {
  fabrics: "Fabrics",
  shoes: "Shoes",
  bags: "Bags",
};

export const IMG = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const products: Product[] = [
  // ---- Fabrics (6) ----
  {
    id: "ankara-vivid",
    name: "Vivid Ankara Print",
    category: "fabrics",
    price: 7500,
    unit: "per 6 yards",
    image: IMG("photo-1618354691373-d851c5c3a990", 700),
    alt: "Colourful Ankara print fabric",
    description: "Bold, colourful African wax print, ideal for bespoke outfits and tailoring projects.",
  },
  {
    id: "ankara-traditional",
    name: "Traditional Wax Print",
    category: "fabrics",
    price: 7200,
    unit: "per 6 yards",
    image: IMG("photo-1552374196-c4e7ffc6e126", 700),
    alt: "Traditional wax print fabric",
    description: "Classic wax-print design with vibrant patterns, perfect for designers and tailors.",
  },
  {
    id: "brocade-gold",
    name: "Gold Brocade",
    category: "fabrics",
    price: 14500,
    unit: "per 5 yards",
    image: IMG("photo-1596755094514-f87e34085b2c", 700),
    alt: "Decorative gold brocade fabric",
    description: "Luxurious gold brocade for elegant evening wear and formal occasions.",
  },
  {
    id: "silk-chiffon",
    name: "Silk Chiffon Blend",
    category: "fabrics",
    price: 9800,
    unit: "per 5 yards",
    image: IMG("photo-1583394838336-acd977736f90", 700),
    alt: "Layered silk chiffon fabric",
    description: "Soft, flowing chiffon with a delicate sheen for graceful, feminine silhouettes.",
  },
  {
    id: "lokoja-ankara",
    name: "Vintage Ankara Series",
    category: "fabrics",
    price: 7800,
    unit: "per 6 yards",
    image: IMG("photo-1543163521-1bf539c55dd2", 700),
    alt: "Folded vintage ankara fabrics",
    description: "Retro-inspired ankara patterns stacked in warm earth tones for everyday statement style.",
  },
  {
    id: "dutch-wax",
    name: "Certified Dutch Wax",
    category: "fabrics",
    price: 16500,
    unit: "per 6 yards",
    image: IMG("photo-1595341888016-a392ef81b7de", 700),
    alt: "Royal blue patterned dutch wax fabric",
    description: "High-density dutch wax with crisp prints, a favourite choice for couture.",
  },

  // ---- Shoes (4) ----
  {
    id: "leather-loafers",
    name: "Classic Leather Loafers",
    category: "shoes",
    price: 28500,
    unit: "per pair",
    image: IMG("photo-1584917865442-de89df76afd3", 700),
    alt: "Brown leather loafers",
    description: "Timeless handcrafted leather loafers in a rich warm brown for polished everyday wear.",
  },
  {
    id: "suede-boots",
    name: "Suede Ankle Boots",
    category: "shoes",
    price: 32000,
    unit: "per pair",
    image: IMG("photo-1591047139829-d91aecb6caea", 700),
    alt: "Suede ankle boots",
    description: "Comfortable suede ankle boots with a contemporary profile and durable sole.",
  },
  {
    id: "white-sneakers",
    name: "Minimal White Sneakers",
    category: "shoes",
    price: 19000,
    unit: "per pair",
    image: IMG("photo-1549298916-b41d501d3772", 800),
    alt: "White leather sneakers",
    description: "Clean, versatile white sneakers that pair with everything from denim to dresses.",
  },
  {
    id: "tan-oxfords",
    name: "Tan Leather Oxfords",
    category: "shoes",
    price: 26800,
    unit: "per pair",
    image: IMG("photo-1595777457583-95e059d581b8", 700),
    alt: "Tan leather oxford shoes",
    description: "Refined oxford shoes in supple tan leather, made for formal and smart-casual looks.",
  },

  // ---- Bags (4) ----
  {
    id: "leather-tote",
    name: "Full-Grain Leather Tote",
    category: "bags",
    price: 42000,
    unit: "per bag",
    image: IMG("photo-1595341888016-a392ef81b7de", 700),
    alt: "Full-grain leather handbag",
    description: "Spacious full-grain leather tote with a clean, structured silhouette.",
  },
  {
    id: "crossbody",
    name: "Crossbody Shoulder Bag",
    category: "bags",
    price: 21500,
    unit: "per bag",
    image: IMG("photo-1584917865442-de89df76afd3", 700),
    alt: "Crossbody shoulder bag",
    description: "A practical, stylish crossbody bag for hands-free everyday convenience.",
  },
  {
    id: "satin-clutch",
    name: "Satin Evening Clutch",
    category: "bags",
    price: 16800,
    unit: "per bag",
    image: IMG("photo-1596755094514-f87e34085b2c", 700),
    alt: "Satin evening clutch bag",
    description: "An elegant satin clutch to carry from dusk to dinner.",
  },
  {
    id: "camera-bag",
    name: "Compact Camera Bag",
    category: "bags",
    price: 19800,
    unit: "per bag",
    image: IMG("photo-1584917865442-de89df76afd3", 700),
    alt: "Compact leather camera bag",
    description: "A neat, structured leather camera-style bag with adjustable strap.",
  },
];
