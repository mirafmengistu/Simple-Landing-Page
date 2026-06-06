import React from 'react';
import { FiLinkedin, FiTwitter, FiGithub } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-[#0d0f13] text-gray-400 text-xs px-6 md:px-12 pt-16 pb-8 border-t border-gray-900">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 items-start">
        
        {/* Left Column: Brand Info & Newsletter */}
        <div className="md:col-span-2 space-y-6">
          {/* Logo */}
          <div className="flex items-center space-x-2 text-white">
            <div className="relative w-6 h-6 flex items-center justify-center bg-transparent border-2 border-white rounded overflow-hidden">
              <span className="text-[11px] font-black tracking-tighter text-white">R</span>
            </div>
            <span className="text-base font-bold tracking-tight">Ready</span>
          </div>
          
          {/* Address */}
          <div className="text-[11px] text-gray-500 space-y-0.5 font-medium leading-relaxed">
            <p className="font-semibold text-gray-400">READY.NET, INC.</p>
            <p>1717 K St. NW, Ste 900</p>
            <p>Washington, DC 20006</p>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-2 max-w-xs">
            <p className="font-bold text-[10px] uppercase tracking-widest text-gray-400">Newsletter</p>
            <p className="text-gray-500 text-[11px]">Stay up to date with Ready. Join the broadband community.</p>
          </div>

          {/* SOC Compliance Badge Placeholder */}
          <div className="w-12 h-12 rounded-full border-2 border-gray-800 flex items-center justify-center text-[8px] font-black tracking-tighter text-gray-500 text-center p-1 uppercase leading-none select-none">
            AICPA SOC
          </div>
        </div>

        {/* Links Column 1: Products */}
        <div className="space-y-3">
          <h4 className="font-bold text-[11px] text-white uppercase tracking-wider">Products</h4>
          <ul className="space-y-2 text-gray-500 font-medium">
            <li className="hover:text-white cursor-pointer transition">Ready Application</li>
            <li className="hover:text-white cursor-pointer transition">Portal & Processor</li>
            <li className="hover:text-white cursor-pointer transition">Automated Reporting</li>
            <li className="hover:text-white cursor-pointer transition">Compliance (ARC)</li>
            <li className="hover:text-white cursor-pointer transition">Challenge Coordinator</li>
          </ul>
        </div>

        {/* Links Column 2: Company */}
        <div className="space-y-3">
          <h4 className="font-bold text-[11px] text-white uppercase tracking-wider">Company</h4>
          <ul className="space-y-2 text-gray-500 font-medium">
            <li className="hover:text-white cursor-pointer transition">Pricing</li>
            <li className="hover:text-white cursor-pointer transition">Careers</li>
            <li className="hover:text-white cursor-pointer transition">Bug Bounty</li>
            <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
          </ul>
        </div>

        {/* Links Column 3: Resources */}
        <div className="space-y-3">
          <h4 className="font-bold text-[11px] text-white uppercase tracking-wider">Resources</h4>
          <ul className="space-y-2 text-gray-500 font-medium">
            <li className="hover:text-white cursor-pointer transition">Broadband Community</li>
            <li className="hover:text-white cursor-pointer transition">Events</li>
            <li className="hover:text-white cursor-pointer transition">Blog</li>
            <li className="hover:text-white cursor-pointer transition">Resilient Critical Infrastructure</li>
          </ul>
        </div>

      </div>

{/* Bottom Copyright & Socials */}
      <div className="max-w-5xl mx-auto mt-16 pt-6 border-t border-gray-900/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-600 gap-4">
        <p>© 2026 Ready. All rights reserved.</p>
        <div className="flex items-center space-x-4">
          <FiTwitter className="w-4 h-4 hover:text-white cursor-pointer transition" />
          <FiLinkedin className="w-4 h-4 hover:text-white cursor-pointer transition" />
          <FiGithub className="w-4 h-4 hover:text-white cursor-pointer transition" />
        </div>
      </div>
    </footer>
  );
}
