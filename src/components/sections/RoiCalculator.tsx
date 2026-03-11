import React, { useState, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { AlertTriangle, TrendingDown } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [leadsPerMonth, setLeadsPerMonth] = useState(50);
  const [dealValue, setDealValue] = useState(1500);
  const [missedRate, setMissedRate] = useState(30); // Default 30%

  // Calculations
  const monthlyLostLeads = Math.round(leadsPerMonth * (missedRate / 100));
  const monthlyLostRevenue = monthlyLostLeads * dealValue;
  const annualLostRevenue = monthlyLostRevenue * 12;

  // Counter Animation
  const controls = useAnimation();
  const ref = React.useRef(null);
  const isInView = useInView(ref);

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, scale: 1 });
    }
  }, [isInView, controls]);

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text & Stats */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 text-red-500 mb-4">
                <AlertTriangle size={20} />
                <span className="text-sm font-semibold uppercase tracking-wider">The Cost of Silence</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                How much is a missed lead <span className="text-red-500">costing you?</span>
              </h2>
              <p className="text-secondary text-lg leading-relaxed">
                Industry data shows that <strong>62% of calls</strong> to small agencies go unanswered. 
                Without an automated safety net, you're not just missing calls—you're handing cash to your competitors.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 rounded-xl bg-surface border border-white/5">
                 <div className="text-3xl font-bold text-white mb-1">62%</div>
                 <div className="text-sm text-secondary">Avg. Missed Call Rate</div>
               </div>
               <div className="p-4 rounded-xl bg-surface border border-white/5">
                 <div className="text-3xl font-bold text-white mb-1">5 min</div>
                 <div className="text-sm text-secondary">Lead Decay Time</div>
               </div>
            </div>
          </div>

          {/* Right Column: Calculator Card */}
          <div className="relative">
             {/* Glow Effect */}
             <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-2xl opacity-50" />
             
             <div className="relative bg-black/60 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
                
                {/* Sliders */}
                <div className="space-y-8 mb-10">
                  {/* Slider 1: Leads */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-300">Monthly Leads</label>
                      <span className="text-white font-mono bg-white/10 px-2 py-1 rounded text-sm">{leadsPerMonth}</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="500" 
                      step="10"
                      value={leadsPerMonth}
                      onChange={(e) => setLeadsPerMonth(Number(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-white"
                    />
                  </div>

                  {/* Slider 2: Deal Value */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-300">Average Client Value</label>
                      <span className="text-white font-mono bg-white/10 px-2 py-1 rounded text-sm">${dealValue}</span>
                    </div>
                    <input 
                      type="range" 
                      min="100" 
                      max="10000" 
                      step="100"
                      value={dealValue}
                      onChange={(e) => setDealValue(Number(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-white"
                    />
                  </div>

                   {/* Slider 3: Missed Rate */}
                   <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-300">Missed Opportunity Rate</label>
                      <span className="text-white font-mono bg-white/10 px-2 py-1 rounded text-sm">{missedRate}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="5" 
                      max="80" 
                      step="5"
                      value={missedRate}
                      onChange={(e) => setMissedRate(Number(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-red-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 px-1">
                      <span>Optimistic (5%)</span>
                      <span>Average (30%)</span>
                      <span>Crisis (80%)</span>
                    </div>
                  </div>
                </div>

                {/* Result Display */}
                <div className="pt-8 border-t border-white/10 text-center">
                  <p className="text-secondary text-sm mb-2 uppercase tracking-widest">Potential Annual Revenue Lost</p>
                  <div ref={ref} className="flex items-center justify-center gap-2 text-red-500">
                    <TrendingDown size={32} className="animate-bounce" />
                    <motion.span 
                      key={annualLostRevenue} // Re-animate on change
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-4xl md:text-5xl font-mono font-bold"
                    >
                      ${annualLostRevenue.toLocaleString()}
                    </motion.span>
                  </div>
                  <p className="mt-4 text-xs text-gray-500">
                    *Based on {leadsPerMonth} leads/mo at ${dealValue} value with a {missedRate}% drop-off rate.
                  </p>
                </div>

             </div>
          </div>
        </div>
      </div>
    </section>
  );
};