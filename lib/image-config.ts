// Central image configuration.
//
// Every photograph on the site is served from the local /public/images folder so
// that the business owner can drop in their own photographs without touching
// application code. Nothing here fetches from an external stock-image provider.

export type ImageFolder = "fabrics" | "shoes" | "bags" | "hero" | "categories" | "about";
export type ProductImageFolder = Extract<ImageFolder, "fabrics" | "shoes" | "bags">;

/** Public URL root for all locally hosted imagery. */
export const IMAGE_ROOT = "/images";

/**
 * Build the public URL for an image stored at
 * public/images/<folder>/<file>.
 */
export function imagePath(folder: ImageFolder, file: string): string {
  return `${IMAGE_ROOT}/${folder}/${file}`;
}

/**
 * Build the public URL for a product photograph.
 * The product's `slug` is the filename without extension.
 */
export function productImagePath(
  category: ProductImageFolder,
  slug: string,
  ext: string = "jpg"
): string {
  return imagePath(category, `${slug}.${ext}`);
}

/**
 * Non-product photographs (hero, category tiles and the About section).
 * Keep these filenames in sync with docs/PRODUCT-IMAGE-GUIDE.md.
 */
export const generalImages = {
  heroDesktop: imagePath("hero", "hero-desktop.jpg"),
  heroMobile: imagePath("hero", "hero-mobile.jpg"),
  categoryFabrics: imagePath("categories", "fabrics.jpg"),
  categoryShoes: imagePath("categories", "shoes.jpg"),
  categoryBags: imagePath("categories", "bags.jpg"),
  aboutPrimary: imagePath("about", "about-primary.jpg"),
  aboutAccent: imagePath("about", "about-accent.jpg"),
} as const;

/**
 * Returns true when the given image exists in public/images (as reported by the
 * build-time manifest in lib/image-manifest.ts). When no manifest is supplied
 * we optimistically try to load the file and fall back to the placeholder if
 * the browser reports an error.
 */
export function isImageAvailable(src: string, available?: readonly string[]): boolean {
  if (!available) return true;
  return available.includes(src);
}

const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "avif"] as const;

/**
 * Resolve the path a photograph was actually saved under. The documented
 * convention is `.jpg`, but an owner who uploads `silk-chiffon-blend.jpeg` or
 * `silk-chiffon-blend.png` still gets a working image.
 *
 * Returns null when no matching file exists in public/images.
 */
export function resolveLocalImage(
  src: string,
  available: readonly string[]
): string | null {
  if (available.includes(src)) return src;

  const base = src.replace(/\.[^./]+$/, "");
  for (const ext of ALLOWED_EXTENSIONS) {
    const candidate = `${base}.${ext}`;
    if (available.includes(candidate)) return candidate;
  }
  return null;
}

