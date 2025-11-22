import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-100 rounded-full z-0"></div>
            <div className="relative z-10 h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl bg-gray-200">
                <img
                    src="/images/WhatsApp%20Image%202025-11-21%20at%2018.45.48%20(1).jpeg"
                    alt="Professional steam press machine in operation"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                    }}
                />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-50 rounded-2xl -z-0"></div>
          </div>

          <div>
            <h2 className="text-brand-600 font-semibold tracking-wide uppercase text-sm mb-2">About The LaundryCo</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Redefining Fabric Care with Excellence
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At THE LAUNDRYCO, we understand that your clothes are more than just fabric—they are an investment and an expression of your style. Located in the heart of Riffa, Bukowarah, we bring years of experience to the art of garment care.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We pride ourselves on our ability to handle even the most delicate items. From everyday wear to luxurious furs and intricate textiles, our specialized cleaning processes ensure your garments return to you looking fresh, clean, and revitalized. We combine traditional care methods with modern technology to deliver results that exceed expectations.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-4 border-brand-500 pl-4">
                <p className="text-3xl font-bold text-gray-900">100%</p>
                <p className="text-sm text-gray-500">Quality Guarantee</p>
              </div>
              <div className="border-l-4 border-brand-500 pl-4">
                <p className="text-3xl font-bold text-gray-900">5k+</p>
                <p className="text-sm text-gray-500">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;