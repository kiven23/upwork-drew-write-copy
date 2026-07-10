/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Coins, Megaphone, Target, ArrowRight } from 'lucide-react';
import { TRUST_REASONS } from '../data';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Coins: Coins,
  Megaphone: Megaphone,
  Target: Target,
};

interface WhyTrustMeProps {
  onScrollTo: (id: string) => void;
}

export default function WhyTrustMe({ onScrollTo }: WhyTrustMeProps) {
  return (
    <section className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Section Heading */}
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-black uppercase mb-16 tracking-tight leading-tight max-w-3xl mx-auto">
          3 reasons why finance creators & fintech companies trust me to write their copy
        </h2>
        
        {/* Stack of Wide Horizontal Cards */}
        <div className="space-y-6 md:space-y-8 mb-16">
          {TRUST_REASONS.map((reason) => {
            const IconComponent = ICON_MAP[reason.iconName] || Coins;
            return (
              <div 
                key={reason.id}
                className="bg-white border-4 border-black rounded-[24px] p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 shadow-[6px_6px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#000] transition-all duration-200"
              >
                {/* Big Circular Icon Box */}
                <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 border-4 border-black shadow-[3px_3px_0px_0px_#000] ${reason.bgColor}`}>
                  <IconComponent className={`w-8 h-8 stroke-[2.5] ${reason.iconColor}`} />
                </div>
                
                {/* Text Content */}
                <div className="flex flex-col">
                  <h3 className="font-display font-extrabold text-lg md:text-xl text-black uppercase mb-2">
                    {reason.title}
                  </h3>
                  <p className="font-sans text-sm md:text-base text-black/85 font-semibold leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* CTA Group */}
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
