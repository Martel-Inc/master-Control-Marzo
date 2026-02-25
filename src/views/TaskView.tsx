import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState } from 'react';
import { ClipboardList, Plus, UserPlus, Search, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { TaskTypification } from '@/types';

export const TaskView = () => {
  const [view, setView] = useState('assignments');
  const mockDefinitions = [
    { id: '1', name: 'Limpieza Área A', description: 'Limpieza profunda de suelos y ventanas', departmentId: 'dep1', areaId: 'area1', estimatedTime: 45, qualityStandard: 'Sin manchas visibles, olor a pino' },
    { id: '2', name: 'Cierre de Caja', description: 'Corte de terminales y arqueo de efectivo', departmentId: 'dep1', areaId: 'area2', estimatedTime: 20, qualityStandard: 'Diferencia 0 pesos' },
  ];
  const mockAssignments = [
    { id: 'a1', taskId: '1', assignedToId: 'emp1', assignedById: 'admin', departmentId: 'dep1', areaId: 'area1', status: 'STARTED', assignedAt: '2023-10-27T09:00:00Z', startedAt: '2023-10-27T09:15:00Z' },
    { id: 'a2', taskId: '2', assignedToId: 'emp2', assignedById: 'admin', departmentId: 'dep1', areaId: 'area2', status: 'COMPLETED', assignedAt: '2023-10-27T08:00:00Z', startedAt: '2023-10-27T08:05:00Z', completedAt: '2023-10-27T08:20:00Z', typification: TaskTypification.COMPLETADA, qualityScore: 100 },
  ];

  return (
    _jsxs("div", { className: "p-8 space-y-6", children: [
      _jsxs("div", { className: "flex justify-between items-center", children: [
        _jsxs("div", { children: [
          _jsx("h2", { className: "text-2xl font-bold text-slate-900", children: "Gestión de Tareas" }),
          _jsx("p", { className: "text-slate-500", children: "Administra el ciclo de vida de las operaciones" })
        ] }),
        _jsxs("div", { className: "flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm", children: [
          _jsx("button", { onClick: () => setView('assignments'), className: `px-4 py-2 rounded-lg text-sm font-bold transition-all ${view === 'assignments' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`, children: "Asignaciones" }),
          _jsx("button", { onClick: () => setView('definitions'), className: `px-4 py-2 rounded-lg text-sm font-bold transition-all ${view === 'definitions' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`, children: "Catálogo (Alta)" })
        ] })
      ] }),
      _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4", children: [
        _jsxs("div", { className: "bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm", children: [
          _jsx("div", { className: "w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center", children: _jsx(ClipboardList, { className: "w-5 h-5" }) }),
          _jsxs("div", { children: [
            _jsx("p", { className: "text-xs text-slate-400 font-bold", children: "ASIGNADAS" }),
            _jsx("p", { className: "text-xl font-black", children: "24" })
          ] })
        ] }),
        _jsxs("div", { className: "bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm", children: [
          _jsx("div", { className: "w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center", children: _jsx(CheckCircle, { className: "w-5 h-5" }) }),
          _jsxs("div", { children: [
            _jsx("p", { className: "text-xs text-slate-400 font-bold", children: "CONCLUIDAS" }),
            _jsx("p", { className: "text-xl font-black", children: "18" })
          ] })
        ] }),
        _jsxs("div", { className: "bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm", children: [
          _jsx("div", { className: "w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center", children: _jsx(Clock, { className: "w-5 h-5" }) }),
          _jsxs("div", { children: [
            _jsx("p", { className: "text-xs text-slate-400 font-bold", children: "EN PROCESO" }),
            _jsx("p", { className: "text-xl font-black", children: "4" })
          ] })
        ] }),
        _jsxs("div", { className: "bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm", children: [
          _jsx("div", { className: "w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center", children: _jsx(AlertCircle, { className: "w-5 h-5" }) }),
          _jsxs("div", { children: [
            _jsx("p", { className: "text-xs text-slate-400 font-bold", children: "RETARDO" }),
            _jsx("p", { className: "text-xl font-black", children: "2" })
          ] })
        ] })
      ] }),
      _jsxs("div", { className: "bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm", children: [
        _jsxs("div", { className: "p-4 border-b border-slate-100 flex items-center justify-between", children: [
          _jsxs("div", { className: "relative w-72", children: [
            _jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" }),
            _jsx("input", { type: "text", placeholder: "Buscar...", className: "w-full pl-10 pr-4 py-2 bg-slate-50 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 border-none" })
          ] }),
          _jsxs("button", { className: "px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-700", children: [
            view === 'definitions' ? _jsx(Plus, { className: "w-4 h-4" }) : _jsx(UserPlus, { className: "w-4 h-4" }),
            view === 'definitions' ? 'Nueva Tarea Base' : 'Asignar Tarea'
          ] })
        ] }),
        _jsxs("table", { className: "w-full text-left", children: [
          _jsx("thead", { className: "bg-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-widest", children: 
            _jsx("tr", { children: view === 'definitions' ? (
              _jsxs(_Fragment, { children: [
                _jsx("th", { className: "px-6 py-4", children: "Nombre" }),
                _jsx("th", { className: "px-6 py-4", children: "Departamento/Área" }),
                _jsx("th", { className: "px-6 py-4", children: "T. Estimado" }),
                _jsx("th", { className: "px-6 py-4", children: "Estándar Calidad" }),
                _jsx("th", { className: "px-6 py-4" })
              ] })
            ) : (
              _jsxs(_Fragment, { children: [
                _jsx("th", { className: "px-6 py-4", children: "Tarea" }),
                _jsx("th", { className: "px-6 py-4", children: "Asignado a" }),
                _jsx("th", { className: "px-6 py-4", children: "Estado" }),
                _jsx("th", { className: "px-6 py-4", children: "Tipificación" }),
                _jsx("th", { className: "px-6 py-4", children: "Calidad" }),
                _jsx("th", { className: "px-6 py-4" })
              ] })
            ) })
          }),
          _jsx("tbody", { className: "divide-y divide-slate-100", children: view === 'definitions' ? (
            mockDefinitions.map(d => (
              _jsxs("tr", { key: d.id, className: "hover:bg-slate-50 transition-colors", children: [
                _jsxs("td", { className: "px-6 py-4", children: [
                  _jsx("p", { className: "font-bold text-slate-800", children: d.name }),
                  _jsx("p", { className: "text-xs text-slate-400 truncate max-w-xs", children: d.description })
                ] }),
                _jsxs("td", { className: "px-6 py-4 text-sm text-slate-500 font-medium", children: [d.departmentId, " / ", d.areaId] }),
                _jsxs("td", { className: "px-6 py-4 text-sm font-bold text-indigo-600", children: [d.estimatedTime, " min"] }),
                _jsx("td", { className: "px-6 py-4 text-xs text-slate-500", children: d.qualityStandard }),
                _jsx("td", { className: "px-6 py-4 text-right", children: _jsx("button", { className: "text-slate-300 hover:text-slate-600 font-bold text-xs uppercase", children: "Editar" }) })
              ] })
            ))
          ) : (
            mockAssignments.map(a => (
              _jsxs("tr", { key: a.id, className: "hover:bg-slate-50 transition-colors", children: [
                _jsxs("td", { className: "px-6 py-4 font-bold text-slate-800", children: ["Tarea #", a.taskId] }),
                _jsx("td", { className: "px-6 py-4", children: _jsxs("div", { className: "flex items-center gap-2", children: [
                  _jsx("div", { className: "w-6 h-6 rounded-full bg-slate-200" }),
                  _jsx("span", { className: "text-sm font-medium text-slate-600", children: a.assignedToId })
                ] }) }),
                _jsx("td", { className: "px-6 py-4", children: _jsx("span", { className: `px-2 py-1 rounded-lg text-[10px] font-black ${a.status === 'COMPLETED' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`, children: a.status }) }),
                _jsx("td", { className: "px-6 py-4 text-xs font-bold text-slate-500", children: a.typification || 'Pendiente' }),
                _jsx("td", { className: "px-6 py-4", children: a.qualityScore ? (
                  _jsx("div", { className: "w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden", children: _jsx("div", { className: "bg-emerald-500 h-full", style: { width: `${a.qualityScore}%` } }) })
                ) : '—' }),
                _jsx("td", { className: "px-6 py-4 text-right", children: _jsx("button", { className: "px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-600", children: "Evaluar" }) })
              ] })
            ))
          ) })
        ] })
      ] })
    ] })
  );
};
