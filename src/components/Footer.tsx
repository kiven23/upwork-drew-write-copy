/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  onScrollTo: (id: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t-4 border-black py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
        
        {/* Left Side: Brand Logo & Copyright */}
        <div className="md:col-span-4 flex flex-col items-start text-left">
          <button 
            onClick={() => onScrollTo('hero')}
            className="font-display font-extrabold text-2xl uppercase tracking-wider text-black mb-4 cursor-pointer hover:opacity-85"
          >
            Drew Writes Copy
          </button>
          <p className="font-sans font-bold text-xs text-black/60 leading-relaxed">
            Helping fintech startups, finance creators, and brands capture their audience through conversion-focused copywriting.
          </p>
          <span className="font-mono text-[10px] text-black/40 mt-6 block">
            © {currentYear} Drew Writes Copy. All rights reserved.
          </span>
        </div>
        
        {/* Middle Columns: Nav Lists */}
        <div className="md:col-span-5 grid grid-cols-3 gap-6 text-left">
          
          {/* Company */}
          <div className="flex flex-col space-y-2">
            <h4 className="font-display font-black text-xs uppercase tracking-wider text-black">
              Company
            </h4>
            <div className="flex flex-col space-y-1 text-xs md:text-sm font-semibold text-black/70">
              <button onClick={() => onScrollTo('hero')} className="hover:underline text-left cursor-pointer">Home</button>
              <button onClick={() => onScrollTo('about')} className="hover:underline text-left cursor-pointer">About</button>
              <button onClick={() => onScrollTo('services')} className="hover:underline text-left cursor-pointer">Services</button>
              <button onClick={() => onScrollTo('contact')} className="hover:underline text-left cursor-pointer">Contact Us</button>
            </div>
          </div>
          
          {/* Resources */}
          <div className="flex flex-col space-y-2">
            <h4 className="font-display font-black text-xs uppercase tracking-wider text-black">
              Resources
            </h4>
            <div className="flex flex-col space-y-1 text-xs md:text-sm font-semibold text-black/70">
              <button className="hover:underline text-left cursor-pointer hover:text-emerald-700 transition-colors">Blog</button>
            </div>
          </div>
          
          {/* Disclosures */}
          <div className="flex flex-col space-y-2">
            <h4 className="font-display font-black text-xs uppercase tracking-wider text-black">
              Disclosures
            </h4>
            <div className="flex flex-col space-y-1 text-xs md:text-sm font-semibold text-black/70">
              <button className="hover:underline text-left cursor-pointer">Terms of Use</button>
              <button className="hover:underline text-left cursor-pointer">Privacy Policy</button>
            </div>
          </div>

        </div>
        
        {/* Right Side: Social handles with neat circle borders */}
        <div className="md:col-span-3 flex flex-col items-center md:items-end">
          <h4 className="font-display font-black text-xs uppercase tracking-wider text-black mb-4">
            Connect With Drew
          </h4>
          
          {/* Social Icons row */}
          <div className="flex items-center gap-3">
            <a 
              href="#" 
              aria-label="Twitter link"
              className="w-10 h-10 bg-white border-2 border-black rounded-full flex items-center justify-center hover:bg-[#d2e5be] shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all"
            >
              <Twitter className="w-4.5 h-4.5 text-black stroke-[2.5]" />
            </a>
            
            <a 
              href="#" 
              aria-label="Instagram link"
              className="w-10 h-10 bg-white border-2 border-black rounded-full flex items-center justify-center hover:bg-[#d2e5be] shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all"
            >
              <Instagram className="w-4.5 h-4.5 text-black stroke-[2.5]" />
            </a>
            
            <a 
              href="#" 
              aria-label="LinkedIn link"
              className="w-10 h-10 bg-white border-2 border-black rounded-full flex items-center justify-center hover:bg-[#d2e5be] shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all"
            >
              <Linkedin className="w-4.5 h-4.5 text-black stroke-[2.5]" />
            </a>
            
            <a 
              href="#" 
              aria-label="Email link"
              className="w-10 h-10 bg-white border-2 border-black rounded-full flex items-center justify-center hover:bg-[#d2e5be] shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all"
            >
              <Mail className="w-4.5 h-4.5 text-black stroke-[2.5]" />
            </a>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
