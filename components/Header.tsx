import React, { useState, useEffect } from 'react';
import { Menu, X, WashingMachine } from 'lucide-react';
import { Page, NavProps } from '../types';

const Header: React.FC<NavProps> = ({ currentPage, navigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', page: Page.HOME, anchor: 'hero' },
    { name: 'About', page: Page.HOME, anchor: 'about' },
    { name: 'Services', page: Page.HOME, anchor: 'services' },
    { name: 'Why Us', page: Page.HOME, anchor: 'why-us' },
    { name: 'Testimonials', page: Page.HOME, anchor: 'testimonials' },
    { name: 'Contact', page: Page.HOME, anchor: 'contact' },
  ];

  const handleNavClick = (page: Page, anchor?: string) => {
    navigate(page);
    setIsOpen(false);
    if (page === Page.HOME && anchor) {
      // Small timeout to allow page render if coming from another page
      setTimeout(() => {
        const element = document.getElementById(anchor);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (page === Page.HOME) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed w-full z-[60] transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer gap-2" 
            onClick={() => handleNavClick(Page.HOME)}
          >
            <div className="bg-brand-600 p-2 rounded-lg text-white shadow-sm">
              <WashingMachine size={24} />
            </div>
            <span className={`font-bold text-xl tracking-wider ${isScrolled ? 'text-gray-900' : 'text-gray-900 md:text-white md:text-shadow-sm'}`}>
              THE LAUNDRYCO
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.page, link.anchor)}
                className={`text-sm font-medium transition-colors hover:text-brand-400 ${
                  isScrolled ? 'text-gray-700 hover:text-brand-600' : 'text-gray-100 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-gray-800 hover:bg-white/20'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 animate-in slide-in-from-top-5 duration-200">
          <div className="flex flex-col px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.page, link.anchor)}
                className="text-left text-gray-700 hover:text-brand-600 font-medium py-2 px-2 hover:bg-gray-50 rounded-lg transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;