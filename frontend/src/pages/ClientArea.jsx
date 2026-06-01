import React, { useState } from 'react';
import { Star, CheckCircle, Clock, Heart, Sparkles, Send, FileText } from 'lucide-react';

export default function ClientArea({ appointments, feedbacks, onAddFeedback, addSqlLog }) {
  const [selectedStars, setSelectedStars] = useState(5);
  const [comentario, setComentario] = useState('');
  const [selectedPetName, setSelectedPetName] = useState('');
  const [appointmentId, setAppointmentId] = useState('');

  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!selectedPetName.trim()) {
      setErrorMsg('⚠️ Digite o nome do seu pet!');
      return;
    }

    const feedback = {
      appointment_id: appointmentId ? parseInt(appointmentId) : null,
      pet_name: selectedPetName,
      estrelas: selectedStars,
      comentario: comentario
    };

    onAddFeedback(feedback);

    setSuccessMsg('💖 Avaliação postada com sucesso! Obrigado por nos ajudar a melhorar.');
    setComentario('');
    setSelectedPetName('');
    setAppointmentId('');

    addSqlLog(
      `-- TRANSACTION BEGIN:\nINSERT INTO feedbacks (appointment_id, pet_name, estrelas, comentario) \nVALUES (${appointmentId || 'NULL'}, '${selectedPetName}', ${selectedStars}, '${comentario}');\n` +
      (appointmentId ? `UPDATE appointments SET status = 'Concluído' WHERE id = ${appointmentId};\n` : '') +
      `COMMIT;\n-- Feedback do pet ${selectedPetName} registrado no PostgreSQL.`
    );
  };

  // Get only pets that have completed or have cute photos pre-rendered!
  const completedPets = appointments.filter(a => a.status === 'Concluído' || a.pet_photo);

  return (
    <div className="flex flex-col gap-12 pb-10">
      
      {/* Visual Attended Pet Gallery ("Como eu fiquei cheiroso!") */}
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="font-display font-black text-2xl md:text-3xl text-petblue-600">
            PAINEL "COMO EU FIQUEI CHEIROSO! 🎀"
          </h2>
          <p className="text-sm text-petneutral-500 font-medium mt-1">
            Galeria de fotos tiradas pelo Pet Shop após os banhos dos amiguinhos
          </p>
        </div>

        {completedPets.length === 0 ? (
          <div className="text-center py-10 bg-white border border-petpink-100 rounded-3xl text-petneutral-400 text-xs italic">
            Nenhuma foto de pet finalizada ainda nesta sessão. Faça agendamentos para preencher!
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {completedPets.map((p, i) => (
              <div key={i} className="bg-white border border-petpink-100 p-4 rounded-3xl flex flex-col items-center gap-3 hover:border-petblue-200 transition-all shadow-md shadow-petpink-50/10">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-[5px] border-petpink-100 overflow-hidden relative group">
                  <img src={p.pet_photo} alt={p.pet_name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
                  <span className="absolute bottom-1 right-1 bg-white text-xs p-1 rounded-full shadow border border-petblue-100">✨</span>
                </div>
                <div className="text-center">
                  <h4 className="font-display font-black text-sm text-petblue-600 leading-none">{p.pet_name} 🐾</h4>
                  <span className="text-[9px] text-petneutral-400 font-bold uppercase tracking-wider mt-1.5 inline-block">
                    {p.service_type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* History and Feedback Form Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column - History List (60%) */}
        <div className="lg:col-span-7 bg-white border border-petpink-100 rounded-[32px] p-6 shadow-xl flex flex-col gap-4">
          <h3 className="font-display font-black text-lg text-petblue-600 border-b border-petpink-100 pb-3">
            SEUS AGENDAMENTOS REGISTRADOS
          </h3>

          {appointments.length === 0 ? (
            <div className="text-center py-12 text-petneutral-400 text-xs italic">
              Nenhum serviço agendado no portal local ainda.
            </div>
          ) : (
            <div className="flex flex-col gap-3 max-h-[300px] overflow-auto pr-1">
              {appointments.map((a) => {
                const dateStr = new Date(a.data_agendada).toLocaleDateString('pt-BR');
                return (
                  <div key={a.id} className="flex flex-col sm:flex-row justify-between sm:items-center bg-petneutral-50 border border-petpink-100/50 p-4 rounded-2xl gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded bg-petblue-50 border border-petblue-100 flex items-center justify-center text-petblue-500 font-bold">
                        🐾
                      </div>
                      <div>
                        <div className="font-bold text-petneutral-800">
                          {a.pet_name} — {a.service_type} ({a.pet_size})
                        </div>
                        <span className="text-[10px] text-petneutral-400 font-semibold block mt-0.5">
                          Agendado para: {dateStr} às {a.hora_agendada}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <span className="font-black text-petpink-400">R$ {parseFloat(a.valor_total).toFixed(2)}</span>
                      
                      <span className={`inline-flex items-center gap-1 text-[9px] font-black uppercase border px-2.5 py-0.5 rounded-full ${
                        a.status === 'Concluído' 
                          ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' 
                          : 'bg-amber-500/10 text-amber-600 border-amber-500/20 animate-pulse-light'
                      }`}>
                        {a.status === 'Concluído' ? <CheckCircle className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                        <span>{a.status}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column - Feedback Form (40%) */}
        <div className="lg:col-span-5 bg-white border border-petpink-100 rounded-[32px] p-6 shadow-xl flex flex-col justify-between gap-4 h-full">
          <div>
            <h3 className="font-display font-black text-lg text-petblue-600 border-b border-petpink-100 pb-3 mb-4">
              AVALIAR SERVIÇO PÓS-BANHO
            </h3>

            <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-4">
              
              {/* Pet Name input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Nome do Pet</label>
                <input
                  type="text"
                  required
                  value={selectedPetName}
                  onChange={(e) => setSelectedPetName(e.target.value)}
                  placeholder="Ex: Toby"
                  className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-xs text-petneutral-850 px-3.5 py-3 rounded-xl outline-none"
                />
              </div>

              {/* Appointment linking (optional) */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Código Agendamento (Opcional)</label>
                <select
                  value={appointmentId}
                  onChange={(e) => {
                    setAppointmentId(e.target.value);
                    const selected = appointments.find(a => a.id === parseInt(e.target.value));
                    if (selected) setSelectedPetName(selected.pet_name);
                  }}
                  className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-xs text-petneutral-850 px-3.5 py-3 rounded-xl outline-none"
                >
                  <option value="">Não vincular a agendamento</option>
                  {appointments.filter(a => a.status === 'Pendente').map(a => (
                    <option key={a.id} value={a.id}>
                      Pedido #{a.id} — {a.pet_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Star selector */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Classificação</label>
                <div className="flex gap-2">
                  {Array.from({ length: 5 }).map((_, index) => {
                    const starVal = index + 1;
                    return (
                      <Star
                        key={index}
                        onClick={() => setSelectedStars(starVal)}
                        className={`w-7 h-7 cursor-pointer transition-all hover:scale-110 ${
                          starVal <= selectedStars ? 'text-amber-400 fill-amber-400' : 'text-petneutral-200'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Comment text area */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Comentário</label>
                <textarea
                  rows="3"
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  placeholder="Conte-nos como foi a experiência..."
                  className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-xs text-petneutral-850 p-3.5 rounded-xl outline-none resize-none"
                ></textarea>
              </div>

              {errorMsg && (
                <span className="text-[10px] text-red-500 font-bold block">{errorMsg}</span>
              )}

              {successMsg && (
                <div className="flex gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 p-3.5 rounded-xl text-xs font-semibold">
                  <Sparkles className="w-4 h-4 shrink-0 text-emerald-500 fill-emerald-500" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-petpink-400 to-petpink-500 hover:from-petpink-500 hover:to-petpink-600 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Avaliação</span>
              </button>

            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
