import React, { useState, useMemo } from 'react';
import { 
  ChefHat, Flame, Clock, AlertTriangle, CheckCircle2, 
  LogOut, Utensils, ClipboardList, TrendingUp, 
  Package, Users, Timer, Bell, Search, Filter, 
  Printer, ChevronRight, FileText, Activity
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from 'recharts';

const MOCK_KITCHEN_ORDERS = [
  { id: 1, table: 'Mesa 4', waiter: 'Juan P.', time: '12:45', status: 'RETRASADO', items: [
    { name: 'Ribeye 400g', qty: 1, notes: 'Termino Medio - Sin Sal' },
    { name: 'Ensalada Cesar', qty: 2, notes: 'Aderezo aparte' }
  ]},
  { id: 2, table: 'Mesa 2', waiter: 'Ana G.', time: '05:12', status: 'PREPARANDO', items: [
    { name: 'Tacos de Ribeye', qty: 3, notes: '' },
    { name: 'Guacamole', qty: 1, notes: 'Sin cebolla' }
  ]},
  { id: 3, table: 'Mesa 8', waiter: 'Luis T.', time: '02:30', status: 'PREPARANDO', items: [
    { name: 'Hamburguesa Maia', qty: 2, notes: 'Con tocino extra' }
  ]}
];

const MOCK_INVENTORY_ALERTS = [
  { id: 1, item: 'Ribeye 400g', stock: '5 kg', min: '10 kg', status: 'CRITICO' },
  { id: 2, item: 'Vino Tinto Casa', stock: '12 botellas', min: '15 botellas', status: 'BAJO' },
  { id: 3, item: 'Aceite de Oliva', stock: '2 L', min: '5 L', status: 'CRITICO' }
];

export const KitchenManagerView = ({ onLogout }: { onLogout?: () => void }) => {
  const [activeTab, setActiveTab] = useState<'KDS' | 'DASHBOARD' | 'INVENTARIO' | 'PERSONAL'>('KDS');
  const [orders, setOrders] = useState(MOCK_KITCHEN_ORDERS);

  const stats = useMemo(() => [
    { label: 'Pedidos Activos', value: '14', icon: ClipboardList, color: '#3b82f6' },
    { label: 'Tiempo Promedio', value: '18m', icon: Timer, color: '#eab308' },
    { label: 'Eficiencia', value: '96%', icon: Activity, color: '#22c55e' },
    { label: 'Alertas Stock', value: '3', icon: Package, color: '#ef4444' }
  ], []);

  const renderKDS = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
      {orders.map(order => (
        <div key={order.id} className={`bg-black/60 border-[3px] ${order.status === 'RETRASADO' ? 'border-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.3)]' : 'border-white/10'} rounded-[2.5rem] p-6 flex flex-col`}>
          <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
            <div>
              <h4 className="text-2xl font-black text-white tracking-tighter">{order.table}</h4>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest">Mesero: {order.waiter}</p>
            </div>
            <div className={`px-4 py-2 rounded-xl text-xs font-black ${order.status === 'RETRASADO' ? 'bg-rose-500/20 text-rose-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
              {order.time} MIN
            </div>
          </div>
          
          <div className="flex-1 space-y-4 mb-8">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sm font-black text-[#22c55e] shrink-0">
                  {item.qty}
                </div>
                <div>
                  <p className="text-base font-bold text-white leading-tight">{item.name}</p>
                  {item.notes && <p className="text-[10px] text-rose-400 uppercase font-black mt-1">{item.notes}</p>}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
              Imprimir
            </button>
            <button 
              onClick={() => setOrders(prev => prev.filter(o => o.id !== order.id))}
              className="py-4 bg-emerald-500 text-black rounded-2xl text-[10px] font-black uppercase tracking-widest hover:shadow-[0_0_20px_#22c55e] transition-all"
            >
              Listo
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-black/40 border border-white/10 rounded-[2.5rem] p-8">
          <h4 className="text-sm font-black text-white uppercase tracking-[0.3em] mb-8">Producción por Hora</h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { time: '12:00', orders: 12 },
                { time: '13:00', orders: 25 },
                { time: '14:00', orders: 18 },
                { time: '15:00', orders: 10 },
                { time: '16:00', orders: 8 },
                { time: '17:00', orders: 15 },
              ]}>
                <defs>
                  <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #22c55e', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="orders" stroke="#22c55e" fillOpacity={1} fill="url(#colorOrders)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-black/40 border border-white/10 rounded-[2.5rem] p-8">
          <h4 className="text-sm font-black text-white uppercase tracking-[0.3em] mb-8">Platillos más Vendidos</h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Ribeye', qty: 45 },
                { name: 'Tacos', qty: 38 },
                { name: 'Ensalada', qty: 32 },
                { name: 'Burger', qty: 28 },
                { name: 'Pasta', qty: 22 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #22c55e', borderRadius: '12px' }} />
                <Bar dataKey="qty" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-screen w-full bg-[#020402] text-white flex flex-col font-['Inter'] overflow-hidden">
      {/* Header */}
      <header className="h-20 bg-black/80 border-b border-[#22c55e]/30 flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-6">
          <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-500 flex items-center justify-center">
            <ChefHat className="w-6 h-6 text-orange-500" />
          </div>
          <div>
            <h1 className="text-xs font-black uppercase tracking-[0.5em] text-orange-500">KITCHEN MASTER CONTROL</h1>
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Gerencia de Producción y Cocina</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-6 py-2">
            <div className="flex flex-col items-end">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Status Cocina</span>
              <span className="text-[10px] font-black text-[#22c55e] uppercase tracking-widest">Operativo L5</span>
            </div>
            <div className="w-2 h-2 bg-[#22c55e] rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
          </div>
          <button onClick={onLogout} className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-24 border-r border-white/10 bg-black/40 flex flex-col items-center py-8 gap-8 shrink-0">
          <button onClick={() => setActiveTab('KDS')} className={`p-4 rounded-2xl transition-all ${activeTab === 'KDS' ? 'bg-orange-500/20 text-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <ClipboardList className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('DASHBOARD')} className={`p-4 rounded-2xl transition-all ${activeTab === 'DASHBOARD' ? 'bg-orange-500/20 text-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <TrendingUp className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('INVENTARIO')} className={`p-4 rounded-2xl transition-all ${activeTab === 'INVENTARIO' ? 'bg-orange-500/20 text-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <Package className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('PERSONAL')} className={`p-4 rounded-2xl transition-all ${activeTab === 'PERSONAL' ? 'bg-orange-500/20 text-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <Users className="w-6 h-6" />
          </button>
        </div>

        {/* Main Area */}
        <main className="flex-1 overflow-y-auto p-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-black/40 border border-white/10 rounded-[2rem] p-6 flex items-center justify-between group hover:border-[#22c55e]/30 transition-all">
                  <div>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className="text-3xl font-black text-white">{stat.value}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-[#22c55e]/10 transition-all" style={{ color: stat.color }}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              ))}
            </div>

            {activeTab === 'KDS' && renderKDS()}
            {activeTab === 'DASHBOARD' && renderDashboard()}
            
            {activeTab === 'INVENTARIO' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Alertas de <span className="text-orange-500">Suministros</span></h3>
                  <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10">Ver Inventario Completo</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {MOCK_INVENTORY_ALERTS.map(alert => (
                    <div key={alert.id} className="p-6 rounded-[2rem] bg-black/40 border border-white/10 flex flex-col gap-4">
                      <div className="flex justify-between items-start">
                        <div className="p-3 rounded-xl bg-rose-500/10 text-rose-500">
                          <AlertTriangle className="w-6 h-6" />
                        </div>
                        <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest ${alert.status === 'CRITICO' ? 'bg-rose-500 text-white' : 'bg-amber-500 text-black'}`}>
                          {alert.status}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-white uppercase">{alert.item}</h4>
                        <div className="flex justify-between mt-4 pt-4 border-t border-white/5">
                          <div>
                            <p className="text-[8px] font-black text-slate-500 uppercase">Stock Actual</p>
                            <p className="text-sm font-bold text-white">{alert.stock}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[8px] font-black text-slate-500 uppercase">Mínimo</p>
                            <p className="text-sm font-bold text-slate-400">{alert.min}</p>
                          </div>
                        </div>
                      </div>
                      <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white/10">Generar Orden de Compra</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'PERSONAL' && (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                <Users className="w-20 h-20 text-slate-700" />
                <h3 className="text-2xl font-black text-white uppercase tracking-widest">Gestión de Brigada</h3>
                <p className="text-slate-500 max-w-md">Control de asistencia, roles de cocina, estaciones y desempeño de cocineros y stewards.</p>
                <button className="px-10 py-4 bg-orange-500 text-black rounded-2xl font-black text-[10px] uppercase tracking-[0.2em]">Configurar Brigada</button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
