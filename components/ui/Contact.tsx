"use client";
 
import { useState, useEffect, useCallback } from "react";
import { X, MapPin, Mail, Globe, Phone } from "lucide-react";
 

export default function ContactModal() {
  const [open, setOpen] = useState(false);
 
  const close = useCallback(() => setOpen(false), []);
 
  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    // lock body scroll while modal is open
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);
 
  const contact = {
    address: ["Roomtuintjes 18", "1093 SN Amsterdam"],
    email: "tureservices2021@hotmail.com",
    website: "www.tcscleaning.nl",
    websiteHref: "https://www.tcscleaning.nl",
    phone: "06 - 85 12 39 36",
    phoneHref: "tel:+31685123936",
  };
 
  return (
    <>
      {/* Trigger */}
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        <Phone className="h-4 w-4" />
        Contact
      </button>
 
      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          {/* Blurred backdrop */}
          <div
            onClick={close}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
          />
 
          {/* Panel */}
          <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-black/5 animate-[fadeIn_0.15s_ease-out]">
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <X className="h-5 w-5" />
            </button>
 
            <h2
              id="contact-modal-title"
              className="text-lg font-semibold text-slate-900"
            >
              Contact details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Reach out to TCS Cleaning
            </p>
 
            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                <p className="text-sm text-slate-700">
                  {contact.address[0]}
                  <br />
                  {contact.address[1]}
                </p>
              </div>
 
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-blue-500" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm text-slate-700 hover:text-blue-500 hover:underline break-all"
                >
                  {contact.email}
                </a>
              </div>
 
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 shrink-0 text-blue-500" />
                <a
                  href={contact.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-700 hover:text-blue-500 hover:underline"
                >
                  {contact.website}
                </a>
              </div>
 
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-blue-500" />
                <a
                  href={contact.phoneHref}
                  className="text-sm text-slate-700 hover:text-blue-500 hover:underline"
                >
                  {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
 