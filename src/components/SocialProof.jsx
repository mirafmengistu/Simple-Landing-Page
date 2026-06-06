import React from 'react';
import { FiHome, FiGrid, FiDollarSign } from 'react-icons/fi';
import { GoOrganization } from 'react-icons/go';

export default function SocialProof() {
  const states = ['NY', 'LA', 'OH', 'HI', 'CA', 'IN', 'TX', 'AZ', 'MS'];
  const companies = [
    { name: 'INDELIBLE', style: 'tracking-[0.2em] font-light text-[10px]' },
    { name: 'KPMG', style: 'tracking-tighter font-black text-xs border border-slate-400 px-1' },
    { name: 'QUADRA PARTNERS', style: 'tracking-widest font-bold text-[9px]' },
    { name: 'Michael Baker', style: 'tracking-tight font-serif italic text-xs' },
    { name: 'CPUC', style: 'tracking-normal font-sans text-[9px] uppercase' },
    { name: 'NEXTERA ENERGY', style: 'tracking-tight font-extrabold text-[10px]' }
  ];

  const metrics = [
    { id: 1, value: "30", label: "States Powered", icon: <FiHome className="w-4 h-4 text-[#00c853]" /> },
    { id: 2, value: "2,000+", label: "Utility Operators", icon: <FiGrid className="w-4 h-4 text-[#00c853]" /> },
    { id: 3, value: "$25Bn+", label: "In Grants Managed", icon: <FiDollarSign className="w-4 h-4 text-[#00c853]" /> }
  ];

  return (
    <section className="bg-white text-[#11141a] pt-16 pb-20 px-6 md:px-12 border-b border-gray-100">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Main Heading */}
        <div className="text-center">
          <h3 className="text-base md:text-lg font-bold tracking-tight text-slate-800">
            Trusted by Public Sector Leaders and Utility Innovators
          </h3>
        </div>

        {/* Logos Stack Wrapper */}
        <div className="space-y-6 max-w-4xl mx-auto opacity-50 grayscale select-none text-slate-600">
          
          {/* Row 1: State Circular Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-[10px] font-bold">
            {states.map((state) => (
              <div key={state} className="flex items-center space-x-1 border border-slate-300 rounded-full px-2 py-0.5 bg-gray-50 shadow-sm">
                <GoOrganization className="w-3 h-3 text-slate-500" />
                <span>{state}</span>
              </div>
            ))}
          </div>

          {/* Row 2: Corporate Wordmarks */}
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 pt-2 border-t border-gray-100">
            {companies.map((co) => (
              <div key={co.name} className={`${co.style} select-none text-slate-800`}>
                {co.name}
              </div>
            ))}
          </div>

        </div>

        {/* 3-Column Balanced Metrics Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden max-w-4xl mx-auto mt-8">
          {metrics.map((metric) => (
            <div 
              key={metric.id} 
              className="bg-white p-6 flex items-center space-x-4"
            >
              {/* Left Side Icon Container */}
              <div className="w-8 h-8 rounded bg-emerald-50 flex items-center justify-center flex-shrink-0">
                {metric.icon}
              </div>
              
              {/* Right Side Numbers */}
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight text-slate-900 leading-none">
                  {metric.value}
                </span>
                <span className="text-[11px] font-medium text-gray-400 tracking-tight mt-1">
                  {metric.label}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}