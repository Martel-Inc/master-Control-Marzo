import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { CORE_MENU, MASTER_MODULES, SUPER_ADMIN_MENU } from '@/constants';
import { UserRole } from '@/types';
import { LogOut, ChevronRight, Lock, Minus, Plus, Menu } from 'lucide-react';

const MaiaTextLogo = ({ className = "text-2xl", collapsed = false }) => (
    _jsxs("div", { className: `flex flex-col items-center ${className}`, children: [
        _jsxs("div", { className: "maia-logo-neon font-black italic tracking-tighter leading-none select-none flex", children: [
            _jsx("span", { className: "text-white", children: "M" }),
            !collapsed && _jsx("span", { className: "text-white", children: "A" }),
            !collapsed && _jsx("span", { className: "text-[#22c55e]", children: "I" }),
            !collapsed && _jsx("span", { className: "text-white", children: "A" })
        ] }),
        !collapsed && _jsx("div", { className: "maia-logo-neon font-black italic tracking-[0.2em] text-white text-[0.325em] uppercase -mt-[0.05em] opacity-100 whitespace-nowrap select-none", children: "MASTER CONTROL" })
    ] })
);

export const Sidebar = ({ userRole, activeTab, setActiveTab, activeContext, company, onSelectMaster, onLogout }) => {
    const [isMasterSuiteExpanded, setIsMasterSuiteExpanded] = useState(true);
    const [isHovered, setIsHovered] = useState(false);

    const renderMenuContent = () => {
        if (activeContext === 'SUPER_ADMIN') {
            return SUPER_ADMIN_MENU.map(item => (_jsx(SidebarItem, { item: item, active: activeTab === item.id, onClick: () => setActiveTab(item.id), collapsed: false }, item.id)));
        }
        const menu = CORE_MENU.filter(item => item.roles.includes(userRole));
        return (_jsxs("div", { className: "space-y-4", children: [
            _jsx("p", { className: `text-[9px] font-black text-slate-400 uppercase tracking-[0.8em] mb-4 px-8 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 hidden'}`, children: "SISTEMA NÚCLEO" }),
            _jsx("div", { className: "space-y-1", children: menu.map(item => (_jsx(SidebarItem, { item: item, active: activeTab === item.id, onClick: () => setActiveTab(item.id), collapsed: false }, item.id))) }),
            (userRole === UserRole.ADMIN || userRole === UserRole.DIRECTOR_GENERAL) && (_jsxs("div", { className: "mt-12 space-y-4", children: [
                _jsxs("div", { className: `flex items-center justify-between px-8 mb-4 cursor-pointer group/header transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 hidden'}`, onClick: () => setIsMasterSuiteExpanded(!isMasterSuiteExpanded), children: [
                    _jsxs("div", { className: "flex items-center gap-2", children: [
                        _jsx("p", { className: "text-[9px] font-black text-slate-400 uppercase tracking-[0.8em] group-hover/header:text-[#22c55e] transition-colors", children: "SUITE MASTER" }),
                        isMasterSuiteExpanded ? (_jsx(Minus, { className: "w-3 h-3 text-slate-600 group-hover/header:text-[#22c55e]" })) : (_jsx(Plus, { className: "w-3 h-3 text-slate-600 group-hover/header:text-[#22c55e]" }))
                    ] }),
                    _jsx("div", { className: "px-2 py-0.5 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded text-[7px] font-black text-[#22c55e] uppercase tracking-widest", children: "ECOSISTEMA" })
                ] }),
                isMasterSuiteExpanded && (_jsx("div", { className: "space-y-1 px-4 animate-in fade-in slide-in-from-top-2 duration-300", children: MASTER_MODULES.map(mod => {
                    const isInstalled = company.modules.includes(mod.id);
                    return (_jsx(SidebarItem, { item: mod, active: activeTab === mod.id, onClick: () => isInstalled && onSelectMaster(mod.id), variant: "master", locked: !isInstalled, collapsed: false }, mod.id));
                }) }))
            ] }))
        ] }));
    };

    return (
        _jsxs("aside", { 
            className: `bg-black/40 backdrop-blur-3xl border-r-2 border-[#22c55e]/30 h-screen flex flex-col fixed left-0 top-0 z-50 transition-all duration-300 overflow-hidden w-72 ${isHovered ? 'translate-x-0 shadow-[20px_0_50px_rgba(0,0,0,0.5)]' : '-translate-x-[calc(100%-1rem)] opacity-60'}`,
            onMouseEnter: () => setIsHovered(true),
            onMouseLeave: () => setIsHovered(false),
            children: [
                _jsx("div", { className: "p-6 flex flex-col items-center justify-center h-24", children: _jsx(MaiaTextLogo, { className: "text-3xl", collapsed: false }) }),
                _jsx("nav", { className: "flex-1 overflow-y-auto overflow-x-hidden pb-16 space-y-3 scrollbar-hide", children: renderMenuContent() }),
                _jsx("div", { className: "p-4 bg-black/40 border-t border-white/10 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]", children: 
                    _jsxs("button", { onClick: onLogout, className: `w-full flex items-center justify-center gap-4 py-3.5 text-rose-500 bg-rose-500/5 border-2 border-rose-500/20 rounded-2xl text-[9px] font-black uppercase tracking-[0.8em] hover:bg-rose-500/10 transition-all px-4`, children: [
                        _jsx(LogOut, { className: "w-4 h-4 min-w-[16px]" }),
                        " DESCONECTAR"
                    ] })
                })
            ] 
        })
    );
};

const SidebarItem = ({ item, active, onClick, variant, locked, collapsed }) => (
    _jsxs("button", { 
        onClick: onClick, 
        disabled: locked, 
        className: `w-full group flex items-center justify-between gap-4 py-3 rounded-xl transition-all border-2 ${collapsed ? 'px-0 justify-center' : 'px-6'} ${active
            ? 'bg-[#22c55e]/10 border-[#22c55e] text-[#22c55e] shadow-[0_0_30px_rgba(34,197,94,0.1)]'
            : locked
                ? 'border-transparent text-slate-600 cursor-not-allowed opacity-40 grayscale'
                : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'}`, 
        children: [
            _jsxs("div", { className: `flex items-center ${collapsed ? 'justify-center' : 'gap-4'}`, children: [
                _jsx("div", { className: `transition-colors flex items-center justify-center w-5 h-5 min-w-[20px] ${active ? 'text-[#22c55e]' : ''}`, style: (!locked && variant === 'master') ? { color: item.color } : {}, children: React.cloneElement(item.icon, { size: 16 }) }),
                !collapsed && _jsx("span", { className: "font-black text-[9px] uppercase tracking-[0.4em] whitespace-nowrap", children: item.name })
            ] }),
            (!collapsed && variant === 'master') && (locked ? _jsx(Lock, { className: "w-3 h-3 text-slate-700 min-w-[12px]" }) : _jsx(ChevronRight, { className: "w-3 h-3 opacity-20 group-hover:opacity-100 transition-all min-w-[12px]" }))
        ] 
    })
);
