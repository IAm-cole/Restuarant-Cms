import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import OrderCTA from "@/components/OrderCTA";
import Location from "@/components/Location";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Menu />
      <OrderCTA />
      <Testimonials />
      <Gallery />
      <Location />
      <Footer />
    </main>
  );
}
