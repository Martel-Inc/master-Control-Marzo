import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState } from 'react';
import { Plus, ClipboardList, Search, CheckCircle2, Clock, AlertTriangle, X, Calendar, User, Briefcase, FileText, Settings, Zap, Star, Activity, Target, CheckSquare } from 'lucide-react';

// Tipos de datos
type TaskCatalogItem = {
  id: string;
  area: string;
  department: string;
  name: string;
  description: string;
  executionTime: string; // Tiempo estimado de ejecución
  qualityStandard: string; // Estándar de calidad esperado
};

type TaskStatus = 
  | 'PENDIENTE' 
  | 'INICIADA' 
  | 'CONCLUIDA_TIEMPO_CALIDAD' 
  | 'CONCLUIDA_RETARDO_CALIDAD' 
  | 'EN_TIEMPO_SIN_CALIDAD' 
  | 'RETARDADA_SIN_CALIDAD' 
  | 'NO_REALIZADA' 
  | 'CANCELADA';

type TaskAssignment = {
  id: string;
  catalogTaskId: string;
  assignedBy: string; // Quién asigna
  assignedTo: string; // A quién se le asigna
  assignedDate: string; // Fecha y hora de asignación
  scheduledTime: string; // Hora a la que debe ejecutarse
  startTime?: string; // Hora de inicio
  endTime?: string; // Hora de finalización
  status: TaskStatus;
  isAutomatic: boolean;
  qualityEvaluation?: {
    effectiveness: number; // 0-100
    efficiency: number; // 0-100
    quality: number; // 0-100
  };
};

// Datos iniciales de prueba
const INITIAL_CATALOG: TaskCatalogItem[] = [
  { id: 't1', area: 'Operación', department: 'Piso', name: 'Checklist de Apertura', description: 'Revisión de mesas, limpieza y suministros antes de abrir.', executionTime: '45 min', qualityStandard: '100% de mesas limpias y montadas según layout.' },
  { id: 't2', area: 'Cocina', department: 'Producción', name: 'Revisión de Caducidades', description: 'Verificar fechas de caducidad de insumos en cámara fría.', executionTime: '30 min', qualityStandard: 'Cero mermas por caducidad no detectada.' },
  { id: 't3', area: 'Administración', department: 'Finanzas', name: 'Corte de Caja', description: 'Realizar el corte de caja del turno matutino.', executionTime: '20 min', qualityStandard: 'Cuadre exacto sin diferencias.' },
  { id: 't4', area: 'Dirección', department: 'Gerencia', name: 'Revisión de KPIs', description: 'Análisis de indicadores clave de rendimiento del día anterior.', executionTime: '60 min', qualityStandard: 'Reporte analizado con 3 acciones de mejora.' },
];

const INITIAL_ASSIGNMENTS: TaskAssignment[] = [
  { id: 'a1', catalogTaskId: 't1', assignedBy: 'Sistema (Automático)', assignedTo: 'Supervisor de Piso', assignedDate: '2026-02-21 07:00', scheduledTime: '08:00', startTime: '08:05', endTime: '08:45', status: 'CONCLUIDA_TIEMPO_CALIDAD', isAutomatic: true, qualityEvaluation: { effectiveness: 100, efficiency: 95, quality: 100 } },
  { id: 'a2', catalogTaskId: 't2', assignedBy: 'Gerente de Cocina', assignedTo: 'Colaborador (Cocinero)', assignedDate: '2026-02-21 09:00', scheduledTime: '10:30', status: 'PENDIENTE', isAutomatic: false },
  { id: 'a3', catalogTaskId: 't4', assignedBy: 'Director General', assignedTo: 'Gerente General', assignedDate: '2026-02-21 08:30', scheduledTime: '09:00', startTime: '09:15', status: 'INICIADA', isAutomatic: false },
  { id: 'a4', catalogTaskId: 't3', assignedBy: 'Gerente General', assignedTo: 'Cajero', assignedDate: '2026-02-21 14:00', scheduledTime: '15:00', startTime: '15:10', endTime: '15:40', status: 'CONCLUIDA_RETARDO_CALIDAD', isAutomatic: false, qualityEvaluation: { effectiveness: 100, efficiency: 70, quality: 90 } },
];

const getStatusLabel = (status: TaskStatus) => {
  const labels: Record<TaskStatus, string> = {
    'PENDIENTE': 'Pendiente',
    'INICIADA': 'Iniciada',
    'CONCLUIDA_TIEMPO_CALIDAD': 'Concluida (Tiempo y Calidad)',
    'CONCLUIDA_RETARDO_CALIDAD': 'Concluida (Retardo y Calidad)',
    'EN_TIEMPO_SIN_CALIDAD': 'Concluida (Tiempo, Sin Calidad)',
    'RETARDADA_SIN_CALIDAD': 'Concluida (Retardo, Sin Calidad)',
    'NO_REALIZADA': 'No Realizada',
    'CANCELADA': 'Cancelada'
  };
  return labels[status];
};

const getStatusColor = (status: TaskStatus) => {
  if (status.includes('TIEMPO_CALIDAD')) return 'bg-[#22c55e] shadow-[0_0_5px_#22c55e]';
  if (status.includes('RETARDO_CALIDAD')) return 'bg-blue-500 shadow-[0_0_5px_#3b82f6]';
  if (status.includes('SIN_CALIDAD')) return 'bg-orange-500 shadow-[0_0_5px_#f97316]';
  if (status === 'INICIADA') return 'bg-purple-500 shadow-[0_0_5px_#a855f7]';
  if (status === 'PENDIENTE') return 'bg-yellow-500 shadow-[0_0_5px_#eab308]';
  return 'bg-rose-500 shadow-[0_0_5px_#f43f5e]';
};

const GRAPHIC_SCALE_OPTIONS = [
  { label: 'Óptimo', value: 100 },
  { label: 'Bueno', value: 80 },
  { label: 'Regular', value: 60 },
  { label: 'Tolerable', value: 40 },
  { label: 'Malo', value: 20 },
];

export const TaskManagementView = ({ role }: { role: string }) => {
  const [activeMode, setActiveMode] = useState<'asignacion' | 'catalogo'>('asignacion');
  const [catalog, setCatalog] = useState<TaskCatalogItem[]>(INITIAL_CATALOG);
  const [assignments, setAssignments] = useState<TaskAssignment[]>(INITIAL_ASSIGNMENTS);
  const [searchTerm, setSearchTerm] = useState('');

  // Estados para modales
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showEvaluateModal, setShowEvaluateModal] = useState(false);
  const [evaluatingTaskId, setEvaluatingTaskId] = useState<string | null>(null);

  // Estados de formularios
  const [newCatalogTask, setNewCatalogTask] = useState<Partial<TaskCatalogItem>>({
    area: '', department: '', name: '', description: '', executionTime: '', qualityStandard: ''
  });
  const [newAssignment, setNewAssignment] = useState<Partial<TaskAssignment>>({
    catalogTaskId: '', assignedBy: role, assignedTo: '', isAutomatic: false
  });
  const [assignmentDate, setAssignmentDate] = useState(new Date().toISOString().split('T')[0]);
  const [assignmentTime, setAssignmentTime] = useState('');

  const [evaluationForm, setEvaluationForm] = useState({
    status: 'CONCLUIDA_TIEMPO_CALIDAD' as TaskStatus,
    effectiveness: 100,
    efficiency: 100,
    quality: 100
  });

  const handleAddCatalogTask = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: TaskCatalogItem = {
      id: `t${Date.now()}`,
      area: newCatalogTask.area || '',
      department: newCatalogTask.department || '',
      name: newCatalogTask.name || '',
      description: newCatalogTask.description || '',
      executionTime: newCatalogTask.executionTime || '',
      qualityStandard: newCatalogTask.qualityStandard || ''
    };
    setCatalog([...catalog, newTask]);
    setShowCatalogModal(false);
    setNewCatalogTask({ area: '', department: '', name: '', description: '', executionTime: '', qualityStandard: '' });
  };

  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const newAssign: TaskAssignment = {
      id: `a${Date.now()}`,
      catalogTaskId: newAssignment.catalogTaskId || '',
      assignedBy: newAssignment.assignedBy || role,
      assignedTo: newAssignment.assignedTo || '',
      assignedDate: formattedDate,
      scheduledTime: `${assignmentDate} ${assignmentTime}`,
      status: 'PENDIENTE',
      isAutomatic: newAssignment.isAutomatic || false
    };
    setAssignments([...assignments, newAssign]);
    setShowAssignModal(false);
    setNewAssignment({ catalogTaskId: '', assignedBy: role, assignedTo: '', isAutomatic: false });
    setAssignmentDate(new Date().toISOString().split('T')[0]);
    setAssignmentTime('');
  };

  const openEvaluateModal = (taskId: string) => {
    setEvaluatingTaskId(taskId);
    setEvaluationForm({
      status: 'CONCLUIDA_TIEMPO_CALIDAD',
      effectiveness: 100,
      efficiency: 100,
      quality: 100
    });
    setShowEvaluateModal(true);
  };

  const handleEvaluateTask = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const formattedTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setAssignments(assignments.map(a => {
      if (a.id === evaluatingTaskId) {
        return {
          ...a,
          status: evaluationForm.status,
          endTime: formattedTime,
          qualityEvaluation: {
            effectiveness: evaluationForm.effectiveness,
            efficiency: evaluationForm.efficiency,
            quality: evaluationForm.quality
          }
        };
      }
      return a;
    }));
    setShowEvaluateModal(false);
    setEvaluatingTaskId(null);
  };

  const filteredCatalog = catalog.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.area.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredAssignments = assignments.filter(a => {
    const task = catalog.find(t => t.id === a.catalogTaskId);
    return task?.name.toLowerCase().includes(searchTerm.toLowerCase()) || a.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const stats = [
    { label: 'Asignadas', val: assignments.length, icon: _jsx(ClipboardList, {}) },
    { label: 'Concluidas', val: assignments.filter(a => a.status.startsWith('CONCLUIDA') || a.status.includes('SIN_CALIDAD')).length, icon: _jsx(CheckCircle2, {}) },
    { label: 'Pendientes/Iniciadas', val: assignments.filter(a => a.status === 'PENDIENTE' || a.status === 'INICIADA').length, icon: _jsx(Clock, {}) },
    { label: 'No Realizadas', val: assignments.filter(a => a.status === 'NO REALIZADA' || a.status === 'CANCELADA').length, icon: _jsx(AlertTriangle, {}) }
  ];

  return (
    _jsxs("div", { className: "space-y-8 relative", children: [
      _jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-6", children: [
        _jsxs("div", { children: [
          _jsx("h2", { className: "text-3xl font-black text-white tracking-widest uppercase", children: "Centro de Tareas" }),
          _jsx("p", { className: "text-slate-500 font-black text-[10px] uppercase tracking-widest", children: "Protocolo de Operación Maia" })
        ] }),
        _jsxs("div", { className: "flex bg-black/80 p-1.5 rounded-2xl border-[3px] border-[#22c55e] shadow-[0_0_6px_#a855f7] backdrop-blur-xl", children: [
          _jsx("button", { onClick: () => setActiveMode('asignacion'), className: `px-6 py-3 rounded-xl text-xs font-black transition-all ${activeMode === 'asignacion' ? 'bg-[#22c55e] text-black shadow-[0_0_10px_#22c55e]' : 'text-slate-400 hover:text-white'}`, children: "ASIGNACIONES" }),
          _jsx("button", { onClick: () => setActiveMode('catalogo'), className: `px-6 py-3 rounded-xl text-xs font-black transition-all ${activeMode === 'catalogo' ? 'bg-[#22c55e] text-black shadow-[0_0_10px_#22c55e]' : 'text-slate-400 hover:text-white'}`, children: "CATÁLOGO DE TAREAS" })
        ] })
      ] }),

      _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: 
        stats.map((s, i) => (
          _jsxs("div", { key: i, className: "bg-black/40 backdrop-blur-3xl p-6 rounded-[2rem] border-[3px] border-[#22c55e] shadow-[0_0_6px_#a855f7] flex items-center gap-5", children: [
            _jsx("div", { className: "w-12 h-12 rounded-2xl flex items-center justify-center bg-black border border-[#22c55e]/30 text-[#22c55e]", children: React.cloneElement(s.icon as React.ReactElement, { size: 20 }) }),
            _jsxs("div", { children: [
              _jsx("p", { className: "text-[9px] font-black text-slate-500 uppercase tracking-widest", children: s.label }),
              _jsx("p", { className: "text-2xl font-black text-white", children: s.val })
            ] })
          ] })
        ))
      }),

      _jsxs("div", { className: "bg-black/40 backdrop-blur-3xl rounded-[3rem] shadow-[0_0_6px_#a855f7] border-[3px] border-[#22c55e] overflow-hidden", children: [
        _jsxs("div", { className: "p-8 border-b border-white/10 flex flex-col md:flex-row justify-between items-center gap-6", children: [
          _jsxs("div", { className: "relative flex-1 max-w-md w-full", children: [
            _jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#22c55e]" }),
            _jsx("input", { type: "text", placeholder: activeMode === 'asignacion' ? "Buscar asignaciones..." : "Buscar en catálogo...", value: searchTerm, onChange: (e) => setSearchTerm(e.target.value), className: "w-full pl-12 pr-4 py-3.5 bg-black border-[2px] border-[#22c55e]/30 rounded-2xl text-[11px] font-black uppercase tracking-widest focus:ring-2 focus:ring-[#22c55e] text-white placeholder-slate-600 outline-none transition-all" })
          ] }),
          _jsxs("button", { onClick: () => activeMode === 'asignacion' ? setShowAssignModal(true) : setShowCatalogModal(true), className: "px-6 py-3.5 bg-[#22c55e] text-black rounded-2xl font-black flex items-center gap-2 shadow-[0_0_10px_#22c55e] text-[11px] uppercase tracking-widest hover:shadow-[0_0_20px_#22c55e] transition-all active:scale-95", children: [
            _jsx(Plus, { className: "w-5 h-5" }), " ", activeMode === 'asignacion' ? 'NUEVA ASIGNACIÓN' : 'NUEVA TAREA AL CATÁLOGO'
          ] })
        ] }),

        _jsxs("div", { className: "overflow-x-auto", children: [
          activeMode === 'catalogo' && (
            _jsxs("table", { className: "w-full text-left", children: [
              _jsx("thead", { className: "bg-black/40 text-[9px] font-black text-[#22c55e] uppercase tracking-widest", children: 
                _jsxs("tr", { children: [
                  _jsx("th", { className: "px-8 py-5", children: "Área / Depto" }),
                  _jsx("th", { className: "px-8 py-5", children: "Nombre de la Tarea" }),
                  _jsx("th", { className: "px-8 py-5", children: "Descripción" }),
                  _jsx("th", { className: "px-8 py-5", children: "Estándar de Calidad" }),
                  _jsx("th", { className: "px-8 py-5 text-right", children: "Tiempo Ejecución" })
                ] })
              }),
              _jsx("tbody", { className: "divide-y divide-white/10", children: 
                filteredCatalog.map(task => (
                  _jsxs("tr", { key: task.id, className: "hover:bg-white/5 transition-colors", children: [
                    _jsxs("td", { className: "px-8 py-6", children: [
                      _jsx("p", { className: "text-sm font-black text-white uppercase tracking-widest", children: task.area }),
                      _jsx("p", { className: "text-[9px] font-black text-slate-500 uppercase", children: task.department })
                    ] }),
                    _jsx("td", { className: "px-8 py-6", children: _jsx("span", { className: "text-xs font-black text-white uppercase tracking-widest", children: task.name }) }),
                    _jsx("td", { className: "px-8 py-6 max-w-xs", children: _jsx("span", { className: "text-[10px] font-medium text-slate-400 truncate block", children: task.description }) }),
                    _jsx("td", { className: "px-8 py-6 max-w-xs", children: _jsx("span", { className: "text-[10px] font-medium text-[#22c55e] truncate block", children: task.qualityStandard }) }),
                    _jsx("td", { className: "px-8 py-6 text-right", children: _jsxs("span", { className: "text-xs font-black text-[#22c55e] flex items-center justify-end gap-2", children: [_jsx(Clock, { className: "w-3 h-3" }), task.executionTime] }) })
                  ] })
                ))
              })
            ] })
          ),

          activeMode === 'asignacion' && (
            _jsxs("table", { className: "w-full text-left", children: [
              _jsx("thead", { className: "bg-black/40 text-[9px] font-black text-[#22c55e] uppercase tracking-widest", children: 
                _jsxs("tr", { children: [
                  _jsx("th", { className: "px-8 py-5", children: "Tarea Asignada" }),
                  _jsx("th", { className: "px-8 py-5", children: "Asignado A" }),
                  _jsx("th", { className: "px-8 py-5", children: "Asignado Por" }),
                  _jsx("th", { className: "px-8 py-5", children: "Tiempos" }),
                  _jsx("th", { className: "px-8 py-5 text-right", children: "Estado y Calidad" }),
                  _jsx("th", { className: "px-8 py-5 text-center", children: "Acciones" })
                ] })
              }),
              _jsx("tbody", { className: "divide-y divide-white/10", children: 
                filteredAssignments.map(assignment => {
                  const task = catalog.find(t => t.id === assignment.catalogTaskId);
                  const isEvaluated = assignment.status.startsWith('CONCLUIDA') || assignment.status.includes('SIN_CALIDAD') || assignment.status === 'CANCELADA' || assignment.status === 'NO_REALIZADA';
                  
                  return (
                    _jsxs("tr", { key: assignment.id, className: "hover:bg-white/5 transition-colors", children: [
                      _jsxs("td", { className: "px-8 py-6", children: [
                        _jsx("p", { className: "text-sm font-black text-white uppercase tracking-widest", children: task?.name || 'Tarea Desconocida' }),
                        _jsxs("p", { className: "text-[9px] font-black text-slate-500 uppercase flex items-center gap-1", children: [
                          assignment.isAutomatic ? _jsx(Zap, { className: "w-3 h-3 text-yellow-500" }) : _jsx(User, { className: "w-3 h-3 text-blue-500" }),
                          assignment.isAutomatic ? 'Generada Automáticamente' : 'Asignación Manual'
                        ] })
                      ] }),
                      _jsx("td", { className: "px-8 py-6", children: _jsx("span", { className: "text-xs font-black text-white uppercase tracking-widest", children: assignment.assignedTo }) }),
                      _jsxs("td", { className: "px-8 py-6", children: [
                        _jsx("span", { className: "text-[10px] font-black text-slate-400 uppercase tracking-widest block", children: assignment.assignedBy }),
                        _jsx("span", { className: "text-[8px] font-black text-[#22c55e] uppercase tracking-widest", children: assignment.assignedDate })
                      ] }),
                      _jsxs("td", { className: "px-8 py-6", children: [
                        _jsxs("span", { className: "text-[10px] font-black text-white flex items-center gap-2", children: [_jsx(Clock, { className: "w-3 h-3 text-[#22c55e]" }), `Prog: ${assignment.scheduledTime}`] }),
                        assignment.startTime && _jsxs("span", { className: "text-[9px] font-black text-slate-400 flex items-center gap-2 mt-1", children: [_jsx(Activity, { className: "w-3 h-3 text-blue-400" }), `Inicio: ${assignment.startTime}`] }),
                        assignment.endTime && _jsxs("span", { className: "text-[9px] font-black text-slate-400 flex items-center gap-2 mt-0.5", children: [_jsx(CheckCircle2, { className: "w-3 h-3 text-green-400" }), `Fin: ${assignment.endTime}`] })
                      ] }),
                      _jsxs("td", { className: "px-8 py-6 text-right", children: [
                        _jsxs("div", { className: "flex items-center justify-end gap-2", children: [
                          _jsx("div", { className: `w-2 h-2 rounded-full ${getStatusColor(assignment.status)}` }),
                          _jsx("span", { className: "text-[10px] font-black text-white uppercase", children: getStatusLabel(assignment.status) })
                        ] }),
                        assignment.qualityEvaluation && (
                          _jsxs("div", { className: "flex items-center justify-end gap-3 mt-2", children: [
                            _jsxs("div", { className: "flex items-center gap-1", title: "Efectividad", children: [_jsx(Target, { className: "w-3 h-3 text-blue-400" }), _jsxs("span", { className: "text-[9px] font-black text-slate-300", children: [assignment.qualityEvaluation.effectiveness, "%"] })] }),
                            _jsxs("div", { className: "flex items-center gap-1", title: "Eficiencia", children: [_jsx(Zap, { className: "w-3 h-3 text-yellow-400" }), _jsxs("span", { className: "text-[9px] font-black text-slate-300", children: [assignment.qualityEvaluation.efficiency, "%"] })] }),
                            _jsxs("div", { className: "flex items-center gap-1", title: "Calidad", children: [_jsx(Star, { className: "w-3 h-3 text-purple-400" }), _jsxs("span", { className: "text-[9px] font-black text-slate-300", children: [assignment.qualityEvaluation.quality, "%"] })] })
                          ] })
                        )
                      ] }),
                      _jsx("td", { className: "px-8 py-6 text-center", children: 
                        !isEvaluated ? (
                          _jsxs("button", { onClick: () => openEvaluateModal(assignment.id), className: "px-4 py-2 bg-white/10 hover:bg-[#22c55e] text-white hover:text-black rounded-lg text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 mx-auto", children: [
                            _jsx(CheckSquare, { className: "w-3 h-3" }), " Evaluar"
                          ] })
                        ) : (
                          _jsx("span", { className: "text-[9px] font-black text-slate-500 uppercase tracking-widest", children: "Evaluada" })
                        )
                      })
                    ] })
                  );
                })
              })
            ] })
          )
        ] })
      ] }),

      /* Modal: Alta de Tarea al Catálogo */
      showCatalogModal && (
        _jsx("div", { className: "fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm", children: 
          _jsxs("div", { className: "bg-[#0a0a0a] border-[3px] border-[#22c55e] rounded-[3rem] p-10 max-w-2xl w-full shadow-[0_0_40px_rgba(34,197,94,0.3)] relative animate-in zoom-in-95 duration-300", children: [
            _jsx("button", { onClick: () => setShowCatalogModal(false), className: "absolute top-8 right-8 text-slate-500 hover:text-white transition-colors", children: _jsx(X, { className: "w-6 h-6" }) }),
            _jsxs("div", { className: "mb-8", children: [
              _jsx("h3", { className: "text-2xl font-black text-white uppercase tracking-widest", children: "Alta de Tarea" }),
              _jsx("p", { className: "text-[10px] font-black text-[#22c55e] uppercase tracking-widest mt-1", children: "Agregar nueva tarea al catálogo central" })
            ] }),
            _jsxs("form", { onSubmit: handleAddCatalogTask, className: "space-y-6", children: [
              _jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
                _jsxs("div", { className: "space-y-2", children: [
                  _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Área" }),
                  _jsx("input", { type: "text", required: true, value: newCatalogTask.area, onChange: e => setNewCatalogTask({...newCatalogTask, area: e.target.value}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase", placeholder: "Ej. Operación" })
                ] }),
                _jsxs("div", { className: "space-y-2", children: [
                  _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Departamento" }),
                  _jsx("input", { type: "text", required: true, value: newCatalogTask.department, onChange: e => setNewCatalogTask({...newCatalogTask, department: e.target.value}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase", placeholder: "Ej. Piso" })
                ] })
              ] }),
              _jsxs("div", { className: "space-y-2", children: [
                _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Nombre de la Tarea" }),
                _jsx("input", { type: "text", required: true, value: newCatalogTask.name, onChange: e => setNewCatalogTask({...newCatalogTask, name: e.target.value}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase", placeholder: "Ej. Checklist de Apertura" })
              ] }),
              _jsxs("div", { className: "space-y-2", children: [
                _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Descripción" }),
                _jsx("textarea", { required: true, rows: 3, value: newCatalogTask.description, onChange: e => setNewCatalogTask({...newCatalogTask, description: e.target.value}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-medium text-white focus:border-[#22c55e] outline-none transition-all resize-none", placeholder: "Describe los detalles de la tarea..." })
              ] }),
              _jsxs("div", { className: "space-y-2", children: [
                _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Estándar de Calidad Esperado" }),
                _jsx("input", { type: "text", required: true, value: newCatalogTask.qualityStandard, onChange: e => setNewCatalogTask({...newCatalogTask, qualityStandard: e.target.value}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase", placeholder: "Ej. 100% de mesas limpias" })
              ] }),
              _jsxs("div", { className: "space-y-2", children: [
                _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Tiempo de Ejecución Estimado" }),
                _jsx("input", { type: "text", required: true, value: newCatalogTask.executionTime, onChange: e => setNewCatalogTask({...newCatalogTask, executionTime: e.target.value}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase", placeholder: "Ej. 30 min" })
              ] }),
              _jsx("button", { type: "submit", className: "w-full py-4 bg-[#22c55e] text-black rounded-xl font-black text-[11px] uppercase tracking-[0.4em] hover:shadow-[0_0_20px_#22c55e] transition-all active:scale-95 mt-4", children: "REGISTRAR TAREA EN CATÁLOGO" })
            ] })
          ] })
        })
      ),

      /* Modal: Asignar Tarea */
      showAssignModal && (
        _jsx("div", { className: "fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm", children: 
          _jsxs("div", { className: "bg-[#0a0a0a] border-[3px] border-[#22c55e] rounded-[3rem] p-10 max-w-2xl w-full shadow-[0_0_40px_rgba(34,197,94,0.3)] relative animate-in zoom-in-95 duration-300", children: [
            _jsx("button", { onClick: () => setShowAssignModal(false), className: "absolute top-8 right-8 text-slate-500 hover:text-white transition-colors", children: _jsx(X, { className: "w-6 h-6" }) }),
            _jsxs("div", { className: "mb-8", children: [
              _jsx("h3", { className: "text-2xl font-black text-white uppercase tracking-widest", children: "Asignar Tarea" }),
              _jsx("p", { className: "text-[10px] font-black text-[#22c55e] uppercase tracking-widest mt-1", children: "Asignar tarea del catálogo a un colaborador o rol" })
            ] }),
            _jsxs("form", { onSubmit: handleAddAssignment, className: "space-y-6", children: [
              _jsxs("div", { className: "space-y-2", children: [
                _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Seleccionar Tarea del Catálogo" }),
                _jsxs("select", { required: true, value: newAssignment.catalogTaskId, onChange: e => setNewAssignment({...newAssignment, catalogTaskId: e.target.value}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase appearance-none", children: [
                  _jsx("option", { value: "", disabled: true, className: "bg-black", children: "SELECCIONE UNA TAREA..." }),
                  catalog.map(t => (_jsx("option", { key: t.id, value: t.id, className: "bg-black", children: `${t.area} - ${t.name}` }, t.id)))
                ] })
              ] }),
              _jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
                _jsxs("div", { className: "space-y-2", children: [
                  _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Asignado Por" }),
                  _jsx("input", { type: "text", required: true, value: newAssignment.assignedBy, onChange: e => setNewAssignment({...newAssignment, assignedBy: e.target.value}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase", placeholder: "Ej. Director General" })
                ] }),
                _jsxs("div", { className: "space-y-2", children: [
                  _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Asignado A" }),
                  _jsx("input", { type: "text", required: true, value: newAssignment.assignedTo, onChange: e => setNewAssignment({...newAssignment, assignedTo: e.target.value}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase", placeholder: "Ej. Gerente de Área" })
                ] })
              ] }),
              _jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
                _jsxs("div", { className: "space-y-2", children: [
                  _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Fecha Programada" }),
                  _jsx("input", { type: "date", required: true, value: assignmentDate, onChange: e => setAssignmentDate(e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase" })
                ] }),
                _jsxs("div", { className: "space-y-2", children: [
                  _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Hora Programada" }),
                  _jsx("input", { type: "time", required: true, value: assignmentTime, onChange: e => setAssignmentTime(e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase" })
                ] })
              ] }),
              _jsxs("div", { className: "space-y-2 flex flex-col justify-center", children: [
                _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2", children: "Tipo de Asignación" }),
                _jsxs("label", { className: "flex items-center gap-3 cursor-pointer", children: [
                  _jsx("input", { type: "checkbox", checked: newAssignment.isAutomatic, onChange: e => setNewAssignment({...newAssignment, isAutomatic: e.target.checked}), className: "w-5 h-5 rounded border-white/20 bg-white/5 text-[#22c55e] focus:ring-[#22c55e] focus:ring-offset-black" }),
                  _jsx("span", { className: "text-xs font-black text-white uppercase tracking-widest", children: "Generada Automáticamente" })
                ] })
              ] }),
              _jsx("button", { type: "submit", className: "w-full py-4 bg-[#22c55e] text-black rounded-xl font-black text-[11px] uppercase tracking-[0.4em] hover:shadow-[0_0_20px_#22c55e] transition-all active:scale-95 mt-4", children: "ASIGNAR TAREA" })
            ] })
          ] })
        })
      ),

      /* Modal: Evaluar Tarea */
      showEvaluateModal && (
        _jsx("div", { className: "fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm", children: 
          _jsxs("div", { className: "bg-[#0a0a0a] border-[3px] border-[#22c55e] rounded-[3rem] p-10 max-w-2xl w-full shadow-[0_0_40px_rgba(34,197,94,0.3)] relative animate-in zoom-in-95 duration-300", children: [
            _jsx("button", { onClick: () => setShowEvaluateModal(false), className: "absolute top-8 right-8 text-slate-500 hover:text-white transition-colors", children: _jsx(X, { className: "w-6 h-6" }) }),
            _jsxs("div", { className: "mb-8", children: [
              _jsx("h3", { className: "text-2xl font-black text-white uppercase tracking-widest", children: "Evaluar Tarea" }),
              _jsx("p", { className: "text-[10px] font-black text-[#22c55e] uppercase tracking-widest mt-1", children: "Califica el desempeño y tipifica el resultado" })
            ] }),
            _jsxs("form", { onSubmit: handleEvaluateTask, className: "space-y-8", children: [
              _jsxs("div", { className: "space-y-2", children: [
                _jsx("label", { className: "text-[9px] font-black text-slate-400 uppercase tracking-widest", children: "Tipificación Final (Estado)" }),
                _jsxs("select", { required: true, value: evaluationForm.status, onChange: e => setEvaluationForm({...evaluationForm, status: e.target.value as TaskStatus}), className: "w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black text-white focus:border-[#22c55e] outline-none transition-all uppercase appearance-none", children: [
                  _jsx("option", { value: "CONCLUIDA_TIEMPO_CALIDAD", className: "bg-black", children: "Concluida en tiempo y con calidad" }),
                  _jsx("option", { value: "CONCLUIDA_RETARDO_CALIDAD", className: "bg-black", children: "Concluida con retardo y con calidad" }),
                  _jsx("option", { value: "EN_TIEMPO_SIN_CALIDAD", className: "bg-black", children: "En tiempo sin calidad" }),
                  _jsx("option", { value: "RETARDADA_SIN_CALIDAD", className: "bg-black", children: "Retardada sin calidad" }),
                  _jsx("option", { value: "NO_REALIZADA", className: "bg-black", children: "No realizada" }),
                  _jsx("option", { value: "CANCELADA", className: "bg-black", children: "Tarea cancelada" })
                ] })
              ] }),
              _jsxs("div", { className: "space-y-6", children: [
                _jsxs("div", { className: "space-y-3", children: [
                  _jsxs("div", { className: "flex justify-between items-center", children: [
                    _jsxs("label", { className: "text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2", children: [_jsx(Target, { className: "w-4 h-4 text-blue-400" }), " Efectividad"] }),
                    _jsxs("span", { className: "text-xs font-black text-blue-400", children: [evaluationForm.effectiveness, "%"] })
                  ] }),
                  _jsx("div", { className: "grid grid-cols-5 gap-2", children: 
                    GRAPHIC_SCALE_OPTIONS.map(opt => (
                      _jsx("button", {
                        key: opt.value,
                        type: "button",
                        onClick: () => setEvaluationForm({...evaluationForm, effectiveness: opt.value}),
                        className: `py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${evaluationForm.effectiveness === opt.value ? 'bg-blue-500 text-white shadow-[0_0_10px_#3b82f6]' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`,
                        children: opt.label
                      }, opt.value)
                    ))
                  })
                ] }),
                _jsxs("div", { className: "space-y-3", children: [
                  _jsxs("div", { className: "flex justify-between items-center", children: [
                    _jsxs("label", { className: "text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2", children: [_jsx(Zap, { className: "w-4 h-4 text-yellow-400" }), " Eficiencia"] }),
                    _jsxs("span", { className: "text-xs font-black text-yellow-400", children: [evaluationForm.efficiency, "%"] })
                  ] }),
                  _jsx("div", { className: "grid grid-cols-5 gap-2", children: 
                    GRAPHIC_SCALE_OPTIONS.map(opt => (
                      _jsx("button", {
                        key: opt.value,
                        type: "button",
                        onClick: () => setEvaluationForm({...evaluationForm, efficiency: opt.value}),
                        className: `py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${evaluationForm.efficiency === opt.value ? 'bg-yellow-500 text-black shadow-[0_0_10px_#eab308]' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`,
                        children: opt.label
                      }, opt.value)
                    ))
                  })
                ] }),
                _jsxs("div", { className: "space-y-3", children: [
                  _jsxs("div", { className: "flex justify-between items-center", children: [
                    _jsxs("label", { className: "text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2", children: [_jsx(Star, { className: "w-4 h-4 text-purple-400" }), " Calidad"] }),
                    _jsxs("span", { className: "text-xs font-black text-purple-400", children: [evaluationForm.quality, "%"] })
                  ] }),
                  _jsx("div", { className: "grid grid-cols-5 gap-2", children: 
                    GRAPHIC_SCALE_OPTIONS.map(opt => (
                      _jsx("button", {
                        key: opt.value,
                        type: "button",
                        onClick: () => setEvaluationForm({...evaluationForm, quality: opt.value}),
                        className: `py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${evaluationForm.quality === opt.value ? 'bg-purple-500 text-white shadow-[0_0_10px_#a855f7]' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`,
                        children: opt.label
                      }, opt.value)
                    ))
                  })
                ] })
              ] }),
              _jsx("button", { type: "submit", className: "w-full py-4 bg-[#22c55e] text-black rounded-xl font-black text-[11px] uppercase tracking-[0.4em] hover:shadow-[0_0_20px_#22c55e] transition-all active:scale-95 mt-4", children: "GUARDAR EVALUACIÓN" })
            ] })
          ] })
        })
      )
    ] })
  );
};
