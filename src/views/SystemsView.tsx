import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { Search, Lock, User } from 'lucide-react';
import { MASTER_MODULES } from '@/constants';

export const SystemsView = () => {
  const [activeTab, setActiveTab] = useState('permissions');
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    _jsxs("div", { className: "space-y-8 animate-in fade-in duration-500 pb-20", children: [
      _jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-6", children: [
        _jsxs("div", { children: [
          _jsx("h2", { className: "text-3xl font-black text-white tracking-tighter uppercase", children: "Sistema Central" }),
          _jsx("p", { className: "text-slate-300 font-medium", children: "Configuración de Accesos y Permisos" })
        ] }),
        _jsxs("div", { className: "flex bg-black p-1 rounded-xl border border-white/10", children: [
          _jsx("button", { onClick: () => setActiveTab('users'), className: `px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'users' ? 'bg-[#22c55e] text-black' : 'text-slate-400'}`, children: "Usuarios" }),
          _jsx("button", { onClick: () => setActiveTab('permissions'), className: `px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'permissions' ? 'bg-[#22c55e] text-black' : 'text-slate-400'}`, children: "Permisos ERP" })
        ] })
      ] }),
      activeTab === 'permissions' && (
        _jsxs("div", { className: "grid grid-cols-12 gap-8", children: [
          _jsxs("div", { className: "col-span-12 md:col-span-4 bg-black/40 border-[3px] border-[#22c55e] rounded-[2.5rem] p-6 h-[600px] overflow-hidden flex flex-col", children: [
            _jsxs("div", { className: "relative mb-6", children: [
              _jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#22c55e]" }),
              _jsx("input", { type: "text", placeholder: "BUSCAR COLABORADOR...", className: "w-full bg-black border border-white/20 rounded-xl py-3 pl-12 pr-4 text-[10px] font-black uppercase text-white outline-none focus:border-[#22c55e]" })
            ] }),
            _jsx("div", { className: "space-y-2 overflow-y-auto pr-2", children: [1, 2, 3, 4, 5].map(i => (
              _jsxs("div", { key: i, onClick: () => setSelectedUser(i.toString()), className: `p-4 rounded-xl border cursor-pointer transition-all ${selectedUser === i.toString() ? 'bg-[#22c55e] border-[#22c55e] text-black' : 'bg-white/5 border-white/10 hover:border-white/30 text-white'}`, children: [
                _jsxs("p", { className: "font-black uppercase text-xs", children: ["Juan Perez ", i] }),
                _jsx("p", { className: `text-[9px] uppercase tracking-widest ${selectedUser === i.toString() ? 'text-black/70' : 'text-slate-500'}`, children: "Cocina • Supervisor" })
              ] }, i)
            )) })
          ] }),
          _jsx("div", { className: "col-span-12 md:col-span-8 bg-black/40 border-[3px] border-white/10 rounded-[2.5rem] p-8 h-[600px] overflow-y-auto", children: selectedUser ? (
            _jsxs("div", { className: "space-y-8 animate-in fade-in slide-in-from-right-4", children: [
              _jsxs("div", { className: "flex items-center gap-4 border-b border-white/10 pb-6", children: [
                _jsx("div", { className: "w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-white", children: _jsx(User, {}) }),
                _jsxs("div", { children: [
                  _jsx("h3", { className: "text-xl font-black text-white uppercase", children: "CONFIGURANDO ACCESO" }),
                  _jsx("p", { className: "text-[10px] text-slate-400 uppercase tracking-widest", children: "Juan Perez • juan.p@maia.com" })
                ] }),
                _jsxs("div", { className: "ml-auto flex gap-2", children: [
                  _jsx("input", { type: "password", placeholder: "PASSWORD SISTEMA", className: "bg-black border border-white/20 px-4 py-2 rounded-lg text-white text-xs" }),
                  _jsx("button", { className: "px-4 py-2 bg-[#22c55e] text-black text-[10px] font-black uppercase rounded-lg", children: "ACTUALIZAR" })
                ] })
              ] }),
              _jsx("div", { className: "space-y-6", children: MASTER_MODULES.map(module => (
                _jsxs("div", { key: module.id, className: "bg-white/5 rounded-2xl border border-white/5 overflow-hidden", children: [
                  _jsxs("div", { className: "p-4 bg-white/5 flex items-center justify-between", children: [
                    _jsxs("div", { className: "flex items-center gap-3", children: [
                      _jsx("div", { className: "text-[#22c55e]", children: module.icon }),
                      _jsx("span", { className: "font-black text-white text-sm uppercase tracking-widest", children: module.name })
                    ] }),
                    _jsxs("div", { className: "flex items-center gap-2", children: [
                      _jsx("span", { className: "text-[9px] text-slate-500 uppercase font-bold mr-2", children: "ACCESO TOTAL" }),
                      _jsx("input", { type: "checkbox", className: "w-4 h-4 accent-[#22c55e]" })
                    ] })
                  ] }),
                  _jsx("div", { className: "p-6 grid grid-cols-1 md:grid-cols-2 gap-6", children: ['DASHBOARD', 'OPERACION', 'REPORTES', 'CONFIG'].map(sub => (
                    _jsxs("div", { key: sub, className: "bg-black/40 p-4 rounded-xl border border-white/5", children: [
                      _jsxs("div", { className: "flex justify-between items-center mb-4", children: [
                        _jsx("span", { className: "text-xs font-bold text-slate-300", children: sub }),
                        _jsx("input", { type: "checkbox", className: "w-4 h-4 accent-[#22c55e]" })
                      ] }),
                      _jsx("div", { className: "grid grid-cols-4 gap-2", children: ['R', 'W', 'C', 'M'].map(perm => (
                        _jsx("button", { key: perm, className: `h-8 rounded text-[9px] font-black border transition-all ${Math.random() > 0.5 ? 'bg-[#22c55e]/20 border-[#22c55e] text-[#22c55e]' : 'bg-transparent border-slate-700 text-slate-600 hover:border-slate-500'}`, children: perm }, perm)
                      )) })
                    ] }, sub)
                  )) })
                ] })
              )) })
            ] })
          ) : (
            _jsxs("div", { className: "h-full flex flex-col items-center justify-center text-slate-600 space-y-4", children: [
              _jsx(Lock, { size: 48 }),
              _jsx("p", { className: "font-black uppercase tracking-widest text-sm", children: "SELECCIONA UN COLABORADOR PARA GESTIONAR PERMISOS" })
            ] })
          ) })
        ] })
      )
    ] })
  );
};
