import React from 'react';

export default function PreFooterCTA() {
  return (
    <section className="bg-[#11141a] px-6 md:px-12 py-12">
      <div className="max-w-5xl mx-auto bg-[#1b1f26] border border-gray-800 rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Side Message */}
        <div className="space-y-6 text-center md:text-left max-w-sm">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight">
            Make infrastructure unbreakable.
          </h3>
          <button className="bg-[#00c853] hover:bg-[#00b24a] text-black font-semibold text-xs px-5 py-2.5 rounded transition shadow-sm">
            Get Demo
          </button>
        </div>

        {/* Right Side Metallic Badge Mimic */}
        <div className="border-4 border-gray-600 bg-gradient-to-br from-gray-700 via-gray-900 to-gray-800 text-white p-4 rounded-md shadow-2xl tracking-wider text-center max-w-xs w-full select-none">
          <div className="text-[9px] uppercase font-black tracking-[0.2em] text-gray-400 flex items-center justify-center space-x-1">
            <span>★</span> <span>Made in the USA</span> <span>★</span>
          </div>
          <div className="text-xl font-black tracking-tighter text-gray-100 my-1 font-sans">
            READY.NET
          </div>
          <div className="text-[8px] uppercase font-bold tracking-widest text-emerald-400 pt-1 border-t border-gray-800/60">
            Connect & Protect America ⚡
          </div>
        </div>

      </div>
    </section>
  );
}