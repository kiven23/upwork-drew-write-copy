/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Eye, Magnet, DollarSign, UserPlus, ArrowRight } from 'lucide-react';
import { CONVERTS_CARDS } from '../data';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Eye: Eye,
  Magnet: Magnet,
  DollarSign: DollarSign,
  UserPlus: UserPlus,
};

interface ConvertsSectionProps {
  onScrollTo: (id: string) => void;
}

export default function ConvertsSection({ onScrollTo }: ConvertsSectionProps) {
  return (
    <section id="services" className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Title */}
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-black uppercase mb-16 tracking-tight">
          Copy That Converts Like Crazy
        </h2>
        
        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 max-w-6xl mx-auto px-2">
          {CONVERTS_CARDS.map((card) => {
            const IconComponent = ICON_MAP[card.iconName] || Eye;
            return (
              <div 
                key={card.id}
                className="bg-white border-4 border-black rounded-[24px] p-6 flex flex-col items-center text-center shadow-[6px_6px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#000] transition-all duration-200"
              >
                {/* Custom Styled Icon Box */}
                <div className="w-14 h-14 bg-brand-yellow border-4 border-black rounded-full flex items-center justify-center mb-5 shadow-[2px_2px_0px_0px_#000]">
                  <IconComponent className="w-7 h-7 text-black stroke-[2.5]" />
                </div>
                
                {/* Title */}
                <h3 className="font-display font-bold text-base md:text-lg text-black uppercase mb-3 leading-tight">
                  {card.title}
                </h3>
                
                {/* Description */}
                <p className="font-sans text-xs sm:text-sm text-black/75 leading-relaxed font-semibold">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
        
        {/* Call to Action Group */}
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
