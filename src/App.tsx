import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { LogoAnimation } from '@/components/LogoAnimation';
import { Sidebar } from '@/components/Sidebar';
import { DashboardView } from '@/views/DashboardView';
import { SystemsView } from '@/views/SystemsView';
import { PersonalView } from '@/views/PersonalView';
import { TaskManagementView } from '@/views/TaskManagementView';
import { SuperAdminView } from '@/views/SuperAdminView';
import { PlansView } from '@/views/PlansView';
import { MasterRestaurantView } from '@/views/MasterRestaurantView';
import { MasterMktView } from '@/views/MasterMktView';
import { WaiterView } from '@/views/WaiterView';
import { FloorManagerView } from '@/views/FloorManagerView';
import { UserRole, CompanyPlan } from '@/types';
import { PLAN_DETAILS, MASTER_MODULES } from '@/constants';
import { ShieldCheck, ArrowLeft, Star, LogIn, Search, Bell, Settings, MessageSquare, Mail, Lock, AlertCircle, Cpu, Database, Cloud, Shield, FileCheck, LockIcon, Globe, HardDrive, Download } from 'lucide-react';
import { notificationService } from '@/services/notificationService';

const MaiaTextLogo = ({ className = "text-4xl" }) => (
  _jsxs("div", { className: `flex flex-col items-center ${className}`, children: [
    _jsxs("div", { className: "maia-logo-neon font-black italic tracking-[0.1em] leading-none select-none flex gap-1", children: [
      _jsx("span", { className: "text-white", children: "M" }),
      _jsx("span", { className: "text-white", children: "A" }),
      _jsx("span", { className: "text-[#22c55e]", children: "I" }),
      _jsx("span", { className: "text-white", children: "A" })
    ] }),
    _jsx("div", { className: "font-black italic tracking-[0.4em] text-white/60 text-[0.3em] uppercase mt-2 whitespace-nowrap select-none", children: "MASTER CONTROL" })
  ] })
);

const SecurityBadges = () => (
  _jsxs("div", { className: "flex flex-wrap items-center justify-center gap-6 mt-10", children: [
    _jsxs("div", { className: "flex flex-col items-center gap-2 security-badge-3d group", children: [
      _jsx("div", { className: "w-10 h-10 rounded-full border border-blue-500 bg-blue-900/20 flex items-center justify-center text-blue-400 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] transition-all", children: _jsx(Globe, { className: "w-5 h-5" }) }),
      _jsx("span", { className: "text-[6px] font-black uppercase tracking-[0.2em] text-blue-400", children: "GDPR COMPLIANCE" })
    ] }),
    _jsxs("div", { className: "flex flex-col items-center gap-2 security-badge-3d group", children: [
      _jsx("div", { className: "w-10 h-10 rounded-full border border-indigo-500 bg-indigo-900/20 flex items-center justify-center text-indigo-400 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all", children: _jsx(FileCheck, { className: "w-5 h-5" }) }),
      _jsx("span", { className: "text-[6px] font-black uppercase tracking-[0.2em] text-indigo-400", children: "ISO 27001 SECURE" })
    ] }),
    _jsxs("div", { className: "flex flex-col items-center gap-2 security-badge-3d group", children: [
      _jsx("div", { className: "w-10 h-10 rounded-full border border-amber-500 bg-amber-900/20 flex items-center justify-center text-amber-400 group-hover:shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all", children: _jsx(ShieldCheck, { className: "w-5 h-5" }) }),
      _jsx("span", { className: "text-[6px] font-black uppercase tracking-[0.2em] text-amber-400", children: "ISO 27018 CLOUD" })
    ] }),
    _jsxs("div", { className: "flex flex-col items-center gap-2 security-badge-3d group", children: [
      _jsx("div", { className: "w-10 h-10 rounded-full border border-sky-500 bg-sky-900/20 flex items-center justify-center text-sky-400 group-hover:shadow-[0_0_15px_rgba(14,165,233,0.4)] transition-all", children: _jsx(HardDrive, { className: "w-5 h-5" }) }),
      _jsx("span", { className: "text-[6px] font-black uppercase tracking-[0.2em] text-sky-400", children: "AICPA SOC TYPE II" })
    ] }),
    _jsxs("div", { className: "flex flex-col items-center gap-2 security-badge-3d group", children: [
      _jsx("div", { className: "w-10 h-10 rounded-full border border-blue-700 bg-blue-900/20 flex items-center justify-center text-blue-200 group-hover:shadow-[0_0_15px_rgba(29,78,216,0.4)] transition-all", children: _jsx(LockIcon, { className: "w-5 h-5" }) }),
      _jsx("span", { className: "text-[6px] font-black uppercase tracking-[0.2em] text-blue-300", children: "HIPAA PROTECTED" })
    ] })
  ] })
);

const TechFooter = ({ prominent = false }) => (
  _jsxs("div", { className: `fixed bottom-0 left-0 right-0 ${prominent ? 'h-12 bg-black/90' : 'h-8 bg-black/80'} backdrop-blur-2xl border-t border-[#22c55e]/30 z-[60] flex items-center px-8 justify-between overflow-hidden shadow-[0_-10px_30px_rgba(0,0,0,0.8)] transition-all`, children: [
    _jsxs("div", { className: "flex items-center gap-8", children: [
      _jsxs("div", { className: "flex items-center gap-3", children: [
        _jsx(Cpu, { className: "w-3 h-3 text-[#22c55e] animate-pulse" }),
        _jsx("span", { className: "text-[8px] font-black text-slate-300 uppercase tracking-[0.4em]", children: "MAIA IA 5.0" })
      ] }),
      _jsxs("div", { className: "flex items-center gap-3", children: [
        _jsx(Shield, { className: "w-3 h-3 text-[#22c55e]" }),
        _jsx("span", { className: "text-[8px] font-black text-slate-400 uppercase tracking-[0.4em]", children: "MARTEL INC." })
      ] }),
      _jsxs("div", { className: "flex items-center gap-3", children: [
        _jsx(Database, { className: "w-3 h-3 text-[#22c55e]" }),
        _jsx("span", { className: "text-[8px] font-black text-slate-400 uppercase tracking-[0.4em]", children: "MASTER CONTROL ERP" })
      ] })
    ] }),
    _jsxs("div", { className: "flex items-center gap-8", children: [
      _jsxs("div", { className: "flex items-center gap-2", children: [
        _jsx("div", { className: "w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-ping" }),
        _jsx("span", { className: "text-[8px] font-black text-[#22c55e] uppercase tracking-[0.4em]", children: "GEMINI IA INTEGRATED" })
      ] }),
      _jsxs("div", { className: "flex items-center gap-3", children: [
        _jsx(Cloud, { className: "w-4 h-4 text-sky-400" }),
        _jsx("span", { className: "text-[8px] font-black text-slate-300 uppercase tracking-[0.4em]", children: "POWERED BY GOOGLE CLOUD" })
      ] }),
      _jsxs("div", { className: "hidden lg:flex items-center gap-6 border-l border-white/10 pl-8", children: [
        _jsx("span", { className: "text-[7px] font-black text-slate-600 uppercase tracking-[0.4em]", children: "ENC: AES-256-V2" }),
        _jsx("span", { className: "text-[7px] font-black text-[#22c55e] uppercase tracking-[0.4em]", children: "SYSTEM_ONLINE_L5" })
      ] })
    ] })
  ] })
);

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginStep, setLoginStep] = useState('menu');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [userRole, setUserRole] = useState(UserRole.ADMIN);
  const [activeContext, setActiveContext] = useState('CORE');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMasterId, setSelectedMasterId] = useState(null);
  const [company, setCompany] = useState({
    id: 'MC-TRIAL-01',
    name: 'EMPRESA PRUEBA',
    logo: 'logomaster.png',
    address: 'Configuración Central MAIA',
    phone: '800-MASTER-MAIA',
    email: 'admin@maia.com',
    schedule: '24/7 Operativo',
    giro: 'Multiservicios Master',
    plan: CompanyPlan.TRIAL,
    modules: [],
    onboardingCompleted: true,
    maxEmployees: 15,
    maxSupervisors: 1,
    maxManagers: 1,
    extraSupervisors: 0,
    extraEmployeeBlocks: 0
  });

  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  useEffect(() => {
    const initNotifications = async () => {
      if (isLoggedIn) {
        const granted = await notificationService.requestPermission();
        if (granted) {
          notificationService.joinRoom(userRole);
          console.log(`Joined notification room: ${userRole}`);
        }
      }
    };
    initNotifications();
  }, [isLoggedIn, userRole]);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      alert('Para descargar la app:\n1. En iPhone: Toca el botón "Compartir" y selecciona "Agregar a inicio".\n2. En Android/Chrome: Toca los tres puntos y selecciona "Instalar aplicación".');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginStep('menu');
    setEmail('');
    setPassword('');
    setError('');
  };

  const handleRealLogin = (e) => {
    e.preventDefault();
    setError('');
    if (email === 'admin@maia.com' && password === 'Prueba123') {
      setUserRole(UserRole.ADMIN);
      setCompany({
        id: 'MC-MASTER-PRO-01',
        name: 'EMPRESA PRUEBA',
        logo: 'logomaster.png',
        address: 'HQ Master Control Center',
        phone: '800-MAIA-FULL',
        email: 'admin@maia.com',
        schedule: '24/7 Operativo',
        giro: 'Corporativo Industrial',
        plan: CompanyPlan.MASTER,
        modules: MASTER_MODULES.map(m => m.id),
        onboardingCompleted: true,
        maxEmployees: 999999,
        maxSupervisors: 999999,
        maxManagers: 999999,
        extraSupervisors: 0,
        extraEmployeeBlocks: 0
      });
      setIsLoggedIn(true);
      setActiveContext('CORE');
      setActiveTab('dashboard');
    } else if (email === 'superadmin@maia.com' && password === 'Maia123') {
      setUserRole(UserRole.SUPER_ADMIN);
      setIsLoggedIn(true);
      setActiveContext('SUPER_ADMIN');
      setActiveTab('sa_dashboard');
    } else if (email === 'mesero@maia.com' && password === 'Mesero123') {
      setUserRole(UserRole.MESERO);
      setIsLoggedIn(true);
      setActiveContext('MASTER_MODULE');
      setSelectedMasterId('master_restaurant');
    } else if (email === 'gerentepiso@maia.com' && password === 'Gerente123') {
      setUserRole(UserRole.GERENTE_PISO);
      setIsLoggedIn(true);
      setActiveContext('MASTER_MODULE');
      setSelectedMasterId('master_restaurant');
    } else {
      setError('Protocolo de autenticación fallido. Verifique sus credenciales.');
    }
  };

  const handleUpgrade = (newPlan) => {
    const details = PLAN_DETAILS[newPlan];
    setCompany(prev => ({
      ...prev,
      plan: newPlan,
      maxEmployees: details.limits.employees,
      maxSupervisors: details.limits.supervisors,
      maxManagers: details.limits.managers
    }));
  };

  const exitMasterContext = () => {
    setSelectedMasterId(null);
    setActiveContext('CORE');
    setActiveTab('dashboard');
  };

  if (showSplash) return _jsx(LogoAnimation, { onComplete: () => setShowSplash(false) });

  if (!isLoggedIn) {
    return (
      _jsxs("div", { className: "min-h-screen bg-transparent flex flex-col items-center justify-center p-6 relative font-['Inter'] overflow-hidden", children: [
        _jsxs("div", { className: "max-w-md w-full relative z-10", children: [
          _jsxs("div", { className: "maia-panel-neon rounded-[3.5rem] p-12 transition-all border-2 border-[#22c55e] shadow-[0_40px_100px_rgba(0,0,0,0.9)]", children: [
            _jsxs("div", { className: "text-center mb-10", children: [
              _jsx("div", { className: "flex justify-center mb-8", children: _jsx(MaiaTextLogo, { className: "text-5xl" }) }),
              _jsxs("div", { className: "space-y-2", children: [
                _jsx("p", { className: "text-slate-400 text-[8px] font-black uppercase tracking-[0.8em]", children: "PROTOCOL INTERFACE" }),
                _jsx("h2", { className: "text-[#22c55e] text-[9px] font-black tracking-[1.2em] uppercase italic drop-shadow-[0_0_5px_#22c55e]", children: "LOGIN_SYSTEM_V5" })
              ] })
            ] }),
            loginStep === 'menu' ? (
              _jsxs("div", { className: "space-y-6", children: [
                _jsxs("button", { onClick: () => setLoginStep('credentials'), className: "w-full py-5 bg-white/5 text-white border-2 border-[#22c55e]/30 rounded-[2rem] font-black text-[9px] uppercase tracking-[0.6em] flex items-center justify-center gap-4 hover:bg-[#22c55e]/10 hover:border-[#22c55e] hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all", children: [_jsx(LogIn, { className: "w-4 h-4 text-[#22c55e]" }), " INICIAR SESION"] }),
                _jsxs("button", { onClick: handleInstallApp, className: "w-full py-5 bg-emerald-500/5 border-2 border-emerald-500/20 text-[#22c55e] rounded-[2rem] font-black text-[9px] uppercase tracking-[0.6em] flex items-center justify-center gap-4 hover:bg-emerald-500/10 transition-all", children: [_jsx(Download, { className: "w-4 h-4" }), " DESCARGAR APP"] }),
                _jsx("div", { className: "pt-6 text-center px-6", children: _jsx("p", { className: "text-[9px] font-black text-[#22c55e] uppercase tracking-[0.2em] leading-relaxed drop-shadow-[0_0_8px_rgba(34,197,94,0.4)] animate-pulse", children: "ACCESO EXCLUSIVO A CLIENTES MAIA" }) })
              ] })
            ) : (
              _jsxs("form", { onSubmit: handleRealLogin, className: "space-y-6 animate-in fade-in slide-in-from-right-12 duration-500", children: [
                _jsxs("button", { type: "button", onClick: () => setLoginStep('menu'), className: "flex items-center gap-3 text-[9px] font-black text-[#22c55e] uppercase tracking-[0.4em] mb-8 hover:opacity-60 transition-opacity", children: [_jsx(ArrowLeft, { className: "w-4 h-4" }), " REGRESAR"] }),
                _jsxs("div", { className: "space-y-4", children: [
                  _jsxs("div", { className: "relative", children: [
                    _jsx(Mail, { className: "absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" }),
                    _jsx("input", { type: "email", placeholder: "EMAIL DE USUARIO", value: email, onChange: (e) => setEmail(e.target.value), required: true, className: "w-full bg-black/40 border border-white/20 rounded-[1.8rem] py-4 pl-14 pr-6 text-[9px] font-black tracking-[0.3em] text-white focus:border-[#22c55e] outline-none transition-all placeholder:text-slate-700 placeholder:uppercase" })
                  ] }),
                  _jsxs("div", { className: "relative", children: [
                    _jsx(Lock, { className: "absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" }),
                    _jsx("input", { type: "password", placeholder: "CONTRASE\u00D1A", value: password, onChange: (e) => setPassword(e.target.value), required: true, className: "w-full bg-black/40 border border-white/20 rounded-[1.8rem] py-4 pl-14 pr-6 text-[9px] font-black tracking-[0.3em] text-white focus:border-[#22c55e] outline-none transition-all placeholder:text-slate-700 placeholder:uppercase" })
                  ] })
                ] }),
                error && (_jsxs("div", { className: "flex items-center gap-3 text-[8px] font-black text-rose-500 uppercase tracking-widest bg-rose-500/10 p-4 rounded-xl border border-rose-500/30", children: [_jsx(AlertCircle, { className: "w-4 h-4" }), " ", error] })),
                _jsx("button", { type: "submit", className: "w-full py-5 bg-[#22c55e] text-black rounded-[2rem] font-black text-[10px] uppercase tracking-[0.8em] shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_40px_#22c55e] active:scale-95 transition-all", children: "ENTRAR" })
              ] })
            )
          ] }),
          _jsx(SecurityBadges, {})
        ] }),
        _jsx(TechFooter, { prominent: true })
      ] })
    );
  }

  return (
    _jsxs("div", { className: "min-h-screen bg-transparent flex font-['Inter'] relative text-white overflow-hidden", children: [
      activeContext === 'MASTER_MODULE' ? (
        _jsx("div", { className: "w-full h-screen relative z-50 bg-[#020402] overflow-y-auto scrollbar-hide", children: 
          selectedMasterId === 'master_restaurant' ? (
            userRole === UserRole.MESERO ? _jsx(WaiterView, { onLogout: handleLogout }) :
            userRole === UserRole.GERENTE_PISO ? _jsx(FloorManagerView, { onLogout: handleLogout }) :
            _jsx("div", { className: "p-8", children: _jsx(MasterRestaurantView, { onExit: exitMasterContext }) })
          ) : selectedMasterId === 'master_marketing' ? (
            _jsx(MasterMktView, { onExit: exitMasterContext })
          ) : (
            _jsxs("div", { className: "h-full flex flex-col items-center justify-center bg-black/40 backdrop-blur-3xl p-20 text-center space-y-12", children: [
              _jsx(MaiaTextLogo, { className: "text-7xl" }),
              _jsxs("h2", { className: "text-5xl font-black text-white tracking-tighter uppercase italic", children: ["ECOSISTEMA ", _jsx("span", { className: "text-[#22c55e]", children: "MAIA" })] }),
              _jsx("p", { className: "text-[#22c55e] font-black text-3xl uppercase tracking-[1em]", children: selectedMasterId?.replace('_', ' ') }),
              _jsx("p", { className: "text-slate-500 font-black text-sm uppercase tracking-widest", children: "Módulo en construcción o mantenimiento" }),
              _jsx("button", { onClick: exitMasterContext, className: "px-16 py-6 bg-black border-2 border-[#22c55e] text-[#22c55e] rounded-[3rem] font-black text-[11px] uppercase tracking-[0.8em] hover:bg-[#22c55e] hover:text-black transition-all", children: "VOLVER AL NÚCLEO" })
            ] })
          )
        })
      ) : (
        _jsxs(_Fragment, { children: [
          _jsx(Sidebar, { 
            userRole: userRole, 
            activeTab: activeTab, 
            setActiveTab: setActiveTab, 
            activeContext: activeContext, 
            company: company, 
            onSelectMaster: (mid) => { setSelectedMasterId(mid); setActiveContext('MASTER_MODULE'); setActiveTab(mid); }, 
            onExitMaster: exitMasterContext, 
            onLogout: handleLogout 
          }),
          _jsxs("main", { className: "flex-1 h-screen overflow-y-auto relative z-10 flex flex-col scrollbar-hide pb-12 pl-4", children: [
            _jsxs("header", { className: "h-20 bg-black/70 border-b-2 border-[#22c55e]/30 sticky top-0 z-40 backdrop-blur-3xl px-12 flex items-center justify-between", children: [
              _jsx("div", { className: "flex items-center gap-16 flex-1", children: 
                _jsxs("div", { className: "relative w-[380px]", children: [
                  _jsx(Search, { className: "absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" }),
                  _jsx("input", { type: "text", placeholder: "BÚSQUEDA DE PROTOCOLOS...", className: "w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-14 pr-6 text-[9px] font-black uppercase tracking-[0.3em] text-white focus:border-[#22c55e] outline-none transition-all" })
                ] })
              }),
              _jsxs("div", { className: "flex items-center gap-10", children: [
                _jsxs("div", { className: "flex items-center gap-6 border-r border-white/10 pr-10", children: [
                  _jsxs("button", { className: "p-2.5 text-slate-500 hover:text-[#22c55e] transition-all relative", children: [
                    _jsx(Bell, { className: "w-5 h-5" }),
                    _jsx("span", { className: "absolute top-2 right-2 w-2 h-2 bg-[#22c55e] rounded-full shadow-[0_0_10px_#22c55e]" })
                  ] }),
                  _jsx("button", { className: "p-2.5 text-slate-500 hover:text-white transition-all", children: _jsx(MessageSquare, { className: "w-5 h-5" }) }),
                  _jsx("button", { className: "p-2.5 text-slate-500 hover:text-white transition-all", children: _jsx(Settings, { className: "w-5 h-5" }) })
                ] }),
                _jsxs("div", { className: "flex items-center gap-6", children: [
                  _jsxs("div", { className: "text-right", children: [
                    _jsx("p", { className: "text-xs font-black text-white uppercase tracking-widest", children: userRole === UserRole.SUPER_ADMIN ? 'OMNI OPERATOR' : 'GERENTE GENERAL' }),
                    _jsx("p", { className: "text-[9px] font-black text-[#22c55e] uppercase tracking-[0.5em] mt-1", children: userRole })
                  ] }),
                  _jsx("div", { className: "w-10 h-10 rounded-xl border-2 border-[#22c55e] p-0.5 shadow-[0_0_15px_rgba(34,197,94,0.3)]", children: 
                    _jsx("img", { src: `https://i.pravatar.cc/150?u=${userRole}`, alt: "Perfil", className: "w-full h-full object-cover rounded-lg" })
                  })
                ] })
              ] })
            ] }),
            _jsxs("div", { className: "flex-1 p-10 space-y-10", children: [
              activeContext === 'SUPER_ADMIN' && _jsx(SuperAdminView, {}),
              activeContext === 'CORE' && (
                _jsxs(_Fragment, { children: [
                  activeTab === 'dashboard' && _jsx(DashboardView, { company: company, role: userRole }),
                  activeTab === 'sistemas' && _jsx(SystemsView, {}),
                  activeTab === 'personal' && _jsx(PersonalView, {}),
                  activeTab === 'tareas' && _jsx(TaskManagementView, { role: userRole }),
                  activeTab === 'planes' && _jsx(PlansView, { company: company, onUpgrade: handleUpgrade }),
                  activeTab === 'modulos_activos' && (
                    _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in duration-700", children: 
                      MASTER_MODULES.filter(m => company.modules.includes(m.id)).map(mod => (
                        _jsxs("div", { className: "p-8 rounded-[3rem] bg-black/40 border-[3px] border-[#22c55e] shadow-[0_0_20px_rgba(34,197,94,0.2)] flex flex-col items-center text-center space-y-4", children: [
                          _jsx("div", { className: "w-16 h-16 rounded-2xl flex items-center justify-center bg-black border border-[#22c55e]/30", style: { color: mod.color }, children: React.cloneElement(mod.icon, { size: 32 }) }),
                          _jsx("h4", { className: "text-lg font-black text-white uppercase tracking-widest", children: mod.name }),
                          _jsx("button", { onClick: () => { setSelectedMasterId(mod.id); setActiveContext('MASTER_MODULE'); setActiveTab(mod.id); }, className: "px-6 py-2 bg-[#22c55e] text-black rounded-xl font-black text-[9px] uppercase tracking-[0.4em] hover:shadow-[0_0_15px_#22c55e] transition-all", children: "ACCEDER" })
                        ] }, mod.id)
                      ))
                    })
                  )
                ] })
              )
            ] })
          ] }),
          _jsx(TechFooter, { prominent: activeContext !== 'MASTER_MODULE' })
        ] })
      )
    ] })
  );
}
