import Image from "next/image";
import { Play } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "COMMERCIAL CLEANING",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "REGULAR CLEANING",
      image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "KITCHEN CLEANING",
      image: "https://images.unsplash.com/photo-1584820927498-cafe4c1eb168?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "OFFICE CLEANING",
      image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=600&auto=format&fit=crop",
    }
  ];

  return (
    <section className="w-full max-w-5xl mx-auto px-4 md:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          TURE <span className="text-[#1b6ab6] italic font-montserrat tracking-normal">CLEANING</span> <br />
          SERVICES
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
        {services.map((service, index) => (
          <div key={index} className="flex flex-col items-center group cursor-pointer">
            <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden mb-6 shadow-md transition-transform group-hover:scale-[1.02]">
              <Image 
                src={service.image} 
                alt={service.title} 
                fill 
                className="object-cover" 
              />
              <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-[#1b6ab6] rounded-full flex items-center justify-center text-white shadow-lg backdrop-blur-sm bg-opacity-90 transition-transform group-hover:scale-110">
                <Play fill="currentColor" size={24} className="ml-1" />
              </div>
            </div>
            <h3 className="font-bold text-lg text-slate-800">{service.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
