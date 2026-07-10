/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FileText, Handshake, Smile } from 'lucide-react';
import { WHY_SUBSCRIPTION_CARDS } from '../data';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  FileText: FileText,
  Handshake: Handshake,
  Smile: Smile,
};

export default function WhySubscription() {
  return (
    <section id="why-subscription" className="w-full bg-white py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Heading */}
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-black uppercase mb-16 tracking-tight">
          Why a copywriting subscription?
        </h2>
        
        {/* Three Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 px-2">
          {WHY_SUBSCRIPTION_CARDS.map((card) => {
            const IconComponent = ICON_MAP[card.iconName] || FileText;
            return (
              <div 
                key={card.id} 
                className="bg-[#d2e5be] border-4 border-black rounded-[24px] p-8 flex flex-col items-center text-center shadow-[6px_6px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#000] transition-all duration-200"
              >
                {/* Icon Box */}
                <div className="w-16 h-16 bg-white border-4 border-black rounded-full flex items-center justify-center mb-6 shadow-[3px_3px_0px_0px_#000]">
                  <IconComponent className="w-8 h-8 text-black stroke-[2.5]" />
                </div>
                
                {/* Title */}
                <h3 className="font-display font-bold text-lg md:text-xl text-black uppercase mb-4 leading-tight">
                  {card.title}
                </h3>
                
                {/* Description */}
                <p className="font-sans text-sm md:text-base text-black/80 leading-relaxed font-semibold">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
