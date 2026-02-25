import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle, Clock, Coffee, LogOut, Utensils, AlertCircle, ChevronRight, Check, FileText, ArrowRight, Shield } from 'lucide-react';
import { notificationService } from '@/services/notificationService';

const MOCK_TABLES = [
  { id: 1, number: 'Mesa 4', status: 'ASIGNADA', comandaId: 'CMD-8492', order: [] },
  { id: 2, number: 'Mesa 7', status: 'EN_ATENCION', comandaId: 'CMD-8493', order: [{ name: 'Ribeye 400g', qty: 1 }, { name: 'Vino Tinto', qty: 2 }] },
  { id: 3, number: 'Mesa 12', status: 'ORDEN_LISTA', comandaId: 'CMD-8494', order: [{ name: 'Ensalada César', qty: 1 }] }
];

const MOCK_MENU = [
  { id: 1, name: 'Ribeye 400g', category: 'Cortes', price: 850 },
  { id: 2, name: 'Ensalada César', category: 'Entradas', price: 180 },
  { id: 3, name: 'Vino Tinto', category: 'Bebidas', price: 120 },
  { id: 4, name: 'Tacos de Ribeye', category: 'Entradas', price: 250 },
  { id: 5, name: 'Cerveza Artesanal', category: 'Bebidas', price: 95 }
];

const MOCK_TASKS = [
  { id: 1, title: 'Limpiar estación 2', status: 'PENDIENTE' },
  { id: 2, title: 'Rellenar saleros', status: 'COMPLETADA' }
];

const MOCK_NOTIFICATIONS = [
  { id: 1, message: 'Mesa 7 solicita la cuenta', time: 'Hace 2 min' },
  { id: 2, message: 'Orden Mesa 12 lista en cocina', time: 'Hace 5 min' }
];

export const WaiterView = ({ onLogout }: { onLogout: () => void }) => {
  const [tables, setTables] = useState(MOCK_TABLES);
  const [selectedTable, setSelectedTable] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'MESAS' | 'TAREAS' | 'NOTIFICACIONES'>('MESAS');
  const [currentOrder, setCurrentOrder] = useState<any[]>([]);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const handleRequestPermission = async () => {
    const granted = await notificationService.requestPermission();
    if (granted) {
      notificationService.joinRoom('WAITER');
      alert('Notificaciones activadas correctamente.');
    } else {
      alert('No se pudieron activar las notificaciones. Por favor, revisa los permisos de tu navegador.');
    }
  };

  const handleTableClick = (table: any) => {
    setSelectedTable(table);
    setCurrentOrder(table.order || []);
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

    // If table was already served and we add more items, it goes back to EN_ATENCION
    if (selectedTable.status === 'SERVIDO') {
      updateTableStatus(selectedTable.id, 'EN_ATENCION', newOrder);
    }
  };

  const updateTableStatus = (tableId: number, newStatus: string, orderToSave = currentOrder) => {
    setTables(tables.map(t => t.id === tableId ? { ...t, status: newStatus, order: orderToSave } : t));
    setSelectedTable({ ...selectedTable, status: newStatus, order: orderToSave });
  };

  const handleSendToKitchen = () => updateTableStatus(selectedTable.id, 'PREPARACION');
  const handlePickup = () => updateTableStatus(selectedTable.id, 'RECOGIDO');
  const handleServe = () => updateTableStatus(selectedTable.id, 'SERVIDO');
  const handleCloseCheck = () => {
    updateTableStatus(selectedTable.id, 'CTA_CERRADA');
    setTimeout(() => setSelectedTable(null), 1500);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'ASIGNADA': return 'text-slate-400 border-slate-500/30 bg-slate-500/10';
      case 'EN_ATENCION': return 'text-blue-400 border-blue-500/30 bg-blue-500/10';
      case 'PREPARACION': return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
      case 'ORDEN_LISTA': return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
      case 'RECOGIDO': return 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10';
      case 'SERVIDO': return 'text-purple-400 border-purple-500/30 bg-purple-500/10';
      case 'CTA_CERRADA': return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
      default: return 'text-slate-400 border-slate-500/30 bg-slate-500/10';
    }
  };

  const renderComandaTimeline = (status: string) => {
    const steps = [
      { id: 'ASIGNADA', label: 'Llegada' },
      { id: 'EN_ATENCION', label: 'Orden' },
      { id: 'PREPARACION', label: 'Cocina' },
      { id: 'SERVIDO', label: 'Servido' },
      { id: 'CTA_CERRADA', label: 'Cierre' }
    ];

    let currentIndex = steps.findIndex(s => s.id === status);
    if (status === 'ORDEN_LISTA' || status === 'RECOGIDO') currentIndex = 2; // Map to Cocina

    return (
      <div className="flex items-center justify-between w-full mt-4 px-2">
        {steps.map((step, idx) => (
          <div key={step.id} className="flex flex-col items-center gap-1 relative z-10">
            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${idx <= currentIndex ? 'bg-[#22c55e] border-[#22c55e]' : 'bg-black border-slate-600'}`}>
              {idx < currentIndex && <Check className="w-2 h-2 text-black" />}
            </div>
            <span className={`text-[6px] font-black uppercase tracking-widest ${idx <= currentIndex ? 'text-[#22c55e]' : 'text-slate-500'}`}>{step.label}</span>
            {idx < steps.length - 1 && (
              <div className={`absolute top-2 left-4 w-full h-[2px] -z-10 ${idx < currentIndex ? 'bg-[#22c55e]' : 'bg-slate-800'}`} style={{ width: 'calc(100% + 2rem)' }}></div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="h-screen w-full bg-[#020402] text-white flex flex-col font-['Inter'] overflow-hidden">
      {/* Header */}
      <header className="h-16 bg-black/80 border-b border-[#22c55e]/30 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#22c55e]/20 border border-[#22c55e] flex items-center justify-center">
            <Utensils className="w-5 h-5 text-[#22c55e]" />
          </div>
          <div>
            <h1 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#22c55e]">MAIA RESTAURANT</h1>
            <p className="text-[8px] font-black uppercase tracking-widest text-slate-400">Terminal de Mesero</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleRequestPermission}
            className="p-2 text-slate-400 hover:text-[#22c55e] hover:bg-[#22c55e]/10 rounded-lg transition-all"
            title="Activar Notificaciones"
          >
            <Bell className="w-5 h-5" />
          </button>
          <button onClick={onLogout} className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Navigation */}
        <div className="w-20 border-r border-white/10 bg-black/40 flex flex-col items-center py-6 gap-8 shrink-0">
          <button onClick={() => { setActiveTab('MESAS'); setSelectedTable(null); }} className={`p-4 rounded-2xl transition-all ${activeTab === 'MESAS' ? 'bg-[#22c55e]/20 text-[#22c55e] shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <Coffee className="w-6 h-6" />
          </button>
          <button onClick={() => { setActiveTab('TAREAS'); setSelectedTable(null); }} className={`p-4 rounded-2xl transition-all ${activeTab === 'TAREAS' ? 'bg-[#22c55e]/20 text-[#22c55e] shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <CheckCircle className="w-6 h-6" />
          </button>
          <button onClick={() => { setActiveTab('NOTIFICACIONES'); setSelectedTable(null); }} className={`p-4 rounded-2xl transition-all relative ${activeTab === 'NOTIFICACIONES' ? 'bg-[#22c55e]/20 text-[#22c55e] shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'text-slate-500 hover:text-white'}`}>
            <Bell className="w-6 h-6" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-black"></span>
          </button>
        </div>

        {/* Dynamic Content Area */}
        <div className="flex-1 flex flex-col overflow-y-auto p-6 scrollbar-hide">
          {activeTab === 'MESAS' && !selectedTable && (
            <div className="space-y-6">
              <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300">Mis Mesas Asignadas</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {tables.map(table => (
                  <button key={table.id} onClick={() => handleTableClick(table)} className={`p-6 rounded-3xl border-2 flex flex-col items-center justify-center gap-4 transition-all hover:scale-105 ${getStatusColor(table.status)}`}>
                    <div className="flex items-center gap-2 text-slate-400">
                      <FileText className="w-4 h-4" />
                      <span className="text-[9px] font-black uppercase tracking-widest">{table.comandaId}</span>
                    </div>
                    <span className="text-2xl font-black tracking-tighter">{table.number}</span>
                    <span className="text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-black/50">{table.status.replace('_', ' ')}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'MESAS' && selectedTable && (
            <div className="flex h-full gap-6">
              {/* Menu Selection */}
              <div className="flex-1 flex flex-col bg-black/40 rounded-3xl border border-white/10 overflow-hidden">
                <div className="p-4 border-b border-white/10 flex items-center justify-between">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-[#22c55e]">Menú</h3>
                  <button onClick={() => setSelectedTable(null)} className="text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-white flex items-center gap-1">
                    Volver <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-3 scrollbar-hide">
                  {MOCK_MENU.map(item => (
                    <button key={item.id} onClick={() => addToOrder(item)} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#22c55e]/50 hover:bg-[#22c55e]/10 text-left flex flex-col justify-between h-24 transition-all">
                      <span className="text-sm font-bold text-white">{item.name}</span>
                      <span className="text-[10px] font-black text-[#22c55e]">${item.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Order & Actions */}
              <div className="w-96 flex flex-col bg-black/60 rounded-3xl border border-[#22c55e]/30 overflow-hidden">
                <div className="p-5 border-b border-[#22c55e]/30 bg-[#22c55e]/10 flex flex-col items-center">
                  <div className="flex items-center gap-2 text-[#22c55e] mb-2">
                    <FileText className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{selectedTable.comandaId}</span>
                  </div>
                  <h2 className="text-2xl font-black tracking-tighter text-white">{selectedTable.number}</h2>
                  <span className={`text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full mt-2 ${getStatusColor(selectedTable.status)}`}>
                    {selectedTable.status.replace('_', ' ')}
                  </span>
                  {renderComandaTimeline(selectedTable.status)}
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
                  {currentOrder.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50">
                      <Utensils className="w-8 h-8 mb-2" />
                      <span className="text-[9px] font-black uppercase tracking-widest">Orden Vacía</span>
                    </div>
                  ) : (
                    currentOrder.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-md bg-[#22c55e]/20 text-[#22c55e] flex items-center justify-center text-[10px] font-black">{item.qty}</span>
                          <span className="text-xs font-bold">{item.name}</span>
                        </div>
                        <span className="text-[10px] font-black text-slate-400">${item.price * item.qty}</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-4 border-t border-white/10 bg-black/80 space-y-3">
                  <div className="flex justify-between items-center mb-4 px-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total</span>
                    <span className="text-lg font-black text-[#22c55e]">${currentOrder.reduce((acc, item) => acc + (item.price * item.qty), 0)}</span>
                  </div>

                  {/* Contextual Action Buttons */}
                  {(selectedTable.status === 'ASIGNADA' || selectedTable.status === 'EN_ATENCION') && (
                    <button onClick={handleSendToKitchen} disabled={currentOrder.length === 0} className="w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest bg-amber-500 text-black hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all">
                      Mandar a Cocina
                    </button>
                  )}
                  {selectedTable.status === 'ORDEN_LISTA' && (
                    <button onClick={handlePickup} className="w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest bg-indigo-500 text-white hover:bg-indigo-400 transition-all flex items-center justify-center gap-2">
                      <Check className="w-4 h-4" /> Recoger Orden
                    </button>
                  )}
                  {selectedTable.status === 'RECOGIDO' && (
                    <button onClick={handleServe} className="w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest bg-purple-500 text-white hover:bg-purple-400 transition-all flex items-center justify-center gap-2">
                      <Utensils className="w-4 h-4" /> Servir a Mesa
                    </button>
                  )}
                  {(selectedTable.status === 'SERVIDO' || selectedTable.status === 'EN_ATENCION') && currentOrder.length > 0 && (
                    <button onClick={handleCloseCheck} className="w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest bg-rose-500 text-white hover:bg-rose-400 transition-all">
                      Cerrar Cuenta
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'TAREAS' && (
            <div className="space-y-8 max-w-4xl mx-auto w-full">
              <div>
                <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300 mb-6">Control de Comandas (Tareas Activas)</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tables.filter(t => t.status !== 'CTA_CERRADA').map(table => (
                    <button key={table.id} onClick={() => handleTableClick(table)} className="p-5 rounded-3xl bg-black/40 border border-[#22c55e]/30 flex flex-col gap-4 hover:border-[#22c55e] transition-all group">
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#22c55e]/10 border border-[#22c55e]/30 flex items-center justify-center text-[#22c55e]">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div className="text-left">
                            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{table.comandaId}</p>
                            <h4 className="text-lg font-black text-white tracking-tighter">{table.number}</h4>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${getStatusColor(table.status)}`}>
                          {table.status.replace('_', ' ')}
                        </div>
                      </div>
                      {renderComandaTimeline(table.status)}
                      <div className="flex items-center justify-between w-full pt-2 border-t border-white/5">
                        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Responsabilidad: Mesero</span>
                        <ArrowRight className="w-4 h-4 text-[#22c55e] opacity-0 group-hover:opacity-100 transition-all" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300 mb-6">Tareas Operativas</h2>
                <div className="space-y-3">
                  {MOCK_TASKS.map(task => (
                    <div key={task.id} className="p-5 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${task.status === 'COMPLETADA' ? 'bg-[#22c55e]' : 'bg-amber-500 animate-pulse'}`}></div>
                        <span className="text-sm font-bold">{task.title}</span>
                      </div>
                      <span className={`text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${task.status === 'COMPLETADA' ? 'bg-[#22c55e]/20 text-[#22c55e]' : 'bg-amber-500/20 text-amber-500'}`}>
                        {task.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'NOTIFICACIONES' && (
            <div className="space-y-6 max-w-2xl mx-auto w-full">
              <div className="flex justify-between items-center">
                <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300">Notificaciones</h2>
                <button 
                  onClick={() => notificationService.sendNotification('Prueba de MAIA', 'Esta es una notificación de prueba en tiempo real.', 'WAITER')}
                  className="px-4 py-2 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-xl text-[9px] font-black text-[#22c55e] uppercase tracking-widest hover:bg-[#22c55e] hover:text-black transition-all"
                >
                  Enviar Prueba
                </button>
              </div>
              <div className="space-y-3">
                {MOCK_NOTIFICATIONS.map(notif => (
                  <div key={notif.id} className="p-5 rounded-2xl bg-black/40 border border-white/10 flex items-start gap-4">
                    <div className="p-2 rounded-xl bg-rose-500/20 text-rose-500">
                      <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white mb-1">{notif.message}</p>
                      <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {notif.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
