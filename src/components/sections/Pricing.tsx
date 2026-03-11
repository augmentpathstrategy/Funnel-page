import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface PricingTier {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  popular?: boolean;
  setupFee?: string;
  customPricing?: boolean;
  yearlyLabel?: string;
}

const tiers: PricingTier[] = [
  {
    name: "Digital Foundation Setup",
    monthlyPrice: 49,
    yearlyPrice: 49,
    description: "Build your professional web presence. Includes 14-day free trial of The Auto-Receptionist.",
    features: [
      "High-Converting Landing Page",
      "Google Business Profile Setup",
      "Professional Email Setup",
      "DNS Configuration",
      "14-Day Free Trial (Tier 1)",
      "Static Hosting Only"
    ],
    setupFee: "$997 - $1,500 one-time",
    yearlyLabel: "No Yearly Discount"
  },
  {
    name: "The Auto-Receptionist",
    monthlyPrice: 197,
    yearlyPrice: 197,
    description: "Perfect for solo operators. Simple missed call text-back automation.",
    features: [
      "Instant SMS Reply to Missed Calls",
      "Basic Q&A (Hours, Service Area)",
      "Booking Calendar Link",
      "500 Conversations/Month",
      "Generative AI Only"
    ],
    setupFee: "$497",
    yearlyLabel: "No Yearly Discount"
  },
  {
    name: "The Virtual Manager",
    monthlyPrice: 497,
    yearlyPrice: 497,
    popular: true,
    description: "For established crews. Agentic AI with active negotiation and qualification.",
    features: [
      "Cognitive Symbiosis with Custom Logic",
      "Active Price Negotiation",
      "Lead Qualification & Filtering",
      "Automated Lead Reactivation",
      "Unlimited Conversations",
      "Full Calendar & CRM Integration",
      "Memory & RAG Retriever"
    ],
    setupFee: "$1,500 (Brain Download consultation included)",
    yearlyLabel: "No Yearly Discount"
  },
  {
    name: "Enterprise",
    monthlyPrice: 1200,
    yearlyPrice: 1200,
    description: "Custom solution for multi-location companies with dedicated support.",
    features: [
      "Everything in Virtual Manager",
      "Custom CRM Integrations",
      "ServiceTitan & Custom Platforms",
      "Dedicated Instance",
      "Dedicated Account Manager",
      "Custom AI Training",
      "SLA Guarantee"
    ],
    customPricing: true,
    yearlyLabel: "Custom Pricing"
  }
];

export const Pricing: React.FC = () => {
  const [billingInterval, setBillingInterval] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Simple pricing, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">ROI-positive</span> from day one.
          </motion.h2>
          
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={cn("text-sm font-medium", billingInterval === 'monthly' ? "text-white" : "text-secondary")}>Monthly</span>
            <button 
              onClick={() => setBillingInterval(prev => prev === 'monthly' ? 'yearly' : 'monthly')}
              className="w-14 h-7 bg-white/10 rounded-full p-1 relative transition-colors hover:bg-white/20"
            >
              <div 
                className={cn(
                  "w-5 h-5 bg-white rounded-full shadow-lg transition-transform duration-300",
                  billingInterval === 'yearly' ? "translate-x-7" : "translate-x-0"
                )} 
              />
            </button>
            <span className={cn("text-sm font-medium flex items-center gap-2", billingInterval === 'yearly' ? "text-white" : "text-secondary")}>
              Yearly 
              <span className="text-[10px] font-bold uppercase tracking-wider bg-gray-500/20 text-gray-300 px-2 py-0.5 rounded-full border border-gray-500/20">
                Same Price
              </span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className={cn(
                "relative p-5 rounded-3xl border backdrop-blur-sm transition-all duration-300 flex flex-col h-full",
                tier.popular 
                  ? "bg-white/[0.03] border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)] z-10" 
                  : "bg-surface border-white/5"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                  Most Popular
                </div>
              )}

              <h3 className="text-lg font-semibold text-white mb-1">{tier.name}</h3>
              <p className="text-secondary text-xs mb-4 min-h-[32px]">{tier.description}</p>
              
              <div className="mb-5">
                {tier.customPricing ? (
                  <div>
                    <span className="text-4xl font-bold text-white">Custom</span>
                    <p className="text-secondary text-sm mt-2">Starting at $1,200/mo</p>
                  </div>
                ) : (
                  <>
                    <span className="text-4xl font-bold text-white">
                      ${billingInterval === 'monthly' ? tier.monthlyPrice : tier.yearlyPrice}
                    </span>
                    <span className="text-secondary">/mo</span>
                  </>
                )}
                {tier.setupFee && (
                  <p className="text-secondary text-xs mt-3 pt-3 border-t border-white/10">
                    Setup: {tier.setupFee}
                  </p>
                )}
              </div>

              <Button 
                variant={tier.popular ? 'primary' : 'outline'} 
                className="w-full mb-5 text-sm py-2"
              >
                {tier.customPricing ? 'Contact Sales' : 'Get Started'}
              </Button>

              <div className="space-y-1.5 flex-1">
                {tier.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2 text-xs text-gray-300">
                    <Check className="w-3 h-3 text-green-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};