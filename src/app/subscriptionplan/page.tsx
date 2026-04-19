/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from 'react';
import { Check, Zap, Crown, Building2, IndianRupee } from 'lucide-react';

export default function PricingSection() {
  return (
    <section id="pricing" className="px-6 lg:px-20 py-32 bg-[#020617]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-red-700 mb-4">Investment Tiers</h2>
          <h3 className="text-4xl lg:text-6xl font-black tracking-tighter text-white uppercase">
            Transparent Pricing. <br /> <span className="text-slate-500">No Hidden Fees.</span>
          </h3>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Tier 1: Starter */}
          <PricingCard 
            icon={<Zap className="text-slate-400" size={24} />}
            tier="Starter"
            price="499"
            subtitle="Perfect for single kiosks"
            features={[
              "Up to 500 orders / month",
              "Standard POS Terminal",
              "Basic Sales Analytics",
              "Email Support",
              "1 Device Login"
            ]}
          />

          {/* Tier 2: Pro (Featured) */}
          <PricingCard 
            icon={<Crown className="text-red-600" size={24} />}
            tier="Professional"
            price="1,299"
            subtitle="Best for busy cafes"
            featured={true}
            features={[
              "Unlimited Transactions",
              "Owner Master Analytics",
              "CSV Export & Tax Reports",
              "Thermal Printer Support",
              "3 Device Logins",
              "24/7 Priority Support"
            ]}
          />

          {/* Tier 3: Enterprise */}
          <PricingCard 
            icon={<Building2 className="text-slate-400" size={24} />}
            tier="Multi-Outlet"
            price="2,999"
            subtitle="For growing chains"
            features={[
              "Manage 5+ Locations",
              "Centralized Inventory",
              "Staff Performance Tracking",
              "Custom Branding",
              "Dedicated Account Manager",
              "Custom API Access"
            ]}
          />

        </div>

        {/* Bottom Note */}
        <p className="mt-12 text-center text-slate-600 text-[10px] font-bold uppercase tracking-widest italic">
          * All plans billed monthly. No long-term contracts required.
        </p>
      </div>
    </section>
  );
}

function PricingCard({ tier, price, subtitle, features, icon, featured = false }: any) {
  return (
    <div className={`relative flex flex-col p-10 rounded-[3rem] border transition-all duration-500 hover:scale-[1.02] ${
      featured 
      ? 'bg-slate-900 border-red-900 shadow-2xl shadow-red-900/10 z-10' 
      : 'bg-slate-950 border-slate-900'
    }`}>
      
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-800 text-white text-[9px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full shadow-lg">
          Most Popular
        </div>
      )}

      <div className="flex justify-between items-start mb-8">
        <div className={`p-4 rounded-2xl border ${featured ? 'bg-slate-950 border-red-900' : 'bg-slate-900 border-slate-800'}`}>
          {icon}
        </div>
        <div className="text-right">
          <span className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{tier}</span>
          <div className="flex items-center justify-end text-white">
            <span className="text-xl font-bold mr-1">₹</span>
            <span className="text-4xl font-black tracking-tighter">{price}</span>
            <span className="text-slate-600 text-sm font-bold ml-1">/mo</span>
          </div>
        </div>
      </div>

      <p className="text-slate-400 text-sm font-medium mb-10 border-b border-slate-900 pb-6">{subtitle}</p>

      <ul className="space-y-5 mb-12 flex-1">
        {features.map((f: string, i: number) => (
          <li key={i} className="flex items-center gap-3 text-xs font-bold uppercase tracking-wide text-slate-300">
            <div className={`p-1 rounded-md ${featured ? 'bg-red-900/20 text-red-500' : 'bg-slate-900 text-slate-500'}`}>
              <Check size={12} strokeWidth={4} />
            </div>
            {f}
          </li>
        ))}
      </ul>

      <button className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all active:scale-95 ${
        featured 
        ? 'bg-red-800 text-white hover:bg-red-700 shadow-xl shadow-red-900/20' 
        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
      }`}>
        Choose {tier}
      </button>
    </div>
  );
}