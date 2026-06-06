import React from 'react';
import { FiTrendingUp, FiMap, FiFileText, FiFlag } from 'react-icons/fi';

export default function FeaturesGrid() {
  const features = [
    {
      id: 1,
      icon: <FiTrendingUp className="w-5 h-5 text-slate-800" />,
      title: "Secure funding faster",
      desc: "Automate application intake, track every dollar, and unlock funds without drowning in paperwork.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: 2,
      icon: <FiMap className="w-5 h-5 text-slate-800" />,
      title: "Spot issues before they spiral",
      desc: "Monitor utility performance in real time. Stay ahead of audits, milestones, and reporting deadlines.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: 3,
      icon: <FiFileText className="w-5 h-5 text-slate-800" />,
      title: "Optimize resources",
      desc: "Use built-in geospatial intelligence to align projects, eliminate overlap, and target funding where it counts.",
      img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: 4,
      icon: <FiFlag className="w-5 h-5 text-slate-800" />,
      title: "Make compliance easy",
      desc: "Generate audit-ready reports, track milestones, and keep every program compliant without last-minute scrambles.",
      img: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=500&auto=format&fit=crop&q=60"
    }
  ];

  return (
    <section className="bg-white text-[#11141a] py-20 px-6 md:px-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto space-y-14">
        
        {/* Section Main Header */}
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            What can you do with the Ready Platform?
          </h2>
        </div>

        {/* 2x2 Clean Grid Framework */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
          {features.map((feat) => (
            <div key={feat.id} className="bg-white p-8 md:p-10 flex flex-col justify-between space-y-6">
              
              {/* Card Metadata / Text */}
              <div className="space-y-3">
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight text-slate-900">{feat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
              </div>

              {/* Light UI Component Placement Layout */}
              <div className="bg-gray-50 rounded-lg p-2 border border-gray-100 mt-4 overflow-hidden h-48">
                <img 
                  src={feat.img} 
                  alt={feat.title} 
                  className="w-full h-full object-cover rounded opacity-90 mix-blend-multiply filter contrast-100 brightness-105"
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}