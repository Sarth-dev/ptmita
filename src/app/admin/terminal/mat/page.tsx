/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { 
  Search, Edit3, Clock, CheckCircle2, AlertCircle, X, 
  Save, Loader2, Plus, UserPlus, IndianRupee, TrendingUp, 
  Smartphone, Trash2, ShieldAlert
} from 'lucide-react';

export default function AdminDashboard() {
  const [merchants, setMerchants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [editingMerchant, setEditingMerchant] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [newMerchant, setNewMerchant] = useState({
    business_name: '', email: '', user_id: '',
    plan_tier: 'Essential', gst_number: '', whatsapp: '', expiry_date: ''
  });

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => { fetchMerchants(); }, []);

  const fetchMerchants = async () => {
    setLoading(true);
    // Note: This query assumes you have an 'orders' table linked by merchant_id
    const { data, error } = await supabase
      .from('merchants')
      .select(`
        *,
        orders:orders(count, total_price)
      `)
      .order('created_at', { ascending: false });

    if (!error) {
      const processed = data.map(m => {
        const totalOrders = m.orders?.length || 0;
        const totalRevenue = m.orders?.reduce((acc: number, curr: any) => acc + (curr.total_price || 0), 0) || 0;
        
        // Calculate Avg Orders (Days since creation)
        const diffTime = Math.abs(new Date().getTime() - new Date(m.created_at).getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
        
        return {
          ...m,
          total_revenue: totalRevenue,
          total_orders: totalOrders,
          avg_orders: (totalOrders / diffDays).toFixed(1)
        };
      });
      setMerchants(processed);
    }
    setLoading(false);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('merchants').insert([newMerchant]);
    if (!error) {
      await fetchMerchants();
      setIsAdding(false);
      setNewMerchant({ business_name: '', email: '', user_id: '', plan_tier: 'Essential', gst_number: '', whatsapp: '', expiry_date: '' });
    } else { alert(error.message); }
    setLoading(false);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('merchants').update({
      business_name: editingMerchant.business_name,
      plan_tier: editingMerchant.plan_tier,
      gst_number: editingMerchant.gst_number,
      whatsapp: editingMerchant.whatsapp,
      expiry_date: editingMerchant.expiry_date
    }).eq('id', editingMerchant.id);

    if (!error) {
      setMerchants(merchants.map(m => m.id === editingMerchant.id ? editingMerchant : m));
      setEditingMerchant(null);
    }
    setLoading(false);
  };

  const filtered = merchants.filter(m => 
    m.business_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-8 font-sans">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-white/5 pb-8 gap-6">
        <div>
          <h1 className="text-[10px] font-black text-red-600 uppercase tracking-[0.5em] mb-2">Central Command</h1>
          <h2 className="text-4xl font-black uppercase tracking-tighter italic">Network Overview</h2>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH NODE..." 
              className="bg-slate-900 border border-slate-800 rounded-xl py-3 pl-12 pr-6 text-[10px] font-bold uppercase outline-none focus:border-red-800 w-full transition-all"
            />
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
          >
            <Plus size={16} /> Deploy Node
          </button>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="bg-slate-900/30 border border-white/5 rounded-[2rem] overflow-x-auto backdrop-blur-sm">
        <table className="w-full text-left min-w-[1000px]">
          <thead>
            <tr className="border-b border-white/5 bg-slate-950/50">
              <th className="p-6 text-[9px] font-black uppercase tracking-widest text-slate-500">Merchant/ID</th>
              <th className="p-6 text-[9px] font-black uppercase tracking-widest text-slate-500">Compliance & Plan</th>
              <th className="p-6 text-[9px] font-black uppercase tracking-widest text-slate-500">Performance Metrics</th>
              <th className="p-6 text-[9px] font-black uppercase tracking-widest text-slate-500">Security Link</th>
              <th className="p-6 text-[9px] font-black uppercase tracking-widest text-slate-500 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((m) => {
              const isExpired = m.expiry_date && new Date(m.expiry_date) < new Date();
              return (
                <tr key={m.id} className="hover:bg-white/[0.02] transition-colors group">
                  {/* Identity */}
                  <td className="p-6">
                    <p className="text-sm font-black text-white uppercase">{m.business_name}</p>
                    <p className="text-[10px] font-bold text-slate-500">{m.email}</p>
                    <p className="text-[8px] font-mono text-slate-700 mt-1 uppercase">UID: {m.user_id?.slice(0,18)}...</p>
                  </td>

                  {/* Compliance */}
                  <td className="p-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="bg-slate-800 px-2 py-0.5 rounded text-[8px] font-black uppercase text-slate-400">{m.plan_tier}</span>
                        <span className="text-[9px] font-black text-slate-400">GST: {m.gst_number || 'NONE'}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold">
                        <Smartphone size={10}/> {m.whatsapp || 'NO PHONE'}
                      </div>
                    </div>
                  </td>

                  {/* Minute Metrics */}
                  <td className="p-6">
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col">
                        <span className="text-emerald-500 font-black text-sm flex items-center">
                          <IndianRupee size={12}/>{m.total_revenue?.toLocaleString()}
                        </span>
                        <span className="text-[8px] font-black text-slate-500 uppercase">Rev. Lifetime</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white font-black text-sm flex items-center gap-1">
                          <TrendingUp size={12} className="text-red-500"/>{m.avg_orders}
                        </span>
                        <span className="text-[8px] font-black text-slate-500 uppercase">Avg Orders/Day</span>
                      </div>
                    </div>
                  </td>

                  {/* Link Status */}
                  <td className="p-6">
                    {isExpired ? (
                      <div className="text-red-600 text-[9px] font-black uppercase flex items-center gap-2"><ShieldAlert size={14}/> Node Revoked</div>
                    ) : (
                      <div className="text-emerald-500 text-[9px] font-black uppercase flex items-center gap-2"><CheckCircle2 size={14}/> Active Sync</div>
                    )}
                    <p className="text-[8px] mt-1 text-slate-600 font-bold">EXP: {m.expiry_date ? new Date(m.expiry_date).toLocaleDateString() : 'PERPETUAL'}</p>
                  </td>

                  {/* Controls */}
                  <td className="p-6">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => setEditingMerchant(m)} className="p-2.5 bg-slate-800 hover:bg-white hover:text-black rounded-xl transition-all">
                        <Edit3 size={14} />
                      </button>
                      <button className="p-2.5 bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white rounded-xl transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* MODAL: ADD MERCHANT */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-[100]">
          <div className="bg-[#020617] border border-white/10 w-full max-w-2xl rounded-[3rem] p-10 relative shadow-2xl overflow-y-auto max-h-[90vh]">
            <button onClick={() => setIsAdding(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors"><X size={24} /></button>
            <div className="mb-8">
                <h3 className="text-2xl font-black uppercase">Provision New Merchant</h3>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Configure database parameters for terminal access</p>
            </div>
            <form onSubmit={handleCreate} className="grid grid-cols-2 gap-6">
              <div className="col-span-2">
                <label className="text-[8px] font-black uppercase text-slate-500 block mb-2">Auth User UUID</label>
                <input required className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm font-mono text-red-500 outline-none" value={newMerchant.user_id} onChange={(e) => setNewMerchant({...newMerchant, user_id: e.target.value})} />
              </div>
              <div>
                <label className="text-[8px] font-black uppercase text-slate-500 block mb-2">Business Name</label>
                <input required className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm outline-none" value={newMerchant.business_name} onChange={(e) => setNewMerchant({...newMerchant, business_name: e.target.value})} />
              </div>
              <div>
                <label className="text-[8px] font-black uppercase text-slate-500 block mb-2">GST Number</label>
                <input className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm outline-none" placeholder="27XXXXX..." value={newMerchant.gst_number} onChange={(e) => setNewMerchant({...newMerchant, gst_number: e.target.value})} />
              </div>
              <div>
                <label className="text-[8px] font-black uppercase text-slate-500 block mb-2">Tier</label>
                <select className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm outline-none" value={newMerchant.plan_tier} onChange={(e) => setNewMerchant({...newMerchant, plan_tier: e.target.value})}>
                  <option value="Essential">Essential</option>
                  <option value="Professional">Professional</option>
                </select>
              </div>
              <div>
                <label className="text-[8px] font-black uppercase text-slate-500 block mb-2">Expiry</label>
                <input required type="date" className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm outline-none" value={newMerchant.expiry_date} onChange={(e) => setNewMerchant({...newMerchant, expiry_date: e.target.value})} />
              </div>
              <div className="col-span-2 pt-4">
                <button type="submit" className="w-full bg-white text-black py-5 rounded-2xl text-[11px] font-black uppercase hover:bg-red-600 hover:text-white transition-all shadow-xl flex items-center justify-center gap-3">
                  <UserPlus size={18} /> Deploy Node to Network
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT MERCHANT */}
      {editingMerchant && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in zoom-in-95 duration-200">
          <div className="bg-[#020617] border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl">
            <h3 className="text-xl font-black uppercase mb-8 italic">Modify Node: {editingMerchant.business_name}</h3>
            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label className="text-[8px] font-black uppercase text-slate-500 block mb-2 ml-1">Business Name</label>
                <input className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm outline-none focus:border-red-600" value={editingMerchant.business_name} onChange={(e) => setEditingMerchant({...editingMerchant, business_name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[8px] font-black uppercase text-slate-500 block mb-2">Plan Tier</label>
                  <select className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm outline-none" value={editingMerchant.plan_tier} onChange={(e) => setEditingMerchant({...editingMerchant, plan_tier: e.target.value})}>
                    <option value="Essential">Essential</option>
                    <option value="Professional">Professional</option>
                  </select>
                </div>
                <div>
                  <label className="text-[8px] font-black uppercase text-slate-500 block mb-2">WhatsApp Link</label>
                  <input className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm outline-none focus:border-red-600" value={editingMerchant.whatsapp} onChange={(e) => setEditingMerchant({...editingMerchant, whatsapp: e.target.value})} />
                </div>
              </div>
              <div className="flex gap-3">
                  <button type="button" onClick={() => setEditingMerchant(null)} className="flex-1 bg-slate-800 text-white py-4 rounded-2xl text-[10px] font-black uppercase hover:bg-slate-700 transition-all">Cancel</button>
                  <button type="submit" className="flex-[2] bg-red-600 text-white py-4 rounded-2xl text-[10px] font-black uppercase hover:bg-red-500 transition-all flex items-center justify-center gap-2">
                    <Save size={16} /> Update Node
                  </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}