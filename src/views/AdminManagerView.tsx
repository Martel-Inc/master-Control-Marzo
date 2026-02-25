import React, { useState } from 'react';
import { 
  Wallet, Receipt, FileText, TrendingUp, 
  CreditCard, Building2, PieChart, ArrowUpRight, 
  ArrowDownRight, Calendar, Download, Filter,
  Search, Plus, LogOut, Activity, ShieldCheck
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Cell, PieChart as RePieChart, Pie
} from 'recharts';

const MOCK_FINANCES = [
  { month: 'Ene', ingresos: 450000, egresos: 320000 },
  { month: 'Feb', ingresos: 520000, egresos: 340000 },
  { month: 'Mar', ingresos: 480000, egresos: 310000 },
  { month: 'Abr', ingresos: 610000, egresos: 380000 },
];

export const AdminManagerView = ({ onLogout }: { onLogout?: () => void }) => {
  const [activeTab, setActiveTab] = useState<'FINANZAS' | 'FACTURACION' | 'PROVEEDORES'>('FINANZAS');

  return (
    <div className="h-screen w-full bg-[#020402] text-white flex flex-col font-['Inter'] overflow-hidden">
      <header className="h-20 bg-black/80 border-b border-blue-500/30 flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500 flex items-center justify-center">
            <Building2 className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h1 className="text-xs font-black uppercase tracking-[0.5em] text-blue-500">ADMIN MASTER CONTROL</h1>
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Gerencia de Administración y Finanzas</p>
          </div>
        </div>
        <button onClick={onLogout} className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all">
          <LogOut className="w-5 h-5" />
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-24 border-r border-white/10 bg-black/40 flex flex-col items-center py-8 gap-8 shrink-0">
          <button onClick={() => setActiveTab('FINANZAS')} className={`p-4 rounded-2xl transition-all ${activeTab === 'FINANZAS' ? 'bg-blue-500/20 text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <TrendingUp className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('FACTURACION')} className={`p-4 rounded-2xl transition-all ${activeTab === 'FACTURACION' ? 'bg-blue-500/20 text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <Receipt className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('PROVEEDORES')} className={`p-4 rounded-2xl transition-all ${activeTab === 'PROVEEDORES' ? 'bg-blue-500/20 text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <Users className="w-6 h-6" />
          </button>
        </div>

        <main className="flex-1 overflow-y-auto p-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-black/40 border border-white/10 rounded-[2rem] p-8">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Flujo de Caja</p>
                <p className="text-4xl font-black text-white">$1,240,500</p>
                <div className="flex items-center gap-2 mt-4 text-emerald-500">
                  <ArrowUpRight className="w-4 h-4" />
                  <span className="text-xs font-bold">+8.2% este mes</span>
                </div>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-[2rem] p-8">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Cuentas por Pagar</p>
                <p className="text-4xl font-black text-rose-500">$340,200</p>
                <p className="text-[10px] font-bold text-slate-500 mt-2">12 facturas pendientes</p>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-[2rem] p-8">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Presupuesto Ejecutado</p>
                <p className="text-4xl font-black text-blue-500">64%</p>
                <div className="w-full bg-white/5 h-2 rounded-full mt-4">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: '64%' }}></div>
                </div>
              </div>
            </div>

            {activeTab === 'FINANZAS' && (
              <div className="bg-black/40 border border-white/10 rounded-[3rem] p-10">
                <h3 className="text-xl font-black text-white uppercase tracking-widest mb-8">Balance de Operación</h3>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_FINANCES}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="month" stroke="#64748b" fontSize={12} axisLine={false} tickLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #3b82f6', borderRadius: '12px' }} />
                      <Bar dataKey="ingresos" fill="#22c55e" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="egresos" fill="#ef4444" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
