import React, { useState } from 'react';
import { 
  ArrowLeft, LayoutDashboard, Users2, Briefcase, FileText, 
  Calendar, CheckSquare, FileCheck, Plus, Search, Filter,
  Bot, TrendingUp, Clock, UserCheck, UserX, Award, Share2
} from 'lucide-react';

interface MasterRrhhViewProps {
  onExit: () => void;
  currentUser?: any;
}

export function MasterRrhhView({ onExit, currentUser }: MasterRrhhViewProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', name: 'Dashboard RRHH', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'vacantes', name: 'Vacantes', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'publicaciones', name: 'Publicaciones IA', icon: <Share2 className="w-5 h-5" /> },
    { id: 'candidatos', name: 'Candidatos', icon: <Users2 className="w-5 h-5" /> },
    { id: 'entrevistas', name: 'Entrevistas', icon: <Calendar className="w-5 h-5" /> },
    { id: 'examenes', name: 'Exámenes', icon: <CheckSquare className="w-5 h-5" /> },
    { id: 'documentacion', name: 'Documentación', icon: <FileCheck className="w-5 h-5" /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest">Vacantes Abiertas</h3>
                  <Briefcase className="w-5 h-5 text-purple-500" />
                </div>
                <p className="text-4xl font-black text-white">12</p>
                <p className="text-purple-500 text-xs font-bold mt-2">3 urgentes</p>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest">Candidatos Activos</h3>
                  <Users2 className="w-5 h-5 text-blue-500" />
                </div>
                <p className="text-4xl font-black text-white">148</p>
                <p className="text-blue-500 text-xs font-bold mt-2">+24 esta semana</p>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest">Tiempo Promedio</h3>
                  <Clock className="w-5 h-5 text-amber-500" />
                </div>
                <p className="text-4xl font-black text-white">18d</p>
                <p className="text-amber-500 text-xs font-bold mt-2">Cobertura de vacante</p>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest">Contratados</h3>
                  <UserCheck className="w-5 h-5 text-emerald-500" />
                </div>
                <p className="text-4xl font-black text-white">45</p>
                <p className="text-emerald-500 text-xs font-bold mt-2">En el trimestre</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <h3 className="text-white font-black uppercase tracking-widest mb-6">Embudo de Reclutamiento</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-300">Leads Generados</span>
                    <span className="text-white font-black">1,250</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-3">
                    <div className="bg-slate-500 h-3 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-bold text-slate-300">Contactados</span>
                    <span className="text-white font-black">840</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-3">
                    <div className="bg-blue-500 h-3 rounded-full" style={{ width: '67%' }}></div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-bold text-slate-300">Entrevistados</span>
                    <span className="text-white font-black">320</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-3">
                    <div className="bg-purple-500 h-3 rounded-full" style={{ width: '25%' }}></div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-bold text-slate-300">Evaluados</span>
                    <span className="text-white font-black">150</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-3">
                    <div className="bg-amber-500 h-3 rounded-full" style={{ width: '12%' }}></div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-bold text-slate-300">Contratados</span>
                    <span className="text-white font-black">45</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-3">
                    <div className="bg-emerald-500 h-3 rounded-full" style={{ width: '3.6%' }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <h3 className="text-white font-black uppercase tracking-widest mb-6">Vacantes Recientes</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Desarrollador Full Stack', dept: 'Sistemas', status: 'En proceso', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
                    { title: 'Gerente de Marketing', dept: 'Marketing', status: 'Publicada', color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30' },
                    { title: 'Chef Ejecutivo', dept: 'Cocina', status: 'Entrevistas', color: 'text-amber-400', bg: 'bg-amber-500/20', border: 'border-amber-500/30' },
                    { title: 'Mesero', dept: 'Operación', status: 'Aprobada', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30' },
                  ].map((v, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                      <div>
                        <p className="text-sm font-bold text-white mb-1">{v.title}</p>
                        <p className="text-xs text-slate-400">{v.dept}</p>
                      </div>
                      <span className={`px-3 py-1 ${v.bg} ${v.color} text-[10px] font-black uppercase tracking-wider rounded-full border ${v.border}`}>
                        {v.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'vacantes':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-white uppercase tracking-widest">Gestión de Vacantes</h2>
              <button className="px-6 py-3 bg-purple-500 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-purple-400 transition-all flex items-center gap-2">
                <Plus className="w-4 h-4" /> Nueva Solicitud
              </button>
            </div>
            
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input type="text" placeholder="Buscar vacante..." className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:border-purple-500 outline-none" />
              </div>
              <button className="px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white hover:bg-white/5 flex items-center gap-2">
                <Filter className="w-4 h-4" /> Filtros
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Desarrollador Full Stack', dept: 'Sistemas', req: 'Ing. Sistemas', salary: '$35,000', status: 'En Proceso', leads: 45 },
                { title: 'Gerente de Marketing', dept: 'Marketing', req: 'Lic. Mercadotecnia', salary: '$40,000', status: 'Publicada', leads: 12 },
                { title: 'Chef Ejecutivo', dept: 'Cocina', req: 'Gastronomía', salary: '$25,000', status: 'Aprobada', leads: 0 },
              ].map((v, i) => (
                <div key={i} className="bg-black/40 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 text-purple-400">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <span className="px-2 py-1 bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider rounded-md">
                      {v.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-white mb-1">{v.title}</h3>
                  <p className="text-xs text-slate-400 mb-4">{v.dept}</p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Perfil:</span>
                      <span className="text-slate-300 font-medium">{v.req}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Salario:</span>
                      <span className="text-emerald-400 font-bold">{v.salary}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Users2 className="w-4 h-4" /> {v.leads} Leads
                    </div>
                    <button className="text-[10px] font-black text-purple-400 uppercase tracking-widest group-hover:text-purple-300">
                      Ver Detalles →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'publicaciones':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-2xl font-black text-white uppercase tracking-widest">Generación y Publicación IA</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-black/40 border border-purple-500/30 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all"></div>
                <Bot className="w-10 h-10 text-purple-500 mb-4" />
                <h3 className="text-lg font-black text-white mb-2">Generador de Anuncios</h3>
                <p className="text-sm text-slate-400 mb-6">Selecciona una vacante aprobada y la IA generará el copy y el arte adaptado para Facebook, Instagram y LinkedIn.</p>
                
                <div className="space-y-4 mb-6">
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-purple-500 outline-none appearance-none">
                    <option value="">Seleccionar Vacante...</option>
                    <option value="1">Chef Ejecutivo - Cocina</option>
                    <option value="2">Mesero - Operación</option>
                  </select>
                </div>

                <button className="w-full py-3 bg-purple-500/20 text-purple-400 rounded-xl font-bold text-xs uppercase tracking-widest border border-purple-500/30 hover:bg-purple-500 hover:text-white transition-all flex items-center justify-center gap-2">
                  <Bot className="w-4 h-4" /> Generar Contenido
                </button>
              </div>

              <div className="bg-black/40 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center text-slate-500">
                <Share2 className="w-16 h-16 mb-4 opacity-50" />
                <p className="mb-2">El contenido generado aparecerá aquí.</p>
                <p className="text-xs">Podrás revisarlo y publicarlo automáticamente en todas las redes conectadas.</p>
              </div>
            </div>
          </div>
        );

      case 'candidatos':
        return (
          <div className="space-y-6 animate-in fade-in duration-500 h-[calc(100vh-12rem)] flex flex-col">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-white uppercase tracking-widest">Pipeline de Candidatos</h2>
              <div className="flex gap-2">
                <select className="bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-sm text-white outline-none">
                  <option>Todas las vacantes</option>
                  <option>Desarrollador Full Stack</option>
                  <option>Gerente de Marketing</option>
                </select>
              </div>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {[
                { title: 'Nuevos Leads', count: 12, color: 'border-slate-500/30', text: 'text-slate-400' },
                { title: 'Contactados', count: 8, color: 'border-blue-500/30', text: 'text-blue-400' },
                { title: 'Entrevistas', count: 5, color: 'border-purple-500/30', text: 'text-purple-400' },
                { title: 'Evaluados', count: 3, color: 'border-amber-500/30', text: 'text-amber-400' },
                { title: 'Contratados', count: 1, color: 'border-emerald-500/30', text: 'text-emerald-400' },
              ].map((col, i) => (
                <div key={i} className="min-w-[300px] flex flex-col bg-black/20 rounded-2xl border border-white/5 p-4">
                  <div className={`flex justify-between items-center mb-4 pb-2 border-b ${col.color}`}>
                    <h3 className={`font-black uppercase tracking-wider text-sm ${col.text}`}>{col.title}</h3>
                    <span className="bg-white/10 text-white text-xs font-bold px-2 py-1 rounded-md">{col.count}</span>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                    {[1, 2, 3].map((card) => (
                      <div key={card} className="bg-black/60 border border-white/10 rounded-xl p-4 cursor-grab hover:border-purple-500/50 transition-all">
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-bold text-white text-sm">Candidato {i}-{card}</p>
                          <span className="text-[10px] text-slate-500">Hace 2h</span>
                        </div>
                        <p className="text-xs text-slate-400 mb-3">Desarrollador Full Stack</p>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-1 bg-white/5 rounded text-[10px] text-slate-300">Facebook</span>
                          <span className="px-2 py-1 bg-white/5 rounded text-[10px] text-slate-300">85% Match</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'entrevistas':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-2xl font-black text-white uppercase tracking-widest">Calendario de Entrevistas</h2>
            <div className="bg-black/40 border border-white/10 rounded-2xl p-8 text-center text-slate-500">
              <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Aquí se mostrará el calendario interactivo con las entrevistas programadas.</p>
              <p className="text-sm mt-2">Integrado con el motor de Tareas (TASK) de Master Control.</p>
            </div>
          </div>
        );

      case 'examenes':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-white uppercase tracking-widest">Evaluaciones y Exámenes</h2>
              <button className="px-4 py-2 bg-white/10 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/20 transition-all">
                Configurar Exámenes
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Psicométrico', desc: 'Evaluación de personalidad y aptitudes', required: true },
                { name: 'Técnico', desc: 'Prueba de conocimientos específicos del puesto', required: true },
                { name: 'Médico', desc: 'Examen médico general', required: false },
              ].map((ex, i) => (
                <div key={i} className="bg-black/40 border border-white/10 rounded-2xl p-6">
                  <div className="flex justify-between items-start mb-4">
                    <CheckSquare className="w-8 h-8 text-purple-500" />
                    {ex.required && <span className="px-2 py-1 bg-rose-500/20 text-rose-400 text-[10px] font-bold uppercase rounded-md border border-rose-500/30">Obligatorio</span>}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{ex.name}</h3>
                  <p className="text-sm text-slate-400">{ex.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'documentacion':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-2xl font-black text-white uppercase tracking-widest">Validación de Documentos</h2>
            <div className="bg-black/40 border border-white/10 rounded-2xl p-8 text-center text-slate-500">
              <FileCheck className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Gestor documental para candidatos en fase final.</p>
              <p className="text-sm mt-2">INE, Comprobante de domicilio, RFC, NSS, Cartas de recomendación.</p>
            </div>
          </div>
        );

      default:
        return null;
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
              <Users2 className="w-6 h-6 text-purple-500" />
              MASTER RRHH
            </h1>
            <p className="text-[10px] font-bold text-purple-500 uppercase tracking-widest mt-1">
              Reclutamiento y Selección
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-xl">
            <span className="text-[10px] font-black text-purple-500 uppercase tracking-widest flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              Motor TASK Activo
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
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' 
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
