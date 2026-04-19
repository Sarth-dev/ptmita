/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from 'react';
import { 
  Monitor, Smartphone, Tablet, Printer, 
  Settings, MousePointer2, Zap, ShieldCheck, 
  ChevronRight, Laptop, Maximize, Circle
} from 'lucide-react';

export default function TerminalPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans pb-20">
      
      {/* SECTION 1: THE HARDWARE ECOSYSTEM */}
      <section className="px-6 lg:px-20 py-24 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-950/20 border border-red-900/30 rounded-full mb-8">
          <Monitor size={14} className="text-red-600" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500">Cross-Platform Sync</span>
        </div>
        <h1 className="text-5xl lg:text-7xl font-black tracking-tighter uppercase mb-6 leading-none">
          One Terminal. <br /> <span className="text-slate-700">Any Hardware.</span>
        </h1>
        <p className="max-w-xl text-slate-500 text-sm font-bold uppercase tracking-widest leading-relaxed">
          Paytimate adapts to your existing setup—whether it's an Android tablet, a Windows PC, or an iPad.
        </p>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl">
          <HardwareIcon icon={<Laptop />} label="Desktop / PC" />
          <HardwareIcon icon={<Tablet />} label="Android / iOS" />
          <HardwareIcon icon={<Smartphone />} label="Mobile App" />
          <HardwareIcon icon={<Printer />} label="Thermal Printer" />
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE UI SHOWCASE */}
      <section className="px-6 lg:px-20 py-20 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-red-900/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-6xl mx-auto bg-slate-900 rounded-[3rem] border border-slate-800 shadow-3xl overflow-hidden">
          {/* OS Header */}
          <div className="bg-slate-950 px-8 py-5 flex justify-between items-center border-b border-slate-800">
            <div className="flex gap-2">
              <Circle size={10} fill="#ef4444" className="text-red-500" />
              <Circle size={10} fill="#475569" className="text-slate-600" />
              <Circle size={10} fill="#475569" className="text-slate-600" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 italic">Paytimate_OS_v2.0</span>
            <Maximize size={14} className="text-slate-700" />
          </div>

          <div className="flex flex-col lg:flex-row h-auto lg:h-[600px]">
            {/* Sidebar Mockup */}
            <div className="w-full lg:w-24 bg-slate-950 border-r border-slate-800 flex lg:flex-col items-center py-8 gap-10">
               <div className="w-10 h-10 bg-red-800 rounded-xl m-auto lg:m-0" />
               <div className="hidden lg:flex flex-col gap-8 text-slate-700">
                  <Settings size={20} />
                  <Zap size={20} />
                  <ShieldCheck size={20} />
               </div>
            </div>

            {/* Content Mockup */}
            <div className="flex-1 p-10 lg:p-16 grid grid-cols-1 md:grid-cols-2 gap-10 bg-[#020617]">
               <div className="space-y-8">
                  <div className="space-y-2">
                    <h2 className="text-3xl font-black uppercase italic tracking-tighter">Fast-Action Menu</h2>
                    <p className="text-slate-500 text-xs font-medium leading-relaxed uppercase tracking-widest">Single-tap ordering system reduces customer wait time by 40%.</p>
                  </div>
                  <div className="space-y-4">
                    <FeatureBullet text="Dynamic Token Generation" />
                    <FeatureBullet text="Quick-Category Switching" />
                    <FeatureBullet text="Table Management Visualizer" />
                  </div>
               </div>

               {/* Right side Visual - Stats / Receipt Mock */}
               <div className="bg-slate-900/50 rounded-[2.5rem] border border-slate-800 p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="h-10 w-32 bg-slate-950 rounded-lg animate-pulse" />
                    <span className="text-red-700 font-black italic">LIVE</span>
                  </div>
                  <div className="space-y-4 py-8">
                    <div className="h-4 w-full bg-slate-950 rounded" />
                    <div className="h-4 w-3/4 bg-slate-950 rounded" />
                    <div className="h-4 w-1/2 bg-slate-950 rounded" />
                  </div>
                  <button className="w-full py-5 bg-red-800 rounded-2xl font-black text-[10px] uppercase tracking-widest text-white shadow-xl shadow-red-950/20 flex items-center justify-center gap-3">
                    Print Receipt <ChevronRight size={14} />
                  </button>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TECH SPECS */}
      <section className="px-6 lg:px-20 py-24">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-slate-900 pt-20">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-red-700 mb-6">Backend Specs</h3>
            <ul className="space-y-4">
              <SpecItem label="Database" value="Supabase Realtime" />
              <SpecItem label="Frontend" value="Next.js 14 / React" />
              <SpecItem label="Latency" value="< 150ms" />
              <SpecItem label="Security" value="AES-256 Encryption" />
            </ul>
          </div>
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-700 mb-6">Printing Specs</h3>
            <ul className="space-y-4">
              <SpecItem label="Protocol" value="WebUSB / Bluetooth" />
              <SpecItem label="Compatibility" value="ESC/POS Universal" />
              <SpecItem label="Paper Size" value="58mm & 80mm" />
              <SpecItem label="QR Rendering" value="Vector (Instant)" />
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function HardwareIcon({ icon, label }: any) {
  return (
    <div className="flex flex-col items-center gap-4 group">
      <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-red-600 group-hover:border-red-900/50 transition-all">
        {React.cloneElement(icon, { size: 28 })}
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{label}</span>
    </div>
  );
}

function FeatureBullet({ text }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-1.5 h-1.5 bg-red-800 rounded-full" />
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">{text}</span>
    </div>
  );
}

function SpecItem({ label, value }: any) {
  return (
    <div className="flex justify-between border-b border-slate-900/50 pb-2">
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{label}</span>
      <span className="text-[10px] font-black uppercase tracking-widest text-white italic">{value}</span>
    </div>
  );
}