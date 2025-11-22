import React from 'react';

const Terms: React.FC = () => {
  window.scrollTo(0,0);
  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms & Conditions</h1>
      <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
        
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">1. Service Agreement</h2>
          <p>By utilizing the services of THE LAUNDRYCO, you agree to the terms outlined herein. We reserve the right to refuse service to anyone for any reason at any time.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">2. Garment Care</h2>
          <p>We exercise the utmost care in cleaning and processing garments entrusted to us. However, we cannot assume responsibility for inherent weaknesses or defects in materials which may result in tears or development of small holes in fabric that are not readily apparent prior to processing.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">3. Loss or Damage</h2>
          <p>In the unlikely event of loss or damage, THE LAUNDRYCO's liability shall not exceed ten (10) times our charge for cleaning that garment regardless of brand or condition.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">4. Unclaimed Items</h2>
          <p>Items not claimed within 90 days of the service completion date may be donated to charity or disposed of at our discretion.</p>
        </section>
      </div>
    </div>
  );
};

export default Terms;
