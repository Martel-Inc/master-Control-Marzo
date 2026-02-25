import React, { useState } from 'react';
import { UserRole } from '@/types';
import { 
  TrendingUp, Users, PhoneCall, Calendar, 
  CheckCircle2, Clock, AlertCircle, ArrowLeft,
  Search, Filter, Plus, MessageSquare, Mail,
  Phone, ChevronRight, BarChart3, Target,
  DollarSign, Briefcase
} from 'lucide-react';

interface MasterSalesViewProps {
  onExit: () => void;
  userRole: UserRole;
}

export function MasterSalesView({ onExit, userRole }: MasterSalesViewProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const canExit = userRole === UserRole.SUPER_ADMIN || userRole === UserRole.DIRECTOR_GENERAL || userRole === UserRole.GERENTE_DEPARTAMENTO;

  return (
    <div className="min-h-screen bg-[#020402] text-white flex flex-col font-['Inter']">
      {/* Header */}
      <header className="h-20 bg-black/80 border-b border-[#34c759]/30 sticky top-0 z-40 backdrop-blur-xl px-8 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {canExit && (
            <button 
              onClick={onExit}
              className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-400 hover:text-white"
              title="Volver a Master Control"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#34c759]/10 border border-[#34c759]/30 flex items-center justify-center text-[#34c759]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-black uppercase tracking-widest text-white">MASTER SALES</h1>
              <p className="text-[10px] font-black text-[#34c759] uppercase tracking-[0.2em]">Módulo Operativo Comercial</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="BUSCAR PROSPECTOS..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-12 pr-4 text-xs font-black uppercase tracking-widest text-white focus:border-[#34c759] outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <div className="text-right">
              <p className="text-xs font-black text-white uppercase tracking-widest">
                {userRole === UserRole.JEFE_DE_AREA ? 'JEFE DE VENTAS' : 
                 userRole === UserRole.COLABORADOR ? 'EJECUTIVO COMERCIAL' : 
                 userRole === UserRole.GERENTE_DEPARTAMENTO ? 'GERENTE DE VENTAS' : 'DIRECTOR'}
              </p>
              <p className="text-[9px] font-black text-[#34c759] uppercase tracking-[0.2em] mt-0.5">
                {userRole}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl border-2 border-[#34c759] p-0.5">
              <img 
                src={`https://i.pravatar.cc/150?u=${userRole}_sales`} 
                alt="Perfil" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-black/50 border-r border-white/5 p-6 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'dashboard' 
                ? 'bg-[#34c759]/10 text-[#34c759] border border-[#34c759]/30' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('prospects')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'prospects' 
                ? 'bg-[#34c759]/10 text-[#34c759] border border-[#34c759]/30' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            Prospectos
          </button>
          <button 
            onClick={() => setActiveTab('pipeline')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'pipeline' 
                ? 'bg-[#34c759]/10 text-[#34c759] border border-[#34c759]/30' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Target className="w-4 h-4" />
            Pipeline
          </button>
          <button 
            onClick={() => setActiveTab('activities')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'activities' 
                ? 'bg-[#34c759]/10 text-[#34c759] border border-[#34c759]/30' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Actividades
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="grid grid-cols-4 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nuevos Leads</h3>
                    <Users className="w-4 h-4 text-[#34c759]" />
                  </div>
                  <p className="text-3xl font-black text-white">24</p>
                  <p className="text-[10px] font-black text-[#34c759] uppercase tracking-widest mt-2">+12% vs mes anterior</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">En Negociación</h3>
                    <Briefcase className="w-4 h-4 text-blue-400" />
                  </div>
                  <p className="text-3xl font-black text-white">12</p>
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mt-2">3 cierres próximos</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ventas Cerradas</h3>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <p className="text-3xl font-black text-white">8</p>
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mt-2">Objetivo: 15</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ingresos Proyectados</h3>
                    <DollarSign className="w-4 h-4 text-amber-400" />
                  </div>
                  <p className="text-3xl font-black text-white">$45.2K</p>
                  <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest mt-2">Pipeline total</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6">Actividades de Hoy</h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                            <PhoneCall className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-sm font-black text-white">Llamada de seguimiento</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Empresa XYZ S.A.</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-black text-[#34c759]">14:30</p>
                          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">En 2 horas</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6">Últimos Prospectos</h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-black text-xs">
                            JD
                          </div>
                          <div>
                            <p className="text-sm font-black text-white">Juan Doe</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Tech Solutions</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-amber-500/10 text-amber-400 text-[9px] font-black uppercase tracking-widest rounded-full border border-amber-500/20">
                          Contacto Inicial
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'prospects' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-white uppercase tracking-widest">Directorio de Prospectos</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#34c759] text-black rounded-xl font-black text-[10px] uppercase tracking-widest hover:shadow-[0_0_15px_rgba(52,199,89,0.4)] transition-all">
                  <Plus className="w-4 h-4" />
                  Nuevo Prospecto
                </button>
              </div>
              
              <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-black/40 border-b border-white/10">
                    <tr>
                      <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Prospecto</th>
                      <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Empresa</th>
                      <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Estado</th>
                      <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Último Contacto</th>
                      <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-black text-slate-400">
                              C{i}
                            </div>
                            <div>
                              <p className="text-sm font-black text-white">Cliente {i}</p>
                              <p className="text-[10px] font-black text-slate-500">cliente{i}@email.com</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-xs font-black text-slate-300">Empresa {i} S.A.</td>
                        <td className="p-4">
                          <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[9px] font-black uppercase tracking-widest rounded-full border border-blue-500/20">
                            En Negociación
                          </span>
                        </td>
                        <td className="p-4 text-xs font-black text-slate-400">Hace 2 días</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-all">
                              <Phone className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-all">
                              <Mail className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'pipeline' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <h2 className="text-xl font-black text-white uppercase tracking-widest">Pipeline de Ventas</h2>
              <div className="grid grid-cols-4 gap-6 h-[600px]">
                {/* Column 1 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contacto Inicial</h3>
                    <span className="px-2 py-1 bg-black/40 rounded-lg text-[10px] font-black text-white">3</span>
                  </div>
                  <div className="space-y-3 overflow-y-auto flex-1 pr-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="bg-black/40 border border-white/10 rounded-xl p-4 cursor-pointer hover:border-[#34c759]/50 transition-colors">
                        <p className="text-xs font-black text-white mb-1">Proyecto Alpha {i}</p>
                        <p className="text-[10px] font-black text-slate-400 mb-3">Empresa XYZ</p>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black text-[#34c759]">$5,000</span>
                          <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[8px] font-black">JD</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Column 2 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reunión Agendada</h3>
                    <span className="px-2 py-1 bg-black/40 rounded-lg text-[10px] font-black text-white">2</span>
                  </div>
                  <div className="space-y-3 overflow-y-auto flex-1 pr-2">
                    {[4, 5].map(i => (
                      <div key={i} className="bg-black/40 border border-white/10 rounded-xl p-4 cursor-pointer hover:border-[#34c759]/50 transition-colors">
                        <p className="text-xs font-black text-white mb-1">Servicios Cloud {i}</p>
                        <p className="text-[10px] font-black text-slate-400 mb-3">Tech Corp</p>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black text-[#34c759]">$12,000</span>
                          <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[8px] font-black">JD</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Column 3 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Propuesta Enviada</h3>
                    <span className="px-2 py-1 bg-black/40 rounded-lg text-[10px] font-black text-white">1</span>
                  </div>
                  <div className="space-y-3 overflow-y-auto flex-1 pr-2">
                    <div className="bg-black/40 border border-white/10 rounded-xl p-4 cursor-pointer hover:border-[#34c759]/50 transition-colors">
                      <p className="text-xs font-black text-white mb-1">Licencias Enterprise</p>
                      <p className="text-[10px] font-black text-slate-400 mb-3">Global Systems</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-[#34c759]">$25,000</span>
                        <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[8px] font-black">JD</div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Column 4 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cierre / Ganado</h3>
                    <span className="px-2 py-1 bg-black/40 rounded-lg text-[10px] font-black text-white">0</span>
                  </div>
                  <div className="space-y-3 overflow-y-auto flex-1 pr-2">
                    {/* Empty state */}
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50">
                      <CheckCircle2 className="w-8 h-8 mb-2" />
                      <p className="text-[10px] font-black uppercase tracking-widest">Sin cierres recientes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-white uppercase tracking-widest">Agenda Comercial</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#34c759] text-black rounded-xl font-black text-[10px] uppercase tracking-widest hover:shadow-[0_0_15px_rgba(52,199,89,0.4)] transition-all">
                  <Plus className="w-4 h-4" />
                  Nueva Actividad
                </button>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="space-y-6">
                  {[
                    { time: '09:00', title: 'Reunión de equipo', type: 'Interna', icon: Users },
                    { time: '11:30', title: 'Demo de producto', type: 'Cliente: Tech Corp', icon: Target },
                    { time: '14:00', title: 'Llamada de seguimiento', type: 'Cliente: Global Systems', icon: PhoneCall },
                    { time: '16:00', title: 'Revisión de propuestas', type: 'Administrativo', icon: Briefcase },
                  ].map((act, i) => (
                    <div key={i} className="flex gap-6">
                      <div className="w-16 text-right">
                        <p className="text-sm font-black text-white">{act.time}</p>
                      </div>
                      <div className="relative flex-1 bg-black/40 border border-white/10 rounded-xl p-4 hover:border-[#34c759]/30 transition-colors">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-[#34c759] rounded-full shadow-[0_0_10px_#34c759]"></div>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-300">
                            <act.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm font-black text-white">{act.title}</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{act.type}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
