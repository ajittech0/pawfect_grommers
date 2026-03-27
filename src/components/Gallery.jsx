import React from 'react';

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 mb-12 md:mb-0">
            <h2 className="font-serif-gloock text-5xl text-on-background mb-6 leading-tight">A Peek Inside Our Sanctuary</h2>
            <p className="text-on-surface-variant text-lg mb-8 leading-relaxed">Our facility is designed with calming blue hues, acoustic dampening, and open-plan grooming stations to ensure visibility and peace for every visitor.</p>
            <div className="flex items-center gap-4 text-primary font-bold">
              <span>Explore our facility</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden aspect-[4/5] shadow-lg transform translate-y-8">
                <img alt="Clean modern grooming station" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPpCWsYVHFbTLcJkW4W95YKveoqoWEqrefF3g83yM4FkG_KhVsXmDJ9u4ypkaMugx5rbO7qDbwax-lTNLBDNyq4wfOdYcc__jPRL2aAXcV_TNsEhWzJGiWN0uZEcokd27wyTtJBkrGAYN6444gJdkb9Fzg6AWtVzkVqGmTmdizDqTtjge0fyjHcEa1WMVDL6PPx0vAmYSAsPP_LW_AsEg4HZbb5p8LwvFJrNd8h0Hl9t-BMrrhrU9MG6ApHB9KhDndvdueahAxU2H5" />
              </div>
              <div className="rounded-xl overflow-hidden aspect-square shadow-lg">
                <img alt="Comfortable waiting lounge" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbHWfaaMbsaA8ELGdVDrMdJM4b0p_V-ZeH2RrYJkuWiegFaQObnI1q0VVgYFhmAMrX2VLluJu9wCmibilFSpOLO93r-HGceu7HufHF5BFbGGeHoZfWY0CqvhhDRHpnnfzoX8PvT6d-F1K7lCy1iryA_95DCsV28nnrDZrZsW8tMRrcNASGevagwIfpvBPH5eGDd7qW4VimOEYpjgSRaOLpKGMvnQxQHt0SkbKPlEcM8aXN54AHPJHxrAMkE8eNBahNCUgyt5aca4Cm" />
              </div>
            </div>
            <div className="space-y-4 -translate-y-8">
              <div className="rounded-xl overflow-hidden aspect-square shadow-lg">
                <img alt="Groomer caring for a small dog" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU734f1GEKXqaUm1wauUV983-mQmbylTgF96FjJKCLzgaVuUpkQkv8SCIh0y3tutJH2LcKPry9kqkF2hKwKXx_hLpygqS4n6JmLdep3KLYCdbziGrdrQL1VRAixKCPClAeFOsvpsTJZ0qefC8IR9FXQcQrvFQGxlp2eLruPexjFXHxxsVf2SYP68jKyGXB1j7NenQd94lVU1xetHfOVe95aQI4UXX33WRyrZWp9-NjUVZpSaofo-b1b-hMo_7XhzZ7Tk9t6O9kCrGf" />
              </div>
              <div className="rounded-xl overflow-hidden aspect-[4/5] shadow-lg">
                <img alt="Pet treat display" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2MbEdLQ8Do4IaWh3Iv4onexBXSw4eL5SPj0zyzPSf2u_HUpA41WsDTPYl1GZN3h_ga0cOivFtstkJ4hUz75H1giYhRoYu2B4gtxUpaZerOsW3nECzz_EXnl5-g5qzvA3jLEujXXgS7u3bhVpZ1hVHvmhHipzswVICplEb1NR3lyfwugc2U5QDcnTICDVLupCMLAG0esV6FxBTZ1XU5jKWF-vWjf5Y0ufk_oLW2pZSV_A2luralEhzR46z6wmP7bYedEbQ0o8dGMCR" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
