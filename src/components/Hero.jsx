
import React from 'react';

export default function Hero() {
  return (
    <section className="bg-[#11141a] text-white pt-16 pb-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Text and Form */}
        <div className="space-y-6 max-w-xl">
          <p className="text-xs font-bold tracking-widest text-gray-400 uppercase">
            Utility Intelligence Platform™
          </p>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            Get Ready for <br />
            the Road Ahead.
          </h1>
          
          <p className="text-gray-400 text-base md:text-lg">
            Deliver critical infrastructure communities can count on.
          </p>
          
          {/* Email Subscription Form - Single Unified Bar */}
<form onSubmit={(e) => e.preventDefault()} className="flex items-center max-w-md bg-[#1b1f26] border border-gray-700 rounded-md p-1 focus-within:border-gray-500 transition">
  <input 
    type="email" 
    placeholder="Your Work Email" 
    className="bg-transparent pl-4 pr-2 py-2.5 text-sm focus:outline-none text-white placeholder-gray-500 flex-grow"
  />
  <button 
    type="submit" 
    className="bg-gradient-to-b from-gray-600 to-gray-700 text-white text-xs font-semibold px-5 py-2.5 rounded hover:from-gray-500 hover:to-gray-600 transition shadow-sm whitespace-nowrap"
  >
    Get Demo
  </button>
</form>
        </div>

        {/* Right Side: Abstract Hex Dashboard Grid using Unsplash images */}
        <div className="relative w-full aspect-square max-w-[500px] lg:max-w-none mx-auto flex items-center justify-center">
          
          {/* Central Profile Node */}
          <div className="relative z-10 w-24 h-24 rounded-full bg-[#1b1f26] border border-gray-700 flex items-center justify-center p-1 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
              alt="Central User" 
              className="w-full h-full object-cover rounded-full filter grayscale contrast-125"
            />
          </div>

          {/* Surrounding Dashboard Cards (Positioned absolutely around the center to mimic the figma layout) */}
          
          {/* Top Center: Mission Control / Charts */}
          <div className="absolute top-4 w-44 bg-[#1b1f26] border border-gray-800 p-2 rounded-lg shadow-xl text-[10px] space-y-1 transform -translate-y-2">
            <div className="flex justify-between text-gray-400 font-medium">
              <span>Mission Control</span>
              <span className="text-[#00c853]">85%</span>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&auto=format&fit=crop&q=60" 
              alt="Data Chart" 
              className="w-full h-12 object-cover rounded opacity-80 filter hue-rotate-[90deg]" 
            />
          </div>

          {/* Top Left: Proof of Postings */}
          <div className="absolute top-1/4 left-0 w-36 bg-[#1b1f26] border border-gray-800 p-2 rounded-lg shadow-xl text-[10px] space-y-1">
            <span className="text-gray-400 block font-medium">Proof of Postings</span>
            <img 
              src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300&auto=format&fit=crop&q=60" 
              alt="Network Map" 
              className="w-full h-16 object-cover rounded opacity-60" 
            />
          </div>

          {/* Top Right: Reimbursements */}
          <div className="absolute top-1/4 right-0 w-40 bg-[#1b1f26] border border-gray-800 p-2 rounded-lg shadow-xl text-[10px] space-y-1">


<span className="text-gray-400 block font-medium">Reimbursements</span>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="w-[70%] h-full bg-[#00c853]"></div>
            </div>
            <div className="flex justify-between text-gray-500 text-[8px]">
              <span>Allocated</span>
              <span className="text-white">$4,820.00</span>
            </div>
          </div>

          {/* Bottom Left: Reporting */}
          <div className="absolute bottom-1/4 left-2 w-36 bg-[#1b1f26] border border-gray-800 p-2 rounded-lg shadow-xl text-[10px] space-y-1">
            <div className="flex justify-between text-gray-400">
              <span>Reporting</span>
              <span className="bg-emerald-950 text-[#00c853] px-1 rounded">Active</span>
            </div>
            <div className="space-y-1 pt-1">
              <div className="h-1.5 bg-gray-700 rounded w-full"></div>
              <div className="h-1.5 bg-gray-700 rounded w-5/6"></div>
            </div>
          </div>

          {/* Bottom Right: Agreement Types */}
          <div className="absolute bottom-1/4 right-2 w-36 bg-[#1b1f26] border border-gray-800 p-2 rounded-lg shadow-xl text-[10px] space-y-1">
            <span className="text-gray-400 block font-medium">Agreements</span>
            <img 
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&auto=format&fit=crop&q=60" 
              alt="Contract signing" 
              className="w-full h-12 object-cover rounded opacity-70 filter grayscale" 
            />
          </div>

          {/* Bottom Center: Milestones */}
          <div className="absolute bottom-4 w-40 bg-[#1b1f26] border border-gray-800 p-2 rounded-lg shadow-xl text-[10px] space-y-1 transform translate-y-2">
            <span className="text-gray-400 block font-medium">Milestones</span>
            <div className="space-y-1">
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-gray-500">Phase 1</span>
                <span className="text-[#00c853]">Done</span>
              </div>
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-gray-500">Phase 2</span>
                <span className="text-yellow-500">In Progress</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
