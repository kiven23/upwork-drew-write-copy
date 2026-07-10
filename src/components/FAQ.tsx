/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1); // Default first one open

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-3xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-black uppercase mb-16 text-center tracking-tight leading-none">
          Frequently Asked Questions
        </h2>
        
        {/* Accordions Stack */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className="bg-white border-4 border-black rounded-[20px] overflow-hidden shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_#000] transition-all duration-200"
              >
                {/* Header Question Bar */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-5 md:p-6 text-left flex items-center justify-between gap-4 font-display font-black text-sm md:text-base uppercase text-black cursor-pointer bg-white hover:bg-black/5 transition-all"
                >
                  <span>{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full border-2 border-black flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 ${isOpen ? 'bg-[#22c55e]' : 'bg-white'}`}>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-black stroke-[3]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-black stroke-[3]" />
                    )}
                  </div>
                </button>
                
                {/* Expandable Answer Box */}
                {isOpen && (
                  <div className="p-5 md:p-6 bg-white border-t-2 border-black/10 font-sans text-sm md:text-base font-semibold text-black/80 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
