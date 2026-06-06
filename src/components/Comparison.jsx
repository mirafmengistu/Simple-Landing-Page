import React from 'react';
import { FiXCircle, FiCheckCircle } from 'react-icons/fi';

export default function Comparison() {
  const notReadyPoints = [
    "Disconnected workflows delay every milestone",
    "Key insights get buried in spreadsheets",
    "Repetitive tasks waste valuable time",
    "Human error jeopardizes compliance"
  ];

  const readyPoints = [
    "Unified workflows keep projects on track",
    "Real-time insights highlight what matters",
    "Streamlined processes save time for strategic work",
    "Automated reporting ensures compliance"
  ];

  return (
    <section className="bg-white text-[#11141a] pb-20 px-6 md:px-12">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Two-Column Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          
          {/* Left Column: Not Ready */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold tracking-tight text-gray-400 border-b border-gray-200 pb-3">
              Not Ready
            </h4>
            <ul className="space-y-4">
              {notReadyPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-3 text-sm text-gray-500 font-medium">
                  <FiXCircle className="w-5 h-5 text-gray-300 mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Ready */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold tracking-tight text-slate-900 border-b border-gray-200 pb-3">
              Ready
            </h4>
            <ul className="space-y-4">
              {readyPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-3 text-sm text-slate-800 font-medium">
                  <FiCheckCircle className="w-5 h-5 text-[#00c853] mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Center Accent Button */}
        <div className="flex justify-center pt-6">
          <button className="bg-[#00c853] hover:bg-[#00b24a] text-white text-xs font-semibold px-5 py-2.5 rounded transition shadow-sm">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}