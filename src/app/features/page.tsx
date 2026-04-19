/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from 'react';
import { Terminal, Layout, Layers, Database, ChevronRight } from 'lucide-react';

export default function TerminalShowcase() {
  const [activeStep, setActiveStep] = useState(0);

  const workflow = [
    { title: "Point of Sale", desc: "Intuitive touch-ready menu for staff.", icon: <Layout size={18}/> },
    { title: "Master Logic", desc: "PIN-protected sales & analytics.", icon: <Terminal size={18}/> },
    { title: "Cloud Sync", desc: "Secure Supabase database integration.", icon: <Database size={18}/> }
  ];

  return (
    <section id="terminal" className="px-6 lg:px-20 py-32 bg-slate-950 border-t border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left: Interactive Workflow */}
        <div>
          <h2 className="text-red-700 text-[10px] font-black uppercase tracking-[0.4em] mb-4">The Command Center</h2>
          <h3 className="text-4xl lg:text-5xl font-black tracking-tighter text-white uppercase mb-10">
            A Terminal Designed <br /> For <span className="text-red-800">Operators.</span>
          </h3>
          
          <div className="space-y-4">
            {workflow.map((item, i) => (
              <div 
                key={i}
                onMouseEnter={() => setActiveStep(i)}
                className={`p-6 rounded-2xl border transition-all cursor-default flex items-center gap-6 ${
                  activeStep === i ? 'bg-slate-900 border-red-900/50' : 'bg-transparent border-slate-900'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${activeStep === i ? 'bg-red-800 text-white' : 'bg-slate-900 text-slate-600'}`}>
                  {item.icon}
                </div>
                <div>
                  <h4 className={`font-black uppercase tracking-widest text-[11px] ${activeStep === i ? 'text-white' : 'text-slate-500'}`}>{item.title}</h4>
                  <p className="text-slate-600 text-xs font-bold mt-1 uppercase">{item.desc}</p>
                </div>
                <ChevronRight className={`ml-auto transition-transform ${activeStep === i ? 'text-red-800 translate-x-2' : 'text-slate-800'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visual Terminal Window */}
        <div className="relative">
          <div className="absolute -inset-10 bg-red-900/10 blur-[100px] rounded-full" />
          <div className="relative bg-slate-900 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden aspect-[4/3] flex flex-col">
            {/* Window Bar */}
            <div className="bg-slate-950 px-6 py-4 flex items-center gap-2 border-b border-slate-800">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-600/50" />
                <div className="w-3 h-3 rounded-full bg-slate-800" />
                <div className="w-3 h-3 rounded-full bg-slate-800" />
              </div>
              <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] ml-4">Paytimate_Terminal_v2.0</span>
            </div>
            {/* Terminal Content Mockup */}
            <div className="flex-1 p-8 font-mono text-xs flex flex-col gap-4">
               <div className="flex gap-4 text-emerald-500/80">
                  <span className="opacity-50">09:41:02</span>
                  <span className="font-bold tracking-widest uppercase text-[10px] bg-emerald-950 px-2 py-0.5 rounded italic">System_Online</span>
               </div>
               <div className="h-[1px] bg-slate-800 w-full my-2" />
               <div className="space-y-4">
                  <div className="flex justify-between items-center bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
                    <span className="text-slate-500 uppercase font-black tracking-widest text-[9px]">Last Transaction</span>
                    <span className="text-red-700 font-black italic">₹450.00 [UPI]</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
                    <span className="text-slate-500 uppercase font-black tracking-widest text-[9px]">Active Session</span>
                    <span className="text-white font-black italic">Master_Admin</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
                    <span className="text-slate-500 uppercase font-black tracking-widest text-[9px]">Thermal Sync</span>
                    <span className="text-emerald-500 font-black italic">Connected</span>
                  </div>
               </div>
               <div className="mt-auto bg-red-900/5 border border-red-900/20 p-4 rounded-xl">
                  <p className="text-red-700 font-black uppercase tracking-widest text-[9px]">Security Status:</p>
                  <p className="text-slate-400 text-[10px] mt-1 font-bold italic underline">Master PIN required for sales export.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}