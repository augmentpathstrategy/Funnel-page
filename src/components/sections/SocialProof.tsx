import React from 'react';

export const SocialProof: React.FC = () => {
  // Using simple text representations for logos to keep it clean and dependency-free
  const logos = ["Acme Corp", "GlobalScale", "NextLevel", "HyperGrowth", "Stellar", "Vortex"];

  return (
    <section className="py-12 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm font-medium text-gray-500 mb-8 uppercase tracking-widest">Trusted by 500+ High-Performance Agencies</p>
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {/* Simple SVG Placeholders for logos */}
            <svg className="h-8 w-auto fill-current text-white" viewBox="0 0 100 30" xmlns="http://www.w3.org/2000/svg"><path d="M10,15 L20,5 L30,15 L20,25 Z" /><text x="40" y="20" fontFamily="sans-serif" fontSize="16" fontWeight="bold">ACME</text></svg>
            <svg className="h-8 w-auto fill-current text-white" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="15" r="10" /><text x="35" y="20" fontFamily="sans-serif" fontSize="16" fontWeight="bold">ORBIT</text></svg>
            <svg className="h-8 w-auto fill-current text-white" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="20" height="20" /><text x="35" y="20" fontFamily="sans-serif" fontSize="16" fontWeight="bold">SQUARE</text></svg>
            <svg className="h-8 w-auto fill-current text-white" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><path d="M10,25 L20,5 L30,25 Z" /><text x="40" y="20" fontFamily="sans-serif" fontSize="16" fontWeight="bold">PEAK</text></svg>
            <svg className="h-8 w-auto fill-current text-white" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><path d="M5,15 Q15,5 25,15 T45,15" fill="none" stroke="currentColor" strokeWidth="3" /><text x="55" y="20" fontFamily="sans-serif" fontSize="16" fontWeight="bold">WAVE</text></svg>
        </div>
      </div>
    </section>
  );
};