'use client'
import Image from "next/image";
import React from "react";
import { Star, StarHalf, ChevronDown, CalendarIcon, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { addDays, format } from "date-fns";
import { ThumbsUp } from "lucide-react";
export default function Hero() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(new Date().getFullYear(), 1, 12)
  );
  const [currentMonth, setCurrentMonth] = React.useState<Date>(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  );

  const renderCalendar = () => (
    <Card className="mx-auto w-fit max-w-[300px] border-none shadow-none bg-transparent">
      <CardContent className="p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          month={currentMonth}
          onMonthChange={setCurrentMonth}
          fixedWeeks
          className="p-0 [--cell-size:--spacing(9.5)]"
        />
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 border-t pt-4 px-0 pb-0">
        {[
          { label: "Today", value: 0 },
          { label: "Tomorrow", value: 1 },
          { label: "In 3 days", value: 3 },
          { label: "In a week", value: 7 },
          { label: "In 2 weeks", value: 14 },
        ].map((preset) => (
          <Button
            key={preset.value}
            variant="outline"
            size="sm"
            className="flex-1 text-xs"
            onClick={() => {
              const newDate = addDays(new Date(), preset.value);
              setDate(newDate);
              setCurrentMonth(
                new Date(newDate.getFullYear(), newDate.getMonth(), 1)
              );
            }}
          >
            {preset.label}
          </Button>
        ))}
      </CardFooter>
    </Card>
  );

  const dateValue = date ? format(date, 'MMM dd, yyyy') : "Select Date";

  const [serviceType, setServiceType] = React.useState("");
  const [time, setTime] = React.useState("");

  const handleBookNow = () => {
    if (!serviceType || !date || !time) {
      alert("Please select a service type, date, and time to continue.");
      return;
    }
    const dateStr = format(date, 'MMM dd, yyyy');
    const text = `Hi, I would like to book a ${serviceType} service on ${dateStr} at ${time}. Please let me know your availability.`;
    const whatsappUrl = `https://wa.me/31685123936?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* Mobile/Tablet Hero */}
      <section className="flex lg:hidden flex-col items-center pt-8 pb-16 px-4 md:px-8 max-w-5xl mx-auto w-full">
        <div className="text-center space-y-4 mb-8">
          <h1 className="font-montserrat text-6xl font-black uppercase">
  PREMIER{" "}
  <span className="italic text-[#155285]">
    CLEANING
  </span>
  <br />
  SOLUTION
</h1>
          
          <div className="flex items-center justify-center gap-3 mt-6 px-">
            
            <span className="font-semibold text-slate-700">Book Now</span>
          </div>
        </div>

        <div className="relative w-full max-w-2xl mb-16">
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/9]">
            <Image src="/hero.png" alt="Cleaning Supplies" fill className="object-contain" priority />
          </div>
          
          <div className="absolute -bottom-6 right-4 sm:right-12 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#1b6ab6] text-white shadow-md">
              <ThumbsUp fill="currentColor"  className="ml-1" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">4.9</span>
                <div className="flex text-[#1b6ab6]">
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                </div>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-1">2,500+ Verified Reviews</p>
            </div>
          </div>
        </div>

        {/* Booking Form Mobile */}
        <div className="w-full max-w-md bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-8 border border-slate-100">
          <h3 className="text-2xl font-bold text-center mb-8">GET OUR SERVICE</h3>
          
          <div className="space-y-4">
            <div className="relative">
              <select 
                value={serviceType} 
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full h-14 appearance-none bg-slate-50 border border-slate-200 rounded-full px-6 text-slate-600 font-medium outline-none focus:border-[#1b6ab6] focus:ring-1 focus:ring-[#1b6ab6] transition-all"
              >
                <option value="" disabled>Service Type</option>
                <option value="Residential Cleaning">Residential Cleaning</option>
                <option value="Commercial Cleaning">Commercial Cleaning</option>
              </select>
              <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
            </div>

            <Popover>
              <PopoverTrigger className="relative w-full h-14 bg-slate-50 border border-slate-200 rounded-full px-6 flex items-center justify-between text-slate-600 font-medium cursor-pointer hover:border-[#1b6ab6] transition-all">
                <span>{dateValue}</span>
                <CalendarIcon className="text-slate-400" size={20} />
              </PopoverTrigger>
              <PopoverContent className="w-auto p-4 bg-white rounded-xl shadow-lg border border-slate-100" align="center">
                {renderCalendar()}
              </PopoverContent>
            </Popover>

            <div className="relative">
              <select 
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full h-14 appearance-none bg-slate-50 border border-slate-200 rounded-full px-6 text-slate-600 font-medium outline-none focus:border-[#1b6ab6] focus:ring-1 focus:ring-[#1b6ab6] transition-all"
              >
                <option value="" disabled>Time</option>
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening">Evening</option>
              </select>
              <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
            </div>

            <Button onClick={handleBookNow} className="w-full h-14 rounded-full bg-[#1b6ab6] hover:bg-[#155a99] text-white font-bold text-lg mt-4 transition-all shadow-md hover:shadow-lg">
              BOOK NOW
            </Button>
          </div>
        </div>
      </section>

      {/* Desktop Hero */}
      <section className="hidden lg:flex flex-col lg:flex-row items-center lg:items-start pt-12 pb-8 px-4 md:px-12 max-w-[1400px] mx-auto w-full gap-8 lg:gap-16">
        
        {/* Left side: Image */}
        <div className="w-full lg:w-[45%] flex justify-center lg:justify-end">
          <div className="relative w-[300px] sm:w-[450px] lg:w-[600px] aspect-square">
            <Image
              src="/hero.png"
              alt="Cleaning Supplies"
              fill
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>

        {/* Right side: Content */}
        <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start pt-8">
          <h1 className="font-montserrat text-center text-5xl md:text-7xl font-black leading-[0.9] uppercase tracking-tight">
  PREMIER{" "}
  <span className="italic text-[#155285]">
    CLEANING
  </span>
  <br />
  SOLUTION
</h1>
          
          {/* Booking Form Desktop style */}
          <div className="w-full max-w-2xl bg-[#f8f9fa] rounded-xl border border-slate-200 p-5 mb-10 flex flex-col sm:flex-row gap-5 shadow-sm">
            <div className="flex flex-col flex-1 gap-4">
              <div>
                <h3 className="text-[17px] font-black text-black tracking-tight mb-1">GET OUR SERVICE</h3>
                <div className="flex text-[#ffc107]">
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor"  size={16} />
                </div>
              </div>
              <Button onClick={handleBookNow} className="w-full h-11 rounded-full bg-[#134b82] hover:bg-[#0c3663] text-white font-bold text-[15px] transition-all shadow-md">
                BOOK NOW
              </Button>
            </div>
            
            <div className="flex flex-col flex-1 gap-3 justify-center">
              <div className="relative">
                <select 
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full h-[42px] appearance-none bg-white border border-slate-200 rounded-md px-4 text-sm text-black font-medium outline-none focus:border-[#134b82] transition-all shadow-sm"
                >
                  <option value="" disabled>Service Type</option>
                  <option value="Residential Cleaning">Residential Cleaning</option>
                  <option value="Commercial Cleaning">Commercial Cleaning</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-black pointer-events-none" size={16} />
              </div>

              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Popover>
                    <PopoverTrigger className="relative w-full h-[42px] bg-white border border-slate-200 rounded-md px-4 flex items-center justify-between text-[13px] text-black font-medium cursor-pointer shadow-sm hover:border-[#134b82] focus:border-[#134b82] transition-all">
                      <span className="truncate mr-2">{dateValue}</span>
                      <CalendarIcon className="text-black shrink-0" size={16} />
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-4 bg-white rounded-xl shadow-lg border border-slate-100" align="end">
                      {renderCalendar()}
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="relative flex-1">
                  <select 
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full h-[42px] appearance-none bg-white border border-slate-200 rounded-md px-4 text-[13px] text-black font-medium outline-none focus:border-[#134b82] transition-all shadow-sm"
                  >
                    <option value="" disabled>Time</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-black pointer-events-none" size={16} />
                </div>
              </div>
            </div>
          </div>

          {/* Small Services Row */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 max-w-2xl">
            {[
              { title: "COMMERCIAL\nCLEANING", video: "https://res.cloudinary.com/dm2jtckdc/video/upload/v1787565833/4440686-hd_1080_1920_25fps_ojf8cv.mp4" },
              { title: "REGULAR\nCLEANING", video: "https://res.cloudinary.com/dm2jtckdc/video/upload/v1787565845/6196272-uhd_2160_3840_25fps_wnrjcj.mp4" },
              { title: "KITCHEN\nCLEANING", video: "https://res.cloudinary.com/dm2jtckdc/video/upload/v1787565848/6196259-uhd_2160_3840_25fps_l9etqi.mp4" }
            ].map((srv, i) => (
              <div key={i} className="flex flex-col items-start group cursor-pointer">
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-2 shadow-sm border border-slate-200">
                  <video 
                    src={srv.video} 
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform" 
                  />
                </div>
                <h4 className="font-bold text-[13px] text-[#134b82] whitespace-pre-line leading-tight">{srv.title}</h4>
              </div>
            ))}

            <div className="flex flex-col justify-center p-4 border border-slate-200 rounded-2xl bg-white shadow-sm cursor-pointer hover:shadow-md transition-all group aspect-square">
              <h4 className="text-3xl font-black text-[#134b82] mb-1">25+</h4>
              <p className="font-bold text-[11px] text-[#134b82] leading-tight mb-3">SERVICES <br/> YOU CAN <br/> EXPLORE</p>
              <ArrowRight className="text-[#134b82] group-hover:translate-x-1 transition-transform" size={18} />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
