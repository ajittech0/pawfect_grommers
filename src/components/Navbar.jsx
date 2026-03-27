import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={clsx(
      "fixed top-0 w-full z-50 transition-all duration-500 transform-gpu",
      scrolled 
        ? "bg-surface/80 backdrop-blur-md py-3 border-b border-on-surface/5" 
        : "bg-transparent py-6"
    )}>
      <div className="flex justify-between items-center px-10 max-w-[1400px] mx-auto">
        <Link 
          to="/" 
          className="text-2xl font-serif text-[#0B1528] font-bold tracking-tight flex items-center gap-3 group"
        >
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-xl text-white transform group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-2xl font-bold">pets</span>
          </div>
          <span className="hidden sm:inline italic">Pawfect Groomers</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-12">
          {['Services', 'Gallery', 'About', 'Reviews'].map((link) => (
            <a 
              key={link}
              href={`/#${link.toLowerCase()}`}
              className="text-[#0B1528]/70 font-bold text-xs uppercase tracking-[0.2em] hover:text-primary transition-colors relative group py-2"
            >
              {link}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <Link to="/booking" className="btn-sparkle !px-7 !py-3 font-bold text-xs">
          BOOK NOW
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
