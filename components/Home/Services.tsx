
import {  } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "COMMERCIAL CLEANING",
      video: "https://res.cloudinary.com/dm2jtckdc/video/upload/v1787565846/13638546_2160_3840_30fps_nfld6l.mp4",
    },
    {
      title: "REGULAR CLEANING",
      video: "https://res.cloudinary.com/dm2jtckdc/video/upload/v1787565833/4440686-hd_1080_1920_25fps_ojf8cv.mp4",
    },
    {
      title: "KITCHEN CLEANING",
      video: "https://res.cloudinary.com/dm2jtckdc/video/upload/v1787565858/6195518-uhd_2160_3840_25fps_tai3ie.mp4",
    },
    {
      title: "OFFICE CLEANING",
      video: "https://res.cloudinary.com/dm2jtckdc/video/upload/v1787565853/6197564-uhd_3840_2160_25fps_ifw2qo.mp4",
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
              <video 
                src={service.video || undefined} 
                autoPlay
                muted
                loop
                playsInline
                className="object-cover w-full h-full" 
              />
              <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
              
            </div>
            <h3 className="font-bold text-lg text-slate-800">{service.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
