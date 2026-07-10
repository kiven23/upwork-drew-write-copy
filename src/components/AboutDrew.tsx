/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Users2, Laptop, DollarSign, Target, ArrowRight } from 'lucide-react';

interface AboutDrewProps {
  onScrollTo: (id: string) => void;
  portraitPath: string;
}

export default function AboutDrew({ onScrollTo, portraitPath }: AboutDrewProps) {
  return (
    <section id="about" className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Section Heading */}
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-black uppercase mb-12 tracking-tight">
          Who the heck is Drew?
        </h2>
        
        {/* Drew's Centerpiece: Avatar + Surrounding Badges */}
        <div className="flex flex-col items-center justify-center mb-10 relative">
          {/* Avatar Container */}
          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_#000] z-10">
            <img 
              src={portraitPath} 
              alt="Drew portrait avatar" 
              className="w-full h-full object-cover scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Surrounding Neo-Brutalist Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 max-w-2xl">
            <div className="bg-white border-2 border-black rounded-full px-4 py-1.5 flex items-center gap-2 shadow-[2px_2px_0px_0px_#000] text-xs md:text-sm font-display font-bold">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></span>
              <span>100+ happy clients served</span>
            </div>
            
            <div className="bg-white border-2 border-black rounded-full px-4 py-1.5 flex items-center gap-2 shadow-[2px_2px_0px_0px_#000] text-xs md:text-sm font-display font-bold">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
              <span>$4.6M+ extra client revenue generated</span>
            </div>
            
            <div className="bg-white border-2 border-black rounded-full px-4 py-1.5 flex items-center gap-2 shadow-[2px_2px_0px_0px_#000] text-xs md:text-sm font-display font-bold">
              <Target className="w-4 h-4 text-emerald-600 stroke-[3]" />
              <span>The go-to personal finance writer</span>
            </div>
          </div>
        </div>
        
        {/* Bio Content Card */}
        <div className="bg-white border-4 border-black rounded-[28px] p-6 md:p-10 shadow-[8px_8px_0px_0px_#000] text-left mb-16">
          <h3 className="font-display font-extrabold text-2xl md:text-3xl text-black uppercase mb-6 text-center border-b-4 border-black pb-4">
            Full-Stack Finance Ghostcopywriter
          </h3>
          
          <div className="font-sans text-sm md:text-base text-black/90 space-y-4 font-semibold leading-relaxed">
            <p>
              You know what to expect. No surprises. No constant, time-consuming calls. No freaking out over unanswered burning questions, late deliveries, copy that sucks, or unreliable freelancers.
            </p>
            <p>
              I'm obsessed with making our experience working together stress-free and seamless from start to finish.
            </p>
            <p>
              Okayy, maybe I didn't completely banish ALL meetings to oblivion...
            </p>
            <p>
              If you wanna work together — choose a service and package that best meets your needs, or book a time to talk if you wanna learn more about my services and how I can best support you! :D
            </p>
          </div>
          
          {/* Internal Red CTA inside the Card */}
          <div className="mt-8 flex flex-col items-center">
            <button
              onClick={() => onScrollTo('pricing')}
              className="w-full sm:w-auto bg-[#eb4444] text-white px-6 py-3.5 md:px-8 md:py-4 font-display font-bold text-sm md:text-base uppercase tracking-wider border-4 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              Make My Marketing Profitable
              <ArrowRight className="w-4.5 h-4.5 stroke-[3]" />
            </button>
            <span className="font-display font-semibold text-[10px] md:text-xs uppercase tracking-wider text-black/60 mt-3 text-center">
              Battle-Tested Marketing Strategies. 30-Day 100% Moneyback Guarantee
            </span>
          </div>
        </div>
        
        {/* Horizontal Stat Bar (Grid) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {/* Based in Idaho */}
          <div className="bg-white border-2 border-black rounded-[20px] p-4 flex flex-col items-center justify-center shadow-[4px_4px_0px_0px_#000]">
            <MapPin className="w-8 h-8 text-rose-500 mb-2 stroke-[2.5]" />
            <span className="font-display font-extrabold text-xs md:text-sm uppercase text-black leading-tight">
              Based in Idaho
            </span>
          </div>
          
          {/* 100+ happy clients */}
          <div className="bg-white border-2 border-black rounded-[20px] p-4 flex flex-col items-center justify-center shadow-[4px_4px_0px_0px_#000]">
            <Users2 className="w-8 h-8 text-blue-500 mb-2 stroke-[2.5]" />
            <span className="font-display font-extrabold text-xs md:text-sm uppercase text-black leading-tight">
              100+ happy clients
            </span>
          </div>
          
          {/* 90+ websites */}
          <div className="bg-white border-2 border-black rounded-[20px] p-4 flex flex-col items-center justify-center shadow-[4px_4px_0px_0px_#000]">
            <Laptop className="w-8 h-8 text-amber-500 mb-2 stroke-[2.5]" />
            <span className="font-display font-extrabold text-xs md:text-sm uppercase text-black leading-tight">
              90+ websites
            </span>
          </div>
          
          {/* $4M+ extra revenue */}
          <div className="bg-white border-2 border-black rounded-[20px] p-4 flex flex-col items-center justify-center shadow-[4px_4px_0px_0px_#000]">
            <DollarSign className="w-8 h-8 text-green-600 mb-2 stroke-[2.5]" />
            <span className="font-display font-extrabold text-xs md:text-sm uppercase text-black leading-tight">
              $4M+ client revenue
            </span>
          </div>
        </div>
        
      </div>
    </section>
  );
}
