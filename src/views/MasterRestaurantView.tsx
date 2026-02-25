import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { TableStatus, UserRole } from '@/types';
import { LayoutGrid, ChefHat, Utensils, Activity, Users, Clock, AlertTriangle, CheckCircle2, LogOut, BellRing, Bike, Wallet, UserCog, Coffee, Flame, Plus, Image as ImageIcon, ArrowRight, ClipboardList, Wifi, CalendarPlus, UserPlus, Armchair, Receipt, ArrowLeft, Bell, Zap, CalendarClock, Phone, UserCheck, ListFilter, Printer, Mail, MessageCircle, PlusCircle, MinusCircle, ShieldCheck, Lock, Award } from 'lucide-react';

const STATUS_CONFIG = {
  [TableStatus.READY]: { color: '#22c55e', bg: 'bg-emerald-500/10', label: 'READY', action: 'DISPONIBLE', icon: CheckCircle2 },
  [TableStatus.MANTENIMIENTO]: { color: '#94a3b8', bg: 'bg-slate-800', label: 'MANTENIMIENTO', action: 'HABILITAR', icon: UserCog },
  [TableStatus.ASIGNADA]: { color: '#3b82f6', bg: 'bg-blue-600/20', label: 'ASIGNADA', action: 'TOMAR ORDEN', icon: Users },
  [TableStatus.EN_ATENCION]: { color: '#60a5fa', bg: 'bg-blue-400/10', label: 'EN ATENCIÓN', action: 'MODIFICAR / CERRAR', icon: Coffee },
  [TableStatus.TOMANDO_ORDEN]: { color: '#f97316', bg: 'bg-orange-500/20', label: 'TOMANDO ORDEN', action: 'ENVIAR A COCINA', icon: ClipboardList },
  [TableStatus.ORDEN_TOMADA]: { color: '#a855f7', bg: 'bg-purple-500/20', label: 'ORDEN TOMADA', action: 'ESPERANDO...', icon: Clock },
  [TableStatus.PREPARACION]: { color: '#eab308', bg: 'bg-yellow-500/10', label: 'PREPARACIÓN', action: 'VER STATUS', icon: Flame },
  [TableStatus.PREPARACION_RETRASADO]: { color: '#ef4444', bg: 'bg-red-500/20', label: 'RETRASADO', action: 'ALERTA COCINA', icon: AlertTriangle },
  [TableStatus.ORDEN_LISTA]: { color: '#06b6d4', bg: 'bg-cyan-500/20', label: 'ORDEN LISTA', action: 'SERVIR', icon: BellRing },
  [TableStatus.CTA_CERRADA]: { color: '#86efac', bg: 'bg-green-200/10', label: 'CTA CERRADA', action: 'COBRAR / LIBERAR', icon: Wallet },
};

const ChecklistHierarchy = ({ departmentName, data }) => (
  _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10", children: [
    _jsxs("div", { className: "bg-[#050505] border-[3px] border-[#22c55e]/50 shadow-[0_0_20px_rgba(34,197,94,0.15)] rounded-[2.5rem] p-6 flex flex-col relative overflow-hidden", children: [
      _jsxs("div", { className: "flex justify-between items-center mb-6 border-b border-white/10 pb-4 relative z-10", children: [
        _jsxs("h3", { className: "text-sm font-black text-[#22c55e] uppercase tracking-[0.2em] flex items-center gap-2", children: [_jsx("span", { className: "w-2 h-2 bg-[#22c55e] rounded-full animate-pulse" }), " 1. COLABORADORES"] }),
        _jsx("span", { className: "text-[9px] font-black text-slate-500 uppercase tracking-widest", children: departmentName })
      ] }),
      _jsx("div", { className: "space-y-3 flex-1 relative z-10", children: data.colaboradores.map((colab) => (
        _jsxs("div", { className: "bg-white/5 border border-white/10 rounded-2xl p-4 flex justify-between items-center", children: [
          _jsx("span", { className: "font-black text-white text-xs uppercase", children: colab.name }),
          colab.status === 'DONE' ? _jsx(CheckCircle2, { className: "w-4 h-4 text-[#22c55e]" }) : _jsx(AlertTriangle, { className: "w-4 h-4 text-amber-500" })
        ] }, colab.id)
      )) }),
      _jsx("div", { className: "mt-4 pt-4 border-t border-white/10 relative z-10", children: _jsx("button", { className: "w-full py-2 bg-[#22c55e]/10 text-[#22c55e] rounded-xl text-[9px] font-black uppercase hover:bg-[#22c55e] hover:text-black", children: "ABRIR CHECKLIST OPERATIVO" }) })
    ] }),
    _jsxs("div", { className: "bg-[#0a0a0a] border-[3px] border-[#22c55e] shadow-[0_0_30px_rgba(34,197,94,0.25)] rounded-[2.5rem] p-6 flex flex-col relative overflow-hidden transform scale-105 z-10", children: [
      _jsxs("div", { className: "flex justify-between items-center mb-6 border-b border-white/10 pb-4 relative z-10", children: [
        _jsxs("h3", { className: "text-sm font-black text-[#22c55e] uppercase tracking-[0.2em] flex items-center gap-2", children: [_jsx("span", { className: "w-3 h-3 bg-[#22c55e] rounded-full animate-ping" }), " 2. JEFE DE ÁREA"] }),
        _jsx("span", { className: "text-[9px] font-black text-slate-500 uppercase tracking-widest", children: "VALIDACIÓN" })
      ] }),
      _jsxs("div", { className: "flex-1 flex flex-col justify-center gap-4 relative z-10", children: [
        _jsxs("div", { className: "bg-black/60 border border-[#22c55e]/30 rounded-2xl p-5 text-center", children: [
          _jsx("p", { className: "font-black text-white text-sm uppercase mb-2", children: data.jefe.name }),
          _jsxs("div", { className: "flex justify-center items-center gap-2", children: [
            _jsx("span", { className: "text-[9px] font-black text-slate-400 uppercase", children: "ESTADO:" }),
            _jsx("span", { className: `text-[9px] font-black uppercase ${data.jefe.status === 'DONE' ? 'text-[#22c55e]' : 'text-amber-500'}`, children: data.jefe.status === 'DONE' ? 'COMPLETADO' : 'PENDIENTE' })
          ] })
        ] }),
        _jsx("button", { className: "w-full py-3 bg-[#22c55e] text-black rounded-xl text-[9px] font-black uppercase hover:shadow-[0_0_10px_#22c55e]", children: "VALIDAR Y CERRAR" })
      ] })
    ] }),
    _jsxs("div", { className: "bg-[#050505] border-[3px] border-[#22c55e]/50 shadow-[0_0_20px_rgba(34,197,94,0.15)] rounded-[2.5rem] p-6 flex flex-col relative overflow-hidden", children: [
      _jsxs("div", { className: "flex justify-between items-center mb-6 border-b border-white/10 pb-4 relative z-10", children: [
        _jsxs("h3", { className: "text-sm font-black text-[#22c55e] uppercase tracking-[0.2em] flex items-center gap-2", children: [_jsx("span", { className: "w-2 h-2 bg-[#22c55e] rounded-full" }), " 3. SUPERVISOR"] }),
        _jsx("span", { className: "text-[9px] font-black text-slate-500 uppercase tracking-widest", children: "AUDITORÍA" })
      ] }),
      _jsxs("div", { className: "flex-1 flex flex-col justify-center items-center relative z-10 space-y-4", children: [
        _jsx("div", { className: "w-16 h-16 rounded-full bg-black border-2 border-slate-700 flex items-center justify-center", children: _jsx(Lock, { className: "w-6 h-6 text-slate-500" }) }),
        _jsx("p", { className: "text-[9px] text-slate-500 text-center max-w-[200px]", children: "Se habilita cuando el Jefe de Área termina." })
      ] })
    ] })
  ] })
);

export const MasterRestaurantView = ({ onExit }) => {
  const [activeTab, setActiveTab] = useState('DASHBOARD');
  const [currentRole, setCurrentRole] = useState(UserRole.ADMIN);
  const [activeDeliveriesCount, setActiveDeliveriesCount] = useState(8);

  const [tables, setTables] = useState(Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    label: `M-${i + 1}`,
    piso: 'Principal',
    status: i === 0 ? TableStatus.READY :
            i === 1 ? TableStatus.TOMANDO_ORDEN :
            i === 4 ? TableStatus.PREPARACION_RETRASADO :
            i === 2 ? TableStatus.PREPARACION : TableStatus.READY,
    comensales: i === 0 ? 0 : Math.floor(Math.random() * 4) + 2,
    totalConsumo: i === 0 ? 0 : Math.floor(Math.random() * 2000),
    timerAlert: false
  })));

  const checklistPiso = {
    colaboradores: [{ id: 1, name: 'Mesero Juan', status: 'DONE' }, { id: 2, name: 'Mesero Pedro', status: 'PENDING' }],
    jefe: { name: 'Capitán Raúl', status: 'PENDING' }
  };

  const checklistCocina = {
    colaboradores: [{ id: 1, name: 'Ayudante Luis', status: 'DONE' }, { id: 2, name: 'Steward Maria', status: 'DONE' }],
    jefe: { name: 'Chef Ejecutivo', status: 'DONE' }
  };

  const supervisions = [
    { id: 1, role: 'SUPERVISOR GENERAL', status: 'OK', time: '09:00 AM' },
    { id: 2, role: 'SUPERVISOR COCINA', status: 'PENDING', time: '--:--' },
    { id: 3, role: 'SUPERVISOR PISO', status: 'LATE', time: '09:45 AM' },
  ];

  const renderSubMenu = () => (
    _jsxs("div", { className: "flex flex-wrap gap-2 mb-8 bg-black/40 p-2 rounded-2xl border border-[#22c55e]/30 backdrop-blur-md sticky top-0 z-50 items-center", children: [
      [
        { id: 'DASHBOARD', label: 'MAPA GLOBAL', icon: LayoutGrid },
        { id: 'PISO', label: 'PISO & MESAS', icon: Users },
        { id: 'COCINA', label: 'COCINA & KDS', icon: ChefHat },
        { id: 'ADMIN', label: 'ADMINISTRACIÓN', icon: Activity },
        { id: 'MENU_DIGITAL', label: 'MENÚ DIGITAL', icon: Utensils },
        { id: 'TELEMETRIA', label: 'TELEMETRÍA', icon: Wifi }
      ].map(item => (
        _jsxs("button", { key: item.id, onClick: () => setActiveTab(item.id), className: `flex items-center gap-2 px-6 py-3 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest ${activeTab === item.id ? 'bg-[#22c55e] text-black shadow-[0_0_15px_rgba(34,197,94,0.4)]' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`, children: [_jsx(item.icon, { size: 14 }), " ", item.label] }, item.id)
      )),
      _jsxs("div", { className: "ml-auto flex items-center gap-6 border-l border-white/10 pl-6", children: [
        _jsxs("button", { className: "relative group", children: [
          _jsx(Bell, { className: "w-5 h-5 text-slate-400 group-hover:text-[#22c55e] transition-colors" }),
          _jsx("span", { className: "absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse border border-black" })
        ] }),
        _jsxs("div", { className: "flex items-center gap-3", children: [
          _jsxs("select", { value: currentRole, onChange: (e) => setCurrentRole(e.target.value), className: "bg-[#111] text-white text-[9px] font-black uppercase border border-white/10 rounded-lg px-2 py-1 outline-none focus:border-[#22c55e]", children: [
            _jsx("option", { value: UserRole.ADMIN, children: "ADMIN" }),
            _jsx("option", { value: UserRole.SUPERVISOR, children: "SUPERVISOR" }),
            _jsx("option", { value: UserRole.COLABORADOR, children: "COLABORADOR" })
          ] }),
          _jsx("button", { onClick: onExit, className: "p-2 bg-red-900/20 text-red-500 rounded-lg border border-red-500/30 hover:bg-red-500 hover:text-white transition-all", children: _jsx(LogOut, { size: 16 }) })
        ] })
      ] })
    ] })
  );

  const handleTableClick = (table) => {
    if (activeTab === 'DASHBOARD') return;
    let nextStatus = table.status;
    if (table.status === TableStatus.READY) nextStatus = TableStatus.ASIGNADA;
    else if (table.status === TableStatus.ASIGNADA) nextStatus = TableStatus.TOMANDO_ORDEN;
    else if (table.status === TableStatus.TOMANDO_ORDEN) nextStatus = TableStatus.PREPARACION;
    else if (table.status === TableStatus.PREPARACION) nextStatus = TableStatus.ORDEN_LISTA;
    else if (table.status === TableStatus.ORDEN_LISTA) nextStatus = TableStatus.CTA_CERRADA;
    else if (table.status === TableStatus.CTA_CERRADA) nextStatus = TableStatus.READY;
    else if (table.status === TableStatus.MANTENIMIENTO) nextStatus = TableStatus.READY;
    
    const newTables = tables.map(t => t.id === table.id ? { ...t, status: nextStatus } : t);
    setTables(newTables);
  };

  const TableGrid = ({ readOnly }) => (
    _jsxs("div", { children: [
      _jsxs("div", { className: "flex justify-between items-center mb-6 mt-6", children: [
        _jsxs("h3", { className: "text-xl font-black text-white uppercase tracking-widest", children: ["MAPA DE SALA ", readOnly ? '(VISUALIZACIÓN)' : '(OPERATIVO)'] }),
        _jsx("div", { className: "flex gap-2 flex-wrap justify-end", children: Object.entries(STATUS_CONFIG).map(([key, conf]) => (
          _jsxs("div", { key: key, className: "flex items-center gap-1.5 px-2 py-1 bg-black rounded border border-white/10", children: [
            _jsx("div", { className: "w-2 h-2 rounded-full", style: { backgroundColor: conf.color } }),
            _jsx("span", { className: "text-[7px] font-bold text-slate-400", children: conf.label })
          ] })
        )) })
      ] }),
      _jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6", children: tables.map(table => {
        const config = STATUS_CONFIG[table.status];
        return (
          _jsxs("div", { key: table.id, onClick: () => handleTableClick(table), className: `relative aspect-square rounded-[2rem] border-2 p-4 flex flex-col justify-between ${!readOnly && 'cursor-pointer hover:scale-105'} transition-all group ${config.bg}`, style: { borderColor: config.color }, children: [
            _jsxs("div", { className: "flex justify-between items-start", children: [
              _jsx("span", { className: "text-xl font-black text-white", children: table.label }),
              _jsx(config.icon, { className: "w-5 h-5 opacity-80", style: { color: config.color } })
            ] }),
            _jsxs("div", { className: "space-y-1", children: [
              _jsx("p", { className: "text-[9px] font-black text-white/80 uppercase tracking-widest", children: config.label }),
              table.comensales > 0 && _jsxs("p", { className: "text-[9px] text-white flex items-center gap-1", children: [_jsx(Users, { size: 8 }), " ", table.comensales, " pax"] }),
              _jsx("div", { className: "pt-2 border-t border-white/10", children: _jsx("div", { className: "w-full py-2 bg-black/40 rounded-lg text-[8px] font-black text-center text-white uppercase tracking-widest hover:bg-white/10 transition-colors", children: config.action }) })
            ] })
          ] })
        );
      }) })
    ] })
  );

  return (
    _jsxs("div", { className: "h-full flex flex-col p-6 animate-in fade-in duration-500 bg-[#050505]", children: [
      renderSubMenu(),
      _jsxs("div", { className: "flex-1 overflow-y-auto pr-2 scrollbar-hide", children: [
        activeTab === 'DASHBOARD' && (
          _jsxs("div", { className: "space-y-8", children: [
            _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-6", children: [
              _jsx(MetricCard, { title: "MESAS ACTIVAS", value: "8/12", icon: Armchair, color: "#3b82f6" }),
              _jsx(MetricCard, { title: "TIEMPO PROM. SERVICIO", value: "24m", icon: Clock, color: "#eab308" }),
              _jsx(MetricCard, { title: "TICKETS ABIERTOS", value: "$12,450", icon: Receipt, color: "#a855f7" }),
              _jsx(MetricCard, { title: "EFICIENCIA COCINA", value: "94%", icon: Zap, color: "#22c55e" })
            ] }),
            _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
              _jsxs("div", { className: "lg:col-span-2 bg-black/40 border-[3px] border-[#22c55e] rounded-[3rem] p-8 shadow-[0_0_20px_rgba(34,197,94,0.15)]", children: [
                _jsx(TableGrid, { readOnly: true }),
                _jsxs("div", { className: "mt-8 p-6 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-center justify-between", children: [
                  _jsxs("div", { className: "flex items-center gap-4", children: [
                    _jsx(AlertTriangle, { className: "w-8 h-8 text-rose-500 animate-pulse" }),
                    _jsxs("div", { children: [
                      _jsx("h4", { className: "text-sm font-black text-white uppercase", children: "ALERTA DE SERVICIO" }),
                      _jsx("p", { className: "text-[10px] text-slate-400 uppercase tracking-widest", children: "Mesa 4 excede tiempo de preparación (>25m)" })
                    ] })
                  ] }),
                  _jsx("button", { className: "px-6 py-2 bg-rose-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-rose-600", children: "ESCALAR A GERENTE" })
                ] })
              ] }),
              _jsxs("div", { className: "space-y-8", children: [
                _jsxs("div", { className: "bg-black/40 border-[3px] border-purple-500/50 rounded-[3rem] p-8 shadow-[0_0_20px_rgba(168,85,247,0.15)]", children: [
                  _jsxs("h3", { className: "text-sm font-black text-purple-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2", children: [_jsx(Bike, { className: "w-4 h-4" }), " DELIVERY & TAKE OUT"] }),
                  _jsxs("div", { className: "flex items-end justify-between mb-6", children: [
                    _jsxs("div", { children: [
                      _jsx("p", { className: "text-4xl font-black text-white", children: activeDeliveriesCount }),
                      _jsx("p", { className: "text-[9px] font-black text-slate-500 uppercase tracking-widest", children: "PEDIDOS ACTIVOS" })
                    ] }),
                    _jsx("button", { className: "px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg text-[9px] font-black uppercase border border-purple-500/30", children: "VER TODOS" })
                  ] }),
                  _jsx("div", { className: "space-y-3", children: [1, 2, 3].map(i => (
                    _jsxs("div", { key: i, className: "p-3 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center", children: [
                      _jsxs("div", { children: [
                        _jsxs("p", { className: "text-xs font-black text-white", children: ["UberEats #", 890 + i] }),
                        _jsx("p", { className: "text-[8px] text-slate-400 uppercase", children: "Hace 5 min" })
                      ] }),
                      _jsx("span", { className: "px-2 py-1 bg-yellow-500/20 text-yellow-500 rounded text-[8px] font-black uppercase", children: "PREPARANDO" })
                    ] }, i)
                  )) })
                ] }),
                _jsxs("div", { className: "bg-[#050505] border-[3px] border-[#22c55e]/50 rounded-[3rem] p-8 shadow-[0_0_20px_rgba(34,197,94,0.15)]", children: [
                  _jsxs("h3", { className: "text-sm font-black text-[#22c55e] uppercase tracking-[0.2em] mb-6 flex items-center gap-2", children: [_jsx(ShieldCheck, { className: "w-4 h-4" }), " STATUS SUPERVISORES"] }),
                  _jsx("div", { className: "space-y-4", children: supervisions.map(sup => (
                    _jsxs("div", { key: sup.id, className: "flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10", children: [
                      _jsxs("div", { className: "flex items-center gap-3", children: [
                        _jsx("div", { className: `w-2 h-2 rounded-full ${sup.status === 'OK' ? 'bg-[#22c55e]' : sup.status === 'LATE' ? 'bg-rose-500' : 'bg-slate-500'}` }),
                        _jsx("span", { className: "text-[10px] font-black text-white uppercase tracking-widest", children: sup.role })
                      ] }),
                      _jsx("span", { className: "text-[9px] font-bold text-slate-500", children: sup.time })
                    ] }, sup.id)
                  )) })
                ] })
              ] })
            ] })
          ] })
        ),
        activeTab === 'PISO' && (
          _jsxs("div", { className: "space-y-8", children: [
            _jsxs("div", { className: "flex justify-between items-center", children: [
              _jsxs("div", { children: [
                _jsx("h2", { className: "text-3xl font-black text-white uppercase italic tracking-tighter", children: "Gestión de Piso" }),
                _jsx("p", { className: "text-[10px] font-black text-[#22c55e] uppercase tracking-[0.4em]", children: "Control de Mesas y Personal" })
              ] }),
              _jsxs("div", { className: "flex gap-4", children: [
                _jsxs("button", { className: "px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2 hover:bg-white/10", children: [_jsx(CalendarPlus, { className: "w-4 h-4" }), " RESERVAS"] }),
                _jsxs("button", { className: "px-6 py-3 bg-[#22c55e] text-black rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(34,197,94,0.4)]", children: [_jsx(UserPlus, { className: "w-4 h-4" }), " ASIGNAR MESERO"] })
              ] })
            ] }),
            _jsx(ChecklistHierarchy, { departmentName: "PISO Y SERVICIO", data: checklistPiso }),
            _jsx("div", { className: "bg-black/40 border-[3px] border-[#22c55e] rounded-[3rem] p-8 shadow-[0_0_20px_rgba(34,197,94,0.15)]", children: _jsx(TableGrid, { readOnly: false }) })
          ] })
        ),
        activeTab === 'COCINA' && (
          _jsxs("div", { className: "space-y-8", children: [
            _jsxs("div", { className: "flex justify-between items-center", children: [
              _jsxs("div", { children: [
                _jsx("h2", { className: "text-3xl font-black text-white uppercase italic tracking-tighter", children: "Kitchen Display System" }),
                _jsx("p", { className: "text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]", children: "Control de Producción" })
              ] }),
              _jsxs("div", { className: "flex gap-4", children: [
                _jsxs("button", { className: "px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2", children: [_jsx(ListFilter, { className: "w-4 h-4" }), " FILTROS"] }),
                _jsxs("button", { className: "px-6 py-3 bg-orange-500 text-black rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(249,115,22,0.4)]", children: [_jsx(Printer, { className: "w-4 h-4" }), " IMPRIMIR TICKETS"] })
              ] })
            ] }),
            _jsx(ChecklistHierarchy, { departmentName: "COCINA Y PRODUCCIÓN", data: checklistCocina }),
            _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6", children: [1, 2, 3, 4].map(i => (
              _jsxs("div", { key: i, className: `bg-black/60 border-[3px] ${i === 1 ? 'border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.3)]' : 'border-white/10'} rounded-[2rem] p-6 flex flex-col`, children: [
                _jsxs("div", { className: "flex justify-between items-center mb-4 border-b border-white/10 pb-4", children: [
                  _jsxs("div", { children: [
                    _jsxs("h4", { className: "text-xl font-black text-white", children: ["MESA ", i * 2] }),
                    _jsx("p", { className: "text-[9px] text-slate-400 uppercase tracking-widest", children: "Mesero: Juan P." })
                  ] }),
                  _jsxs("div", { className: `px-3 py-1 rounded-lg text-[10px] font-black ${i === 1 ? 'bg-rose-500/20 text-rose-500' : 'bg-white/10 text-white'}`, children: [i === 1 ? '15:42' : '04:12', " MIN"] })
                ] }),
                _jsxs("div", { className: "flex-1 space-y-3 mb-6", children: [
                  _jsxs("div", { className: "flex items-start gap-3", children: [
                    _jsx("div", { className: "w-6 h-6 rounded bg-white/10 flex items-center justify-center text-xs font-black shrink-0", children: "1" }),
                    _jsxs("div", { children: [
                      _jsx("p", { className: "text-sm font-bold text-white", children: "Ribeye 400g" }),
                      _jsx("p", { className: "text-[10px] text-rose-400 uppercase font-bold", children: "Termino Medio - Sin Sal" })
                    ] })
                  ] }),
                  _jsxs("div", { className: "flex items-start gap-3", children: [
                    _jsx("div", { className: "w-6 h-6 rounded bg-white/10 flex items-center justify-center text-xs font-black shrink-0", children: "2" }),
                    _jsxs("div", { children: [
                      _jsx("p", { className: "text-sm font-bold text-white", children: "Ensalada Cesar" }),
                      _jsx("p", { className: "text-[10px] text-slate-400 uppercase", children: "Aderezo Aparte" })
                    ] })
                  ] })
                ] }),
                _jsx("button", { className: "w-full py-4 bg-emerald-500/20 text-emerald-500 border border-emerald-500/50 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-black transition-all", children: "MARCAR LISTO" })
              ] }, i)
            )) })
          ] })
        ),
        activeTab === 'ADMIN' && (
          _jsxs("div", { className: "flex flex-col items-center justify-center h-full text-center space-y-6", children: [
            _jsx(Activity, { className: "w-24 h-24 text-slate-700" }),
            _jsx("h2", { className: "text-3xl font-black text-white uppercase tracking-widest", children: "Módulo Administrativo" }),
            _jsx("p", { className: "text-slate-500 max-w-md", children: "Gestión de inventarios, compras, proveedores y reportes financieros." }),
            _jsx("button", { className: "px-8 py-3 bg-white/10 text-white rounded-xl text-xs font-black uppercase tracking-widest", children: "SOLICITAR ACCESO" })
          ] })
        ),
        activeTab === 'MENU_DIGITAL' && (
          _jsxs("div", { className: "flex flex-col items-center justify-center h-full text-center space-y-6", children: [
            _jsx(Utensils, { className: "w-24 h-24 text-slate-700" }),
            _jsx("h2", { className: "text-3xl font-black text-white uppercase tracking-widest", children: "Menú Digital (QR)" }),
            _jsx("p", { className: "text-slate-500 max-w-md", children: "Configuración de platillos, precios, modificadores y diseño del menú QR." }),
            _jsx("button", { className: "px-8 py-3 bg-white/10 text-white rounded-xl text-xs font-black uppercase tracking-widest", children: "CONFIGURAR MENÚ" })
          ] })
        ),
        activeTab === 'TELEMETRIA' && (
          _jsxs("div", { className: "flex flex-col items-center justify-center h-full text-center space-y-6", children: [
            _jsx(Wifi, { className: "w-24 h-24 text-slate-700" }),
            _jsx("h2", { className: "text-3xl font-black text-white uppercase tracking-widest", children: "Telemetría IoT" }),
            _jsx("p", { className: "text-slate-500 max-w-md", children: "Monitoreo de temperatura de refrigeradores, consumo de energía y sensores." }),
            _jsx("button", { className: "px-8 py-3 bg-white/10 text-white rounded-xl text-xs font-black uppercase tracking-widest", children: "VER SENSORES" })
          ] })
        )
      ] })
    ] })
  );
};

const MetricCard = ({ title, value, icon: Icon, color }) => (
  _jsxs("div", { className: "bg-black/40 border-[3px] border-white/10 rounded-[2rem] p-6 flex items-center justify-between", children: [
    _jsxs("div", { children: [
      _jsx("p", { className: "text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1", children: title }),
      _jsx("p", { className: "text-3xl font-black text-white", children: value })
    ] }),
    _jsx("div", { className: "p-4 rounded-2xl bg-white/5", style: { color }, children: _jsx(Icon, { size: 24 }) })
  ] })
);
