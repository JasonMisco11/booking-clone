import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#f8f9fa] pt-16 pb-8 px-4 md:px-8 mt-12 border-t border-slate-200">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="font-extrabold text-lg mb-4">TURE CLEANING</h3>
          <div className="text-sm text-slate-600 space-y-2 font-medium">
            <p>3251 Maran Street</p>
            <p>+971 (722) 346 7990</p>
            <p className="text-slate-500 mt-4">ture.clean@cleaning.com</p>
          </div>
        </div>
        
        <div>
          <h3 className="font-bold text-lg mb-4">CONTACT</h3>
          <ul className="text-sm text-slate-600 space-y-3 font-medium">
            <li><Link href="/" className="hover:text-[#1b6ab6]">Home</Link></li>
            <li><Link href="/" className="hover:text-[#1b6ab6]">About</Link></li>
            <li><Link href="/" className="hover:text-[#1b6ab6]">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">LINKS</h3>
          <ul className="text-sm text-slate-600 space-y-3 font-medium">
            <li><Link href="/" className="hover:text-[#1b6ab6]">Commercial</Link></li>
            <li><Link href="/" className="hover:text-[#1b6ab6]">Residential</Link></li>
            <li><Link href="/" className="hover:text-[#1b6ab6]">Events</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 font-medium pt-8 border-t border-slate-200">
        <p>© 2024 Ture Cleaning Services</p>
        <p>Advanced</p>
      </div>
    </footer>
  );
}
