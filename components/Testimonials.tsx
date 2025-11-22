import React from 'react';
import { Star } from 'lucide-react';
import { TestimonialItem } from '../types';

const testimonials: TestimonialItem[] = [
  {
    name: "Sarah Al-Mansoor",
    role: "Regular Customer",
    content: "The only place I trust with my winter furs. They came back looking brand new and smelling fresh. Highly recommended!",
    rating: 5
  },
  {
    name: "James Wilson",
    role: "Business Professional",
    content: "Excellent dry cleaning service for my suits. Quick turnaround and the pickup service is a lifesaver for my busy schedule.",
    rating: 5
  },
  {
    name: "Fatima Khalil",
    role: "Local Resident",
    content: "Very affordable prices for the quality they provide. The staff is polite and they really know how to handle delicate fabrics.",
    rating: 4
  },
  {
    name: "Omar Ahmed",
    role: "Customer",
    content: "Best laundry in Riffa. I had a tough stain on a silk shirt that others couldn't remove. THE LAUNDRYCO fixed it completely.",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-600 font-semibold tracking-wide uppercase text-sm mb-2">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Our Customers Say
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, starIndex) => (
                  <Star 
                    key={starIndex} 
                    size={16} 
                    fill={starIndex < t.rating ? "currentColor" : "none"} 
                    stroke="currentColor"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic text-sm">"{t.content}"</p>
              <div className="mt-auto">
                <p className="font-bold text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
