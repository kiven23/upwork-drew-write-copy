/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, X, ArrowRight } from 'lucide-react';
import { COMPARISONS } from '../data';

interface ComparisonProps {
  onScrollTo: (id: string) => void;
}

export default function Comparison({ onScrollTo }: ComparisonProps) {
  return (
    <section className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Section Heading */}
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-black uppercase mb-16 tracking-tight leading-tight">
          Why work with me over others?
        </h2>
        
        {/* Table Container with Horizontal Scroll fallback */}
        <div className="w-full overflow-x-auto border-4 border-black rounded-[28px] bg-white shadow-[8px_8px_0px_0px_#000] mb-16">
          <table className="w-full border-collapse min-w-[600px] text-left">
            <thead>
              <tr className="border-b-4 border-black font-display text-sm md:text-base uppercase">
                <th className="p-4 md:p-6 text-black bg-white font-extrabold w-1/4">
                  Feature
                </th>
                <th className="p-4 md:p-6 text-black bg-[#22c55e]/20 font-extrabold text-center border-l-4 border-r-4 border-black w-1/3">
                  Me <span className="block text-xs font-bold text-emerald-800">(Drew)</span>
                </th>
                <th className="p-4 md:p-6 text-black bg-white font-extrabold text-center w-1/5">
                  Other Agencies
                </th>
                <th className="p-4 md:p-6 text-black bg-white font-extrabold text-center w-1/5">
                  DIY
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/10 font-sans font-bold text-xs md:text-sm text-black/90">
              {COMPARISONS.map((row) => (
                <tr key={row.id} className="hover:bg-black/5 transition-all">
                  
                  {/* Feature description */}
                  <td className="p-4 md:p-6 align-middle font-display uppercase tracking-tight text-black text-xs md:text-sm">
                    {row.feature}
                  </td>
                  
                  {/* Me (Drew) Column */}
                  <td className="p-4 md:p-6 text-center align-middle bg-[#22c55e]/10 border-l-4 border-r-4 border-black">
                    <div className="flex flex-col items-center gap-1.5 max-w-[240px] mx-auto">
                      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-black shadow-sm">
                        <Check className="w-4 h-4 text-white stroke-[3.5]" />
                      </div>
                      <span className="text-xxs sm:text-xs text-emerald-900 leading-tight">
                        {row.meText}
                      </span>
                    </div>
                  </td>
                  
                  {/* Others Column */}
                  <td className="p-4 md:p-6 text-center align-middle">
                    <div className="flex justify-center">
                      <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center border-2 border-black">
                        <X className="w-3.5 h-3.5 text-white stroke-[4]" />
                      </div>
                    </div>
                  </td>
                  
                  {/* DIY Column */}
                  <td className="p-4 md:p-6 text-center align-middle">
                    <div className="flex justify-center">
                      <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center border-2 border-black">
                        <X className="w-3.5 h-3.5 text-white stroke-[4]" />
                      </div>
                    </div>
                  </td>
                  
                </tr>
              ))}
            </tbody>
          </table>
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
