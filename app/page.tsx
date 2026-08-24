import Nav from "@/components/Nav";
import Hero from "@/components/Home/Hero";
import Stats from "@/components/Home/Stats";
import Services from "@/components/Home/Services";
import MapSection from "@/components/Home/MapSection";
import Footer from "@/components/Home/Footer";
import SaveContact from "@/components/ui/SaveContact";
import { Phone } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans overflow-x-hidden selection:bg-[#134b82] selection:text-white">
      <Nav />
      <main className="flex flex-col items-center">
        <Hero />
        <Stats />
        <Services />
        <MapSection />
      </main>
      <Footer />
      
      {/* Eye-catching Floating Save Contact CTA */}
      <div className="fixed bottom-6 right-6 z-[100] 
      ">
        
        <SaveContact />
        
      </div>
    </div>
  );
}