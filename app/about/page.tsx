import React from 'react';
import { Sprout } from 'lucide-react';

export default function AboutHero() {
  return (
    <section className="bg-[#F0FDF4] py-24 px-6">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Top Icon/Logo */}
        <div className="w-16 h-16 bg-[#004B1F]/10 rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#004B1F]/5">
          <Sprout size={32} className="text-[#004B1F]" />
        </div>

        {/* Small Subtitle */}
        <p className="text-sm md:text-base font-bold tracking-[0.25em] text-[#004B1F] uppercase mb-6 text-center">
          About Viafarm
        </p>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#004B1F] text-center tracking-tight leading-[1.2] max-w-4xl mx-auto mb-16">
            <span className="block">Fresh, vegetarian products</span>
            <span className="block">straight from local farmers</span>
          </h1>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          
          {/* Card 1 */}
          <div className="bg-[#FFFFFF] p-8 md:p-10 rounded-2xl shadow-sm border border-[#004B1F]/10">
            <p className="text-[#004B1F]/80 text-lg leading-relaxed">
              ViaFarm connects you directly with local farmers to enjoy fresh, handcrafted, 100% vegetarian products. Every item is grown or made by the farmers themselves with care and authenticity.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#FFFFFF] p-8 md:p-10 rounded-2xl shadow-sm border border-[#004B1F]/10">
            <p className="text-[#004B1F]/80 text-lg leading-relaxed">
              We take no commission - your payments go entirely to the farmers. Optional donations help us maintain the platform and support the farming community.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}