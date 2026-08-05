import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export default function Nav() {
  return (
    <nav className="flex items-center justify-between py-6 px-4 md:px-12 text-black bg-white sticky top-0 z-50">
      {/* Mobile Logo */}
      <h1 className="lg:hidden text-xl font-extrabold tracking-tight">TURE CLEANING</h1>
      {/* Desktop Logo */}
      <h1 className="hidden lg:block text-3xl font-black tracking-tight uppercase">TURE</h1>
      
      {/* Desktop Links */}
      <div className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-slate-700">
        <Link href="/" className="text-[#134b82]">Home</Link>
        <Link href="#services" className="hover:text-[#134b82] transition-colors">Services</Link>
        <Link href="#pricing" className="hover:text-[#134b82] transition-colors">Pricing</Link>
      </div>

      {/* Mobile Button */}
      <Link href="/contact" className="lg:hidden px-6 py-2.5 bg-[#1b6ab6] hover:bg-[#125a99] transition-colors text-white font-semibold text-sm rounded-full shadow-md">
        CONTACT US
      </Link>
      {/* Desktop Button */}
      <Link href="/contact" className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-[#134b82] hover:bg-[#0c3663] transition-colors text-white font-bold text-sm rounded-full shadow-sm hover:scale-95">
        CONTACT US
        <ArrowUpRight size={16} />
      </Link>
    </nav>
  )
}
