"use client";

import { Phone } from "lucide-react";
import { useState, useEffect } from "react";

export default function SaveContact() {
  const [os, setOs] = useState<"ios" | "android" | "other">("other");

  useEffect(() => {
    const userAgent = window.navigator.userAgent || window.navigator.vendor || (window as any).opera;
    if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
      setOs("ios");
    } else if (/android/i.test(userAgent)) {
      setOs("android");
    }
  }, []);

  const handleSave = () => {
    const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:TCS Cleaning\nORG:TCS Cleaning\nTEL;TYPE=WORK,VOICE:+31685123936\nEMAIL;TYPE=WORK:tureservices2021@hotmail.com\nURL:https://www.tcscleaning.nl\nADR;TYPE=WORK,PREF:;;Roomtuintjes 18;Amsterdam;;1093 SN;Netherlands\nEND:VCARD`;
    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "TCS_Cleaning.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 100);

    // Optional alert to guide mobile users immediately after click
    if (os === "ios") {
      alert("After the file downloads, tap it and select 'Create New Contact'.");
    } else if (os === "android") {
      alert("The file will download automatically. Open it to save to your contacts.");
    }
  };

  return (
    <div className="relative group">
      {/* Shifting glowing background blur */}
      <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-blue-500 opacity-40 blur-md transition-all duration-1000 animate-pulse group-hover:opacity-75 group-hover:blur-lg"></div>
      
      <button
        onClick={handleSave}
        className="relative flex items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[14px] font-bold text-slate-800 shadow-lg transition-transform hover:scale-[1.02] active:scale-95 border border-slate-100/50"
      >
        <Phone className="w-4 h-4 text-blue-500" />
        Save Contact
      </button>
    </div>
  );
}
