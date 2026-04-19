/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import React, { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { Terminal, Lock, ShieldAlert, Loader2 } from 'lucide-react';

export default function AdminAuth() {
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // 1. Primary Auth (Checks supabase auth.users)
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError("ACCESS DENIED: INVALID CREDENTIALS");
      setLoading(false);
      return;
    }

    // 2. Secondary Authorization (Checks your custom 'admins' table)
    // This ensures merchants using the same software cannot enter this gate.
    const { data: adminRecord, error: dbError } = await supabase
      .from('admins') // The separate table you created
      .select('id')
      .eq('id', data.user.id)
      .single();

    if (dbError || !adminRecord) {
      // Not a Super Admin? Sign them out immediately and block entry.
      await supabase.auth.signOut();
      setError("UNAUTHORIZED: ADMINISTRATIVE PRIVILEGES REQUIRED");
      setLoading(false);
    } else {
      // 3. SUCCESS: Redirect to the Actual Dashboard
      window.location.href = '/admin/terminal/mat';
    }
  };

  if (!mounted) {
    return <div className="min-h-screen bg-[#020617]" />;
  }

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 font-mono">
      <div className="w-full max-w-md bg-slate-900/50 border border-red-900/30 p-8 rounded-3xl shadow-2xl shadow-red-900/10">
        
        {/* Terminal Header */}
        <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-6">
          <div className="p-3 bg-red-950/30 rounded-2xl border border-red-900/50 text-red-500">
            <Terminal size={24} />
          </div>
          <div>
            <h1 className="text-[10px] font-black text-red-600 uppercase tracking-[0.4em]">Auth Protocol</h1>
            <h2 className="text-xl font-black text-white uppercase tracking-tighter">Admin Gatekeeper</h2>
          </div>
        </div>

        <form onSubmit={handleEntry} className="space-y-6">
          <div>
            <label className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Authorized Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-slate-800 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-red-800 transition-all placeholder:opacity-20"
              placeholder="operator@system.node"
            />
          </div>

          <div>
            <label className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Security Cipher</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black border border-slate-800 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-red-800 transition-all placeholder:opacity-20"
                placeholder="••••••••"
              />
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-700" size={16} />
            </div>
          </div>

          {error && (
            <div className="bg-red-950/20 border border-red-900/30 p-3 rounded-lg flex items-center gap-2 text-red-500 text-[9px] font-black uppercase">
              <ShieldAlert size={14} /> {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-white/5 active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin" size={16} /> : "Initialize Uplink"}
          </button>
        </form>

        <p className="mt-8 text-center text-[8px] text-slate-600 font-bold uppercase tracking-widest">
          Unauthorized access is strictly monitored and logged.
        </p>
      </div>
    </div>
  );
}