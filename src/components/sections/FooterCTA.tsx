import React from 'react';
import { Button } from '../ui/Button';

export const FooterCTA: React.FC = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background glow for footer */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-blue-900/20 rounded-[100%] blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
          Ready to capture every opportunity?
        </h2>
        <p className="text-xl text-secondary mb-10 max-w-2xl mx-auto">
          Join the agencies that are scaling faster by automating their lead response. Setup takes less than 15 minutes.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg" onClick={() => window.open('https://cal.com/augmentpathstrategy', '_blank')}>
            Schedule Your Consultation Now
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 text-lg" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
            Try the Live Demo
          </Button>
        </div>
        <p className="mt-8 text-sm text-gray-600">
          No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  );
};