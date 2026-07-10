/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface HeaderProps {
  onScrollTo: (id: string) => void;
}

export default function Header({ onScrollTo }: HeaderProps) {
  return (
    <header className="w-full bg-white border-b-4 border-black sticky top-0 z-50 px-4 md:px-8 py-3 flex items-center justify-between">
      {/* Brand logo */}
      <button 
        onClick={() => onScrollTo('hero')}
        className="font-display font-bold text-xl md:text-2xl uppercase tracking-wider text-black flex items-center gap-2 cursor-pointer hover:opacity-85"
      >
        Drew Writes Copy
      </button>

      {/* Navigation links */}
      <nav className="hidden md:flex items-center gap-8 font-display font-semibold text-sm uppercase">
        <button 
          onClick={() => onScrollTo('hero')}
          className="text-black hover:underline cursor-pointer transition-all underline-offset-4"
        >
          Home
        </button>
        <button 
          onClick={() => onScrollTo('about')}
          className="text-black hover:underline cursor-pointer transition-all underline-offset-4"
        >
          About
        </button>
        <button 
          onClick={() => onScrollTo('services')}
          className="text-black hover:underline cursor-pointer transition-all underline-offset-4"
        >
          Services
        </button>
        <button 
          onClick={() => onScrollTo('testimonials')}
          className="text-black hover:underline cursor-pointer transition-all underline-offset-4"
        >
          Testimonials
        </button>
        <button 
          onClick={() => onScrollTo('faq')}
          className="text-black hover:underline cursor-pointer transition-all underline-offset-4"
        >
          FAQ
        </button>
      </nav>

      {/* CTA Button */}
      <div>
        <button
          onClick={() => onScrollTo('contact')}
          className="bg-[#eb4444] text-white px-4 py-2 font-display font-bold text-xs md:text-sm uppercase tracking-wider border-2 md:border-4 border-black shadow-[2px_2px_0px_0px_#000] md:shadow-[3px_3px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
        >
          Work With Me
        </button>
      </div>
    </header>
  );
}
