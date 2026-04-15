import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import Menu from "@/components/Menu";
import About from "@/components/About";
import Offers from "@/components/Offers";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import OpeningHours from "@/components/OpeningHours";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <Menu />
      <About />
      <Offers />
      <Testimonials />
      <Gallery />
      <Contact />
      <OpeningHours />
      <Footer />
    </main>
  );
}
