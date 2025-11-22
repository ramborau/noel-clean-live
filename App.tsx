import React, { useState } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

// Pages
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Refund from './pages/Refund';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  const navigate = (page: Page) => {
    setCurrentPage(page);
  };

  const renderContent = () => {
    switch (currentPage) {
      case Page.HOME:
        return (
          <main>
            <Hero 
              onBookClick={() => {
                const element = document.getElementById('contact');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              onContactClick={() => {
                const element = document.getElementById('contact');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <About />
            <Services />
            <WhyUs />
            <Testimonials />
            <Contact />
          </main>
        );
      case Page.PRIVACY:
        return <Privacy />;
      case Page.TERMS:
        return <Terms />;
      case Page.REFUND:
        return <Refund />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-white">
      <Header currentPage={currentPage} navigate={navigate} />
      
      <div className="flex-grow">
        {renderContent()}
      </div>

      <Footer currentPage={currentPage} navigate={navigate} />
    </div>
  );
};

export default App;