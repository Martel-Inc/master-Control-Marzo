import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { TrendingUp, Activity, LayoutDashboard, Calendar, ChevronDown } from 'lucide-react';

const DATE_RANGES = [
  { id: 'today', label: 'Hoy' },
  { id: 'yesterday', label: 'Ayer' },
  { id: 'week', label: 'Esta Semana' },
  { id: 'month', label: 'Este Mes' },
  { id: 'custom', label: 'Personalizado' }
];

export const DashboardView = ({ company, role }) => {
  const [dateRange, setDateRange] = useState('month');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const lineData = [
    { name: 'Lun', val: 12000, ef: 85 }, { name: 'Mar', val: 21000, ef: 92 }, { name: 'Mie', val: 18000, ef: 88 },
    { name: 'Jue', val: 24000, ef: 95 }, { name: 'Vie', val: 22000, ef: 90 }, { name: 'Sab', val: 30000, ef: 98 }, { name: 'Dom', val: 28000, ef: 94 }
  ];
  const pieData = [
    { name: 'Ventas', value: 850 }, { name: 'Sistemas', value: 450 }, { name: 'Cocina', value: 400 }, { name: 'Admin', value: 300 }
  ];
  const radarData = [
    { subject: 'Calidad', A: 142, fullMark: 150 }, { subject: 'Tiempo', A: 138, fullMark: 150 },
    { subject: 'Asistencia', A: 146, fullMark: 150 }, { subject: 'Liderazgo', A: 149, fullMark: 150 },
    { subject: 'Ventas', A: 145, fullMark: 150 }, { subject: 'Orden', A: 135, fullMark: 150 },
  ];
  const COLORS = ['#22c55e', '#a855f7', '#3b82f6', '#ffffff'];

  const renderDateSelector = () => (
    <div className="flex items-center gap-2 bg-black/40 border border-[#22c55e]/30 rounded-2xl p-1.5 mb-8 w-fit">
      {DATE_RANGES.map(range => (
        <button
          key={range.id}
          onClick={() => {
            setDateRange(range.id);
            if (range.id === 'custom') setShowDatePicker(true);
            else setShowDatePicker(false);
          }}
          className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${dateRange === range.id ? 'bg-[#22c55e] text-black shadow-[0_0_10px_rgba(34,197,94,0.4)]' : 'text-slate-500 hover:text-white'}`}
        >
          {range.label}
        </button>
      ))}
      {showDatePicker && (
        <div className="flex items-center gap-2 px-4 border-l border-white/10">
          <input type="date" className="bg-transparent text-white text-[9px] font-black outline-none" />
          <span className="text-slate-500 text-[9px]">-</span>
          <input type="date" className="bg-transparent text-white text-[9px] font-black outline-none" />
        </div>
      )}
    </div>
  );

  return (
    _jsxs("div", { className: "pb-20 animate-in fade-in slide-in-from-bottom-6 duration-800", children: [
      renderDateSelector(),
      _jsxs("div", { className: "grid grid-cols-12 gap-6", children: [
        _jsxs("div", { className: "col-span-12 xl:col-span-8 border-[3px] border-[#22c55e] shadow-[0_0_20px_rgba(34,197,94,0.3)] bg-black/40 backdrop-blur-3xl rounded-[3rem] p-10 relative overflow-hidden flex flex-col justify-between min-h-[350px]", children: [
          _jsx("div", { className: "absolute top-0 right-0 p-10 opacity-10 pointer-events-none", children: _jsx(LayoutDashboard, { size: 200 }) }),
          _jsxs("div", { className: "relative z-10 flex items-center gap-6 mb-10", children: [
            _jsx("div", { className: "w-16 h-16 rounded-3xl border-[3px] border-[#22c55e] shadow-[0_0_15px_rgba(34,197,94,0.4)] overflow-hidden bg-black p-1", children: _jsx("img", { src: `https://i.pravatar.cc/150?u=${role}`, alt: "User", className: "w-full h-full object-cover rounded-2xl" }) }),
            _jsxs("div", { children: [
              _jsx("p", { className: "text-[#22c55e] text-[10px] font-black uppercase tracking-[0.6em] leading-none mb-2", children: "MAIA ERP CORE" }),
              _jsxs("h2", { className: "text-4xl font-black text-white tracking-tighter", children: ["Bienvenido, ", company.name] }),
              _jsx("p", { className: "text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-[0.3em]", children: "PANEL ADMINISTRATIVO GENERAL" })
            ] })
          ] }),
          _jsxs("div", { className: "flex flex-wrap gap-10 lg:gap-20 relative z-10", children: [
            _jsxs("div", { children: [
              _jsx("p", { className: "text-3xl font-black text-white", children: "$452.8K" }),
              _jsxs("p", { className: "text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mt-2 flex items-center gap-3", children: ["FLUJO DE CAJA MES ", _jsx("span", { className: "w-4 h-0.5 bg-[#22c55e] rounded-full" })] })
            ] }),
            _jsxs("div", { children: [
              _jsx("p", { className: "text-3xl font-black text-white", children: "96.4%" }),
              _jsxs("p", { className: "text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mt-2 flex items-center gap-3", children: ["EFICIENCIA GLOBAL ", _jsx("span", { className: "w-4 h-0.5 bg-purple-500 rounded-full" })] })
            ] }),
            _jsxs("div", { children: [
              _jsx("p", { className: "text-3xl font-black text-white", children: "2,000" }),
              _jsxs("p", { className: "text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mt-2 flex items-center gap-3", children: ["TOTAL REGISTROS ", _jsx("span", { className: "w-4 h-0.5 bg-blue-500 rounded-full" })] })
            ] })
          ] })
        ] }),
        _jsxs("div", { className: "col-span-12 xl:col-span-4 grid grid-cols-2 gap-4", children: [
          _jsx(SmallCard, { label: "TAREAS OK", val: "1.89K", pct: 94, color: "#22c55e" }),
          _jsx(SmallCard, { label: "INGRESOS", val: "$248K", pct: 82, color: "#3b82f6" }),
          _jsx(SmallCard, { label: "TRÁFICO", val: "89.2K", spark: true, data: lineData, color: "#a855f7" }),
          _jsx(SmallCard, { label: "INCIDENCIAS", val: "0.02%", spark: true, data: lineData, color: "#ffffff" })
        ] }),
        _jsxs("div", { className: "col-span-12 lg:col-span-8 border-[3px] border-[#22c55e] shadow-[0_0_20px_rgba(34,197,94,0.3)] bg-black/40 backdrop-blur-3xl rounded-[3rem] p-10", children: [
          _jsxs("div", { className: "flex justify-between items-center mb-10", children: [
            _jsx("h3", { className: "text-xs font-black text-white uppercase tracking-[0.5em]", children: "ANÁLISIS DE CARGA OPERATIVA" }),
            _jsx("span", { className: "text-[9px] font-black text-[#22c55e] uppercase tracking-widest border border-[#22c55e]/30 px-3 py-1 rounded-lg", children: "VOLUMEN MASIVO" })
          ] }),
          _jsx("div", { className: "h-[280px]", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: 
            _jsxs(BarChart, { data: lineData.map(d => ({ ...d, val: d.val / 100 })), children: [
              _jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false, stroke: "#ffffff05" }),
              _jsx(XAxis, { dataKey: "name", axisLine: false, tickLine: false, tick: { fontSize: 10, fontWeight: 900, fill: '#64748b' } }),
              _jsx(YAxis, { hide: true }),
              _jsx(Tooltip, { cursor: { fill: 'rgba(255,255,255,0.03)' }, contentStyle: { backgroundColor: '#000', border: '2px solid #22c55e', borderRadius: '16px', boxShadow: '0 0 20px rgba(34,197,94,0.3)' } }),
              _jsx(Bar, { dataKey: "val", fill: "#22c55e", radius: [6, 6, 0, 0], barSize: 34 })
            ] })
          }) })
        ] }),
        _jsxs("div", { className: "col-span-12 lg:col-span-4 border-[3px] border-[#22c55e] shadow-[0_0_20px_rgba(34,197,94,0.3)] bg-black/40 backdrop-blur-3xl rounded-[3rem] p-10 flex flex-col items-center justify-center", children: [
          _jsx("h3", { className: "text-xs font-black text-white uppercase tracking-[0.5em] mb-8", children: "DISTRIBUCIÓN" }),
          _jsx("div", { className: "h-[250px] w-full", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: 
            _jsxs(PieChart, { children: [
              _jsx(Pie, { data: pieData, innerRadius: 60, outerRadius: 80, paddingAngle: 5, dataKey: "value", children: pieData.map((_, index) => (_jsx(Cell, { fill: COLORS[index % COLORS.length], stroke: "rgba(0,0,0,0.5)", strokeWidth: 2 }, `cell-${index}`))) }),
              _jsx(Tooltip, { contentStyle: { backgroundColor: '#000', border: '2px solid #22c55e', borderRadius: '16px' } })
            ] })
          }) })
        ] }),
        _jsxs("div", { className: "col-span-12 lg:col-span-4 border-[3px] border-[#22c55e] shadow-[0_0_20px_rgba(34,197,94,0.3)] bg-black/40 backdrop-blur-3xl rounded-[3rem] p-10", children: [
          _jsx("div", { className: "flex justify-between items-center mb-6", children: _jsx("h3", { className: "text-xs font-black text-white uppercase tracking-[0.5em]", children: "MÉTRICAS 360°" }) }),
          _jsx("div", { className: "h-[250px] w-full", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: 
            _jsxs(RadarChart, { cx: "50%", cy: "50%", outerRadius: "70%", data: radarData, children: [
              _jsx(PolarGrid, { stroke: "#ffffff20" }),
              _jsx(PolarAngleAxis, { dataKey: "subject", tick: { fill: '#94a3b8', fontSize: 9, fontWeight: 900 } }),
              _jsx(PolarRadiusAxis, { angle: 30, domain: [0, 150], tick: false, axisLine: false }),
              _jsx(Radar, { name: "Empresa", dataKey: "A", stroke: "#a855f7", strokeWidth: 3, fill: "#a855f7", fillOpacity: 0.3 }),
              _jsx(Tooltip, { contentStyle: { backgroundColor: '#000', border: '2px solid #a855f7', borderRadius: '16px' } })
            ] })
          }) })
        ] }),
        _jsxs("div", { className: "col-span-12 lg:col-span-8 border-[3px] border-[#22c55e] shadow-[0_0_20px_rgba(34,197,94,0.3)] bg-black/40 backdrop-blur-3xl rounded-[3rem] p-10", children: [
          _jsxs("div", { className: "flex justify-between items-center mb-10", children: [
            _jsx("h3", { className: "text-xs font-black text-white uppercase tracking-[0.5em]", children: "CALIDAD DE EJECUCIÓN" }),
            _jsx("span", { className: "text-[9px] font-black text-purple-400 uppercase tracking-widest border border-purple-400/30 px-3 py-1 rounded-lg", children: "PRECISIÓN MASTER" })
          ] }),
          _jsx("div", { className: "h-[250px]", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: 
            _jsxs(AreaChart, { data: lineData, children: [
              _jsx("defs", { children: _jsxs("linearGradient", { id: "colorEf", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                _jsx("stop", { offset: "5%", stopColor: "#22c55e", stopOpacity: 0.3 }),
                _jsx("stop", { offset: "95%", stopColor: "#22c55e", stopOpacity: 0 })
              ] }) }),
              _jsx(XAxis, { dataKey: "name", axisLine: false, tickLine: false, tick: { fontSize: 10, fontWeight: 900, fill: '#64748b' } }),
              _jsx(YAxis, { domain: [0, 100], hide: true }),
              _jsx(Tooltip, { contentStyle: { backgroundColor: '#000', border: '2px solid #22c55e', borderRadius: '16px' } }),
              _jsx(Area, { type: "monotone", dataKey: "ef", stroke: "#22c55e", strokeWidth: 4, fillOpacity: 1, fill: "url(#colorEf)" })
            ] })
          }) })
        ] })
      ] })
    ] })
  );
};

const SmallCard = ({ label, val, pct, spark, data, color }) => (
  _jsxs("div", { className: "border-[3px] border-[#22c55e] shadow-[0_0_15px_rgba(34,197,94,0.2)] bg-black/40 backdrop-blur-3xl p-5 rounded-[2.5rem] relative flex flex-col justify-between overflow-hidden group hover:scale-105 transition-all min-h-[160px]", children: [
    _jsxs("div", { className: "flex justify-between items-start relative z-10", children: [
      _jsxs("div", { children: [
        _jsx("p", { className: "text-lg font-black text-white tracking-tighter", children: val }),
        _jsx("p", { className: "text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] mt-1", children: label })
      ] }),
      _jsx("div", { className: "p-1.5 bg-white/5 rounded-lg text-slate-500 group-hover:text-white transition-colors", children: _jsx(Activity, { size: 10 }) })
    ] }),
    _jsx("div", { className: "relative z-10 mt-2", children: spark ? (
      _jsx("div", { className: "h-10 w-full", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: 
        _jsx(LineChart, { data: data, children: _jsx(Line, { type: "monotone", dataKey: "val", stroke: color, strokeWidth: 3, dot: false }) })
      }) })
    ) : (
      _jsxs("div", { className: "space-y-2", children: [
        _jsx("div", { className: "flex justify-between items-center text-[8px] font-black text-slate-500", children: 
          _jsxs("span", { className: "flex items-center gap-1 uppercase tracking-widest text-[#22c55e]", children: [_jsx(TrendingUp, { size: 8 }), " +", pct, "%"] })
        }),
        _jsx("div", { className: "w-full h-1.5 bg-white/5 rounded-full overflow-hidden", children: 
          _jsx("div", { className: "h-full rounded-full transition-all duration-1000", style: { width: `${pct}%`, backgroundColor: color, boxShadow: `0 0 10px ${color}` } })
        })
      ] })
    ) })
  ] })
);
