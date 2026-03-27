import React from 'react';
import { Link } from 'react-router-dom';

export const CTA = () => {
  return (
    <section id="services" className="py-24 px-8">
      <div className="max-w-5xl mx-auto bg-primary text-on-primary rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <h2 className="font-serif-gloock text-4xl md:text-6xl mb-8">Ready for a Transformation?</h2>
          <p className="font-headline text-xl mb-12 max-w-2xl mx-auto opacity-90">Give your pet the serene grooming experience they deserve. Limited sessions available for new clients this month.</p>
          <Link to="/booking" className="btn-sparkle">
            Book Your Appointment
          </Link>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dim opacity-50"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-blue-50 w-full py-12 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="font-serif italic text-blue-900 text-xl font-bold">
            Pawfect Groomers
          </div>
          <p className="text-slate-500 text-sm font-medium">© 2024 Pawfect Groomers. The Serene Sanctuary for your pets.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <a className="text-slate-500 text-sm font-medium hover:text-blue-600 transition-colors" href="#">Privacy Policy</a>
          <a className="text-slate-500 text-sm font-medium hover:text-blue-600 transition-colors" href="#">Terms of Service</a>
          <a className="text-slate-500 text-sm font-medium hover:text-blue-600 transition-colors" href="#">Contact Us</a>
          <a className="text-slate-500 text-sm font-medium hover:text-blue-600 transition-colors" href="#">Careers</a>
        </div>
        <div className="flex gap-4">
          <a className="w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300" href="#">
            <span className="material-symbols-outlined text-xl">share</span>
          </a>
          <a className="w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300" href="#">
            <span className="material-symbols-outlined text-xl">location_on</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
