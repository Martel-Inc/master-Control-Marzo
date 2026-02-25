import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState } from 'react';
import { Activity, Target, Users, Briefcase, Star, MessageSquare, RefreshCw, FileText, CheckCircle2, Clock, Play, BarChart3, ChevronRight, X } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

// --- DATOS DE PLANTILLAS BASADOS EN EL PROMPT ---
const TEMPLATES = [
  {
    id: 't1',
    name: 'Evolución y Objetivos a 6 meses',
    objective: 'Medir el progreso, ajustar metas y planificar el siguiente semestre.',
    participants: 'Empleado, Manager',
    icon: <Target className="w-6 h-6" />,
    color: '#3b82f6', // blue
    instructions: 'Responde a las siguientes preguntas reflexionando sobre tu desempeño en el último semestre y tus metas futuras. Sé honesto y específico en tus respuestas.',
    questions: [
      '¿Cómo consideras que has evolucionado en los últimos 6 meses?',
      '¿A qué desafíos te enfrentaste en los últimos 6 meses de los que te sientas orgulloso? ¿Cómo los abordaste?',
      '¿Qué objetivos profesionales te propones alcanzar en los próximos 6 meses? ¿Cómo planeas lograrlos?',
      '¿Qué apoyo o recursos adicionales necesitas para alcanzar tus objetivos?',
      '¿Qué habilidades o nuevos conocimientos te gustaría desarrollar para mejorar tu rendimiento?'
    ]
  },
  {
    id: 't2',
    name: 'Competencias y Habilidades',
    objective: 'Identificar fortalezas y debilidades técnicas o blandas para crear planes de desarrollo.',
    participants: 'Empleado, Manager, Pares',
    icon: <Briefcase className="w-6 h-6" />,
    color: '#8b5cf6', // purple
    instructions: 'Evalúa las habilidades técnicas y blandas requeridas para el puesto. Utiliza ejemplos concretos para respaldar tus valoraciones.',
    questions: [
      '¿Cómo evalúas tus competencias y habilidades técnicas en relación con los requisitos de tu puesto de trabajo?',
      '¿Cuáles consideras que son tus principales fortalezas en términos de competencias y habilidades?',
      '¿En qué áreas sientes la necesidad de mejorar tus competencias o habilidades?',
      '¿Qué acciones has tomado para desarrollar tus habilidades en los últimos meses?',
      '¿Cómo consideras que has contribuido con tus habilidades al logro de los objetivos del equipo o la empresa?'
    ]
  },
  {
    id: 't3',
    name: 'Satisfacción en el Puesto',
    objective: 'Medir el nivel de engagement y bienestar del empleado para mejorar la retención.',
    participants: 'Empleado, Manager',
    icon: <Star className="w-6 h-6" />,
    color: '#eab308', // yellow
    instructions: 'Queremos conocer tu nivel de bienestar en la empresa. Tus respuestas nos ayudarán a mejorar el entorno laboral.',
    questions: [
      '¿Cómo calificarías tu nivel de satisfacción en tu puesto de trabajo actual? Explica el porqué de tu respuesta.',
      '¿Qué aspectos de tus condiciones laborales te resultan más satisfactorios y cuáles menos?',
      '¿Cuáles son tus expectativas en cuanto al ambiente laboral y las relaciones en el equipo?',
      '¿Te resulta sencillo equilibrar tu carga de trabajo con los recursos y el apoyo del que dispones?',
      '¿Qué acciones te gustaría que se tomaran para mejorar tu satisfacción?'
    ]
  },
  {
    id: 't4',
    name: 'Relaciones con Clientes',
    objective: 'Evaluar la calidad del servicio y la gestión de la comunicación con clientes externos.',
    participants: 'Empleado, Manager, Pares',
    icon: <MessageSquare className="w-6 h-6" />,
    color: '#ec4899', // pink
    instructions: 'Analiza las interacciones recientes con clientes. Enfócate en la resolución de problemas y la satisfacción del cliente.',
    questions: [
      '¿Mantienes mucho trato con clientes en tu día a día?',
      '¿Cómo calificarías tu nivel de gestión en términos de las relaciones con clientes?',
      '¿Destacarías algún logro de los últimos meses?',
      '¿Puedes darnos algún ejemplo de alguna situación en las que hayas demostrado una gran gestión de la relación con los clientes?',
      '¿Te has enfrentado a algún desafío o conflicto con clientes recientemente?'
    ]
  },
  {
    id: 't5',
    name: 'Alineamiento con Valores',
    objective: 'Comprobar la sintonía del empleado con la cultura y los valores de la empresa.',
    participants: 'Empleado, Manager, Pares',
    icon: <Activity className="w-6 h-6" />,
    color: '#10b981', // emerald
    instructions: 'Reflexiona sobre cómo tus acciones diarias reflejan los valores fundamentales de nuestra organización.',
    questions: [
      '¿Te sientes identificado con los valores de la empresa?',
      '¿Consideras que la empresa actúa de forma acorde a sus valores corporativos?',
      '¿Hay algún valor que no te sientas cómodo aplicando en tu día a día? ¿Por qué?',
      '¿Has tomado alguna acción para mantener la coherencia entre tus valores personales y los valores de la empresa?',
      '¿Recomendarías tu empresa como un buen lugar de trabajo?'
    ]
  },
  {
    id: 't6',
    name: 'Trabajo en Equipo',
    objective: 'Analizar la calidad de la colaboración, comunicación y las relaciones interpersonales.',
    participants: 'Empleado, Manager, Pares',
    icon: <Users className="w-6 h-6" />,
    color: '#f97316', // orange
    instructions: 'Evalúa tu capacidad para colaborar, comunicarte y resolver conflictos dentro de tu equipo de trabajo.',
    questions: [
      '¿Cómo calificas tu habilidad para comunicarte de manera efectiva con tus compañeros de trabajo?',
      '¿Te consideras empático hacia tus compañeros?',
      '¿Consideras que practicas la escucha activa en tu día a día?',
      '¿Has participado en la resolución de algún conflicto en proyectos o en el equipo recientemente?',
      '¿Consideras que contribuyes a establecer relaciones positivas entre tus compañeros de trabajo?'
    ]
  },
  {
    id: 't7',
    name: 'Feedback al Manager',
    objective: 'Ofrecer al manager una visión clara de su impacto y áreas de mejora como líder.',
    participants: 'Equipo (Reportes Directos)',
    icon: <RefreshCw className="w-6 h-6" />,
    color: '#06b6d4', // cyan
    instructions: 'Proporciona retroalimentación constructiva sobre el liderazgo de tu manager. Esta evaluación es confidencial.',
    questions: [
      '¿Consideras que tu manager tiene buenas habilidades de liderazgo y las aplica de forma efectiva en la gestión del equipo?',
      '¿Tienes algún ejemplo de una situación en la que tu manager haya respaldado el desarrollo y crecimiento de su equipo?',
      '¿Tu manager fomenta la comunicación y la colaboración en su equipo?',
      '¿Cómo ha manejado tu manager situaciones de conflicto o desafíos dentro del equipo?',
      '¿En qué áreas consideras que tu manager podría mejorar su liderazgo?'
    ]
  },
  {
    id: 't8',
    name: 'Feedback 360° Genérico',
    objective: 'Obtener una visión completa y multidireccional del desempeño de una persona.',
    participants: 'Empleado, Manager, Pares, Reportes',
    icon: <RefreshCw className="w-6 h-6" />,
    color: '#f43f5e', // rose
    instructions: 'Evaluación integral. Considera todos los aspectos del desempeño: cumplimiento de metas, habilidades, actitud y liderazgo.',
    questions: [
      '¿Has cumplido con los objetivos marcados para este periodo?',
      '¿Cómo consideras que has contribuido al éxito del equipo y de la organización en general?',
      '¿Cuáles consideras que son tus principales puntos fuertes y áreas de mejora?',
      '¿Cómo te sientes ante situaciones de presión o estrés en el trabajo?',
      '¿Consideras que tomas buenas decisiones a la hora de enfrentarte a nuevas situaciones?'
    ]
  }
];

// --- TIPOS ---
type EvaluationStatus = 'PENDIENTE' | 'COMPLETADA';

type EvaluationTask = {
  id: string;
  templateId: string;
  evaluator: string;
  evaluatee: string;
  status: EvaluationStatus;
  dateAssigned: string;
  dateCompleted?: string;
  answers?: Record<number, { score: number, text: string }>;
  analysis?: {
    summary: string;
    strengths: string[];
    improvements: string[];
    radarData: any[];
  };
};

// --- DATOS MOCK ---
const MOCK_USERS = ['Director General', 'Gerente de Operaciones', 'Supervisor de Piso', 'Cocinero A', 'Cajero Principal', 'Mesero 1'];

const INITIAL_EVALUATIONS: EvaluationTask[] = [
  {
    id: 'ev1',
    templateId: 't1',
    evaluator: 'Gerente de Operaciones',
    evaluatee: 'Supervisor de Piso',
    status: 'COMPLETADA',
    dateAssigned: '2026-02-15',
    dateCompleted: '2026-02-18',
    answers: {
      0: { score: 4, text: 'He mejorado en la gestión de tiempos.' },
      1: { score: 5, text: 'Resolví el problema de rotación en el turno vespertino.' },
      2: { score: 4, text: 'Quiero certificarme en manejo higiénico de alimentos.' },
      3: { score: 3, text: 'Necesito más apoyo del área de RH para reclutamiento.' },
      4: { score: 4, text: 'Me gustaría aprender sobre costeo de recetas.' }
    },
    analysis: {
      summary: 'El empleado muestra un fuerte compromiso con sus metas a corto plazo y ha demostrado capacidad de resolución de problemas (ej. rotación de personal). Su principal área de oportunidad es la delegación y requiere apoyo interdepartamental (RH).',
      strengths: ['Resolución de conflictos', 'Proactividad', 'Claridad en metas'],
      improvements: ['Dependencia de otras áreas', 'Necesidad de capacitación técnica'],
      radarData: [
        { subject: 'Liderazgo', A: 85, fullMark: 100 },
        { subject: 'Proactividad', A: 90, fullMark: 100 },
        { subject: 'Comunicación', A: 75, fullMark: 100 },
        { subject: 'Resolución', A: 95, fullMark: 100 },
        { subject: 'Trabajo en Equipo', A: 80, fullMark: 100 },
      ]
    }
  },
  {
    id: 'ev2',
    templateId: 't6',
    evaluator: 'Supervisor de Piso',
    evaluatee: 'Mesero 1',
    status: 'PENDIENTE',
    dateAssigned: '2026-02-20',
  }
];

export const MasterPerformanceView = ({ role = 'Director General' }: { role?: string }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'repositorio' | 'asignar' | 'mis_evaluaciones' | 'analisis'>('dashboard');
  const [evaluations, setEvaluations] = useState<EvaluationTask[]>(INITIAL_EVALUATIONS);
  
  // Estados para Asignación
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [selectedEvaluator, setSelectedEvaluator] = useState('');
  const [selectedEvaluatee, setSelectedEvaluatee] = useState('');

  // Estados para Llenado de Evaluación
  const [activeEvalId, setActiveEvalId] = useState<string | null>(null);
  const [currentAnswers, setCurrentAnswers] = useState<Record<number, { score: number, text: string }>>({});

  // Estados para Análisis
  const [selectedAnalysisId, setSelectedAnalysisId] = useState<string | null>(null);

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTemplate || !selectedEvaluator || !selectedEvaluatee) return;

    const newEval: EvaluationTask = {
      id: `ev${Date.now()}`,
      templateId: selectedTemplate,
      evaluator: selectedEvaluator,
      evaluatee: selectedEvaluatee,
      status: 'PENDIENTE',
      dateAssigned: new Date().toISOString().split('T')[0]
    };

    setEvaluations([...evaluations, newEval]);
    setSelectedTemplate('');
    setSelectedEvaluator('');
    setSelectedEvaluatee('');
    setActiveTab('dashboard');
  };

  const startEvaluation = (id: string) => {
    setActiveEvalId(id);
    setCurrentAnswers({});
  };

  const submitEvaluation = () => {
    if (!activeEvalId) return;
    
    // Generar análisis mock basado en las respuestas
    const mockRadar = [
      { subject: 'Liderazgo', A: Math.floor(Math.random() * 40) + 60, fullMark: 100 },
      { subject: 'Proactividad', A: Math.floor(Math.random() * 40) + 60, fullMark: 100 },
      { subject: 'Comunicación', A: Math.floor(Math.random() * 40) + 60, fullMark: 100 },
      { subject: 'Resolución', A: Math.floor(Math.random() * 40) + 60, fullMark: 100 },
      { subject: 'Trabajo en Equipo', A: Math.floor(Math.random() * 40) + 60, fullMark: 100 },
    ];

    setEvaluations(evaluations.map(ev => {
      if (ev.id === activeEvalId) {
        return {
          ...ev,
          status: 'COMPLETADA',
          dateCompleted: new Date().toISOString().split('T')[0],
          answers: currentAnswers,
          analysis: {
            summary: 'Evaluación completada satisfactoriamente. El sistema de IA ha detectado un desempeño general positivo, con áreas específicas de mejora en la comunicación interdepartamental.',
            strengths: ['Compromiso con la tarea', 'Adaptabilidad'],
            improvements: ['Comunicación asertiva', 'Manejo del estrés'],
            radarData: mockRadar
          }
        };
      }
      return ev;
    }));
    setActiveEvalId(null);
    setActiveTab('dashboard');
  };

  const viewAnalysis = (id: string) => {
    setSelectedAnalysisId(id);
    setActiveTab('analisis');
  };

  // --- RENDERIZADO DE VISTAS ---

  const renderDashboard = () => {
    const pending = evaluations.filter(e => e.status === 'PENDIENTE').length;
    const completed = evaluations.filter(e => e.status === 'COMPLETADA').length;

    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-black/40 border-[3px] border-[#22c55e] rounded-[2rem] p-6 flex items-center gap-6 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
            <div className="w-14 h-14 rounded-2xl bg-[#22c55e]/20 flex items-center justify-center text-[#22c55e]">
              <FileText size={28} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Evaluaciones</p>
              <p className="text-4xl font-black text-white">{evaluations.length}</p>
            </div>
          </div>
          <div className="bg-black/40 border-[3px] border-yellow-500 rounded-[2rem] p-6 flex items-center gap-6 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
            <div className="w-14 h-14 rounded-2xl bg-yellow-500/20 flex items-center justify-center text-yellow-500">
              <Clock size={28} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pendientes</p>
              <p className="text-4xl font-black text-white">{pending}</p>
            </div>
          </div>
          <div className="bg-black/40 border-[3px] border-blue-500 rounded-[2rem] p-6 flex items-center gap-6 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-500">
              <CheckCircle2 size={28} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Completadas</p>
              <p className="text-4xl font-black text-white">{completed}</p>
            </div>
          </div>
        </div>

        <div className="bg-black/40 border-[3px] border-white/10 rounded-[3rem] p-8">
          <h3 className="text-xl font-black text-white uppercase tracking-widest mb-6">Actividad Reciente</h3>
          <div className="space-y-4">
            {evaluations.map(ev => {
              const template = TEMPLATES.find(t => t.id === ev.templateId);
              return (
                <div key={ev.id} className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-[#22c55e]/50 transition-colors">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center" style={{ color: template?.color }}>
                      {template?.icon}
                    </div>
                    <div>
                      <p className="text-sm font-black text-white uppercase tracking-widest">{template?.name}</p>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                        Evaluador: <span className="text-[#22c55e]">{ev.evaluator}</span> • Evaluado: <span className="text-blue-400">{ev.evaluatee}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${ev.status === 'COMPLETADA' ? 'bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/50' : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50'}`}>
                      {ev.status}
                    </span>
                    {ev.status === 'COMPLETADA' && (
                      <button onClick={() => viewAnalysis(ev.id)} className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-colors">
                        <BarChart3 size={18} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderRepositorio = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in duration-500">
      {TEMPLATES.map(t => (
        <div key={t.id} className="bg-black/40 border-[3px] border-white/10 rounded-[2rem] p-8 hover:border-[#22c55e] transition-all group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-current to-transparent opacity-10 rounded-bl-full" style={{ color: t.color }}></div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center" style={{ color: t.color }}>
              {t.icon}
            </div>
            <div>
              <h4 className="text-lg font-black text-white uppercase tracking-widest">{t.name}</h4>
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Participantes: {t.participants}</p>
            </div>
          </div>
          <p className="text-xs font-medium text-slate-400 mb-6">{t.objective}</p>
          
          <div className="space-y-3">
            <p className="text-[10px] font-black text-[#22c55e] uppercase tracking-widest border-b border-white/10 pb-2">Preguntas Clave ({t.questions.length})</p>
            <ul className="space-y-2">
              {t.questions.slice(0, 3).map((q, i) => (
                <li key={i} className="text-[11px] text-slate-300 flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-[#22c55e] shrink-0" />
                  <span>{q}</span>
                </li>
              ))}
              {t.questions.length > 3 && (
                <li className="text-[10px] text-slate-500 italic ml-6">...y {t.questions.length - 3} preguntas más.</li>
              )}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );

  const renderAsignar = () => (
    <div className="max-w-3xl mx-auto bg-black/40 border-[3px] border-[#22c55e] rounded-[3rem] p-10 shadow-[0_0_30px_rgba(34,197,94,0.15)] animate-in zoom-in-95 duration-500">
      <div className="mb-8 text-center">
        <div className="w-20 h-20 mx-auto bg-[#22c55e]/20 rounded-full flex items-center justify-center text-[#22c55e] mb-4">
          <Target size={40} />
        </div>
        <h3 className="text-2xl font-black text-white uppercase tracking-widest">Generar Tarea de Evaluación</h3>
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">Selecciona la prueba y los participantes</p>
      </div>

      <form onSubmit={handleAssign} className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-[#22c55e] uppercase tracking-widest">1. Seleccionar Prueba (Plantilla)</label>
          <select required value={selectedTemplate} onChange={e => setSelectedTemplate(e.target.value)} className="w-full bg-black border-[2px] border-white/10 rounded-xl py-4 px-5 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase appearance-none">
            <option value="" disabled>SELECCIONE UNA PRUEBA...</option>
            {TEMPLATES.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-[#22c55e] uppercase tracking-widest">2. ¿Quién Evalúa? (Evaluador)</label>
            <select required value={selectedEvaluator} onChange={e => setSelectedEvaluator(e.target.value)} className="w-full bg-black border-[2px] border-white/10 rounded-xl py-4 px-5 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase appearance-none">
              <option value="" disabled>SELECCIONE EVALUADOR...</option>
              {MOCK_USERS.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-[#22c55e] uppercase tracking-widest">3. ¿A Quién se Evalúa? (Evaluado)</label>
            <select required value={selectedEvaluatee} onChange={e => setSelectedEvaluatee(e.target.value)} className="w-full bg-black border-[2px] border-white/10 rounded-xl py-4 px-5 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase appearance-none">
              <option value="" disabled>SELECCIONE EVALUADO...</option>
              {MOCK_USERS.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>

        <button type="submit" className="w-full py-5 bg-[#22c55e] text-black rounded-2xl font-black text-[12px] uppercase tracking-[0.5em] hover:shadow-[0_0_25px_#22c55e] transition-all active:scale-95 mt-8">
          GENERAR TAREA DE EVALUACIÓN
        </button>
      </form>
    </div>
  );

  const renderMisEvaluaciones = () => {
    // En un sistema real, filtraríamos por el usuario logueado (role). Aquí mostramos todas las pendientes para demo.
    const pending = evaluations.filter(e => e.status === 'PENDIENTE');

    if (activeEvalId) {
      const ev = evaluations.find(e => e.id === activeEvalId)!;
      const template = TEMPLATES.find(t => t.id === ev.templateId)!;

      return (
        <div className="max-w-4xl mx-auto bg-black/40 border-[3px] border-[#22c55e] rounded-[3rem] p-10 animate-in slide-in-from-bottom-10 duration-500">
          <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-6">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-widest">{template.name}</h3>
              <p className="text-[10px] font-black text-[#22c55e] uppercase tracking-widest mt-1">Evaluando a: {ev.evaluatee}</p>
            </div>
            <button onClick={() => setActiveEvalId(null)} className="p-3 bg-white/5 text-slate-400 rounded-xl hover:text-white hover:bg-white/10 transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6 mb-8">
            <p className="text-xs font-medium text-blue-200 leading-relaxed">{template.instructions}</p>
          </div>

          <div className="space-y-10">
            {template.questions.map((q, idx) => (
              <div key={idx} className="space-y-4">
                <p className="text-sm font-black text-white">{idx + 1}. {q}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between max-w-md">
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Deficiente</span>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(score => (
                        <button
                          key={score}
                          onClick={() => setCurrentAnswers({...currentAnswers, [idx]: { ...currentAnswers[idx], score }})}
                          className={`w-10 h-10 rounded-full font-black text-xs transition-all ${currentAnswers[idx]?.score === score ? 'bg-[#22c55e] text-black shadow-[0_0_15px_#22c55e] scale-110' : 'bg-black border border-white/20 text-slate-400 hover:border-[#22c55e]'}`}
                        >
                          {score}
                        </button>
                      ))}
                    </div>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Excelente</span>
                  </div>
                  
                  <textarea
                    placeholder="Justifica tu respuesta o añade comentarios adicionales..."
                    value={currentAnswers[idx]?.text || ''}
                    onChange={e => setCurrentAnswers({...currentAnswers, [idx]: { ...currentAnswers[idx], text: e.target.value }})}
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-xs text-white focus:border-[#22c55e] outline-none resize-none h-24"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <button 
              onClick={submitEvaluation}
              disabled={Object.keys(currentAnswers).length < template.questions.length}
              className="px-10 py-4 bg-[#22c55e] text-black rounded-xl font-black text-[11px] uppercase tracking-[0.3em] hover:shadow-[0_0_20px_#22c55e] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              FINALIZAR Y ENVIAR EVALUACIÓN
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <h3 className="text-xl font-black text-white uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Tareas de Evaluación Pendientes</h3>
        {pending.length === 0 ? (
          <div className="text-center py-20 bg-black/40 border border-white/5 rounded-[3rem]">
            <CheckCircle2 className="w-16 h-16 text-[#22c55e] mx-auto mb-4 opacity-50" />
            <p className="text-lg font-black text-white uppercase tracking-widest">No hay evaluaciones pendientes</p>
            <p className="text-xs text-slate-500 mt-2">Estás al día con tus tareas de evaluación.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pending.map(ev => {
              const template = TEMPLATES.find(t => t.id === ev.templateId)!;
              return (
                <div key={ev.id} className="bg-black/60 border-[2px] border-yellow-500/50 rounded-[2rem] p-8 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-2 h-full bg-yellow-500 shadow-[0_0_15px_#eab308]"></div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center" style={{ color: template.color }}>
                      {template.icon}
                    </div>
                    <div>
                      <h4 className="text-base font-black text-white uppercase tracking-widest">{template.name}</h4>
                      <p className="text-[10px] font-black text-yellow-500 uppercase tracking-widest mt-1">Fecha Asignación: {ev.dateAssigned}</p>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 mb-6 border border-white/5">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Evaluar a:</p>
                    <p className="text-sm font-black text-white uppercase tracking-widest">{ev.evaluatee}</p>
                  </div>
                  <button onClick={() => startEvaluation(ev.id)} className="w-full py-3 bg-yellow-500 text-black rounded-xl font-black text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-2 hover:shadow-[0_0_15px_#eab308] transition-all">
                    <Play size={16} /> COMENZAR EVALUACIÓN
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderAnalisis = () => {
    if (!selectedAnalysisId) {
      return (
        <div className="text-center py-32 animate-in fade-in">
          <BarChart3 className="w-20 h-20 text-slate-600 mx-auto mb-6" />
          <p className="text-xl font-black text-slate-400 uppercase tracking-widest">Selecciona una evaluación completada</p>
          <p className="text-xs text-slate-500 mt-2">Ve al Dashboard y haz clic en el icono de análisis de una tarea completada.</p>
        </div>
      );
    }

    const ev = evaluations.find(e => e.id === selectedAnalysisId)!;
    const template = TEMPLATES.find(t => t.id === ev.templateId)!;
    const analysis = ev.analysis!;

    return (
      <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
        <div className="flex items-center justify-between bg-black/40 border-[3px] border-blue-500 rounded-[2rem] p-8 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
          <div>
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Reporte de Desempeño Generado por IA</p>
            <h2 className="text-3xl font-black text-white uppercase tracking-widest">{ev.evaluatee}</h2>
            <p className="text-sm font-black text-slate-400 uppercase tracking-widest mt-1">Prueba: {template.name}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Evaluador</p>
            <p className="text-sm font-black text-white uppercase tracking-widest">{ev.evaluator}</p>
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-2">Fecha: {ev.dateCompleted}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Radar Chart */}
          <div className="lg:col-span-1 bg-black/40 border border-white/10 rounded-[2rem] p-6 flex flex-col items-center justify-center h-[400px]">
            <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-4 w-full text-center">Mapa de Competencias</h4>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={analysis.radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name={ev.evaluatee} dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
                <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '8px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* AI Summary & Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-black/40 border border-white/10 rounded-[2rem] p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <Star size={16} />
                </div>
                <h4 className="text-sm font-black text-white uppercase tracking-widest">Análisis Cualitativo (IA)</h4>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{analysis.summary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-[2rem] p-6">
                <h4 className="text-[10px] font-black text-[#22c55e] uppercase tracking-widest mb-4 flex items-center gap-2">
                  <CheckCircle2 size={14} /> Fortalezas Detectadas
                </h4>
                <ul className="space-y-2">
                  {analysis.strengths.map((s, i) => (
                    <li key={i} className="text-xs font-black text-white flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]"></div> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-[2rem] p-6">
                <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Target size={14} /> Áreas de Oportunidad
                </h4>
                <ul className="space-y-2">
                  {analysis.improvements.map((s, i) => (
                    <li key={i} className="text-xs font-black text-white flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header del Módulo */}
      <div className="mb-8">
        <h1 className="text-4xl font-black text-white uppercase tracking-tighter italic flex items-center gap-4">
          MASTER <span className="text-blue-500">PERFORMANCE</span>
        </h1>
        <p className="text-slate-500 font-black text-xs uppercase tracking-[0.3em] mt-2">Sistema de Evaluación y Desempeño</p>
      </div>

      {/* Navegación Interna */}
      <div className="flex bg-black/80 p-1.5 rounded-2xl border-[3px] border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)] backdrop-blur-xl mb-8 w-fit">
        {[
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'repositorio', label: 'Repositorio de Pruebas' },
          { id: 'asignar', label: 'Asignar Evaluación' },
          { id: 'mis_evaluaciones', label: 'Mis Evaluaciones (Tareas)' },
          { id: 'analisis', label: 'Análisis de Resultados' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === tab.id 
                ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contenido Dinámico */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-20">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'repositorio' && renderRepositorio()}
        {activeTab === 'asignar' && renderAsignar()}
        {activeTab === 'mis_evaluaciones' && renderMisEvaluaciones()}
        {activeTab === 'analisis' && renderAnalisis()}
      </div>
    </div>
  );
};
