/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onScrollTo: (id: string) => void;
  portraitPath: string;
}

export default function Hero({ onScrollTo, portraitPath }: HeroProps) {
  return (
    <section id="hero" className="w-full bg-[#d2e5be] py-12 md:py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      
      {/* Left Text Column */}
      <div className="lg:col-span-7 flex flex-col items-start text-left">
        {/* Slanted Badged Tagline */}
        <div className="inline-block bg-brand-yellow border-4 border-black px-4 py-2 font-display font-extrabold text-xs md:text-sm uppercase tracking-widest -rotate-2 shadow-[3px_3px_0px_0px_#000] mb-6">
          NEED WINNING ADS WITH HIGH ROI?
        </div>
        
        {/* Main Brutalist Heading */}
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-black uppercase leading-[1.05] tracking-tighter mb-6">
          This kinda copy makes <span className="underline decoration-4 decoration-[#eb4444]">$100,000+</span> per month
        </h1>
        
        {/* Subtitle */}
        <p className="font-sans text-base sm:text-lg md:text-xl font-semibold text-black/80 max-w-xl mb-8 leading-relaxed">
          I help you turn your email list & website into cash cows that pay you monthly dividends.
        </p>
        
        {/* Brutalist Button & Guarantee */}
        <div className="w-full sm:w-auto flex flex-col items-start">
          <button
            onClick={() => onScrollTo('pricing')}
            className="w-full sm:w-auto bg-[#eb4444] text-white px-8 py-4 md:px-10 md:py-5 font-display font-bold text-base md:text-xl uppercase tracking-wider border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#000] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            Make My Marketing Profitable
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 stroke-[3]" />
          </button>
          
          <span className="font-display font-semibold text-xxs md:text-xs uppercase tracking-wider text-black/70 mt-4 text-center sm:text-left w-full sm:w-auto">
            Battle-Tested Marketing Strategies. 30-Day 100% Moneyback Guarantee
          </span>
        </div>
      </div>
      
      {/* Right Column - Drew's Image */}
      <div className="lg:col-span-5 flex justify-center lg:justify-end">
        <div className="relative w-full max-w-[400px] aspect-square bg-white border-4 border-black rounded-[32px] shadow-[8px_8px_0px_0px_#000] overflow-hidden">
          <img
            src={portraitPath}
            alt="Drew portrait"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      
    </section>
  );
}
