import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-body antialiased bg-white selection:bg-[#0A1128] selection:text-white">
      
      {/* Left Column (Form Area) */}
      <div className="w-full md:w-[45%] lg:w-[40%] flex flex-col justify-between p-8 md:p-16 min-h-[60vh] md:min-h-screen relative z-10 bg-white shadow-[10px_0_30px_rgba(0,0,0,0.05)]">
        
        {/* Top Branding */}
        <div>
          <Link to="/" className="font-serif-gloock text-xl text-[#0A1128] hover:text-[#0060ad] transition-colors cursor-pointer">
            Pawfect Groomers
          </Link>
        </div>

        {/* Central Form Content */}
        <div className="flex-grow flex flex-col justify-center max-w-sm xl:max-w-md w-full pt-16 pb-8 mx-auto xl:ml-8">
          <h1 className="font-serif-gloock text-[3rem] md:text-[3.5rem] text-[#0A1128] mb-4 leading-tight">
            Join the Sanctuary.
          </h1>
          <p className="font-body text-[#4b595f] text-base mb-10 leading-relaxed">
            Enter the world of bespoke pet care and editorial grooming excellence.
          </p>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate("/"); }}>
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold tracking-[0.1em] text-[#8f9fa9] mb-1">
                Full Name
              </label>
              <input 
                type="text" 
                placeholder="Alexander Sterling"
                className="w-full bg-transparent border-b border-gray-200 text-[#103745] placeholder-[#c4d4df] focus:border-[#0A1128] focus:ring-0 outline-none transition-colors px-0 py-3 font-medium"
              />
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold tracking-[0.1em] text-[#8f9fa9] mb-1">
                Email Address
              </label>
              <input 
                type="email" 
                placeholder="alexander@editorial.com"
                className="w-full bg-transparent border-b border-gray-200 text-[#103745] placeholder-[#c4d4df] focus:border-[#0A1128] focus:ring-0 outline-none transition-colors px-0 py-3 font-medium"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold tracking-[0.1em] text-[#8f9fa9] mb-1">
                Password
              </label>
              <input 
                type="password"
                placeholder="••••••••••••"
                className="w-full bg-transparent border-b border-gray-200 text-[#103745] placeholder-[#c4d4df] focus:border-[#0A1128] focus:ring-0 outline-none transition-colors px-0 py-3 font-medium tracking-[0.2em]"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button type="submit" className="w-full bg-transparent border border-[#0A1128] text-[#0A1128] py-4 flex items-center justify-between px-6 group hover:bg-[#0A1128] hover:text-white transition-all duration-300 font-bold tracking-[0.15em] text-xs uppercase">
                <span>CREATE ACCOUNT</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M5 12h14m-7-7l7 7-7 7" />
                </svg>
              </button>
            </div>
          </form>

          {/* Login Link */}
          <div className="mt-8">
            <p className="text-sm text-[#4b595f] font-medium">
              Already a member?{' '}
              <Link to="/login" className="font-bold text-[#0A1128] hover:text-[#0060ad] underline decoration-2 underline-offset-4 transition-colors">
                Log In
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-8 w-full">
          <p className="text-[10px] text-[#859ba8] font-semibold tracking-[0.05em] uppercase">
            © 2024 Pawfect Groomers • Editorial Excellence in Pet Care.
          </p>
        </div>
      </div>

      {/* Right Column (Editorial Image Area) */}
      <div className="w-full md:w-[55%] lg:w-[60%] relative flex flex-col justify-end bg-black min-h-[50vh] md:min-h-screen">
        <img 
          src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
          alt="Luxury Dog Portrait" 
          className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-[#0A1128]/40 to-transparent"></div>
        
        {/* Editorial Content Overlay */}
        <div className="relative z-10 p-8 md:p-16 lg:p-24 text-white">
          <div className="mb-6 text-yellow-300 drop-shadow-md">
            <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l2.4 7.4h7.6l-6.1 4.5 2.3 7.1-6.2-4.6-6.2 4.6 2.3-7.1-6.1-4.5h7.6L12 2z"/>
            </svg> 
          </div>
          <p className="font-serif-gloock text-2xl md:text-4xl lg:text-[2.75rem] font-medium text-[#f4faff] leading-[1.2] mb-8 max-w-xl pr-4">
            "The standard of grooming here isn't just a service; it's a transformation of spirit."
          </p>
          <div className="flex items-center gap-4">
            <div className="w-8 h-[1px] bg-white/50"></div>
            <p className="font-body text-xs md:text-sm tracking-[0.2em] font-bold uppercase text-white/90">
              Boutique Journal
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Signup;
