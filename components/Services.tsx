import React from 'react';
import { Shirt, Sparkles, Truck, Snowflake } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    title: "Premium Washing",
    description: "State-of-the-art washing technology that is tough on stains but gentle on fabrics. We use eco-friendly detergents.",
    icon: <Shirt size={32} className="text-white" />
  },
  {
    title: "Dry Cleaning",
    description: "Professional solvent-based cleaning for garments that cannot be washed with water. Perfect for suits and dresses.",
    icon: <Sparkles size={32} className="text-white" />
  },
  {
    title: "Fur & Delicate Care",
    description: "Specialized handling for furs, leathers, and silks. Our experts ensure preservation of texture and longevity.",
    icon: <Snowflake size={32} className="text-white" />
  },
  {
    title: "Pickup & Delivery",
    description: "Convenience at your doorstep. We collect your laundry and return it fresh and folded.",
    icon: <Truck size={32} className="text-white" />
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-600 font-semibold tracking-wide uppercase text-sm mb-2">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Care for Your Wardrobe
          </h3>
          <p className="text-gray-600">
            From daily laundry to specialty items, we handle it all with precision and care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-brand-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
