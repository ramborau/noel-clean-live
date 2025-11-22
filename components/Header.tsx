import React, { useState, useEffect } from 'react';
import { Menu, X, WashingMachine, Home, Info, Briefcase, Star, MessageSquare, Phone } from 'lucide-react';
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
    { name: 'Home', page: Page.HOME, anchor: 'hero', icon: Home },
    { name: 'About', page: Page.HOME, anchor: 'about', icon: Info },
    { name: 'Services', page: Page.HOME, anchor: 'services', icon: Briefcase },
    { name: 'Why Us', page: Page.HOME, anchor: 'why-us', icon: Star },
    { name: 'Testimonials', page: Page.HOME, anchor: 'testimonials', icon: MessageSquare },
    { name: 'Contact', page: Page.HOME, anchor: 'contact', icon: Phone },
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
      className="fixed w-full z-[60] transition-all duration-300 bg-[#003f60] py-5 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer gap-2" 
            onClick={() => handleNavClick(Page.HOME)}
          >
            <div className="bg-white/20 p-2 rounded-lg text-white shadow-sm">
              <WashingMachine size={24} className="text-white" />
            </div>
            <span className="font-bold text-xl tracking-wider text-white">
              THE LAUNDRYCO
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.page, link.anchor)}
                  className="text-sm font-medium transition-colors text-white hover:text-white/80 flex items-center gap-2"
                >
                  <Icon size={18} className="text-white" />
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md transition-colors text-white hover:bg-white/20"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#003f60] shadow-xl border-t border-white/20 animate-in slide-in-from-top-5 duration-200">
          <div className="flex flex-col px-4 py-6 space-y-4">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.page, link.anchor)}
                  className="text-left text-white hover:text-white/80 font-medium py-2 px-2 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-3"
                >
                  <Icon size={18} className="text-white" />
                  {link.name}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;