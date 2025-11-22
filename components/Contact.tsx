import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle, Send } from 'lucide-react';
import PhoneInput from 'react-phone-input-2';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    // Simulate network request
    setTimeout(() => {
      setFormStatus('sent');
    }, 1500);
  };

  // Common input styling
  const inputClasses = "w-full px-4 py-2 bg-white border border-[#e3e3e3] rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all";

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-brand-600 font-semibold tracking-wide uppercase text-sm mb-2">Get In Touch</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Visit Us or Book a Pickup
            </h3>
            <p className="text-gray-600 mb-8">
              Have questions about specific stains or fabrics? Need to schedule a regular pickup? Reach out to us today.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="bg-brand-100 p-3 rounded-full text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Address</h4>
                  <p className="text-gray-600">Riffa / Bukowarah, Block 923, Road 19<br/>Building 23, Flat/Shop 0</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-brand-100 p-3 rounded-full text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Phone</h4>
                  <p className="text-gray-600">+973 1234 5678</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-brand-100 p-3 rounded-full text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email</h4>
                  <p className="text-gray-600">info@thelaundryco.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-brand-100 p-3 rounded-full text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Working Hours</h4>
                  <p className="text-gray-600">Sat - Thu: 8:00 AM - 9:00 PM<br/>Fri: 4:00 PM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl shadow-lg p-8 relative overflow-hidden border border-gray-100">
            {formStatus === 'sent' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-in fade-in duration-500">
                <div className="bg-green-100 p-4 rounded-full text-green-600 mb-6">
                  <CheckCircle size={48} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h4>
                <p className="text-gray-600 mb-8">Thank you for contacting THE LAUNDRYCO. We will get back to you shortly.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="text-brand-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h4 className="text-xl font-bold text-gray-900 mb-6">Send us a Message</h4>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input 
                      required
                      type="text" 
                      className={inputClasses} 
                      placeholder="Your Name" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <PhoneInput
                      country={'bh'}
                      value={phoneNumber}
                      onChange={(phone) => setPhoneNumber(phone)}
                      containerStyle={{ width: '100%' }}
                      inputStyle={{
                        width: '100%',
                        height: '42px',
                        backgroundColor: 'white',
                        border: '1px solid #e3e3e3',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        paddingLeft: '48px',
                      }}
                      buttonStyle={{
                        border: '1px solid #e3e3e3',
                        borderRadius: '0.5rem 0 0 0.5rem',
                        backgroundColor: 'white'
                      }}
                      dropdownStyle={{
                        backgroundColor: 'white',
                        color: '#333',
                        border: '1px solid #e3e3e3',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea 
                      required
                      rows={4} 
                      className={inputClasses} 
                      placeholder="I have a silk dress that needs cleaning..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={formStatus === 'sending'}
                    className="w-full bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-700 transition-all hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {formStatus === 'sending' ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        Send Message <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;