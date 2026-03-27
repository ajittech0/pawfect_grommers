import React from 'react';
import { Link } from 'react-router-dom';
import GooeyButton from './GooeyButton';

const Hero = () => {
  return (
    <section className="relative min-h-[870px] flex items-center overflow-hidden bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="z-10 py-12">
          <h1 className="font-serif-gloock text-6xl md:text-8xl text-on-background mb-6 leading-tight">
            Your Pet's Happy Place
          </h1>
          <p className="font-headline text-xl text-on-surface-variant mb-10 max-w-lg leading-relaxed">
            Experience a new standard of pet care where every tail wag is celebrated. We blend professional expertise with a spa-like serenity for your beloved companions.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <Link to="/booking" className="btn-sparkle">
              Schedule a Visit
            </Link>
            <GooeyButton to="/login">
              Log in
            </GooeyButton>
          </div>
        </div>
        <div className="relative h-full flex justify-end">
          <div className="relative w-full aspect-square md:aspect-auto md:h-[600px] rounded-3xl overflow-hidden shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-700">
            <img 
              alt="Groomer smiling at a happy dog" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeHzOa46UMtiQihtSVZvV0kZMRb11WD_taJ9eskjK6_bA7HwCWiK_2WxNwx8eJd_Mlo9SYxl8Y9zM6wACMCs2WVkbIEaI-0OM3okw4cdlbossqFrFIIzQScZq0Nxq7oUc8YgtrDorbzWzh-lwBUp7uHgdjKs_WkeQG_x3NZM0FtiVTGBuzA1ApEp8QvJw0-yFyNx7q3CtcOsETx09rcL99fOUBcG5OVFx-wwrY9HMFgVPme77HctAU2wMrgaJQbrrNxuBCZM13wpHf"
            />
          </div>
          {/* Decorative Element */}
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary-container/30 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
