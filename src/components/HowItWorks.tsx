/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Users, Layers, Heart, Pause } from 'lucide-react';
import { HOW_IT_WORKS_CARDS } from '../data';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Users: Users,
  Layers: Layers,
  Heart: Heart,
  Pause: Pause,
};

export default function HowItWorks() {
  return (
    <section className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-7xl mx-auto">
        {/* Row of Cloud-Style Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-2">
          {HOW_IT_WORKS_CARDS.map((card) => {
            const IconComponent = ICON_MAP[card.iconName] || Users;
            return (
              <div 
                key={card.id}
                className="bg-white border-4 border-black rounded-[36px] p-6 flex flex-col items-center text-center shadow-[6px_6px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#000] transition-all duration-200 relative overflow-hidden"
              >
                {/* Cloud-like top design */}
                <div className="w-16 h-16 bg-[#d2e5be] border-4 border-black rounded-full flex items-center justify-center mb-5 shadow-[3px_3px_0px_0px_#000]">
                  <IconComponent className="w-8 h-8 text-black stroke-[2.5]" />
                </div>
                
                {/* Title */}
                <h3 className="font-display font-extrabold text-base md:text-lg text-black uppercase mb-3 leading-tight">
                  {card.title}
                </h3>
                
                {/* Description */}
                <p className="font-sans text-xs md:text-sm text-black/75 font-semibold leading-relaxed">
                  {card.description}
                </p>
                
                {/* Visual Accent bubble */}
                <div className="absolute -bottom-6 -right-6 w-12 h-12 bg-brand-yellow/15 rounded-full border-2 border-black/10"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
