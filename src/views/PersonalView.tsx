import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { Search, UserMinus, Award, Zap, CalendarCheck } from 'lucide-react';

export const PersonalView = () => {
  const employees = [
    { name: 'Ana Martínez', area: 'Sistemas', status: 'Presente', late: 0, quality: 98, avatar: 'https://i.pravatar.cc/150?u=ana' },
    { name: 'Carlos Ruíz', area: 'Operación', status: 'Retardo', late: 4, quality: 72, avatar: 'https://i.pravatar.cc/150?u=carlos' },
    { name: 'Elena Gómez', area: 'Ventas', status: 'Presente', late: 2, quality: 85, avatar: 'https://i.pravatar.cc/150?u=elena' },
  ];

  return (
    _jsxs("div", { className: "space-y-8 animate-in fade-in duration-700", children: [
      _jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-6", children: [
        _jsxs("div", { children: [
          _jsx("h2", { className: "text-3xl font-black text-white tracking-tighter uppercase", children: "Personal y Asistencia" }),
          _jsx("p", { className: "text-slate-300 font-medium", children: "Gestión integral de colaboradores" })
        ] }),
        _jsxs("div", { className: "flex gap-3", children: [
          _jsxs("button", { className: "px-5 py-3 bg-slate-950/40 border-[3px] border-[#22c55e] text-[#22c55e] rounded-2xl font-black text-[10px] uppercase shadow-[0_0_6px_#a855f7] hover:scale-105 transition-all flex items-center gap-2", children: [_jsx(CalendarCheck, { className: "w-4 h-4" }), " ASIGNAR DESCANSOS"] }),
          _jsxs("button", { className: "px-5 py-3 bg-[#22c55e] text-slate-950 rounded-2xl font-black text-[10px] uppercase shadow-[0_0_10px_#22c55e] hover:scale-105 transition-all flex items-center gap-2", children: [_jsx(Zap, { className: "w-4 h-4" }), " REGISTRAR PERMISO"] })
        ] })
      ] }),
      _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
        _jsxs("div", { className: "lg:col-span-2 bg-slate-900/40 backdrop-blur-3xl rounded-[3rem] shadow-[0_0_6px_#a855f7] border-[3px] border-[#22c55e] overflow-hidden", children: [
          _jsx("div", { className: "p-8 border-b border-white/10", children: 
            _jsxs("div", { className: "relative max-w-md", children: [
              _jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#22c55e]" }),
              _jsx("input", { type: "text", placeholder: "Buscar colaborador...", className: "w-full pl-12 pr-4 py-3.5 bg-slate-950/60 border-[2px] border-[#22c55e]/30 rounded-2xl text-sm font-medium text-white placeholder-slate-500 focus:ring-2 focus:ring-[#22c55e]" })
            ] })
          }),
          _jsxs("table", { className: "w-full text-left", children: [
            _jsx("thead", { className: "bg-slate-950/40 text-[10px] font-black text-[#22c55e] uppercase tracking-[0.2em]", children: 
              _jsxs("tr", { children: [
                _jsx("th", { className: "px-8 py-5", children: "Colaborador" }),
                _jsx("th", { className: "px-8 py-5", children: "Estatus Hoy" }),
                _jsx("th", { className: "px-8 py-5", children: "Eficiencia" }),
                _jsx("th", { className: "px-8 py-5 text-right", children: "Retardos" })
              ] })
            }),
            _jsx("tbody", { className: "divide-y divide-white/5", children: employees.map((emp, i) => (
              _jsxs("tr", { key: i, className: "hover:bg-white/5 transition-colors group", children: [
                _jsx("td", { className: "px-8 py-6", children: 
                  _jsxs("div", { className: "flex items-center gap-4", children: [
                    _jsx("img", { src: emp.avatar, alt: emp.name, className: "w-10 h-10 rounded-2xl border-[2px] border-[#22c55e]/30 shadow-[0_0_5px_#a855f7]" }),
                    _jsxs("div", { children: [
                      _jsx("p", { className: "text-sm font-black text-white", children: emp.name }),
                      _jsx("p", { className: "text-[10px] font-black text-[#22c55e] uppercase tracking-widest", children: emp.area })
                    ] })
                  ] })
                }),
                _jsx("td", { className: "px-8 py-6", children: 
                  _jsx("span", { className: `px-2.5 py-1 rounded-lg text-[10px] font-black uppercase ${emp.status === 'Presente' ? 'bg-[#22c55e]/10 text-[#22c55e]' : 'bg-rose-500/10 text-rose-400'}`, children: emp.status })
                }),
                _jsx("td", { className: "px-8 py-6", children: 
                  _jsxs("div", { className: "flex items-center gap-3", children: [
                    _jsx("div", { className: "w-24 h-2 bg-white/10 rounded-full overflow-hidden", children: 
                      _jsx("div", { className: `h-full ${emp.quality > 90 ? 'bg-[#22c55e]' : 'bg-amber-500'}`, style: { width: `${emp.quality}%` } })
                    }),
                    _jsxs("span", { className: "text-xs font-black text-white", children: [emp.quality, "%"] })
                  ] })
                }),
                _jsx("td", { className: "px-8 py-6 text-right", children: 
                  _jsx("span", { className: `text-sm font-black ${emp.late > 0 ? 'text-rose-500 shadow-[0_0_10px_#ef4444]' : 'text-slate-500'}`, children: emp.late })
                })
              ] })
            )) })
          ] })
        ] }),
        _jsxs("div", { className: "space-y-6", children: [
          _jsxs("div", { className: "bg-slate-900/40 backdrop-blur-3xl p-8 rounded-[2.5rem] border-[3px] border-[#22c55e] shadow-[0_0_6px_#a855f7]", children: [
            _jsxs("h4", { className: "text-lg font-black text-white tracking-tighter mb-6 flex items-center gap-3 uppercase", children: [_jsx(Award, { className: "w-6 h-6 text-amber-500" }), " MEJORES EMPLEADOS"] }),
            _jsx("div", { className: "space-y-4", children: employees.sort((a, b) => b.quality - a.quality).slice(0, 3).map((emp, i) => (
              _jsxs("div", { key: i, className: "flex items-center justify-between p-4 bg-slate-950/60 rounded-2xl border border-[#22c55e]/20", children: [
                _jsxs("div", { className: "flex items-center gap-3", children: [
                  _jsx("div", { className: "w-8 h-8 rounded-full bg-[#22c55e] text-slate-950 flex items-center justify-center font-black text-xs italic", children: i + 1 }),
                  _jsx("span", { className: "text-sm font-bold text-white", children: emp.name })
                ] }),
                _jsxs("span", { className: "text-xs font-black text-[#22c55e]", children: [emp.quality, "%"] })
              ] })
            )) })
          ] }),
          _jsxs("div", { className: "bg-rose-600/20 backdrop-blur-3xl p-8 rounded-[2.5rem] border-[3px] border-rose-500/40 shadow-[0_0_10px_#ef4444] text-white relative overflow-hidden group", children: [
            _jsx("div", { className: "absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform", children: _jsx(UserMinus, { className: "w-24 h-24" }) }),
            _jsx("p", { className: "text-[10px] font-black opacity-60 uppercase tracking-widest mb-1", children: "ALERTA: AUSENTISMO" }),
            _jsx("h4", { className: "text-xl font-black mb-4 uppercase", children: "Métricas de Faltas" }),
            _jsxs("div", { className: "flex items-end gap-2", children: [_jsx("span", { className: "text-5xl font-black", children: "12%" }), _jsx("span", { className: "text-xs font-bold mb-2 text-rose-300", children: "+2.4% CRÍTICO" })] })
          ] })
        ] })
      ] })
    ] })
  );
};
