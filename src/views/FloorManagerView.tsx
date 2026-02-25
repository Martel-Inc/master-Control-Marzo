import React, { useState, useEffect, useMemo } from 'react';
import { notificationService } from '@/services/notificationService';
import { 
  Users, MapPin, CheckCircle, AlertCircle, ChevronRight, Save, 
  LayoutGrid, LogOut, ClipboardList, Clock, TrendingUp, 
  Plus, Trash2, Edit3, Check, X, Coffee, Briefcase, 
  Calendar, Map as MapIcon, BarChart3, Settings, Utensils,
  Search, FileText, ArrowRight, Filter, ChevronDown, Download
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';

// --- MOCK DATA ---
const INITIAL_AREAS = [
  { id: 1, name: 'Salón Principal', tables: 12, status: 'Activo' },
  { id: 2, name: 'Terraza', tables: 8, status: 'Activo' },
  { id: 3, name: 'Bar', tables: 6, status: 'Activo' }
];

const INITIAL_WAITERS = [
  { id: 1, name: 'Carlos Mendoza', role: 'Mesero A', status: 'Presente', performance: 92 },
  { id: 2, name: 'Ana Gómez', role: 'Mesero B', status: 'Presente', performance: 88 },
  { id: 3, name: 'Luis Torres', role: 'Mesero A', status: 'Retraso', performance: 75 },
  { id: 4, name: 'Elena Rivas', role: 'Hostess', status: 'Presente', performance: 95 }
];

const INITIAL_TABLES = [
  { id: 1, number: 'Mesa 1', areaId: 1, waiterId: 1, status: 'Libre', comandaId: 'CMD-1001', order: [] },
  { id: 2, number: 'Mesa 2', areaId: 1, waiterId: 1, status: 'Ocupada', comandaId: 'CMD-1002', order: [{ name: 'Ribeye 400g', qty: 1, price: 850 }] },
  { id: 3, number: 'Mesa 3', areaId: 1, waiterId: 2, status: 'Sucia', comandaId: 'CMD-1003', order: [] },
  { id: 4, number: 'Mesa 4', areaId: 2, waiterId: 3, status: 'Libre', comandaId: 'CMD-1004', order: [] },
  { id: 5, number: 'Mesa 5', areaId: 2, waiterId: 3, status: 'Ocupada', comandaId: 'CMD-1005', order: [{ name: 'Vino Tinto', qty: 2, price: 120 }] },
  { id: 6, number: 'Mesa 6', areaId: 3, waiterId: 2, status: 'Libre', comandaId: 'CMD-1006', order: [] }
];

const MOCK_MENU = [
  { id: 1, name: 'Ribeye 400g', category: 'Cortes', price: 850 },
  { id: 2, name: 'Ensalada César', category: 'Entradas', price: 180 },
  { id: 3, name: 'Vino Tinto', category: 'Bebidas', price: 120 },
  { id: 4, name: 'Tacos de Ribeye', category: 'Entradas', price: 250 },
  { id: 5, name: 'Cerveza Artesanal', category: 'Bebidas', price: 95 }
];

const INITIAL_OPENING_CHECKLIST = [
  { id: 1, task: 'Limpieza de cristalería', completed: true },
  { id: 2, task: 'Montaje de mesas', completed: true },
  { id: 3, task: 'Revisión de servilleteros', completed: false },
  { id: 4, task: 'Encendido de música ambiental', completed: true },
  { id: 5, task: 'Briefing de menú del día', completed: false }
];

const INITIAL_COLLABORATOR_TASKS = [
  { id: 1, waiterId: 1, task: 'Limpiar estación 1', status: 'Pendiente' },
  { id: 2, waiterId: 2, task: 'Rellenar salsas', status: 'Completado' },
  { id: 3, waiterId: 1, task: 'Revisar baños', status: 'Pendiente' }
];

const DEPARTMENT_TASKS = [
  { id: 1, title: 'Inventario de loza semanal', deadline: 'Hoy', priority: 'Alta' },
  { id: 2, title: 'Capacitación nuevo menú', deadline: 'Mañana', priority: 'Media' },
  { id: 3, title: 'Revisión de uniformes', deadline: 'Viernes', priority: 'Baja' }
];

const DATE_RANGES = [
  { id: 'today', label: 'Hoy' },
  { id: 'yesterday', label: 'Ayer' },
  { id: 'week', label: 'Esta Semana' },
  { id: 'month', label: 'Este Mes' },
  { id: 'custom', label: 'Personalizado' }
];

export const FloorManagerView = ({ onLogout }: { onLogout?: () => void }) => {
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'MAPA' | 'CHECKLISTS' | 'PERSONAL' | 'AREAS' | 'TAREAS'>('DASHBOARD');
  const [activeContext, setActiveContext] = useState<'MASTER_CONTROL' | 'MASTER_RESTAURANT'>('MASTER_RESTAURANT');
  
  const [areas, setAreas] = useState(INITIAL_AREAS);
  const [waiters, setWaiters] = useState(INITIAL_WAITERS);
  const [tables, setTables] = useState(INITIAL_TABLES);
  const [openingChecklist, setOpeningChecklist] = useState(INITIAL_OPENING_CHECKLIST);
  const [collabTasks, setCollabTasks] = useState(INITIAL_COLLABORATOR_TASKS);
  const [deptTasks, setDeptTasks] = useState(DEPARTMENT_TASKS);
  
  const [isOpeningOk, setIsOpeningOk] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
  const [selectedWaiterForTask, setSelectedWaiterForTask] = useState(1);

  // Date Range State
  const [dateRange, setDateRange] = useState('today');
  const [customDates, setCustomDates] = useState({ start: '', end: '' });
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Ordering State
  const [selectedTable, setSelectedTable] = useState<any>(null);
  const [currentOrder, setCurrentOrder] = useState<any[]>([]);

  // --- HANDLERS ---
  const handleToggleOpeningTask = (id: number) => {
    setOpeningChecklist(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleAddCollabTask = () => {
    if (!newTaskText.trim()) return;
    const newTask = {
      id: Date.now(),
      waiterId: selectedWaiterForTask,
      task: newTaskText,
      status: 'Pendiente'
    };
    setCollabTasks([...collabTasks, newTask]);
    setNewTaskText('');

    // Trigger notification for all waiters
    const waiter = waiters.find(w => w.id === selectedWaiterForTask);
    notificationService.sendNotification(
      'Nueva Tarea Asignada',
      `Se ha asignado una nueva tarea a ${waiter?.name || 'ti'}: ${newTaskText}`,
      'WAITER'
    );
  };

  const handleDeleteCollabTask = (id: number) => {
    setCollabTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleToggleCollabTask = (id: number) => {
    setCollabTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'Completado' ? 'Pendiente' : 'Completado' } : t));
  };

  const handleAddArea = () => {
    const name = prompt('Nombre de la nueva área:');
    if (name) {
      setAreas([...areas, { id: Date.now(), name, tables: 0, status: 'Activo' }]);
    }
  };

  const handleDeleteArea = (id: number) => {
    if (confirm('¿Eliminar esta área?')) {
      setAreas(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleEditArea = (id: number) => {
    const area = areas.find(a => a.id === id);
    const newName = prompt('Nuevo nombre para el área:', area?.name);
    if (newName) {
      setAreas(prev => prev.map(a => a.id === id ? { ...a, name: newName } : a));
    }
  };

  const handleAddTableToArea = (areaId: number) => {
    const number = prompt('Número o nombre de la mesa:');
    if (number) {
      const newTable = {
        id: Date.now(),
        number,
        areaId,
        waiterId: 1,
        status: 'Libre',
        comandaId: `CMD-${Math.floor(1000 + Math.random() * 9000)}`,
        order: []
      };
      setTables([...tables, newTable]);
      setAreas(prev => prev.map(a => a.id === areaId ? { ...a, tables: a.tables + 1 } : a));
    }
  };

  const handleDeleteTable = (id: number) => {
    if (confirm('¿Eliminar esta mesa?')) {
      const table = tables.find(t => t.id === id);
      setTables(prev => prev.filter(t => t.id !== id));
      if (table) {
        setAreas(prev => prev.map(a => a.id === table.areaId ? { ...a, tables: Math.max(0, a.tables - 1) } : a));
      }
    }
  };

  const handleMoveTable = (tableId: number, newAreaId: number) => {
    const table = tables.find(t => t.id === tableId);
    if (table) {
      const oldAreaId = table.areaId;
      setTables(prev => prev.map(t => t.id === tableId ? { ...t, areaId: newAreaId } : t));
      setAreas(prev => prev.map(a => {
        if (a.id === oldAreaId) return { ...a, tables: Math.max(0, a.tables - 1) };
        if (a.id === newAreaId) return { ...a, tables: a.tables + 1 };
        return a;
      }));
    }
  };

  const handleTableAssignment = (tableId: number, waiterId: number) => {
    setTables(prev => prev.map(t => t.id === tableId ? { ...t, waiterId } : t));
  };

  const updateTableStatus = (tableId: number, newStatus: string, orderToSave = currentOrder) => {
    setTables(prev => prev.map(t => t.id === tableId ? { ...t, status: newStatus, order: orderToSave } : t));
    if (selectedTable?.id === tableId) {
      setSelectedTable({ ...selectedTable, status: newStatus, order: orderToSave });
    }
  };

  const addToOrder = (item: any) => {
    const existing = currentOrder.find(i => i.name === item.name);
    let newOrder;
    if (existing) {
      newOrder = currentOrder.map(i => i.name === item.name ? { ...i, qty: i.qty + 1 } : i);
    } else {
      newOrder = [...currentOrder, { ...item, qty: 1 }];
    }
    setCurrentOrder(newOrder);
    
    if (selectedTable.status === 'Libre' || selectedTable.status === 'Sucia') {
      updateTableStatus(selectedTable.id, 'Ocupada', newOrder);
    } else {
      updateTableStatus(selectedTable.id, selectedTable.status, newOrder);
    }
  };

  const handleSendToKitchen = () => updateTableStatus(selectedTable.id, 'PREPARACION');

  // --- MOCK ANALYTICS DATA ---
  const salesData = useMemo(() => {
    const base = [
      { name: 'Lun', sales: 4000, orders: 45 },
      { name: 'Mar', sales: 3000, orders: 38 },
      { name: 'Mie', sales: 2000, orders: 32 },
      { name: 'Jue', sales: 2780, orders: 41 },
      { name: 'Vie', sales: 1890, orders: 28 },
      { name: 'Sab', sales: 2390, orders: 35 },
      { name: 'Dom', sales: 3490, orders: 48 },
    ];
    // Randomize based on dateRange to simulate "reacting"
    const multiplier = dateRange === 'month' ? 4 : dateRange === 'week' ? 1.5 : 1;
    return base.map(d => ({ ...d, sales: Math.floor(d.sales * multiplier), orders: Math.floor(d.orders * multiplier) }));
  }, [dateRange]);

  const performanceData = useMemo(() => [
    { name: 'Carlos', score: 92 },
    { name: 'Ana', score: 88 },
    { name: 'Luis', score: 75 },
    { name: 'Elena', score: 95 },
  ], []);

  // --- RENDER HELPERS ---
  const renderDateSelector = () => (
    <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-2xl p-1.5">
      {DATE_RANGES.map(range => (
        <button
          key={range.id}
          onClick={() => {
            setDateRange(range.id);
            if (range.id === 'custom') setShowDatePicker(true);
            else setShowDatePicker(false);
          }}
          className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${dateRange === range.id ? 'bg-[#22c55e] text-black shadow-[0_0_10px_rgba(34,197,94,0.4)]' : 'text-slate-500 hover:text-white'}`}
        >
          {range.label}
        </button>
      ))}
      {showDatePicker && (
        <div className="flex items-center gap-2 px-4 border-l border-white/10">
          <input 
            type="date" 
            className="bg-transparent text-white text-[9px] font-black outline-none" 
            value={customDates.start}
            onChange={(e) => setCustomDates({...customDates, start: e.target.value})}
          />
          <span className="text-slate-500 text-[9px]">-</span>
          <input 
            type="date" 
            className="bg-transparent text-white text-[9px] font-black outline-none" 
            value={customDates.end}
            onChange={(e) => setCustomDates({...customDates, end: e.target.value})}
          />
        </div>
      )}
    </div>
  );

  const renderSidebar = () => (
    <div className="w-64 border-r border-white/10 bg-black/40 flex flex-col shrink-0">
      <div className="p-6 border-b border-white/10">
        <h2 className="text-[10px] font-black text-[#22c55e] uppercase tracking-[0.3em] mb-4">Contexto de Gestión</h2>
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => { setActiveContext('MASTER_RESTAURANT'); setActiveTab('DASHBOARD'); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeContext === 'MASTER_RESTAURANT' ? 'bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/30' : 'text-slate-500 hover:text-white'}`}
          >
            <Coffee className="w-4 h-4" /> Master Restaurant
          </button>
          <button 
            onClick={() => { setActiveContext('MASTER_CONTROL'); setActiveTab('TAREAS'); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeContext === 'MASTER_CONTROL' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'text-slate-500 hover:text-white'}`}
          >
            <Briefcase className="w-4 h-4" /> Master Control
          </button>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto scrollbar-hide">
        {activeContext === 'MASTER_RESTAURANT' ? (
          <>
            <button onClick={() => setActiveTab('DASHBOARD')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'DASHBOARD' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>
              <BarChart3 className="w-4 h-4" /> Indicadores
            </button>
            <button onClick={() => setActiveTab('MAPA')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'MAPA' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>
              <MapIcon className="w-4 h-4" /> Mapa de Mesas
            </button>
            <button onClick={() => setActiveTab('CHECKLISTS')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'CHECKLISTS' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>
              <ClipboardList className="w-4 h-4" /> Checklists
            </button>
            <button onClick={() => setActiveTab('AREAS')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'AREAS' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>
              <LayoutGrid className="w-4 h-4" /> Gestión Áreas
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setActiveTab('TAREAS')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'TAREAS' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>
              <CheckCircle className="w-4 h-4" /> Tareas Depto
            </button>
            <button onClick={() => setActiveTab('PERSONAL')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'PERSONAL' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>
              <Users className="w-4 h-4" /> Personal & Asistencia
            </button>
          </>
        )}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-500/10 transition-all">
          <LogOut className="w-4 h-4" /> Cerrar Sesión
        </button>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Indicadores de <span className="text-[#22c55e]">Rendimiento</span></h3>
        {renderDateSelector()}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-black/40 border border-white/10 p-6 rounded-3xl">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Ventas Brutas</p>
          <p className="text-4xl font-black text-white">${salesData.reduce((acc, curr) => acc + curr.sales, 0).toLocaleString()}</p>
          <div className="flex items-center gap-2 mt-4">
            <TrendingUp className="w-3 h-3 text-[#22c55e]" />
            <span className="text-[10px] font-bold text-emerald-500">+12.5% vs periodo anterior</span>
          </div>
        </div>
        <div className="bg-black/40 border border-white/10 p-6 rounded-3xl">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Ticket Promedio</p>
          <p className="text-4xl font-black text-[#22c55e]">$452</p>
          <p className="text-[10px] font-bold text-emerald-500 mt-2">+5% vs ayer</p>
        </div>
        <div className="bg-black/40 border border-white/10 p-6 rounded-3xl">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Ocupación Promedio</p>
          <p className="text-4xl font-black text-white">74%</p>
          <div className="w-full bg-white/5 h-1.5 rounded-full mt-4">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: '74%' }}></div>
          </div>
        </div>
        <div className="bg-black/40 border border-white/10 p-6 rounded-3xl">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Eficiencia Servicio</p>
          <p className="text-4xl font-black text-amber-500">88%</p>
          <p className="text-[10px] font-bold text-amber-500 mt-2">Objetivo: 95%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tramo de Control Section */}
        <div className="bg-black/40 border border-[#22c55e]/30 rounded-3xl p-8 lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Tramo de <span className="text-[#22c55e]">Control Operativo</span></h3>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Supervisión en Tiempo Real de Colaboradores</p>
            </div>
            <div className="flex gap-4">
              <div className="px-4 py-2 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-xl">
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Eficiencia Promedio</p>
                <p className="text-lg font-black text-[#22c55e]">87.5%</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {waiters.map(waiter => (
              <div key={waiter.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-[#22c55e]/50 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#22c55e]/10 border border-[#22c55e]/30 flex items-center justify-center text-[#22c55e] font-black text-xl">
                    {waiter.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-black text-white">{waiter.name}</p>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{waiter.role}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                    <span className="text-slate-500">Rendimiento</span>
                    <span className={waiter.performance > 85 ? 'text-[#22c55e]' : 'text-amber-500'}>{waiter.performance}%</span>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${waiter.performance > 85 ? 'bg-[#22c55e]' : 'bg-amber-500'}`} style={{ width: `${waiter.performance}%` }}></div>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md ${waiter.status === 'Presente' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                      {waiter.status}
                    </span>
                    <button onClick={() => setActiveTab('PERSONAL')} className="text-[8px] font-black text-blue-400 uppercase tracking-widest hover:text-white">Detalles</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-black/40 border border-white/10 rounded-3xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-black text-white uppercase tracking-widest">Flujo de Ventas</h3>
            <button className="p-2 text-slate-500 hover:text-white transition-all"><Download className="w-4 h-4" /></button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #ffffff20', borderRadius: '12px' }}
                  itemStyle={{ color: '#22c55e', fontSize: '10px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#22c55e" fillOpacity={1} fill="url(#colorSales)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-black/40 border border-white/10 rounded-3xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-black text-white uppercase tracking-widest">Rendimiento Personal</h3>
            <button className="p-2 text-slate-500 hover:text-white transition-all"><Settings className="w-4 h-4" /></button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #ffffff20', borderRadius: '12px' }}
                  itemStyle={{ color: '#3b82f6', fontSize: '10px', fontWeight: 'bold' }}
                />
                <Bar dataKey="score" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMapa = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Mapa General de <span className="text-[#22c55e]">Mesas</span></h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
            <div className="w-2 h-2 rounded-full bg-[#22c55e]"></div>
            <span className="text-[9px] font-black uppercase text-slate-400">Libre</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
            <div className="w-2 h-2 rounded-full bg-rose-500"></div>
            <span className="text-[9px] font-black uppercase text-slate-400">Ocupada</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
            <span className="text-[9px] font-black uppercase text-slate-400">Sucia</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-[9px] font-black uppercase text-slate-400">Reservada</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
            <div className="w-2 h-2 rounded-full bg-slate-500"></div>
            <span className="text-[9px] font-black uppercase text-slate-400">Mantenimiento</span>
          </div>
        </div>
      </div>

      <div className="flex gap-8 h-[calc(100vh-280px)]">
        {/* Areas Grid */}
        <div className="flex-1 overflow-y-auto scrollbar-hide space-y-8">
          {areas.map(area => (
            <div key={area.id} className="bg-black/40 border border-white/10 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                <h4 className="font-black text-white uppercase tracking-widest flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#22c55e]" /> {area.name}
                </h4>
                <span className="text-[10px] font-black text-slate-500">{tables.filter(t => t.areaId === area.id).length} Mesas</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {tables.filter(t => t.areaId === area.id).map(table => (
                  <button 
                    key={table.id} 
                    onClick={() => {
                      setSelectedTable(table);
                      setCurrentOrder(table.order || []);
                    }}
                    className={`p-4 rounded-2xl border-2 transition-all text-left group hover:scale-105 ${selectedTable?.id === table.id ? 'border-[#22c55e] bg-[#22c55e]/10' : table.status === 'Libre' ? 'border-[#22c55e]/30 bg-[#22c55e]/5' : table.status === 'Ocupada' ? 'border-rose-500/30 bg-rose-500/5' : 'border-amber-500/30 bg-amber-500/5'}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-lg font-black text-white">{table.number}</span>
                      <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${table.status === 'Libre' ? 'bg-[#22c55e] text-black' : 'bg-black/50 text-white'}`}>{table.status}</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Mesero:</p>
                      <p className="text-[10px] font-bold text-white truncate">{waiters.find(w => w.id === table.waiterId)?.name}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Table Detail / Ordering (Waiter Mode) */}
        {selectedTable && (
          <div className="w-96 bg-black/60 border border-[#22c55e]/30 rounded-3xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-[#22c55e]/30 bg-[#22c55e]/10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-[#22c55e]">
                  <FileText className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{selectedTable.comandaId}</span>
                </div>
                <button onClick={() => setSelectedTable(null)} className="text-slate-500 hover:text-white"><X className="w-4 h-4" /></button>
              </div>
              <h2 className="text-3xl font-black text-white tracking-tighter">{selectedTable.number}</h2>
              
              <div className="grid grid-cols-2 gap-2 mt-4">
                {['Libre', 'Ocupada', 'Sucia', 'Reservada', 'Mantenimiento'].map(status => (
                  <button 
                    key={status}
                    onClick={() => updateTableStatus(selectedTable.id, status)}
                    className={`py-2 rounded-lg text-[8px] font-black uppercase tracking-widest border transition-all ${selectedTable.status === status ? 'bg-[#22c55e] text-black border-[#22c55e]' : 'bg-black/40 text-slate-500 border-white/10 hover:border-white/30'}`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {/* Menu Selection */}
              <div>
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Añadir a la Orden</h4>
                <div className="grid grid-cols-2 gap-2">
                  {MOCK_MENU.map(item => (
                    <button key={item.id} onClick={() => addToOrder(item)} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#22c55e]/50 text-left transition-all">
                      <p className="text-[10px] font-bold text-white truncate">{item.name}</p>
                      <p className="text-[9px] font-black text-[#22c55e] mt-1">${item.price}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Order */}
              <div>
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Resumen de Cuenta</h4>
                <div className="space-y-2">
                  {currentOrder.length === 0 ? (
                    <div className="py-8 text-center text-slate-600 italic text-xs">Sin artículos seleccionados</div>
                  ) : (
                    currentOrder.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-md bg-[#22c55e]/20 text-[#22c55e] flex items-center justify-center text-[10px] font-black">{item.qty}</span>
                          <span className="text-[11px] font-bold">{item.name}</span>
                        </div>
                        <span className="text-[10px] font-black text-slate-400">${item.price * item.qty}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-white/10 bg-black/80 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Estimado</span>
                <span className="text-2xl font-black text-[#22c55e]">${currentOrder.reduce((acc, item) => acc + (item.price * item.qty), 0)}</span>
              </div>
              <button 
                onClick={handleSendToKitchen}
                disabled={currentOrder.length === 0}
                className="w-full py-4 bg-[#22c55e] text-black rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_40px_#22c55e] disabled:opacity-50 transition-all"
              >
                Mandar a Cocina
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderChecklists = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
      {/* Opening Checklist */}
      <div className="bg-black/40 border border-white/10 rounded-3xl p-8 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Checklist de <span className="text-[#22c55e]">Apertura</span></h3>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Control Diario de Operación</p>
          </div>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all ${isOpeningOk ? 'bg-[#22c55e] border-[#22c55e] text-black' : 'bg-black border-white/10 text-slate-500'}`}>
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="flex-1 space-y-3 mb-8">
          {openingChecklist.map(item => (
            <button key={item.id} onClick={() => handleToggleOpeningTask(item.id)} className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#22c55e]/50 transition-all group">
              <span className={`text-sm font-bold ${item.completed ? 'text-slate-500 line-through' : 'text-white'}`}>{item.task}</span>
              <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${item.completed ? 'bg-[#22c55e] border-[#22c55e] text-black' : 'border-white/20 group-hover:border-[#22c55e]/50'}`}>
                {item.completed && <Check className="w-4 h-4" />}
              </div>
            </button>
          ))}
        </div>

        <button 
          onClick={() => setIsOpeningOk(!isOpeningOk)}
          className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.4em] transition-all ${isOpeningOk ? 'bg-white/10 text-[#22c55e] border border-[#22c55e]/30' : 'bg-[#22c55e] text-black shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_40px_#22c55e]'}`}
        >
          {isOpeningOk ? 'APERTURA CONFIRMADA OK' : 'DAR OK A LA APERTURA'}
        </button>
      </div>

      {/* Collaborator Tasks */}
      <div className="bg-black/40 border border-white/10 rounded-3xl p-8 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Tareas de <span className="text-blue-400">Colaboradores</span></h3>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Gestión de Personal en Turno</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl p-4 border border-white/10 mb-6 space-y-4">
          <div className="flex gap-3">
            <select 
              value={selectedWaiterForTask}
              onChange={(e) => setSelectedWaiterForTask(Number(e.target.value))}
              className="bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-white outline-none focus:border-blue-500"
            >
              {waiters.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
            </select>
            <input 
              type="text" 
              placeholder="Nueva tarea..." 
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-blue-500"
            />
            <button onClick={handleAddCollabTask} className="p-3 bg-blue-500 text-white rounded-xl hover:bg-blue-400 transition-all">
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto scrollbar-hide max-h-[400px]">
          {collabTasks.map(task => {
            const waiter = waiters.find(w => w.id === task.waiterId);
            return (
              <div key={task.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 group">
                <div className="flex items-center gap-4">
                  <button onClick={() => handleToggleCollabTask(task.id)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${task.status === 'Completado' ? 'bg-blue-500 border-blue-500 text-white' : 'border-white/20'}`}>
                    {task.status === 'Completado' && <Check className="w-3 h-3" />}
                  </button>
                  <div>
                    <p className={`text-sm font-bold ${task.status === 'Completado' ? 'text-slate-500 line-through' : 'text-white'}`}>{task.task}</p>
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">{waiter?.name}</p>
                  </div>
                </div>
                <button onClick={() => handleDeleteCollabTask(task.id)} className="p-2 text-slate-500 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderAreas = () => (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Gestión de <span className="text-purple-400">Áreas de Piso</span></h3>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Configuración Física del Restaurante</p>
        </div>
        <button onClick={handleAddArea} className="px-6 py-3 bg-purple-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-purple-400 transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> Agregar Área
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {areas.map(area => (
          <div key={area.id} className="bg-black/40 border border-white/10 rounded-3xl p-8 flex flex-col group">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-purple-500/20 text-purple-400">
                  <LayoutGrid className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white uppercase tracking-tighter">{area.name}</h4>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{tables.filter(t => t.areaId === area.id).length} Mesas Activas</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEditArea(area.id)} className="p-3 bg-white/5 rounded-xl text-slate-400 hover:text-white border border-white/10 hover:border-white/30 transition-all"><Edit3 className="w-4 h-4" /></button>
                <button onClick={() => handleDeleteArea(area.id)} className="p-3 bg-white/5 rounded-xl text-slate-400 hover:text-rose-500 border border-white/10 hover:border-rose-500/30 transition-all"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="flex-1 space-y-3 mb-8">
              <div className="flex justify-between items-center mb-4">
                <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Listado de Mesas</h5>
                <button onClick={() => handleAddTableToArea(area.id)} className="text-[9px] font-black text-purple-400 uppercase tracking-widest hover:text-white flex items-center gap-1">
                  <Plus className="w-3 h-3" /> Añadir Mesa
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tables.filter(t => t.areaId === area.id).map(table => (
                  <div key={table.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 group/table">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${table.status === 'Libre' ? 'bg-[#22c55e]' : table.status === 'Ocupada' ? 'bg-rose-500' : 'bg-amber-500'}`}></div>
                      <span className="text-sm font-bold text-white">{table.number}</span>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover/table:opacity-100 transition-all">
                      <select 
                        onChange={(e) => handleMoveTable(table.id, Number(e.target.value))}
                        className="bg-black border border-white/10 rounded-lg px-2 py-1 text-[8px] font-black text-slate-400 outline-none"
                        value={area.id}
                      >
                        {areas.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                      </select>
                      <button onClick={() => handleDeleteTable(table.id)} className="p-2 text-slate-500 hover:text-rose-500"><Trash2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPersonal = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Personal & <span className="text-blue-400">Asistencia</span></h3>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Control de Departamento de Piso</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-black/40 border border-white/10 rounded-xl px-4 py-2 flex items-center gap-3">
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-black text-white uppercase tracking-widest">{waiters.length} Colaboradores</span>
          </div>
        </div>
      </div>

      <div className="bg-black/40 border border-white/10 rounded-3xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Colaborador</th>
              <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Puesto</th>
              <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status Hoy</th>
              <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Rendimiento</th>
              <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {waiters.map(waiter => (
              <tr key={waiter.id} className="border-b border-white/5 hover:bg-white/5 transition-all">
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 font-black">
                      {waiter.name.charAt(0)}
                    </div>
                    <span className="text-sm font-bold text-white">{waiter.name}</span>
                  </div>
                </td>
                <td className="p-6 text-xs font-bold text-slate-400">{waiter.role}</td>
                <td className="p-6">
                  <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${waiter.status === 'Presente' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    {waiter.status}
                  </span>
                </td>
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-white/5 h-1.5 rounded-full w-24">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: `${waiter.performance}%` }}></div>
                    </div>
                    <span className="text-xs font-black text-white">{waiter.performance}%</span>
                  </div>
                </td>
                <td className="p-6">
                  <button className="text-[10px] font-black text-blue-400 uppercase tracking-widest hover:text-white transition-all">Ver Expediente</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTareas = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Tareas del <span className="text-blue-400">Departamento</span></h3>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Master Control Operativo</p>
        </div>
        <button className="px-6 py-3 bg-blue-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-400 transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nueva Tarea Depto
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {deptTasks.map(task => (
          <div key={task.id} className="bg-black/40 border border-white/10 rounded-3xl p-6 flex flex-col justify-between h-48">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-widest ${task.priority === 'Alta' ? 'bg-rose-500/20 text-rose-500' : task.priority === 'Media' ? 'bg-amber-500/20 text-amber-500' : 'bg-blue-500/20 text-blue-500'}`}>
                  Prioridad {task.priority}
                </span>
                <Clock className="w-4 h-4 text-slate-500" />
              </div>
              <h4 className="text-lg font-black text-white leading-tight">{task.title}</h4>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Vence: {task.deadline}</span>
              <button className="text-[10px] font-black text-blue-400 uppercase tracking-widest hover:text-white">Completar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-screen w-full bg-[#020402] text-white flex font-['Inter'] overflow-hidden">
      {renderSidebar()}

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-black/80 border-b border-white/10 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-6">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all ${activeContext === 'MASTER_RESTAURANT' ? 'bg-[#22c55e]/20 border-[#22c55e]/30 text-[#22c55e]' : 'bg-blue-500/20 border-blue-500/30 text-blue-400'}`}>
              {activeContext === 'MASTER_RESTAURANT' ? <Coffee className="w-6 h-6" /> : <Briefcase className="w-6 h-6" />}
            </div>
            <div>
              <h1 className="text-xl font-black text-white uppercase tracking-[0.2em] italic">
                {activeContext === 'MASTER_RESTAURANT' ? 'MASTER RESTAURANT' : 'MASTER CONTROL'}
              </h1>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                Panel de Gerencia de Piso • <span className={activeContext === 'MASTER_RESTAURANT' ? 'text-[#22c55e]' : 'text-blue-400'}>{activeTab.replace('_', ' ')}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden md:block">
              <p className="text-xs font-black text-white uppercase tracking-widest">Gerente de Piso</p>
              <p className="text-[9px] font-black text-[#22c55e] uppercase tracking-[0.5em] mt-1">OPERATIVO NIVEL 4</p>
            </div>
            <div className="w-10 h-10 rounded-xl border-2 border-[#22c55e] p-0.5">
              <img src="https://i.pravatar.cc/150?u=gerentepiso" alt="Perfil" className="w-full h-full object-cover rounded-lg" />
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'DASHBOARD' && renderDashboard()}
            {activeTab === 'MAPA' && renderMapa()}
            {activeTab === 'CHECKLISTS' && renderChecklists()}
            {activeTab === 'AREAS' && renderAreas()}
            {activeTab === 'TAREAS' && renderTareas()}
            {activeTab === 'PERSONAL' && renderPersonal()}
          </div>
        </main>
      </div>
    </div>
  );
};
