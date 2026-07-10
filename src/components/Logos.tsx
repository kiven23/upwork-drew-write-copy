/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function Logos() {
  return (
    <section className="w-full bg-[#d2e5be] border-t-4 border-b-4 border-black py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-around items-center gap-y-6 gap-x-8">
        
        {/* eToro */}
        <div className="flex items-center gap-1.5 hover:scale-105 transition-transform duration-200">
          <span className="font-sans font-extrabold text-2xl md:text-3xl text-black tracking-tight flex items-center">
            <span className="text-emerald-700">e</span>toro
          </span>
          <span className="w-3 h-3 bg-emerald-600 rounded-full animate-pulse"></span>
        </div>

        {/* Skyfield */}
        <div className="flex items-center gap-2 hover:scale-105 transition-transform duration-200">
          <div className="w-6 h-6 border-2 border-black bg-rose-400 rotate-45 flex items-center justify-center">
            <div className="w-2 h-2 bg-black rounded-full"></div>
          </div>
          <span className="font-display font-black text-2xl md:text-3xl tracking-tight text-black">
            Skyfield
          </span>
        </div>

        {/* Matador Invest */}
        <div className="flex items-center gap-2 hover:scale-105 transition-transform duration-200">
          <span className="font-mono font-black text-xl md:text-2xl tracking-widest text-black/80 flex items-center gap-1">
            <span>MATADOR</span>
            <span className="text-orange-600">▲</span>
            <span className="font-light text-base">INVEST</span>
          </span>
        </div>

        {/* Credily */}
        <div className="flex items-center gap-1 hover:scale-105 transition-transform duration-200">
          <span className="font-sans font-black text-2xl md:text-3xl tracking-tighter text-blue-700">
            Credily
          </span>
          <div className="w-2.5 h-2.5 bg-yellow-400 border-2 border-black rounded-full"></div>
        </div>

      </div>
    </section>
  );
}
