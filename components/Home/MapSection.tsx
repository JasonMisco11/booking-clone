import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function MapSection() {
  return (
    <section id="location" className="w-full max-w-7xl mx-auto px-4 md:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          OUR <span className="text-[#1b6ab6] italic font-montserrat tracking-normal">LOCATION</span>
        </h2>
        <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
          We are centrally located in Amsterdam. Drop by our office or give us a call to discuss your cleaning needs.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 bg-slate-50 rounded-[2rem] p-4 md:p-8 border border-slate-100 shadow-sm">
        {/* Contact Info Panel */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-2">Contact Details</h3>
          
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <MapPin className="text-[#1b6ab6]" size={20} />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Address</p>
              <p className="text-slate-600 mt-1">Roomtuintjes 18<br/>1093 SN Amsterdam<br/>Netherlands</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <Phone className="text-[#1b6ab6]" size={20} />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Phone</p>
              <a href="tel:+31685123936" className="text-slate-600 mt-1 hover:text-[#1b6ab6] transition-colors block">06 - 85 12 39 36</a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <Mail className="text-[#1b6ab6]" size={20} />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Email</p>
              <a href="mailto:tureservices2021@hotmail.com" className="text-slate-600 mt-1 hover:text-[#1b6ab6] transition-colors break-all">tureservices2021@hotmail.com</a>
            </div>
          </div>
        </div>

        {/* Map iframe */}
        <div className="w-full lg:w-2/3 min-h-[400px] rounded-2xl overflow-hidden bg-slate-200 relative shadow-inner">
          <iframe 
            src="https://www.google.com/maps?q=Roomtuintjes+18,+1093+SN+Amsterdam,+Netherlands&output=embed" 
            className="absolute inset-0 w-full h-full border-0" 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="TCS Cleaning Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
