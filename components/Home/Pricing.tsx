import { Check, Home, Building2, Building } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Pricing() {
  const plans = [
    {
      title: "RESIDENTIAL",
      price: "$49",
      icon: Home,
      features: [
        "Monthly Cleaning",
        "2 Cleaning Times Per Day",
        "Full Space Observation"
      ],
      active: false
    },
    {
      title: "APARTMENT",
      price: "$69",
      icon: Building2,
      features: [
        "Monthly Cleaning",
        "2 Cleaning Times Per Day",
        "Full Space Observation"
      ],
      active: false
    },
    {
      title: "COMMERCIAL",
      price: "$79",
      icon: Building,
      features: [
        "Monthly Cleaning",
        "2 Cleaning Times Per Day",
        "Full Space Observation"
      ],
      active: true
    }
  ];

  return (
    <section className="w-full max-w-5xl mx-auto px-4 md:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          BEST <span className="text-[#1b6ab6] italic font-serif tracking-normal">PRICING</span> PLAN
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => {
          const Icon = plan.icon;
          return (
            <div 
              key={index} 
              className={`flex flex-col items-center bg-white rounded-3xl p-8 border ${
                plan.active ? 'border-[#1b6ab6] shadow-xl relative' : 'border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-2 mb-6">
                <Icon className="text-slate-500" size={20} />
                <span className="font-bold text-slate-700 tracking-wide text-sm">{plan.title}</span>
              </div>
              
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-extrabold">{plan.price}</span>
                <span className="text-slate-500 font-medium">/ monthly</span>
              </div>

              <ul className="w-full space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                    <Check className="text-black" size={16} strokeWidth={3} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.active ? "default" : "outline"}
                className={`w-full rounded-full font-bold h-12 mt-auto ${
                  plan.active 
                    ? 'bg-[#1b6ab6] hover:bg-[#155a99] text-white shadow-md' 
                    : 'text-[#1b6ab6] border-[#1b6ab6] hover:bg-blue-50'
                }`}
              >
                CHOOSE PACKAGE
              </Button>
            </div>
          )
        })}
      </div>
      
      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        <div className="w-6 h-2 rounded-full bg-[#1b6ab6]"></div>
        <div className="w-2 h-2 rounded-full bg-slate-300"></div>
        <div className="w-2 h-2 rounded-full bg-slate-300"></div>
      </div>
    </section>
  );
}
