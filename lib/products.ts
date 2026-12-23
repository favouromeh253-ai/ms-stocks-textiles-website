import { productImagePath, type ProductImageFolder } from "@/lib/image-config";

export type Category = "fabrics" | "shoes" | "bags";

export interface Product {
  id: string;
  /**
   * Filename (without extension) of the product's photograph inside
   * public/images/<category>/. The owner only needs to add a file with this
   * name — no code changes required. See docs/PRODUCT-IMAGE-GUIDE.md.
   */
  slug: string;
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

/** Build a product entry from its metadata, deriving the local image path. */
function product(
  data: Omit<Product, "image"> & { imageExt?: string }
): Product {
  const { imageExt = "jpg", ...rest } = data;
  return {
    ...rest,
    image: productImagePath(rest.category as ProductImageFolder, rest.slug, imageExt),
  };
}

export const products: Product[] = [
  // ---- Fabrics (6) ----
  product({
    id: "ankara-vivid",
    slug: "ankara-vivid-print",
    name: "Vivid Ankara Print",
    category: "fabrics",
    price: 7500,
    unit: "per 6 yards",
    alt: "Colourful Ankara print fabric",
    description: "Bold, colourful African wax print, ideal for bespoke outfits and tailoring projects.",
  }),
  product({
    id: "ankara-traditional",
    slug: "traditional-wax-print",
    name: "Traditional Wax Print",
    category: "fabrics",
    price: 7200,
    unit: "per 6 yards",
    alt: "Traditional wax print fabric",
    description: "Classic wax-print design with vibrant patterns, perfect for designers and tailors.",
  }),
  product({
    id: "brocade-gold",
    slug: "gold-brocade",
    name: "Gold Brocade",
    category: "fabrics",
    price: 14500,
    unit: "per 5 yards",
    alt: "Decorative gold brocade fabric",
    description: "Luxurious gold brocade for elegant evening wear and formal occasions.",
  }),
  product({
    id: "silk-chiffon",
    slug: "silk-chiffon-blend",
    name: "Silk Chiffon Blend",
    category: "fabrics",
    price: 9800,
    unit: "per 5 yards",
    alt: "Layered silk chiffon fabric",
    description: "Soft, flowing chiffon with a delicate sheen for graceful, feminine silhouettes.",
  }),
  product({
    id: "lokoja-ankara",
    slug: "vintage-ankara-series",
    name: "Vintage Ankara Series",
    category: "fabrics",
    price: 7800,
    unit: "per 6 yards",
    alt: "Folded vintage ankara fabrics",
    description: "Retro-inspired ankara patterns stacked in warm earth tones for everyday statement style.",
  }),
  product({
    id: "dutch-wax",
    slug: "certified-dutch-wax",
    name: "Certified Dutch Wax",
    category: "fabrics",
    price: 16500,
    unit: "per 6 yards",
    alt: "Royal blue patterned dutch wax fabric",
    description: "High-density dutch wax with crisp prints, a favourite choice for couture.",
  }),

  // ---- Shoes (4) ----
  product({
    id: "leather-loafers",
    slug: "classic-leather-loafers",
    name: "Classic Leather Loafers",
    category: "shoes",
    price: 28500,
    unit: "per pair",
    alt: "Brown leather loafers",
    description: "Timeless handcrafted leather loafers in a rich warm brown for polished everyday wear.",
  }),
  product({
    id: "suede-boots",
    slug: "suede-ankle-boots",
    name: "Suede Ankle Boots",
    category: "shoes",
    price: 32000,
    unit: "per pair",
    alt: "Suede ankle boots",
    description: "Comfortable suede ankle boots with a contemporary profile and durable sole.",
  }),
  product({
    id: "white-sneakers",
    slug: "minimal-white-sneakers",
    name: "Minimal White Sneakers",
    category: "shoes",
    price: 19000,
    unit: "per pair",
    alt: "White leather sneakers",
    description: "Clean, versatile white sneakers that pair with everything from denim to dresses.",
  }),
  product({
    id: "tan-oxfords",
    slug: "tan-leather-oxfords",
    name: "Tan Leather Oxfords",
    category: "shoes",
    price: 26800,
    unit: "per pair",
    alt: "Tan leather oxford shoes",
    description: "Refined oxford shoes in supple tan leather, made for formal and smart-casual looks.",
  }),

  // ---- Bags (4) ----
  product({
    id: "leather-tote",
    slug: "full-grain-leather-tote",
    name: "Full-Grain Leather Tote",
    category: "bags",
    price: 42000,
    unit: "per bag",
    alt: "Full-grain leather handbag",
    description: "Spacious full-grain leather tote with a clean, structured silhouette.",
  }),
  product({
    id: "crossbody",
    slug: "crossbody-shoulder-bag",
    name: "Crossbody Shoulder Bag",
    category: "bags",
    price: 21500,
    unit: "per bag",
    alt: "Crossbody shoulder bag",
    description: "A practical, stylish crossbody bag for hands-free everyday convenience.",
  }),
  product({
    id: "satin-clutch",
    slug: "satin-evening-clutch",
    name: "Satin Evening Clutch",
    category: "bags",
    price: 16800,
    unit: "per bag",
    alt: "Satin evening clutch bag",
    description: "An elegant satin clutch to carry from dusk to dinner.",
  }),
  product({
    id: "camera-bag",
    slug: "compact-camera-bag",
    name: "Compact Camera Bag",
    category: "bags",
    price: 19800,
    unit: "per bag",
    alt: "Compact leather camera bag",
    description: "A neat, structured leather camera-style bag with adjustable strap.",
  }),
];
// (Removed duplicated legacy catalogue definition — see the single exported
// `products` array above.)

