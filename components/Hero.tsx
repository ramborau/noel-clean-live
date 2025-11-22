import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookClick, onContactClick }) => {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-start overflow-hidden bg-brand-900">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 bg-brand-900">
        <video
          src="/images/1.mp4"
          poster="/images/Gemini_Generated_Image_mrwqg6mrwqg6mrwq.png"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          onLoadedData={(e) => {
            const video = e.target as HTMLVideoElement;
            video.play().catch(() => {
              // Autoplay was prevented, video will show poster image
            });
          }}
        />
        {/* Overlay - Deep blue gradient to match brand identity and screenshot */}
        <div className="absolute inset-0 bg-brand-900/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-800/75 to-brand-900/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex items-center">
        <div className="relative w-full max-w-3xl">
            {/* Border Frame Effect from Screenshot */}
            <div className="absolute -inset-4 border-2 border-brand-300/50 rounded-xl pointer-events-none hidden sm:block"></div>

            <div className="relative py-8 sm:px-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-[1.1] drop-shadow-lg">
                Premium Laundry & <br/>
                <span className="text-brand-300">Dry Cleaning Services</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-100 mb-8 font-light leading-relaxed drop-shadow-md max-w-2xl">
                Experience the ultimate care for your wardrobe with our state-of-the-art textile preservation.
              </p>

              {/* Badge */}
              <div className="inline-flex items-center gap-3 mb-10 bg-brand-800/80 px-5 py-2.5 rounded-full border border-brand-400/50 backdrop-blur-md">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-400"></span>
                </span>
                <p className="text-sm font-medium text-brand-50">Specialized in Delicate Textiles & Fur Cleaning</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-5">
                <button
                  onClick={onBookClick}
                  className="px-8 py-4 bg-white text-brand-900 font-bold rounded-lg shadow-xl hover:bg-gray-50 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 min-w-[160px]"
                >
                  Book Service <ArrowRight size={20} />
                </button>
                <button
                  onClick={onContactClick}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg shadow-xl hover:bg-white/10 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 min-w-[160px]"
                >
                  Contact Us <Phone size={20} />
                </button>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;