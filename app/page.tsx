import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Collection from "@/components/Collection";
import Gallery from "@/components/Gallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import InstagramSection from "@/components/InstagramSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingPetals from "@/components/FloatingPetals";

export default function Home() {
  return (
    <main className="relative">
      {/* Floating petals layer — sits above content but is non-interactive */}
      <FloatingPetals count={18} />

      <Navbar />
      <Hero />
      <About />
      <Collection />
      <Gallery />
      <WhyChooseUs />
      <Testimonials />
      <InstagramSection />
      <Contact />
      <Footer />
    </main>
  );
}
