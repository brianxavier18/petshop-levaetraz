import React, { useState, useEffect } from 'react';
import { Database, Terminal, ChevronDown, ChevronUp, Server, RefreshCw } from 'lucide-react';

export default function DbInspector({ appointments, feedbacks, sqlLogs }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('appointments');
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (sqlLogs) {
      setLogs(sqlLogs);
    }
  }, [sqlLogs]);

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3 bg-white border border-petpink-300 hover:border-petpink-400 text-petneutral-800 font-bold rounded-2xl shadow-xl transition-all hover:-translate-y-0.5"
        >
          <Database className="w-5 h-5 text-petpink-400 animate-bounce" />
          <span>Ver SQL Database ({appointments.length + feedbacks.length} rows)</span>
          <ChevronUp className="w-4 h-4 text-petneutral-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-[680px] h-[450px] bg-white border border-petneutral-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 animate-pageFadeIn">
      {/* Header */}
      <div className="bg-petneutral-50 px-4 py-3 flex items-center justify-between border-b border-petneutral-200">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-petpink-400" />
          <span className="font-display font-black text-sm text-petneutral-800 tracking-wider">
            POSTGRESQL INSTANCE (PETSHOP_ROUTE)
          </span>
          <span className="flex items-center gap-1 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase">
            <Server className="w-2.5 h-2.5" />
            Online
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setLogs([])}
            className="p-1 hover:bg-petneutral-200 rounded text-petneutral-400 hover:text-petneutral-600"
            title="Limpar Console"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-petneutral-200 rounded text-petneutral-400 hover:text-petneutral-600"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-petneutral-100 border-b border-petneutral-200 text-xs px-2">
        <button
          onClick={() => setActiveTab('appointments')}
          className={`px-4 py-2 font-bold transition-colors border-b-2 ${
            activeTab === 'appointments' ? 'border-petpink-400 text-petpink-600' : 'border-transparent text-petneutral-500 hover:text-petneutral-800'
          }`}
        >
          appointments ({appointments.length})
        </button>
        <button
          onClick={() => setActiveTab('feedbacks')}
          className={`px-4 py-2 font-bold transition-colors border-b-2 ${
            activeTab === 'feedbacks' ? 'border-petpink-400 text-petpink-600' : 'border-transparent text-petneutral-500 hover:text-petneutral-800'
          }`}
        >
          feedbacks ({feedbacks.length})
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 font-bold flex items-center gap-1 transition-colors border-b-2 ${
            activeTab === 'logs' ? 'border-petpink-400 text-petpink-600' : 'border-transparent text-petneutral-500 hover:text-petneutral-800'
          }`}
        >
          <Terminal className="w-3.5 h-3.5 text-petpink-400" />
          SQL Terminal ({logs.length})
        </button>
      </div>

      {/* Body Content */}
      <div className="flex-1 overflow-auto p-4 font-mono text-[11px] bg-petneutral-900 text-petneutral-300">
        {activeTab === 'appointments' && (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-petpink-300 border-b border-petneutral-800 pb-2">
                <th className="p-1">id</th>
                <th className="p-1">pet_name</th>
                <th className="p-1">owner_name</th>
                <th className="p-1">service_type</th>
                <th className="p-1">taxa_leva_traz</th>
                <th className="p-1">status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a.id} className="border-b border-petneutral-850 hover:bg-petneutral-800/40">
                  <td className="p-1 font-bold text-petneutral-500">{a.id}</td>
                  <td className="p-1 text-petblue-300 font-bold">{a.pet_name} 🐾</td>
                  <td className="p-1 text-petneutral-200">{a.owner_name}</td>
                  <td className="p-1 text-petpink-300">{a.service_type}</td>
                  <td className="p-1 text-emerald-400">R$ {a.taxa_deslocamento ? parseFloat(a.taxa_deslocamento).toFixed(2) : '0.00'}</td>
                  <td className="p-1">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                      a.status === 'Concluído' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'feedbacks' && (
          feedbacks.length === 0 ? (
            <div className="text-center py-10 text-petneutral-500">Nenhuma avaliação pós-banho registrada no banco ainda.</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-petpink-300 border-b border-petneutral-800">
                  <th className="p-1">id</th>
                  <th className="p-1">appointment_id</th>
                  <th className="p-1">pet_name</th>
                  <th className="p-1">estrelas</th>
                  <th className="p-1">comentario</th>
                </tr>
              </thead>
              <tbody>
                {feedbacks.map(f => (
                  <tr key={f.id} className="border-b border-petneutral-850 hover:bg-petneutral-800/40">
                    <td className="p-1 font-bold text-petneutral-500">{f.id}</td>
                    <td className="p-1 text-petneutral-400">{f.appointment_id || 'NULL'}</td>
                    <td className="p-1 text-petblue-300 font-bold">{f.pet_name} 🐾</td>
                    <td className="p-1 text-amber-400">{'★'.repeat(f.estrelas)}</td>
                    <td className="p-1 text-petneutral-200 truncate max-w-[200px]" title={f.comentario}>{f.comentario}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        )}

        {activeTab === 'logs' && (
          <div className="flex flex-col gap-1.5 h-full">
            <div className="text-[10px] text-petneutral-500 border-b border-petneutral-800 pb-1 flex items-center justify-between">
              <span>LIVE SQL QUERY MONITOR</span>
              <span className="text-petpink-300 font-bold">POSTGRES PROTOCOL</span>
            </div>
            <div className="flex-1 overflow-auto flex flex-col gap-1.5 pr-2">
              {logs.length === 0 ? (
                <div className="text-petneutral-600 italic">Console vazio. Faça agendamentos ou avaliações de pets para registrar queries...</div>
              ) : (
                logs.map((log, index) => (
                  <div key={index} className="border-l-2 border-petpink-400/60 pl-2 py-0.5">
                    <div className="text-[10px] text-petneutral-500 flex items-center justify-between">
                      <span>[{log.timestamp}] Command executed</span>
                      <span className="text-emerald-400 font-bold text-[9px]">SUCCESS</span>
                    </div>
                    <pre className="text-amber-400 whitespace-pre-wrap select-all font-mono leading-tight">{log.sql}</pre>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
