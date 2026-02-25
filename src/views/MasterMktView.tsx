import React, { useState } from 'react';
import { 
  ArrowLeft, LayoutDashboard, Megaphone, Send, MessageSquare, 
  Users, Bot, LineChart, CalendarClock, Link as LinkIcon,
  Plus, Search, Filter, Facebook, Instagram, MessageCircle,
  TrendingUp, Target, Zap, Globe, Smartphone, Mail, Settings
} from 'lucide-react';

interface MasterMktViewProps {
  onExit: () => void;
}

export function MasterMktView({ onExit }: MasterMktViewProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', name: 'Dashboard MKT', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'campanas', name: 'Campañas', icon: <Megaphone className="w-5 h-5" /> },
    { id: 'publicaciones', name: 'Publicaciones', icon: <Send className="w-5 h-5" /> },
    { id: 'bandeja', name: 'Bandeja Multicanal', icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'leads', name: 'Leads & Prospectos', icon: <Users className="w-5 h-5" /> },
    { id: 'ia', name: 'Asistente IA', icon: <Bot className="w-5 h-5" /> },
    { id: 'inteligencia', name: 'Inteligencia de Mercado', icon: <LineChart className="w-5 h-5" /> },
    { id: 'programador', name: 'Programador', icon: <CalendarClock className="w-5 h-5" /> },
    { id: 'integraciones', name: 'Integraciones', icon: <LinkIcon className="w-5 h-5" /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest">Leads Totales</h3>
                  <Users className="w-5 h-5 text-emerald-500" />
                </div>
                <p className="text-4xl font-black text-white">1,284</p>
                <p className="text-emerald-500 text-xs font-bold mt-2">+12% este mes</p>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest">Campañas Activas</h3>
                  <Megaphone className="w-5 h-5 text-blue-500" />
                </div>
                <p className="text-4xl font-black text-white">8</p>
                <p className="text-blue-500 text-xs font-bold mt-2">En 4 plataformas</p>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest">Tasa de Conversión</h3>
                  <Target className="w-5 h-5 text-purple-500" />
                </div>
                <p className="text-4xl font-black text-white">4.2%</p>
                <p className="text-purple-500 text-xs font-bold mt-2">Lead a Prospecto</p>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest">Tareas Generadas</h3>
                  <Zap className="w-5 h-5 text-amber-500" />
                </div>
                <p className="text-4xl font-black text-white">342</p>
                <p className="text-amber-500 text-xs font-bold mt-2">En Master Control</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <h3 className="text-white font-black uppercase tracking-widest mb-6">Rendimiento por Canal</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MessageCircle className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-bold text-slate-300">WhatsApp Business</span>
                    </div>
                    <span className="text-white font-black">45%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-3">
                      <Facebook className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-bold text-slate-300">Facebook Ads</span>
                    </div>
                    <span className="text-white font-black">30%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-3">
                      <Instagram className="w-5 h-5 text-pink-500" />
                      <span className="text-sm font-bold text-slate-300">Instagram</span>
                    </div>
                    <span className="text-white font-black">15%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <div className="bg-pink-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <h3 className="text-white font-black uppercase tracking-widest mb-6">Últimos Leads Convertidos</h3>
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                          <Users className="w-5 h-5 text-emerald-500" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">Cliente Potencial #{1000 + i}</p>
                          <p className="text-xs text-slate-400">Vía WhatsApp • Hace {i * 15} min</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-wider rounded-full border border-emerald-500/30">
                          Prospecto Creado
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'campanas':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-white uppercase tracking-widest">Campañas Unificadas</h2>
              <button className="px-6 py-3 bg-emerald-500 text-black rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center gap-2">
                <Plus className="w-4 h-4" /> Nueva Campaña
              </button>
            </div>
            <div className="bg-black/40 border border-white/10 rounded-2xl p-8 text-center">
              <Megaphone className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Gestión Centralizada</h3>
              <p className="text-slate-400 max-w-md mx-auto">
                Crea una campaña y publícala simultáneamente en Facebook, Instagram, WhatsApp, TikTok y Google Business.
              </p>
            </div>
          </div>
        );

      case 'bandeja':
        return (
          <div className="space-y-6 animate-in fade-in duration-500 h-[calc(100vh-12rem)] flex flex-col">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-white uppercase tracking-widest">Bandeja Multicanal</h2>
              <div className="flex gap-2">
                <button className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20"><Filter className="w-5 h-5" /></button>
                <button className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20"><Search className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="flex-1 bg-black/40 border border-white/10 rounded-2xl flex overflow-hidden">
              <div className="w-1/3 border-r border-white/10 flex flex-col">
                <div className="p-4 border-b border-white/10 flex gap-2 overflow-x-auto scrollbar-hide">
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold whitespace-nowrap">Todos</span>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold whitespace-nowrap">WhatsApp</span>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-bold whitespace-nowrap">Messenger</span>
                  <span className="px-3 py-1 bg-pink-500/20 text-pink-400 rounded-full text-xs font-bold whitespace-nowrap">Instagram</span>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="p-4 rounded-xl hover:bg-white/5 cursor-pointer border border-transparent hover:border-white/10 transition-all">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-white">Usuario {i}</span>
                        <span className="text-[10px] text-slate-500">10:42 AM</span>
                      </div>
                      <p className="text-sm text-slate-400 truncate">Me interesa información sobre sus servicios...</p>
                      <div className="mt-2 flex items-center gap-2">
                        {i % 2 === 0 ? <MessageCircle className="w-3 h-3 text-green-500" /> : <Facebook className="w-3 h-3 text-blue-500" />}
                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Lead Capturado</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
                <MessageSquare className="w-16 h-16 mb-4 opacity-50" />
                <p>Selecciona una conversación</p>
              </div>
            </div>
          </div>
        );

      case 'leads':
        return (
          <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
            <div className="flex justify-between items-center shrink-0">
              <h2 className="text-2xl font-black text-white uppercase tracking-widest">CRM: Leads & Prospectos</h2>
              <div className="flex gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="text" placeholder="Buscar prospecto..." className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:border-emerald-500 outline-none w-64" />
                </div>
                <button className="px-4 py-2 bg-white/10 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/20 transition-all flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Filtros
                </button>
                <button className="px-4 py-2 bg-emerald-500 text-black rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Nuevo Prospecto
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-x-auto pb-4">
              <div className="flex gap-6 h-full min-w-max">
                {/* Column 1: Nuevos Leads */}
                <div className="w-80 flex flex-col bg-black/20 rounded-2xl border border-white/5">
                  <div className="p-4 border-b border-white/5 flex justify-between items-center shrink-0">
                    <h3 className="font-black text-white uppercase tracking-widest text-sm flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      Nuevos Leads
                    </h3>
                    <span className="bg-white/10 text-white text-xs font-bold px-2 py-1 rounded-lg">3</span>
                  </div>
                  <div className="p-4 flex-1 overflow-y-auto space-y-4 scrollbar-hide">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-emerald-500/50 transition-all cursor-pointer group">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                              <Facebook className="w-4 h-4 text-blue-500" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white">Lead Meta #{800 + i}</p>
                              <p className="text-[10px] text-slate-400">Hace {i * 10} min</p>
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-slate-300 mb-3 line-clamp-2">"Hola, me interesa la promoción que vi en Facebook..."</p>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider bg-emerald-500/10 px-2 py-1 rounded-md">
                            Convertir a Prospecto
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2: Prospectos Activos */}
                <div className="w-80 flex flex-col bg-black/20 rounded-2xl border border-white/5">
                  <div className="p-4 border-b border-white/5 flex justify-between items-center shrink-0">
                    <h3 className="font-black text-white uppercase tracking-widest text-sm flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                      En Seguimiento
                    </h3>
                    <span className="bg-white/10 text-white text-xs font-bold px-2 py-1 rounded-lg">2</span>
                  </div>
                  <div className="p-4 flex-1 overflow-y-auto space-y-4 scrollbar-hide">
                    {[1, 2].map((i) => (
                      <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-emerald-500/50 transition-all cursor-pointer group">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                              <MessageCircle className="w-4 h-4 text-green-500" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white">Juan Pérez</p>
                              <p className="text-[10px] text-slate-400">+52 55 1234 5678</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-black/40 rounded-lg p-2 mb-3 border border-white/5">
                          <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                            <CalendarClock className="w-3 h-3" /> Tarea Pendiente
                          </p>
                          <p className="text-xs text-slate-300">Llamada de seguimiento programada para hoy 16:00</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 3: Convertidos */}
                <div className="w-80 flex flex-col bg-black/20 rounded-2xl border border-white/5">
                  <div className="p-4 border-b border-white/5 flex justify-between items-center shrink-0">
                    <h3 className="font-black text-white uppercase tracking-widest text-sm flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      Convertidos
                    </h3>
                    <span className="bg-white/10 text-white text-xs font-bold px-2 py-1 rounded-lg">12</span>
                  </div>
                  <div className="p-4 flex-1 overflow-y-auto space-y-4 scrollbar-hide">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 opacity-70 hover:opacity-100 transition-all cursor-pointer">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <Target className="w-4 h-4 text-emerald-500" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-white">Empresa Cliente {i}</p>
                            <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Venta Cerrada</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'ia':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-2xl font-black text-white uppercase tracking-widest">Asistente IA Marketing</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-black/40 border border-emerald-500/30 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all"></div>
                <Bot className="w-10 h-10 text-emerald-500 mb-4" />
                <h3 className="text-lg font-black text-white mb-2">Generador de Contenido</h3>
                <p className="text-sm text-slate-400 mb-6">Crea textos publicitarios, copies para redes, guiones y respuestas automáticas optimizadas para conversión.</p>
                <button className="w-full py-3 bg-emerald-500/20 text-emerald-400 rounded-xl font-bold text-xs uppercase tracking-widest border border-emerald-500/30 hover:bg-emerald-500 hover:text-black transition-all">
                  Generar Textos
                </button>
              </div>
              <div className="bg-black/40 border border-purple-500/30 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all"></div>
                <Globe className="w-10 h-10 text-purple-500 mb-4" />
                <h3 className="text-lg font-black text-white mb-2">Generador de Creativos</h3>
                <p className="text-sm text-slate-400 mb-6">Diseña imágenes promocionales, carteles, banners y videos cortos basados en el giro de tu negocio.</p>
                <button className="w-full py-3 bg-purple-500/20 text-purple-400 rounded-xl font-bold text-xs uppercase tracking-widest border border-purple-500/30 hover:bg-purple-500 hover:text-black transition-all">
                  Crear Imágenes
                </button>
              </div>
            </div>
          </div>
        );

      case 'inteligencia':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-2xl font-black text-white uppercase tracking-widest">Inteligencia de Mercado Local</h2>
            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
              <div className="flex gap-4 mb-8">
                <input type="text" placeholder="Giro del negocio (ej. Restaurante, Ferretería)" className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none" />
                <input type="text" placeholder="Código Postal o Ciudad" className="w-64 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none" />
                <button className="px-8 py-3 bg-emerald-500 text-black rounded-xl font-black uppercase tracking-widest hover:bg-emerald-400 transition-all">
                  Analizar
                </button>
              </div>
              <div className="text-center py-12 text-slate-500">
                <LineChart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Ingresa los datos para analizar la competencia y obtener recomendaciones estratégicas.</p>
              </div>
            </div>
          </div>
        );

      case 'integraciones':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-2xl font-black text-white uppercase tracking-widest">Integraciones Externas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'WhatsApp Business', icon: <MessageCircle className="w-8 h-8 text-green-500" />, status: 'Conectado', color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/30' },
                { name: 'Facebook Pages', icon: <Facebook className="w-8 h-8 text-blue-600" />, status: 'Conectado', color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
                { name: 'Instagram Business', icon: <Instagram className="w-8 h-8 text-pink-500" />, status: 'Conectar', color: 'text-slate-400', bg: 'bg-white/5', border: 'border-white/10' },
                { name: 'TikTok Business', icon: <Smartphone className="w-8 h-8 text-white" />, status: 'Conectar', color: 'text-slate-400', bg: 'bg-white/5', border: 'border-white/10' },
                { name: 'Google Business', icon: <Globe className="w-8 h-8 text-blue-400" />, status: 'Conectar', color: 'text-slate-400', bg: 'bg-white/5', border: 'border-white/10' },
                { name: 'Meta Ads', icon: <Target className="w-8 h-8 text-indigo-500" />, status: 'Conectado', color: 'text-indigo-500', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30' },
              ].map((int, i) => (
                <div key={i} className={`rounded-2xl p-6 border ${int.border} ${int.bg} flex flex-col items-center text-center`}>
                  <div className="mb-4">{int.icon}</div>
                  <h3 className="text-white font-bold mb-4">{int.name}</h3>
                  <button className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest border ${int.status === 'Conectado' ? 'border-emerald-500/50 text-emerald-400' : 'border-white/20 text-white hover:bg-white/10'} transition-all`}>
                    {int.status}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500">
            <Settings className="w-12 h-12 mb-4 animate-spin-slow" />
            <p className="uppercase tracking-widest font-bold">Módulo en desarrollo</p>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#020402]">
      {/* Header */}
      <header className="h-20 border-b border-white/10 bg-black/50 backdrop-blur-xl flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-6">
          <button 
            onClick={onExit}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
              <Megaphone className="w-6 h-6 text-emerald-500" />
              MASTER MKT
            </h1>
            <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mt-1">
              Centro Unificado de Marketing Multicanal
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              Sincronizado con Master Control
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 border-r border-white/10 bg-black/30 p-4 flex flex-col gap-2 overflow-y-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
