import React from 'react';
import { NavProps, Page } from '../types';
import { WashingMachine, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC<NavProps> = ({ navigate }) => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4 text-white">
              <WashingMachine size={24} />
              <span className="font-bold text-xl tracking-wider">THE LAUNDRYCO</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium laundry and dry cleaning services in Riffa. We treat your clothes with the care they deserve.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => navigate(Page.HOME)} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => { navigate(Page.HOME); setTimeout(()=>document.getElementById('services')?.scrollIntoView(), 100)}} className="hover:text-white transition-colors">Services</button></li>
              <li><button onClick={() => { navigate(Page.HOME); setTimeout(()=>document.getElementById('about')?.scrollIntoView(), 100)}} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => { navigate(Page.HOME); setTimeout(()=>document.getElementById('contact')?.scrollIntoView(), 100)}} className="hover:text-white transition-colors">Contact</button></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => navigate(Page.PRIVACY)} className="hover:text-white transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => navigate(Page.TERMS)} className="hover:text-white transition-colors">Terms & Conditions</button></li>
              <li><button onClick={() => navigate(Page.REFUND)} className="hover:text-white transition-colors">Refund Policy</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Visit Us</h4>
            <address className="not-italic text-sm text-gray-400 leading-relaxed">
              Riffa / Bukowarah, Block 923<br/>
              Road 19, Building 23<br/>
              Flat/Shop 0<br/>
              <br/>
              +973 3424 0115
            </address>
            <div className="flex gap-4 mt-4">
                <a href="#" className="text-gray-400 hover:text-white"><Facebook size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white"><Twitter size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} THE LAUNDRYCO. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0">Designed with care in Riffa</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
