import Nav from "@/components/Nav";
import Hero from "@/components/Home/Hero";
import Stats from "@/components/Home/Stats";
import Services from "@/components/Home/Services";
import Pricing from "@/components/Home/Pricing";
import Footer from "@/components/Home/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans overflow-x-hidden selection:bg-[#134b82] selection:text-white">
      <Nav />
      <main className="flex flex-col items-center">
        <Hero />
        <Stats />
        <Services />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}