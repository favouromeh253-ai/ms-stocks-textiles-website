import Nav from "@/app/components/Nav";
import Hero from "@/app/components/Hero";
import FeaturedCategories from "@/app/components/FeaturedCategories";
import ProductGrid from "@/app/components/ProductGrid";
import About from "@/app/components/About";
import WhyShop from "@/app/components/WhyShop";
import Testimonials from "@/app/components/Testimonials";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import WhatsAppButton from "@/app/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FeaturedCategories />
        <ProductGrid />
        <About />
        <WhyShop />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
