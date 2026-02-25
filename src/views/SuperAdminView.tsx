import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { PLAN_DETAILS } from '@/constants';
import { Activity, Search, Zap, Edit3, Star, Crown } from 'lucide-react';

export const SuperAdminView = () => {
  const [tab, setTab] = useState('kpis');

  const historicoEmpresas = [
    { name: 'Ene', val: 120 }, { name: 'Feb', val: 210 }, { name: 'Mar', val: 180 },
    { name: 'Abr', val: 240 }, { name: 'May', val: 320 }, { name: 'Jun', val: 450 }
  ];
  const ingresosPaquetes = [
    { name: 'Trial', income: 0 },
    { name: 'Gold', income: 133052 },
    { name: 'Premium', income: 79800 },
    { name: 'Master', income: 224850 }
  ];
  const distribucionPlanes = [
    { name: 'Trial', value: 400 }, { name: 'Premium', value: 300 }, { name: 'Gold', value: 200 }, { name: 'Master', value: 100 }
  ];
  const metasSistema = [
    { subject: 'Uptime', A: 145, fullMark: 150 },
    { subject: 'Soporte', A: 120, fullMark: 150 },
    { subject: 'Ventas', A: 135, fullMark: 150 },
    { subject: 'Retención', A: 140, fullMark: 150 },
    { subject: 'Churn', A: 30, fullMark: 150 },
  ];
  const actividadRealTime = [
    { time: '08:00', users: 340 }, { time: '12:00', users: 890 }, { time: '16:00', users: 720 }, { time: '20:00', users: 450 }
  ];
  const funnelVentas = [
    { name: 'Leads', total: 1200, conv: 800 },
    { name: 'Pruebas', total: 600, conv: 420 },
    { name: 'Pagos', total: 300, conv: 280 },
  ];
  const COLORS = ['#22c55e', '#3b82f6', '#a855f7', '#ffffff'];

  return (
    _jsxs("div", { className: "space-y-12 animate-in fade-in duration-500 pb-20", children: [
      _jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-8", children: [
        _jsxs("div", { children: [
          _jsxs("h2", { className: "text-4xl font-black text-white tracking-tighter uppercase italic", children: ["Protocolo ", _jsx("span", { className: "text-[#22c55e]", children: "Omni" }), " Maestro"] }),
          _jsxs("p", { className: "text-[#22c55e] font-black text-[11px] uppercase tracking-[0.6em] mt-2 flex items-center gap-3", children: [_jsx("span", { className: "w-8 h-0.5 bg-[#22c55e] rounded-full" }), " CONTROL CENTRAL DE LA NUBE"] })
        ] }),
        _jsxs("div", { className: "flex bg-black/80 p-1.5 rounded-3xl border-[3px] border-[#22c55e] shadow-[0_0_20px_rgba(34,197,94,0.2)] backdrop-blur-xl", children: [
          _jsx("button", { onClick: () => setTab('kpis'), className: `px-8 py-3 rounded-3xl text-[11px] font-black uppercase tracking-widest transition-all ${tab === 'kpis' ? 'bg-[#22c55e] text-black shadow-lg' : 'text-slate-400'}`, children: "Estadísticas" }),
          _jsx("button", { onClick: () => setTab('planes'), className: `px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${tab === 'planes' ? 'bg-[#22c55e] text-black shadow-lg' : 'text-slate-400'}`, children: "Paquetes" }),
          _jsx("button", { onClick: () => setTab('clientes'), className: `px-8 py-3 rounded-3xl text-[11px] font-black uppercase tracking-widest transition-all ${tab === 'clientes' ? 'bg-[#22c55e] text-black shadow-lg' : 'text-slate-400'}`, children: "Clientes" })
        ] })
      ] }),
      tab === 'kpis' && (
        _jsxs("div", { className: "grid grid-cols-12 gap-8", children: [
          _jsx(StatCard, { label: "PRUEBAS ACTIVAS", val: "42", icon: _jsx(Activity, {}), color: "#22c55e", trend: "+12%", className: "col-span-3" }),
          _jsx(StatCard, { label: "PAQUETES GOLD", val: "148", icon: _jsx(Zap, {}), color: "#eab308", trend: "+5%", className: "col-span-3" }),
          _jsx(StatCard, { label: "TOTAL PREMIUM", val: "200", icon: _jsx(Star, {}), color: "#3b82f6", trend: "+2%", className: "col-span-3" }),
          _jsx(StatCard, { label: "EMPRESAS MASTER", val: "150", icon: _jsx(Crown, {}), color: "#a855f7", trend: "+15%", className: "col-span-3" }),
          _jsx(ChartBox, { title: "FLUJO DE INGRESOS MENSUAL", className: "col-span-12 lg:col-span-8", children: 
            _jsx(ResponsiveContainer, { width: "100%", height: 320, children: 
              _jsxs(AreaChart, { data: historicoEmpresas, children: [
                _jsx("defs", { children: _jsxs("linearGradient", { id: "colorVal", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                  _jsx("stop", { offset: "5%", stopColor: "#22c55e", stopOpacity: 0.4 }),
                  _jsx("stop", { offset: "95%", stopColor: "#22c55e", stopOpacity: 0 })
                ] }) }),
                _jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#ffffff05", vertical: false }),
                _jsx(XAxis, { dataKey: "name", axisLine: false, tickLine: false, tick: { fill: '#64748b', fontSize: 10, fontWeight: 900 } }),
                _jsx(YAxis, { hide: true }),
                _jsx(Tooltip, { contentStyle: { backgroundColor: '#000', border: '2px solid #22c55e', borderRadius: '16px' } }),
                _jsx(Area, { type: "monotone", dataKey: "val", stroke: "#22c55e", strokeWidth: 5, fillOpacity: 1, fill: "url(#colorVal)" })
              ] })
            })
          }),
          _jsx(ChartBox, { title: "DISTRIBUCIÓN DE PLANES", className: "col-span-12 lg:col-span-4", children: 
            _jsx(ResponsiveContainer, { width: "100%", height: 320, children: 
              _jsxs(PieChart, { children: [
                _jsx(Pie, { data: distribucionPlanes, innerRadius: 70, outerRadius: 100, paddingAngle: 8, dataKey: "value", children: distribucionPlanes.map((_, index) => (_jsx(Cell, { key: `cell-${index}`, fill: COLORS[index % COLORS.length] }))) }),
                _jsx(Tooltip, { contentStyle: { backgroundColor: '#000', border: '2px solid #22c55e', borderRadius: '16px' } })
              ] })
            })
          })
        ] })
      ),
      tab === 'planes' && (
        _jsxs("div", { className: "bg-black/40 backdrop-blur-3xl rounded-[4rem] p-12 border-[4px] border-[#22c55e] shadow-[0_0_30px_rgba(34,197,94,0.2)]", children: [
          _jsxs("div", { className: "flex justify-between items-center mb-12", children: [
            _jsx("h3", { className: "text-2xl font-black text-white tracking-widest uppercase", children: "Editor de Paquetes Maestros" }),
            _jsx("button", { className: "px-8 py-4 bg-[#22c55e] text-black rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-[0_0_20px_#22c55e]", children: "Añadir Nueva Promoción" })
          ] }),
          _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8", children: Object.entries(PLAN_DETAILS).map(([key, details]) => (
            _jsxs("div", { key: key, className: "p-8 bg-white/5 rounded-[2.5rem] border-[3px] border-white/5 space-y-6", children: [
              _jsxs("div", { className: "flex justify-between items-center", children: [
                _jsxs("span", { className: "text-[10px] font-black text-slate-500 uppercase tracking-widest", children: ["ID: ", key] }),
                _jsx(Edit3, { className: "w-4 h-4 text-[#22c55e] cursor-pointer" })
              ] }),
              _jsx("h4", { className: "text-xl font-black text-white tracking-tighter", children: details.name }),
              _jsxs("p", { className: "text-4xl font-black text-[#22c55e] tracking-tighter", children: ["$", details.price] }),
              _jsxs("div", { className: "space-y-3 pt-4 border-t border-white/5", children: [
                _jsxs("p", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-between", children: ["EMPLEADOS: ", _jsx("span", { className: "text-white", children: details.limits.employees })] }),
                _jsxs("p", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-between", children: ["SUPERVISORES: ", _jsx("span", { className: "text-white", children: details.limits.supervisors })] })
              ] })
            ] })
          )) })
        ] })
      ),
      tab === 'clientes' && (
        _jsxs("div", { className: "bg-black/40 backdrop-blur-3xl rounded-[4rem] p-12 border-[4px] border-[#22c55e] shadow-[0_0_30px_rgba(34,197,94,0.2)]", children: [
          _jsxs("div", { className: "flex justify-between items-center mb-16", children: [
            _jsx("h3", { className: "text-2xl font-black text-white tracking-widest uppercase", children: "Gestión de Clientes y Suscripciones" }),
            _jsxs("div", { className: "relative", children: [
              _jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" }),
              _jsx("input", { type: "text", placeholder: "BUSCAR EMPRESA...", className: "bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-[#22c55e]" })
            ] })
          ] }),
          _jsx("div", { className: "overflow-x-auto", children: 
            _jsxs("table", { className: "w-full text-left", children: [
              _jsx("thead", { className: "text-[10px] font-black text-[#22c55e] uppercase tracking-[0.4em] border-b border-white/10", children: 
                _jsxs("tr", { children: [
                  _jsx("th", { className: "px-8 py-6", children: "CLIENTE" }),
                  _jsx("th", { className: "px-8 py-6", children: "PAQUETE ACTUAL" }),
                  _jsx("th", { className: "px-8 py-6", children: "MÓDULOS ACTIVOS" }),
                  _jsx("th", { className: "px-8 py-6 text-right", children: "ACCIONES" })
                ] })
              }),
              _jsx("tbody", { className: "divide-y divide-white/5", children: [1, 2, 3].map(i => (
                _jsxs("tr", { key: i, className: "hover:bg-white/5 transition-all", children: [
                  _jsxs("td", { className: "px-8 py-8 font-black text-white text-xs tracking-widest", children: ["Empresa ", i, " S.A. de C.V."] }),
                  _jsx("td", { className: "px-8 py-8", children: 
                    _jsxs("div", { className: "flex items-center gap-3", children: [
                      _jsx("div", { className: "w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_#6366f1]" }),
                      _jsx("span", { className: "text-[10px] font-black text-indigo-400 uppercase tracking-widest", children: "GOLD PACK" })
                    ] })
                  }),
                  _jsx("td", { className: "px-8 py-8", children: 
                    _jsxs("div", { className: "flex gap-2", children: [
                      _jsx("span", { className: "px-3 py-1 bg-purple-500/10 text-purple-400 rounded-lg text-[8px] font-black border border-purple-500/30", children: "RESTAURANT" }),
                      _jsx("span", { className: "px-3 py-1 bg-purple-500/10 text-purple-400 rounded-lg text-[8px] font-black border border-purple-500/30", children: "RRHH" })
                    ] })
                  }),
                  _jsx("td", { className: "px-8 py-8 text-right", children: 
                    _jsx("button", { className: "px-6 py-2 border-2 border-[#22c55e] text-[#22c55e] rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-[#22c55e] hover:text-black transition-all", children: "Modificar Plan" })
                  })
                ] })
              )) })
            ] })
          })
        ] })
      )
    ] })
  );
};

const StatCard = ({ label, val, icon, color, trend, className }) => (
  _jsxs("div", { className: `bg-black/40 border-[4px] border-[#22c55e] shadow-[0_0_20px_rgba(34,197,94,0.2)] p-10 rounded-[3rem] flex items-center justify-between group hover:scale-105 transition-all cursor-default relative overflow-hidden ${className}`, children: [
    _jsxs("div", { className: "relative z-10", children: [
      _jsx("p", { className: "text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-3", children: label }),
      _jsxs("div", { className: "flex items-end gap-3", children: [
        _jsx("p", { className: "text-4xl font-black text-white tracking-tighter", children: val }),
        _jsx("span", { className: "text-[9px] font-black text-[#22c55e] mb-2", children: trend })
      ] })
    ] }),
    _jsx("div", { className: "p-5 bg-white/5 rounded-3xl group-hover:bg-[#22c55e]/10 transition-all", style: { color: color }, children: React.cloneElement(icon, { size: 32 }) })
  ] })
);

const ChartBox = ({ title, children, className }) => (
  _jsxs("div", { className: `bg-black/40 backdrop-blur-3xl border-[4px] border-[#22c55e] shadow-[0_0_30px_rgba(34,197,94,0.25)] rounded-[4rem] p-12 relative overflow-hidden ${className}`, children: [
    _jsxs("h4", { className: "text-[11px] font-black text-white uppercase tracking-[0.8em] mb-12 flex items-center gap-4", children: [
      _jsx("span", { className: "w-1.5 h-1.5 bg-[#22c55e] rounded-full" }),
      title
    ] }),
    children
  ] })
);
