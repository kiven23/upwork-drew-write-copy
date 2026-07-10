/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../data';
import { PricingPlan } from '../types';

interface PricingProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  return (
    <section id="pricing" className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Section Heading & Copy */}
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-black uppercase mb-6 tracking-tight">
          Copywriting Subscriptions
        </h2>
        
        <div className="font-sans text-sm md:text-base text-black/90 font-semibold space-y-4 max-w-2xl mx-auto mb-16 leading-relaxed">
          <p>
            Subscribe to a plan & request as many emails, website pages, ads or social media content as you'd like. I'll deliver each creative one by one.
          </p>
          <p>
            Pause or cancel your copywriting subscription anytime. Upgrade or downgrade whenever you'd like, no biggie.
          </p>
          <p className="text-emerald-800 font-bold">
            Not happy after a month? Get 50% of your money back, zero questions asked.
          </p>
        </div>
        
        {/* Three Columns Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-2 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div 
              key={plan.id}
              className={`bg-white border-4 border-black rounded-[28px] p-6 md:p-8 flex flex-col justify-between relative shadow-[6px_6px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#000] transition-all duration-200 ${
                plan.highlighted ? 'border-brand-red ring-4 ring-[#eb4444]/20' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.highlighted && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-[#eb4444] text-white px-4 py-1.5 rounded-full border-2 border-black font-display font-black text-xs uppercase tracking-widest shadow-[2px_2px_0px_0px_#000]">
                  Most Popular
                </div>
              )}
              
              {/* Top Details */}
              <div>
                <h3 className="font-display font-black text-2xl md:text-3xl uppercase text-black mb-1">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="font-display font-extrabold text-4xl md:text-5xl text-black">
                    {plan.price}
                  </span>
                  <span className="font-sans font-bold text-black/60 text-sm">
                    /{plan.period}
                  </span>
                </div>
                <p className="font-display font-bold text-xs uppercase tracking-wider text-black/60 bg-black/5 py-1 px-3 rounded-full inline-block mb-6">
                  {plan.description}
                </p>
                
                {/* Feature List */}
                <ul className="text-left space-y-3 mb-8 border-t-2 border-black/10 pt-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-black/90">
                      <div className="w-5 h-5 bg-black rounded-full shrink-0 flex items-center justify-center border-2 border-black mt-0.5">
                        <Check className="w-3.5 h-3.5 text-[#22c55e] stroke-[3]" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Bottom Subscribe Button */}
              <button
                onClick={() => onSelectPlan(plan)}
                className={`w-full py-4 font-display font-extrabold text-sm md:text-base uppercase tracking-wider border-4 border-black rounded-xl shadow-[4px_4px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2 ${plan.buttonBg} ${plan.buttonTextColor}`}
              >
                {plan.buttonText}
              </button>
              
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
