import React from 'react';

const Refund: React.FC = () => {
  window.scrollTo(0,0);
  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Refund & Service Policy</h1>
      <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
        
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">1. Satisfaction Guarantee</h2>
          <p>If you are not completely satisfied with the quality of our cleaning, please contact us within 24 hours of pickup/delivery. We will re-clean the item at no extra charge.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">2. Refund Eligibility</h2>
          <p>Refunds are processed on a case-by-case basis. If a re-cleaning does not resolve the issue, or if there was a billing error, a partial or full refund may be issued to the original payment method.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">3. Cancellations</h2>
          <p>Pickup orders can be cancelled up to 2 hours before the scheduled slot without penalty. Cancellations made within 2 hours may be subject to a trip fee.</p>
        </section>
      </div>
    </div>
  );
};

export default Refund;
