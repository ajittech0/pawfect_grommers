import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-body antialiased bg-white selection:bg-[#0A1128] selection:text-white">
      <div className="flex flex-col md:flex-row flex-grow">
        
        {/* Left Column */}
        <div className="w-full md:w-1/2 bg-[#0A1128] text-white flex flex-col items-center justify-center relative overflow-hidden py-24 px-8 min-h-[60vh] md:min-h-screen">
          
          {/* Top Left Branding */}
          <div className="absolute top-10 left-10 z-20">
            <Link to="/" className="font-serif-gloock text-2xl text-[#1E50A0] hover:text-[#3277d3] transition-colors cursor-pointer">
              Pawfect Groomers
            </Link>
          </div>

          {/* Background Decorative Text */}
          <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none select-none overflow-hidden">
            <div className="flex flex-col items-center opacity-10 font-serif-gloock rotate-[-5deg] mix-blend-overlay">
              <span className="text-[12rem] md:text-[20rem] tracking-tighter leading-[0.7] -ml-20 blur-[2px]">luxury</span>
              <span className="text-[10rem] md:text-[18rem] tracking-tighter leading-[0.7] ml-32 blur-[4px]">safely</span>
            </div>
          </div>

          {/* Quote Card */}
          <div className="relative z-10 bg-white/10 backdrop-blur-xl rounded border border-white/5 p-10 md:p-14 max-w-lg mx-auto text-center shadow-2xl">
            <p className="font-serif-gloock text-3xl md:text-3xl italic text-[#c3d1db] leading-relaxed mb-10 drop-shadow-lg">
              "Grooming is not just a service, it is an act of love and a ritual of well-being for our most loyal companions."
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-[2px] bg-[#0060ad] opacity-60"></div>
              <p className="font-headline text-xs tracking-[0.2em] font-medium uppercase text-white/70">
                THE SANCTUARY PHILOSOPHY
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full md:w-1/2 flex flex-col p-8 md:p-16 lg:p-24 min-h-[60vh] md:min-h-screen relative bg-white">
          <div className="flex-grow flex flex-col justify-center max-w-md w-full mx-auto md:ml-12 lg:ml-24">
            
            {/* Header */}
            <h1 className="font-serif-gloock text-[3.5rem] md:text-[4rem] text-[#0A1128] mb-4 leading-tight">
              Welcome <span className="italic font-normal text-[#1E50A0]">Back.</span>
            </h1>
            <p className="font-body text-[#4b595f] text-lg mb-14 leading-relaxed pr-8">
              Continue your pet's journey into the sanctuary.
            </p>

            {/* Form */}
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold tracking-[0.15em] text-[#8f9fa9] uppercase mb-3">
                  EMAIL ADDRESS
                </label>
                <input 
                  type="email" 
                  placeholder="name@sanctuary.com"
                  className="w-full bg-[#f8fcfd] border-none text-[#103745] placeholder-[#a9bccc] focus:ring-2 focus:ring-[#0060ad] outline-none transition-all"
                  style={{ padding: '20px 24px', borderRadius: '4px' }}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-xs font-bold tracking-[0.15em] text-[#8f9fa9] uppercase">
                    PASSWORD
                  </label>
                  <a href="#" className="text-[10px] font-extrabold tracking-[0.15em] text-[#0060ad] hover:text-[#0A1128] uppercase transition-colors">
                    FORGOT PASSWORD?
                  </a>
                </div>
                <input 
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-[#f8fcfd] border-none text-[#103745] placeholder-[#a9bccc] focus:ring-2 focus:ring-[#0060ad] outline-none transition-all"
                  style={{ padding: '20px 24px', borderRadius: '4px' }}
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  onClick={() => navigate("/")}
                  className="w-full bg-[#0A1128] text-white py-5 rounded flex items-center justify-center group hover:bg-[#112351] transition-all duration-300 shadow-xl hover:shadow-2xl font-bold tracking-wider text-sm"
                >
                  LOG IN 
                  <span className="ml-3 font-normal group-hover:translate-x-2 transition-transform duration-300">&rarr;</span>
                </button>
              </div>
            </form>

            <div className="relative flex items-center py-10">
              <div className="flex-grow border-t border-gray-100"></div>
              <span className="flex-shrink-0 mx-6 text-[10px] text-[#a9bccc] uppercase tracking-[0.2em] font-semibold">OR</span>
              <div className="flex-grow border-t border-gray-100"></div>
            </div>

            <div className="text-center">
              <p className="text-sm text-[#4b595f] font-medium">
                New to the sanctuary?{' '}
                <Link to="/signup" className="font-bold text-[#0A1128] hover:text-[#0060ad] underline decoration-2 underline-offset-4 transition-colors">
                  Create an Account
                </Link>
              </p>
            </div>
          </div>

          {/* Bottom Left Badge (Right Column) */}
          <div className="mt-24 md:mt-auto pt-8 flex items-center gap-3 text-[#00e5ff] md:absolute md:bottom-12 md:left-12 lg:left-24">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 8.3 8.7 9.8 10.3 10.4C10.7 11.4 11.3 12 12 12C12.7 12 13.3 11.4 13.7 10.4C15.3 9.8 16.5 8.3 16.5 6.5C16.5 4 14.5 2 12 2ZM5.5 8C3.6 8 2 9.6 2 11.5C2 13.1 3 14.5 4.5 15.1C4.7 15.6 5 16 5.5 16C6 16 6.3 15.6 6.5 15.1C8 14.5 9 13.1 9 11.5C9 9.6 7.4 8 5.5 8ZM18.5 8C16.6 8 15 9.6 15 11.5C15 13.1 16 14.5 17.5 15.1C17.7 15.6 18 16 18.5 16C19 16 19.3 15.6 19.5 15.1C21 14.5 22 13.1 22 11.5C22 9.6 20.4 8 18.5 8ZM8.5 17.5C7.1 17.5 6 18.6 6 20V22H11V18C11 17 11 16 9.5 16H8.5V17.5ZM15.5 17.5V16H14.5C13 16 13 17 13 18V22H18V20C18 18.6 16.9 17.5 15.5 17.5Z"/>
            </svg>
            <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#a9bccc] uppercase">
              CURATED EXCELLENCE
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full bg-[#fcfdfe] border-t border-[#f0f4f8] px-8 py-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-[#859ba8] font-bold tracking-[0.15em] uppercase h-auto md:h-20">
        <p className="mb-6 md:mb-0 text-center md:text-left text-[#4b595f]/70">
          © 2024 PAWFECT GROOMERS. EDITORIAL EXCELLENCE IN PET CARE.
        </p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          <a href="#" className="hover:text-[#0060ad] transition-colors">PRIVACY POLICY</a>
          <a href="#" className="hover:text-[#0060ad] transition-colors">TERMS OF SERVICE</a>
          <a href="#" className="hover:text-[#0060ad] transition-colors">CONTACT SUPPORT</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
