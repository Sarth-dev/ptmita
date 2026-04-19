/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState, useEffect } from 'react';
import {
  Zap, ShieldCheck, Printer, ArrowRight, CheckCircle2,
  Lock, Laptop, Tablet, ChevronRight,
  Globe, Activity, Database, Building2, Server, Cpu,
  Menu, X, Loader2, Plus, Minus, ShoppingBag, Trash2, ChevronDown, CreditCard,
  MessageSquare, Coffee, ClipboardCheck, Key,
  BookCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- MAIN PAGE COMPONENT ---
export default function PaytimateEnterprise() {
  const [serverTime, setServerTime] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');
  
  // Checkout State
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [checkoutStep, setCheckoutStep] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setServerTime(new Date().toLocaleTimeString('en-GB', {
        hour12: false, timeZone: 'UTC', hour: '2-digit', minute: '2-digit', second: '2-digit'
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    }
  };

  const handlePaymentSimulation = async () => {
    setIsSubmitting(true);
    // Here you would integrate Razorpay/Stripe SDK
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsSubmitting(false);
    setSelectedPlan(null);
    setCheckoutStep(1);
    alert("Payment Successful! Our team will verify your business and send your Master Key via Email/WhatsApp within 24 hours.");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-red-800 selection:text-white overflow-x-hidden">

      {/* --- INFRASTRUCTURE TICKER --- */}
      <div className="w-full bg-slate-950 border-b border-white/5 py-2 px-6 flex justify-between items-center z-[110] relative backdrop-blur-md">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-emerald-500">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[8px] font-black uppercase tracking-[0.3em]">Network: Operational</span>
          </div>
          <div className="hidden lg:flex items-center gap-2 text-slate-600">
            <Server size={10} />
            <span className="text-[8px] font-black uppercase tracking-[0.3em]">Node: Asia-South (Mumbai)</span>
          </div>
        </div>
        <div className="flex items-center gap-4 font-mono text-[8px] text-slate-500 font-bold uppercase tracking-widest">
          <span className="hidden sm:inline text-slate-700">Latency: 14ms</span>
          <span className="text-red-800">[{serverTime} UTC]</span>
        </div>
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="flex justify-between items-center px-6 py-5 lg:px-20 border-b border-white/5 bg-slate-950/80 backdrop-blur-2xl sticky top-0 z-[100]">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src="/plogo.png" alt="Paytimate" className="h-8 w-auto brightness-125" />
        </div>

        <div className="hidden md:flex gap-12">
          {['Process', 'Pricing', 'Infrastructure'].map((item) => (
            <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-500 hover:text-white transition-all relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-red-600 transition-all group-hover:w-full" />
            </button>
          ))}
        </div>

        <button onClick={() => scrollToSection('pricing')} className="bg-red-800 text-white px-8 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
          Get Master Key
        </button>
      </nav>

      {/* --- HERO --- */}
      <section className="px-6 lg:px-20 pt-32 pb-20 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-red-900/20 blur-[150px] rounded-full animate-pulse" />
        </div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-3 px-6 py-2.5 bg-slate-900/50 border border-slate-800 rounded-full mb-12 relative z-10 backdrop-blur-md">
          <Activity size={12} className="text-red-600 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">Industrial OS v4.0 Active</span>
        </motion.div>
        <h1 className="text-6xl lg:text-[10rem] font-black tracking-[-0.05em] mb-10 leading-[0.85] uppercase text-white relative z-10">
          GLOBAL<br /> <span className="text-red-800 italic">SYSTEMS.</span>
        </h1>
        <p className="text-slate-500 text-lg max-w-2xl font-medium leading-relaxed mb-16 uppercase tracking-[0.2em] relative z-10 italic">
          High-performance billing infrastructure for the world's most demanding brands.
        </p>
      </section>

      {/* --- TRUST BAR --- */}
      <section className="py-10 border-y border-white/5 bg-slate-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <p className="text-[8px] font-black uppercase tracking-[0.5em] text-slate-600 text-center mb-8">Powering Regional Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
            <div className="flex items-center gap-3 group">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10 group-hover:border-red-800 transition-colors">
                <Coffee className="text-white" size={20} />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-white">Divine Coffee (Waluj)</span>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10 group-hover:border-red-800 transition-colors">
                <BookCheck className="text-white" size={20} />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-white">Chanakya Abhyasika (Cidco)</span>
            </div>
             <div className="flex items-center gap-3 group">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10 group-hover:border-red-800 transition-colors">
                <Coffee className="text-white" size={20} />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-white">Shivam Ventures (CSN)</span>
            </div>
            {/* Add more merchant logos as they join */}
          </div>
        </div>
      </section>

      {/* --- PROCESS TIMELINE --- */}
      <section id="process" className="px-6 lg:px-20 py-40">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[14px] font-black uppercase tracking-[0.5em] text-slate-400 text-center mb-8">Process Timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <CreditCard />, title: "01. Secure License", desc: "Select your industrial tier and complete secure terminal payment." },
              { icon: <ShieldCheck />, title: "02. Node Verification", desc: "Our team audits your business details to authorize your node link." },
              { icon: <Key />, title: "03. Deployment", desc: "Receive your Master Key and login credentials via encrypted channel." }
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className="mb-6 p-4 w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-red-600 group-hover:border-red-800 transition-all">
                  {step.icon}
                </div>
                <h4 className="text-white font-black uppercase tracking-widest mb-4">{step.title}</h4>
                <p className="text-slate-500 text-[10px] font-bold uppercase leading-loose">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PRICING --- */}
      <section id="pricing" className="px-6 lg:px-20 py-20">
        <div className="text-center mb-24">
          <h2 className="text-red-700 text-[10px] font-black uppercase tracking-[0.5em] mb-4">Investment Tiers</h2>
          <h3 className="text-6xl font-black tracking-tighter text-white uppercase">Industrial Licensing.</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <PricingCard tier="Essential" price="499" features={["500 Orders/mo", "Single Station", "Cloud Backup", "Basic Analytics"]} onSelect={setSelectedPlan} />
          <PricingCard tier="Professional" price="1,299" featured={true} features={["Unlimited Volume", "Multi-Terminal Sync", "Priority 24/7 Support", "Master PIN Layer"]} onSelect={setSelectedPlan} />
          <PricingCard tier="Enterprise" price="Custom" features={["10+ Multi-Store Mgmt", "Custom API Access", "Dedicated Infrastructure", "Dedicated Manager"]} onSelect={setSelectedPlan} />
        </div>
      </section>

      {/* --- CHECKOUT MODAL --- */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-6">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-slate-900 border border-white/10 w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl relative">
              <button onClick={() => setSelectedPlan(null)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors z-20"><X /></button>
              
              <div className="grid grid-cols-1 md:grid-cols-5 h-full">
                {/* Sidebar */}
                <div className="md:col-span-2 bg-slate-950 p-10 flex flex-col justify-between border-r border-white/5">
                  <div>
                    <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">Selected Tier</span>
                    <h2 className="text-3xl font-black text-white mt-4 uppercase">{selectedPlan.tier}</h2>
                    <div className="mt-8 p-4 bg-red-950/20 border border-red-900/30 rounded-2xl">
                      <p className="text-[8px] font-black text-red-500 uppercase leading-relaxed italic">
                        Node verification required. Credentials dispatched post-audit.
                      </p>
                    </div>
                  </div>
                  <div className="mt-10">
                    <h3 className="text-4xl font-black text-white">₹{selectedPlan.price}<span className="text-xs text-slate-600 ml-2">/mo</span></h3>
                  </div>
                </div>

                {/* Form */}
                <div className="md:col-span-3 p-10">
                  {checkoutStep === 1 ? (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <h4 className="text-xl font-black text-white uppercase">Merchant Profile</h4>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Business Name</label>
                          <input required className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl font-bold text-white text-xs outline-none focus:border-red-800" placeholder="E.G. DIVINE COFFEE" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Official Email</label>
                          <input required type="email" className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl font-bold text-white text-xs outline-none focus:border-red-800" placeholder="CORPORATE EMAIL" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">WhatsApp for Credentials</label>
                          <input required type="tel" className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl font-bold text-white text-xs outline-none focus:border-red-800" placeholder="+91 XXXXX XXXXX" />
                        </div>
                      </div>
                      <button onClick={() => setCheckoutStep(2)} className="w-full bg-red-800 text-white py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all">
                        Proceed to Payment
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <h4 className="text-xl font-black text-white uppercase">Secure Checkout</h4>
                      <div className="space-y-3">
                        <button onClick={handlePaymentSimulation} disabled={isSubmitting} className="w-full flex items-center justify-between bg-slate-950 border border-slate-800 p-5 rounded-2xl hover:border-red-800 transition-all group">
                          <div className="flex items-center gap-4">
                            <CreditCard className="text-slate-600 group-hover:text-red-600" />
                            <div className="text-left">
                              <p className="text-[10px] font-black text-white uppercase">Razorpay Secure</p>
                              <p className="text-[8px] font-bold text-slate-600 uppercase">UPI, Cards, Wallets</p>
                            </div>
                          </div>
                          {isSubmitting ? <Loader2 className="animate-spin text-red-800" size={16} /> : <ChevronRight size={16} />}
                        </button>
                      </div>
                      <div className="flex gap-4 p-4 bg-slate-950 rounded-2xl border border-white/5">
                        <ShieldCheck size={16} className="text-emerald-500 shrink-0" />
                        <p className="text-[8px] font-bold text-slate-500 uppercase leading-relaxed">
                          Your credentials and Master Key will be generated after our team verifies your business registration. Usually takes 2-4 hours.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="p-20 text-center text-[9px] font-black uppercase text-slate-700 tracking-[0.8em] border-t border-white/5 bg-slate-950">
        Paytimate © 2026 // Waluj Industrial Zone Authorized
      </footer>
    </div>
  );
}

// --- SUB-COMPONENTS ---
function PricingCard({ tier, price, features, featured = false, onSelect }: any) {
  return (
    <div className={`p-12 rounded-[4rem] border flex flex-col transition-all duration-500 relative ${featured ? 'bg-slate-900 border-red-800 scale-105 z-10 shadow-3xl shadow-red-950/10' : 'bg-slate-950 border-slate-900'}`}>
      {featured && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-800 text-white text-[8px] font-black uppercase tracking-[0.4em] px-6 py-2 rounded-full">Primary License</span>}
      <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 mb-6">{tier}</span>
      <div className="flex items-end gap-1 mb-10 text-white border-b border-white/5 pb-10">
        <span className="text-5xl font-black tracking-tighter">{price === 'Custom' ? price : `₹${price}`}</span>
        {price !== 'Custom' && <span className="text-slate-600 text-[10px] font-black uppercase pb-2">/mo</span>}
      </div>
      <ul className="space-y-5 mb-14 flex-1">
        {features.map((f: string, i: number) => (
          <li key={i} className="flex items-center gap-4 text-[9px] font-black uppercase tracking-widest text-slate-400">
            <CheckCircle2 size={14} className={featured ? "text-red-800" : "text-slate-800"} /> {f}
          </li>
        ))}
      </ul>
      <button 
        onClick={() => onSelect({ tier, price })}
        className={`w-full py-6 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all ${featured ? 'bg-white text-black hover:bg-red-800 hover:text-white' : 'bg-slate-900 text-slate-500 border border-slate-800 hover:bg-slate-800'}`}
      >
        Secure License
      </button>
    </div>
  );
}