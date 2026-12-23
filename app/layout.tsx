import "./globals.css";

// Fonts are loaded via <link> tags in the <head> for offline-safe custom loading.
export const metadata = {
  title: "MS Stocks & Textiles | Premium Fabrics, Shoes & Bags",
  description:
    "MS Stocks & Textiles is a premium Nigerian fashion and textile store offering carefully selected fabrics, stylish shoes and elegant bags. Order directly via WhatsApp.",
  keywords: [
    "MS Stocks & Textiles",
    "Nigerian fabrics",
    "Ankara",
    "textiles",
    "fashion",
    "shoes",
    "bags",
    "tailoring",
    "wholesale fabric",
    "Nigeria",
  ],
  openGraph: {
    title: "MS Stocks & Textiles | Premium Fabrics, Shoes & Bags",
    description:
      "Discover beautiful fabrics, stylish shoes and elegant bags, carefully selected for every occasion.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
