import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#11141a] text-white px-6 py-4 md:px-12 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Styled R Logo */}
        <div className="flex items-center space-x-2 cursor-pointer group">
          <div className="relative w-7 h-7 flex items-center justify-center bg-transparent border-2 border-white rounded-md overflow-hidden">
            <span className="text-sm font-black tracking-tighter text-white select-none pr-[1px]">R</span>
            <div className="absolute top-0 left-0 w-1.5 h-1.5 bg-[#11141a] rotate-45 transform -translate-x-1 -translate-y-1"></div>
          </div>
          <span className="text-xl font-bold tracking-tight">Ready</span>
        </div>

        {/* Right Side Stack: Nav Links + CTA Buttons shifted together */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          
          {/* Navigation Links grouped tightly on the right */}
          <div className="flex items-center space-x-6 text-gray-300 mr-2">
            <div className="flex items-center space-x-1 hover:text-white cursor-pointer transition">
              <span>Products</span>
              <svg className="w-3 h-3 pt-0.5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            <div className="hover:text-white cursor-pointer transition">Pricing</div>
            
            <div className="flex items-center space-x-1 hover:text-white cursor-pointer transition">
              <span>Resources</span>
              <svg className="w-3 h-3 pt-0.5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <button className="text-gray-300 hover:text-white px-2 py-1 transition">
              Sign in
            </button>
            <button className="bg-[#00c853] hover:bg-[#00b24a] text-black font-semibold px-4 py-2 rounded-md transition shadow-sm">
              Get Demo
            </button>
          </div>

        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-gray-800 space-y-3 flex flex-col text-sm text-gray-300">
          <div className="py-2 hover:text-white cursor-pointer">Products</div>
          <div className="py-2 hover:text-white cursor-pointer">Pricing</div>
          <div className="py-2 hover:text-white cursor-pointer">Resources</div>
          <hr className="border-gray-800 my-2" />
          <button className="text-left py-2 text-gray-300 hover:text-white">Sign in</button>
          <button className="bg-[#00c853] text-black font-semibold text-center py-2.5 rounded-md w-full">
            Get Demo
          </button>
        </div>
      )}
    </nav>
  );
}