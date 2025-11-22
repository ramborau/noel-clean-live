import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const features = [
  "Expert Handling of Fur & Delicates",
  "Eco-Friendly Detergents",
  "Express Turnaround Available",
  "Competitive Pricing",
  "Sanitized & Hygienic Processing",
  "Satisfaction Guaranteed"
];

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 bg-brand-900 text-white relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
         </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-brand-300 font-semibold tracking-wide uppercase text-sm mb-2">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              The Gold Standard in Laundry Services
            </h3>
            <p className="text-brand-100 mb-8 text-lg">
              We don't just clean clothes; we preserve them. Our attention to detail and commitment to quality make us the preferred choice in Riffa and Bukowarah.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-400 flex-shrink-0" size={20} />
                  <span className="text-gray-100">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
             <div className="bg-white p-2 rounded-2xl rotate-3 shadow-2xl h-[400px] w-full overflow-hidden bg-gray-200">
               <img
                 src="/images/WhatsApp%20Image%202025-11-21%20at%2018.45.48%20(2).jpeg"
                 alt="Chrome clothing rack with garments in dry-cleaning bags"
                 className="rounded-xl w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                 onError={(e) => {
                   const target = e.target as HTMLImageElement;
                   target.style.display = 'none';
                 }}
               />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;