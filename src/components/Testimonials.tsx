/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ThumbsUp, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  // Add interactive clap/likes counters for each testimonial to make them fun!
  const [likes, setLikes] = useState<Record<number, number>>({
    1: 18,
    2: 24,
    3: 31,
  });

  const handleLike = (id: number) => {
    setLikes((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
  };

  return (
    <section id="testimonials" className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-black uppercase mb-16 text-center tracking-tight">
          Past clients are saying...
        </h2>
        
        {/* Testimonial Cards List */}
        <div className="space-y-10">
          {TESTIMONIALS.map((t) => (
            <div 
              key={t.id}
              className="bg-white border-4 border-black rounded-[28px] p-6 md:p-10 shadow-[8px_8px_0px_0px_#000] relative hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_#000] transition-all duration-200"
            >
              {/* Quote Mark Icon */}
              <div className="absolute top-6 right-6 text-black/10">
                <Quote className="w-12 h-12 stroke-[3]" />
              </div>
              
              {/* Header: Avatar, Name, Company Info */}
              <div className="flex flex-col sm:flex-row items-center gap-5 mb-6 border-b-2 border-black/10 pb-6">
                
                {/* Initials Avatar */}
                <div className={`w-16 h-16 rounded-full border-4 border-black flex items-center justify-center font-display font-black text-xl shadow-[3px_3px_0px_0px_#000] bg-[#fef08a]`}>
                  {t.avatarInitials}
                </div>
                
                {/* Text Metadata */}
                <div className="text-center sm:text-left">
                  <h3 className="font-display font-black text-xl text-black">
                    {t.name}
                  </h3>
                  <p className="font-sans font-bold text-xs md:text-sm text-black/60 flex flex-wrap items-center justify-center sm:justify-start gap-1">
                    <span>{t.role}</span>
                    <span className="font-black text-black">@</span>
                    <span className={`font-black uppercase ${t.companyColor}`}>{t.company}</span>
                  </p>
                </div>
              </div>
              
              {/* Review Text */}
              <div className="font-sans text-sm md:text-base text-black/90 font-semibold leading-relaxed whitespace-pre-line mb-6">
                {t.text}
              </div>
              
              {/* Footer Interactive Actions */}
              <div className="flex justify-end">
                <button
                  onClick={() => handleLike(t.id)}
                  className="bg-white hover:bg-black/5 border-2 border-black rounded-full px-4 py-1.5 flex items-center gap-2 text-xs md:text-sm font-display font-extrabold shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all cursor-pointer"
                >
                  <ThumbsUp className="w-4 h-4 text-rose-500 fill-rose-500 stroke-[2.5]" />
                  <span>This is helpful ({likes[t.id]})</span>
                </button>
              </div>
              
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
