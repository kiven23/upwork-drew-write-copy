/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

interface FooterCTAProps {
  onScrollTo: (id: string) => void;
}

export default function FooterCTA({ onScrollTo }: FooterCTAProps) {
  const checkItems = [
    '100+ happy clients',
    '$4M+ client revenue generated',
    'Easily start & pause anytime',
    'Make your marketing profitable',
    'Get started right away',
    'Battle tested marketing strategies',
  ];

  return (
    <section className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Title */}
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-black uppercase mb-12 tracking-tight leading-none max-w-2xl mx-auto">
          Want to make your marketing profitable? Let's talk.
        </h2>
        
        {/* checklist list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-12 text-left px-4">
          {checkItems.map((item, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 bg-white border-2 border-black rounded-full py-2.5 px-5 shadow-[3px_3px_0px_0px_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#000] transition-all duration-150 cursor-default select-none"
            >
              <div className="w-5.5 h-5.5 bg-[#22c55e] rounded-full flex items-center justify-center border-2 border-black shrink-0">
                <Check className="w-3.5 h-3.5 text-black stroke-[3.5]" />
              </div>
              <span className="font-sans font-bold text-xs sm:text-sm text-black uppercase tracking-tight">
                {item}
              </span>
            </div>
          ))}
        </div>
        
        {/* Big CTA */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => onScrollTo('pricing')}
            className="w-full sm:w-auto bg-[#eb4444] text-white px-8 py-4 md:px-10 md:py-5 font-display font-bold text-base md:text-xl uppercase tracking-wider border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#000] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            Make My Marketing Profitable
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 stroke-[3]" />
          </button>
          
          <span className="font-display font-semibold text-xxs md:text-xs uppercase tracking-wider text-black/70 mt-4">
            Battle-Tested Marketing Strategies. 30-Day 100% Moneyback Guarantee
          </span>
        </div>
        
      </div>
    </section>
  );
}
