import React from 'react';

const Privacy: React.FC = () => {
  window.scrollTo(0,0);
  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
      <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">1. Information We Collect</h2>
          <p>At THE LAUNDRYCO, we collect information that you provide directly to us, such as when you request a service, create an account, or communicate with us. This may include your name, phone number, address, and payment information.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">2. How We Use Your Information</h2>
          <p>We use the information we collect to provide, maintain, and improve our services, to process your transactions, and to communicate with you about your orders.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">3. Data Protection</h2>
          <p>We implement a variety of security measures to maintain the safety of your personal information. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties.</p>
        </section>
        
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">4. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at our Riffa branch.</p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
