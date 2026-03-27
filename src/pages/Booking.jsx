import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PawPrint, Calendar, Check, ChevronDown, ArrowRight, Scissors, Star, Clock, ChevronLeft, ChevronRight, BadgeCheck, MapPin } from 'lucide-react';
import clsx from 'clsx';
import confetti from 'canvas-confetti';

function Booking() {
  const [step, setStep] = useState(1);
  
  React.useEffect(() => {
    if (step === 3) {
      // Create a paw using Path2D (SVG path format for canvas-confetti)
      // - 1 large oval: main pad
      // - 4 small circles above it: toe beans
      const pawPath = 'M 50,60 C 20,60 20,90 50,90 C 80,90 80,60 50,60 Z M 25,40 C 15,40 15,25 25,25 C 35,25 35,40 25,40 Z M 40,20 C 30,20 30,5 40,5 C 50,5 50,20 40,20 Z M 60,20 C 50,20 50,5 60,5 C 70,5 70,20 60,20 Z M 75,40 C 65,40 65,25 75,25 C 85,25 85,40 75,40 Z';
      
      // Register with confetti.shapeFromPath()
      const pawShape = confetti.shapeFromPath({ path: pawPath, matrix: [0.15, 0, 0, 0.15, -7.5, -7.5] });

      // Burst 1 — fires immediately
      confetti({
        particleCount: 120,
        spread: 90,
        startVelocity: 45,
        scalar: 1.2,
        shapes: [pawShape],
        colors: ["#00daf3", "#002366", "#fcd400", "#ffffff", "#0F6E56"],
        origin: { x: 0.5, y: 0.6 },
        gravity: 0.9,
      });

      // Burst 2 — fires 300ms after burst 1
      setTimeout(() => {
        confetti({
          particleCount: 60,
          spread: 140,
          startVelocity: 25,
          scalar: 0.9,
          shapes: [pawShape],
          colors: ["#00daf3", "#fcd400", "#ffffff"],
          origin: { x: 0.5, y: 0.3 },
          gravity: 1.1,
          ticks: 300,
        });
      }, 300);
    }
  }, [step]);

  // Step 1 State
  const [petName, setPetName] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('Adult (1-7 years)');
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');

  // Step 2 State
  const [selectedService, setSelectedService] = useState('atelier');
  const [selectedDate, setSelectedDate] = useState(24);
  const [selectedTime, setSelectedTime] = useState('11:30 AM');

  const days = ['26', '27', '28', '29', '30', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28'];
  const times = ['09:00 AM', '11:30 AM', '02:15 PM', '04:45 PM'];

  return (
    <div className={clsx("min-h-screen bg-[#FDFDFD] flex flex-col font-sans transition-colors duration-500")}>
      {step !== 3 && <Navbar />}
      
      <main className={clsx(
        "flex-grow w-full mx-auto",
        step === 3 ? "pt-20 lg:pt-28 pb-20 px-4 sm:px-8 max-w-[1100px]" : "pt-32 pb-24 px-4 md:px-8 max-w-5xl"
      )}>
        
        {step === 1 ? (
          <>
            {/* Steps Indicator Step 1 */}
            <div className="flex justify-center items-center gap-4 mb-20 text-xs font-bold tracking-widest text-slate-300">
              <div className="flex items-center gap-2 text-cyan-500">
                <PawPrint size={18} />
                <span className="text-[#0B1528]">PET DETAILS</span>
              </div>
              <div className="w-10 h-px bg-slate-200"></div>
              
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>SCHEDULE</span>
              </div>
              <div className="w-10 h-px bg-slate-200"></div>
              
              <div className="flex items-center gap-2 text-slate-300">
                <div className="w-[18px] h-[18px] rounded-full bg-slate-200 flex items-center justify-center text-white">
                  <Check size={12} strokeWidth={4} />
                </div>
                <span>CONFIRM</span>
              </div>
            </div>

            {/* Header Section */}
            <div className="mb-16 max-w-2xl">
              <h1 className="text-5xl md:text-[3.5rem] font-serif text-[#0B1528] mb-6 leading-tight">
                Tell us about your companion.
              </h1>
              <p className="text-[17px] text-slate-500 font-light leading-relaxed">
                Every pet is unique. Share a few details so we can tailor our Atelier experience to their specific needs and temperament.
              </p>
            </div>

            {/* Form Content */}
            <form className="mb-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                
                {/* Pet Name */}
                <div className="flex flex-col border-b border-slate-200 pb-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-slate-500 mb-4 uppercase">
                    Pet Name
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Barnaby"
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    className="w-full bg-transparent border-none outline-none text-xl text-slate-800 placeholder:text-slate-300 font-light"
                  />
                </div>

                {/* Breed */}
                <div className="flex flex-col border-b border-slate-200 pb-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-slate-500 mb-4 uppercase">
                    Breed
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Standard Poodle"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    className="w-full bg-transparent border-none outline-none text-xl text-slate-800 placeholder:text-slate-300 font-light"
                  />
                </div>

                {/* Age */}
                <div className="flex flex-col border-b border-slate-200 pb-2 relative group cursor-pointer">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-slate-500 mb-4 uppercase">
                    Age
                  </label>
                  <select 
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-transparent border-none outline-none text-xl text-slate-800 font-light appearance-none cursor-pointer"
                  >
                    <option value="Puppy (Under 1 year)">Puppy (Under 1 year)</option>
                    <option value="Adult (1-7 years)">Adult (1-7 years)</option>
                    <option value="Senior (7+ years)">Senior (7+ years)</option>
                  </select>
                  <ChevronDown className="absolute right-0 bottom-3 text-slate-400 pointer-events-none" size={20} />
                </div>

                {/* Estimated Weight */}
                <div className="flex flex-col border-b border-slate-200 pb-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-slate-500 mb-4 uppercase">
                    Estimated Weight (kg)
                  </label>
                  <input 
                    type="text" 
                    placeholder="12"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-transparent border-none outline-none text-xl text-slate-800 placeholder:text-slate-300 font-light"
                  />
                </div>
                
                {/* Special Care Notes (Full Width) */}
                <div className="col-span-1 md:col-span-2 flex flex-col border-b border-slate-200 pb-2 mt-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-slate-500 mb-4 uppercase">
                    Special Care Notes
                  </label>
                  <textarea 
                    placeholder="Any allergies, skin sensitivities, or behavioral quirks?"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-transparent border-none outline-none text-xl text-slate-800 placeholder:text-slate-200 font-light resize-none h-10"
                  />
                </div>

              </div>
            </form>

            {/* Feature Image & Continue Button */}
            <div className="relative mb-12">
              <div className="w-full rounded-sm overflow-hidden bg-slate-100 aspect-[16/9] md:aspect-[21/9]">
                <img 
                  src="https://images.unsplash.com/photo-1593134257782-e89567b7718a?q=80&w=1600&auto=format&fit=crop" 
                  alt="Elegant Standard Poodle" 
                  className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>

            <div className="flex justify-end mb-16">
              <button 
                type="button"
                onClick={() => setStep(2)}
                className="btn-sparkle uppercase gap-3"
                aria-label="Continue to next schedule step"
              >
                Continue to Schedule
                <ArrowRight size={18} />
              </button>
            </div>
          </>
        ) : step === 2 ? (
          <div className="animate-in fade-in duration-500">
            {/* Step 2 Header */}
            <div className="text-center mb-12 flex flex-col items-center">
              <h1 className="text-5xl md:text-[3.5rem] font-serif text-[#0B1528] mb-4 leading-tight">
                Reserve an <span className="italic font-light">Experience</span>
              </h1>
              <p className="text-[16px] text-slate-500 font-light leading-relaxed max-w-md mx-auto">
                Tailored grooming sessions in our serene sanctuary, designed
                for your pet's ultimate comfort.
              </p>
            </div>

            {/* Steps Indicator Step 2 */}
            <div className="flex justify-center items-center gap-4 mb-20 text-xs font-bold tracking-widest text-slate-300">
              <div 
                className="flex items-center gap-2 cursor-pointer hover:text-slate-500 transition-colors"
                onClick={() => setStep(1)}
              >
                <div className="w-[18px] h-[18px] rounded-full border border-slate-300 flex items-center justify-center text-slate-400">
                  <Check size={10} strokeWidth={3} />
                </div>
                <span>PET DETAILS</span>
              </div>
              <div className="w-10 h-px bg-slate-200"></div>
              
              <div className="flex items-center gap-2 pb-1 border-b-2 border-cyan-400 text-[#0B1528]">
                <Calendar size={18} />
                <span>SCHEDULE</span>
              </div>
              <div className="w-10 h-px bg-slate-200"></div>
              
              <div className="flex items-center gap-2 text-slate-300">
                <div className="w-[18px] h-[18px] rounded-full bg-slate-100 flex items-center justify-center">
                  <Check size={10} strokeWidth={4} />
                </div>
                <span>CONFIRM</span>
              </div>
            </div>

            {/* Schedule Section Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 mb-16">
              
              {/* Left Column: Choose Service */}
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-[3px] h-6 bg-cyan-400 rounded-full"></div>
                  <h2 className="text-[22px] font-serif text-[#0B1528]">1. Choose Service</h2>
                </div>

                <div className="flex flex-col gap-6">
                  {/* Essential Grooming Card */}
                  <div 
                    onClick={() => setSelectedService('essential')}
                    className={clsx(
                      "cursor-pointer p-8 rounded-xl transition-all duration-300 relative border",
                      selectedService === 'essential' 
                        ? "bg-[#0B1528] text-white border-[#0B1528] shadow-[0_10px_40px_rgba(11,21,40,0.15)]" 
                        : "bg-white text-[#0B1528] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border-transparent hover:border-slate-100 hover:shadow-lg"
                    )}
                  >
                    <Scissors size={24} className={clsx("mb-4", selectedService === 'essential' ? "text-cyan-400" : "text-cyan-500")} />
                    <h3 className="text-xl font-serif mb-3">Essential Grooming</h3>
                    <p className={clsx(
                      "text-[15px] font-light leading-relaxed mb-8", 
                      selectedService === 'essential' ? "text-slate-300" : "text-slate-500"
                    )}>
                      The cornerstone of pet hygiene. Includes bath, brush, and precision nail trimming.
                    </p>
                    <div className="flex items-center justify-between font-bold text-[13px] tracking-wider">
                      <span className="text-xl font-serif">$65<span className="text-sm font-sans">+</span></span>
                      {selectedService === 'essential' ? (
                        <div className="flex items-center gap-2 text-cyan-400">
                          <span className="uppercase text-[10px]">SELECTED</span>
                          <div className="bg-cyan-400 text-[#0B1528] rounded-full w-[18px] h-[18px] flex items-center justify-center">
                            <Check size={12} strokeWidth={4} />
                          </div>
                        </div>
                      ) : (
                        <span className="text-[#0B1528] opacity-50 text-[10px] uppercase">SELECT SERVICE</span>
                      )}
                    </div>
                  </div>

                  {/* Atelier Signature Card */}
                  <div 
                    onClick={() => setSelectedService('atelier')}
                    className={clsx(
                      "cursor-pointer p-8 rounded-xl transition-all duration-300 relative border",
                      selectedService === 'atelier' 
                        ? "bg-[#0B1528] text-white border-[#0B1528] shadow-[0_10px_40px_rgba(11,21,40,0.15)]" 
                        : "bg-white text-[#0B1528] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border-transparent hover:border-slate-100 hover:shadow-lg"
                    )}
                  >
                    <div className={clsx("w-8 h-8 rounded-full mb-4 flex items-center justify-center", selectedService === 'atelier' ? "bg-cyan-400" : "bg-cyan-500")}>
                      <Star size={14} className={selectedService === 'atelier' ? "text-[#0B1528] fill-[#0B1528]" : "text-white fill-white"} />
                    </div>
                    <h3 className="text-xl font-serif mb-3">Atelier Signature</h3>
                    <p className={clsx(
                      "text-[15px] font-light leading-relaxed mb-8", 
                      selectedService === 'atelier' ? "text-slate-300" : "text-slate-500"
                    )}>
                      Full styling, aromatic spa bath, deep conditioning, and paw massage.
                    </p>
                    <div className="flex items-center justify-between font-bold text-[13px] tracking-wider">
                      <span className="text-xl font-serif">$110<span className="text-sm font-sans">+</span></span>
                      {selectedService === 'atelier' ? (
                        <div className="flex items-center gap-2 text-cyan-400">
                          <span className="uppercase text-[10px]">SELECTED</span>
                          <div className="bg-cyan-400 text-[#0B1528] rounded-full w-[18px] h-[18px] flex items-center justify-center">
                            <Check size={12} strokeWidth={4} />
                          </div>
                        </div>
                      ) : (
                        <span className="text-[#0B1528] opacity-50 text-[10px] uppercase">SELECT SERVICE</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Date and Slots */}
              <div>
                <div className="flex flex-col gap-10">
                  
                  {/* Preferred Date */}
                  <div>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-[3px] h-6 bg-cyan-400 rounded-full"></div>
                      <h2 className="text-[22px] font-serif text-[#0B1528]">2. Preferred Date</h2>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-50">
                      <div className="flex items-center justify-center gap-10 mb-8 text-[#0B1528]">
                        <ChevronLeft size={16} className="cursor-pointer text-slate-400 hover:text-slate-800" />
                        <span className="font-serif text-[17px] tracking-wide">October 2024</span>
                        <ChevronRight size={16} className="cursor-pointer text-[#0B1528]" />
                      </div>
                      
                      <div className="grid grid-cols-7 gap-y-4 gap-x-2 text-center text-sm px-2">
                        <div className="text-[9px] font-bold tracking-[0.2em] text-slate-300 mb-3">MON</div>
                        <div className="text-[9px] font-bold tracking-[0.2em] text-slate-300 mb-3">TUE</div>
                        <div className="text-[9px] font-bold tracking-[0.2em] text-slate-300 mb-3">WED</div>
                        <div className="text-[9px] font-bold tracking-[0.2em] text-slate-300 mb-3">THU</div>
                        <div className="text-[9px] font-bold tracking-[0.2em] text-slate-300 mb-3">FRI</div>
                        <div className="text-[9px] font-bold tracking-[0.2em] text-slate-300 mb-3">SAT</div>
                        <div className="text-[9px] font-bold tracking-[0.2em] text-slate-300 mb-3">SUN</div>

                        {days.map((day, i) => {
                          const isGrey = i < 1 || parseInt(day) > 31; // Adjusted for demo visual logic
                          const isSelected = parseInt(day) === selectedDate && !isGrey;
                          return (
                            <div key={i} className="flex justify-center items-center h-8">
                              <div 
                                onClick={() => !isGrey && setSelectedDate(parseInt(day))}
                                className={clsx(
                                  "w-8 h-8 flex items-center justify-center rounded-[4px] text-[13px] transition-colors",
                                  isGrey ? "text-slate-300" : "text-[#0B1528] cursor-pointer hover:bg-slate-100",
                                  isSelected && "bg-[#0B1528] text-white font-medium hover:bg-[#0B1528]"
                                )}
                              >
                                {day}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Available Slots */}
                  <div>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-[3px] h-6 bg-cyan-400 rounded-full"></div>
                      <h2 className="text-[22px] font-serif text-[#0B1528]">Available Slots</h2>
                    </div>

                    <div className="flex flex-col gap-3">
                      {times.map((time) => (
                        <div 
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={clsx(
                            "flex items-center justify-between px-6 py-[18px] rounded-lg border transition-all duration-300 cursor-pointer overflow-hidden",
                            selectedTime === time 
                              ? "border-cyan-300 bg-[#EEF8FA]" 
                              : "border-slate-100 bg-white hover:border-slate-200"
                          )}
                        >
                          <span className={clsx(
                            "text-sm font-medium tracking-wide",
                            selectedTime === time ? "text-[#0B1528]" : "text-slate-600 font-normal"
                          )}>
                            {time}
                          </span>
                          {selectedTime === time ? (
                            <div className="bg-cyan-400 text-white rounded-full w-[22px] h-[22px] flex items-center justify-center shadow-sm">
                              <Check size={14} strokeWidth={3} />
                            </div>
                          ) : (
                            <div className="text-slate-400 bg-slate-50 rounded-full w-[22px] h-[22px] flex items-center justify-center">
                              <Clock size={12} strokeWidth={2.5} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Booking Summary Floating Bar - Yellow Border Box */}
            <div className="bg-white border-2 border-[#FFE853] rounded-[16px] p-8 md:px-10 flex flex-col md:flex-row items-center md:items-start justify-between shadow-[0_8px_40px_rgba(255,200,0,0.08)] gap-6">
              <div className="w-full md:w-auto text-center md:text-left">
                <div className="text-[9px] font-bold tracking-[0.2em] text-[#D4A017] mb-3">BOOKING SUMMARY</div>
                <h3 className="text-2xl font-serif text-[#0B1528] mb-1">
                  {selectedService === 'essential' ? 'Essential Grooming Package' : 'Atelier Signature Package'}
                </h3>
                <p className="text-slate-500 font-light text-[15px]">
                  Thursday, Oct {selectedDate} • {selectedTime}
                </p>
              </div>
              
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 w-full md:w-auto justify-between md:justify-end">
                <div className="text-center md:text-right flex-shrink-0">
                  <div className="text-[32px] font-serif text-[#0B1528] leading-none mb-2">
                    ${selectedService === 'essential' ? '65.00' : '110.00'}
                  </div>
                  <div className="text-[8px] font-bold tracking-[0.15em] text-slate-400 uppercase">
                    Payment due at boutique
                  </div>
                </div>
                
                <button 
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-shimmer-effect min-w-[300px] uppercase group"
                >
                  <span className="shimmer-text">Confirm Appointment</span>
                  <span className="shimmer-layer"></span>
                  <ArrowRight size={16} className="ml-3 relative z-20 text-[#0B1528]/50 group-hover:text-[#0B1528] transition-colors" />
                </button>
              </div>
            </div>
            
          </div>
        ) : (
          <div className="animate-in fade-in zoom-in duration-700 w-full flex flex-col items-center justify-center">
            
            <div className="grid grid-cols-1 lg:grid-cols-[45%_1fr] gap-16 lg:gap-20 w-full items-center">
              
              {/* Left Column: Image and Overlay */}
              <div className="relative w-full max-w-[380px] mx-auto lg:max-w-[420px] lg:mr-auto lg:-ml-4 z-10">
                <div className="w-full aspect-[4/5] rounded-[16px] overflow-hidden shadow-2xl relative">
                  <img 
                    src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1200&auto=format&fit=crop" 
                    alt="Relaxing dog" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                {/* Dark Blue Overlay Box */}
                <div className="absolute -bottom-8 -right-8 bg-[#0B1528] text-white p-7 sm:p-9 rounded-[16px] w-[200px] sm:w-[240px] shadow-[0_20px_40px_rgba(11,21,40,0.3)] flex flex-col gap-4 z-20">
                  <div className="bg-cyan-400 w-11 h-11 flex items-center justify-center text-[#0B1528] rounded-[10px] transform hover:scale-105 transition-transform">
                     <BadgeCheck size={28} strokeWidth={2.5} />
                  </div>
                  <h4 className="text-[26px] font-serif leading-[1.15] mt-1">Handcrafted<br/>Care.</h4>
                </div>
              </div>

              {/* Right Column: Text and Card */}
              <div className="flex flex-col gap-10 mt-16 lg:mt-0 lg:pl-[5%]">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-[2px] bg-[#D4A017]"></div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-[#D4A017] uppercase">Booking Secured</span>
                  </div>
                  <h1 className="text-[3.5rem] lg:text-[5rem] font-serif text-[#0B1528] leading-[0.95] tracking-tight">
                    Your Sanctuary<br/>
                    Session is<br/>
                    Confirmed
                  </h1>
                </div>

                {/* Info Card */}
                <div className="bg-white rounded-[24px] p-8 lg:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.04)] border border-slate-50 flex flex-col gap-10 w-full max-w-[500px]">
                  <div className="grid grid-cols-2 gap-y-10 gap-x-6">
                    <div>
                      <div className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase mb-3">Client</div>
                      <div className="text-lg font-medium text-[#0B1528] whitespace-nowrap overflow-hidden text-ellipsis">
                        {petName || 'Oliver the Poodle'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase mb-3">Master Service</div>
                      <div className="text-lg font-medium text-[#0B1528] leading-tight">
                        {selectedService === 'essential' ? 'Essential Grooming' : 'Atelier Signature Package'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase mb-3">Appointment Date</div>
                      <div className="text-lg font-medium text-[#0B1528]">
                        {`October ${selectedDate}, 2024`}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase mb-3">Session Time</div>
                      <div className="text-lg font-medium text-[#0B1528]">{selectedTime}</div>
                    </div>
                  </div>
                  
                  <div className="pt-8 border-t border-slate-100">
                     <div className="bg-[#F8F9FA] rounded-[16px] p-5 flex items-center gap-5">
                       <div className="bg-cyan-400 text-white rounded-full p-[6px] shadow-sm shrink-0">
                         <MapPin className="text-white" size={16} strokeWidth={3} />
                       </div>
                       <div>
                         <div className="text-[13px] font-bold text-[#0B1528] tracking-wide mb-1">Pawfect Groomers Downtown Atelier</div>
                         <div className="text-xs text-slate-500 font-light">122 Luxury Row, Suite 400</div>
                       </div>
                     </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-8 mt-4 pl-1">
                  <button className="w-full sm:w-auto bg-[#FFD600] hover:bg-[#F0C900] text-[#0B1528] px-8 py-[18px] rounded-lg font-bold text-sm tracking-wide flex items-center justify-center gap-3 transition-colors shadow-sm">
                    <Calendar size={18} strokeWidth={2.5} />
                    Add to Calendar
                  </button>
                  
                  <Link to="/" className="text-[#0B1528] font-bold text-sm tracking-wide flex items-center justify-center gap-[10px] hover:opacity-70 transition-opacity">
                    Return to Home
                    <ArrowRight size={16} strokeWidth={2.5} />
                  </Link>
                </div>
              </div>
            
            </div>

            {/* Bottom Dots and Logo */}
            <div className="mt-32 pb-8 flex flex-col items-center gap-6">
              <div className="flex items-center gap-[14px]">
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <div className="w-9 h-9 rounded-full bg-cyan-400 flex items-center justify-center shadow-md text-[#0B1528]">
                  <PawPrint size={16} fill="currentColor" strokeWidth={1} />
                </div>
              </div>
              <div className="text-4xl sm:text-[2.75rem] font-serif text-slate-300 italic opacity-60 tracking-wide font-light">
                Pawfect Groomers
              </div>
            </div>

          </div>
        )}

      </main>
      
      {step !== 3 && <Footer />}
    </div>
  );
}

export default Booking;
