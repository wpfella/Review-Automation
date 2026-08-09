import React, { useState, useEffect } from 'react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 transition-all duration-200 bg-[#fffefb] py-3 sm:py-3.5 border-b border-gray-200/60 ${
        isScrolled ? 'shadow-xs bg-[#fffefb]/98 backdrop-blur-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <a href="/" className="flex items-center justify-center focus:outline-none" aria-label="Review Automation Home">
          <img
            src="https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Logos%20%26%20Favicons/review-automation-logo-light-bg.png"
            alt="Review Automation Logo"
            className="h-11 sm:h-13 md:h-14 w-auto object-contain mx-auto"
          />
        </a>
      </div>
    </header>
  );
};


