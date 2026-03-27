import React from 'react';

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24 px-8 max-w-7xl mx-auto">
      <div className="mb-16 text-center max-w-2xl mx-auto">
        <h2 className="font-serif-gloock text-4xl text-on-background mb-4">The Sanctuary Standard</h2>
        <p className="text-on-surface-variant font-medium">Beyond grooming, we provide a holistic care environment designed for comfort.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Safety Card */}
        <div className="bg-surface-container-lowest p-10 rounded-xl group hover:shadow-xl transition-shadow duration-500">
          <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
            <span className="material-symbols-outlined text-primary group-hover:text-white" style={{ fontVariationSettings: "'FILL' 1" }}>shield_with_heart</span>
          </div>
          <h3 className="font-headline text-2xl font-bold mb-4">Unmatched Safety</h3>
          <p className="text-on-surface-variant leading-relaxed">Medical-grade sanitization and stress-free handling protocols ensure your pet's physical and emotional security.</p>
        </div>
        {/* Care Card */}
        <div className="bg-surface-container-lowest p-10 rounded-xl group hover:shadow-xl transition-shadow duration-500">
          <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
            <span className="material-symbols-outlined text-primary group-hover:text-white" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
          </div>
          <h3 className="font-headline text-2xl font-bold mb-4">Gentle Care</h3>
          <p className="text-on-surface-variant leading-relaxed">No cages, no rushed schedules. We provide personalized attention using natural, premium organic products.</p>
        </div>
        {/* Expertise Card */}
        <div className="bg-surface-container-lowest p-10 rounded-xl group hover:shadow-xl transition-shadow duration-500">
          <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
            <span className="material-symbols-outlined text-primary group-hover:text-white" style={{ fontVariationSettings: "'FILL' 1" }}>award_star</span>
          </div>
          <h3 className="font-headline text-2xl font-bold mb-4">Expert Stylists</h3>
          <p className="text-on-surface-variant leading-relaxed">Certified master groomers with decades of collective experience in breed-specific styling and skin wellness.</p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
