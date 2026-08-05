import { Briefcase, ThumbsUp, UserCheck } from "lucide-react";

export default function Stats() {
  return (
    <section className="hidden lg:block w-full max-w-[1400px] mx-auto px-4 md:px-12 mt-4 mb-16">
      <div className="flex flex-col md:flex-row items-center justify-around gap-8 py-5 px-8 rounded-full border-2 border-[#134b82] bg-white">
        
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#134b82] text-white rounded-full flex items-center justify-center">
            <Briefcase size={22} />
          </div>
          <div className="flex flex-col">
            <h4 className="text-[26px] font-black text-[#134b82] leading-tight">5500+</h4>
            <p className="text-[15px] font-medium text-black">Projects Completed</p>
          </div>
        </div>

        <div className="hidden md:block w-px h-10 bg-slate-300"></div>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#134b82] text-white rounded-full flex items-center justify-center">
            <ThumbsUp size={22} />
          </div>
          <div className="flex flex-col">
            <h4 className="text-[26px] font-black text-[#134b82] leading-tight">99%</h4>
            <p className="text-[15px] font-medium text-black">Satisfied Customer</p>
          </div>
        </div>

        <div className="hidden md:block w-px h-10 bg-slate-300"></div>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#134b82] text-white rounded-full flex items-center justify-center">
            <UserCheck size={22} />
          </div>
          <div className="flex flex-col">
            <h4 className="text-[26px] font-black text-[#134b82] leading-tight">80+</h4>
            <p className="text-[15px] font-medium text-black">Expert cleaner</p>
          </div>
        </div>
        
      </div>
    </section>
  );
}
