import React from 'react';

const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 px-8 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <h2 className="font-serif-gloock text-4xl text-on-background mb-4">Happy Tails</h2>
        <div className="w-24 h-1 bg-primary-container mx-auto rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Testimonial 1 */}
        <div className="bg-surface p-8 rounded-xl relative">
          <span className="material-symbols-outlined text-surface-container-highest absolute top-4 right-8 text-6xl opacity-40">format_quote</span>
          <div className="flex gap-1 text-primary mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
          <p className="font-headline italic text-lg text-on-surface mb-6">"The atmosphere here is truly serene. My usually anxious Milo was so calm when I picked him up. The best cut he's ever had!"</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-surface-container-highest overflow-hidden">
              <img alt="Sarah J." className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa8kYF4sgRv9JWhD7cmMxZ5k9h_RnDs-cgMSdG_slt1LONh3fnqiVAE-CTrRVAyZduzpmAmeJ7pFh9hZMAN8lREBhQfEoJi5Nrkv3OKTUQcJtjoByMTcK8ndSyNGDkgOg30lleahIBPhLgKJlfNxFd3rpIGoxMRUe5kEa6IhMOSgLX3zugnEMXoKuRB7GD8_dm5LW6M3s8zBwCFhIv30_HoTYPXwBoSVX0BiB5t4dk4_WEdQQcc3CNYJKExJ1Lejqp62jCtn2M6IwM" />
            </div>
            <div>
              <p className="font-bold text-on-surface">Sarah Jenkins</p>
              <p className="text-xs text-on-surface-variant uppercase tracking-wider">Owner of Milo</p>
            </div>
          </div>
        </div>
        {/* Testimonial 2 */}
        <div className="bg-surface p-8 rounded-xl relative">
          <span className="material-symbols-outlined text-surface-container-highest absolute top-4 right-8 text-6xl opacity-40">format_quote</span>
          <div className="flex gap-1 text-primary mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
          <p className="font-headline italic text-lg text-on-surface mb-6">"Finally a place that treats grooming as an art form. The attention to detail is remarkable. Absolute luxury for pets."</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-surface-container-highest overflow-hidden">
              <img alt="Mark D." className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_4icthzVJPUJ3AoajMPT8YnnB0SOdsXGPwGLhBD7h_nJULmIgd9Nwg499Yg_wSFL70ADkFM5G_Isl4mUjUC_Ja2IetsV6cCL90r9uwhs26lBHF881Rs8J7FMBWCoJcRVXswE9xaz5k2pHoAL6bjmWAkr5tu29VVHidIMUm2AZG5-R9XVBKV_wOIuAooyVrGjY2GAZIvK8C7iOe6nd6bMqlC_iVp_ZeC5A9fRmL7vac6QC1RY4r_Vd1j5Wtyp9lcTMsrCcu0kcMWCT" />
            </div>
            <div>
              <p className="font-bold text-on-surface">Mark Davids</p>
              <p className="text-xs text-on-surface-variant uppercase tracking-wider">Owner of Buster</p>
            </div>
          </div>
        </div>
        {/* Testimonial 3 */}
        <div className="bg-surface p-8 rounded-xl relative">
          <span className="material-symbols-outlined text-surface-container-highest absolute top-4 right-8 text-6xl opacity-40">format_quote</span>
          <div className="flex gap-1 text-primary mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
          <p className="font-headline italic text-lg text-on-surface mb-6">"Professional, clean, and incredibly kind. I wouldn't trust anyone else with my senior dog. They are truly specialists."</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-surface-container-highest overflow-hidden">
              <img alt="Elena R." className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC19_O-gJrCg__kfQyMpewPObrlA-j_-ru47ZbOhjj_2tG5F88XonKMUY5fB4gfrJ3SR-CgtM2giITC2JKeQ9tHLd3h5trVjqXyr0hbtXfQUlGl4EBdYb5cI8W9_JnU66sPS6Y5yYwa_nMChC55q0bRQbqLJnYS25EtuQRhF8ZfxAqC93qV1L7cV97DOWJ764iJyqJ91jY7EjbMKJFKEsYPvlYHasdqhhGVgAD26jdGDO1yXpnOmCuJDVR4vbWSgtyMiZU3h8nKxp2z" />
            </div>
            <div>
              <p className="font-bold text-on-surface">Elena Rodriguez</p>
              <p className="text-xs text-on-surface-variant uppercase tracking-wider">Owner of Luna</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
