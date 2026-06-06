import React from 'react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { GoGlobe } from 'react-icons/go';

export default function Testimonial() {
  return (
    <section className="bg-white text-[#11141a] py-16 px-6 md:px-12 border-b border-gray-100 relative">
      <div className="max-w-4xl mx-auto text-center space-y-6 relative px-10 md:px-16">
        
        {/* Floating Left Arrow */}
        <button className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition">
          <FiArrowLeft className="w-4 h-4" />
        </button>

        {/* Floating Right Arrow */}
        <button className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition">
          <FiArrowRight className="w-4 h-4" />
        </button>

        {/* Center Quote Marks */}
        <div className="text-[#00c853] text-4xl font-serif leading-none select-none">
          “
        </div>

        {/* Testimonial Core Copy Text */}
        <p className="text-base md:text-lg lg:text-xl font-medium tracking-tight text-slate-800 leading-relaxed max-w-2xl mx-auto">
          ConnectLA is dedicated to transforming Louisiana's digital landscape, one connection at a time. The Ready.net team and the Ready Platform have been an invaluable partner in bridging the digital divide in our state with innovation and determination.
        </p>

        {/* Divider Dash Accent */}
        <div className="w-6 h-[2px] bg-gray-200 mx-auto my-4"></div>

        {/* Organization Branding / Author Metadata */}
        <div className="flex flex-col items-center space-y-1">
          <div className="flex items-center space-x-1.5 text-gray-600 font-bold text-xs tracking-wide">
            <GoGlobe className="w-4 h-4 text-sky-600 opacity-80" />
            <span>ConnectLA</span>
          </div>
          
          <div className="text-[11px] font-medium text-gray-400">
            <span className="font-semibold text-gray-600">Thomas Tyler</span>, Deputy Director, ConnectLA
          </div>
        </div>

      </div>
    </section>
  );
}