import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles } from 'lucide-react';

export default function Contact() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setNome('');
    setEmail('');
    setMsg('');
    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10">
      
      {/* Left Column - Contact Info (50%) */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <div>
          <h2 className="font-display font-black text-2xl md:text-3xl text-petblue-600">
            NOSSA LOCALIZAÇÃO 📍
          </h2>
          <p className="text-sm text-petneutral-500 font-medium mt-1">
            Venha nos fazer uma visita ou solicite a coleta do seu amiguinho
          </p>
        </div>

        {/* Pet Shop address and phone boxes */}
        <div className="flex flex-col gap-4">
          <div className="bg-white border border-petpink-100 p-5 rounded-3xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-petblue-50 border border-petblue-100 flex items-center justify-center text-petblue-500 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] text-petneutral-400 font-bold uppercase">Endereço Principal</div>
              <div className="text-xs font-bold text-petneutral-800">Praça da Sé, 100 - Centro Histórico, São Paulo - SP</div>
            </div>
          </div>
          <div className="bg-white border border-petpink-100 p-5 rounded-3xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-petpink-50 border border-petpink-100 flex items-center justify-center text-petpink-400 shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] text-petneutral-400 font-bold uppercase">Telefone / WhatsApp</div>
              <div className="text-xs font-bold text-petneutral-800">(11) 99999-1234</div>
            </div>
          </div>
          <div className="bg-white border border-petpink-100 p-5 rounded-3xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] text-petneutral-400 font-bold uppercase">E-mail Comercial</div>
              <div className="text-xs font-bold text-petneutral-800">contato@petamado.com.br</div>
            </div>
          </div>
          <div className="bg-white border border-petpink-100 p-5 rounded-3xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] text-petneutral-400 font-bold uppercase">Horário de Funcionamento</div>
              <div className="text-xs font-bold text-petneutral-800">Segunda a Sábado, das 08h às 18h</div>
            </div>
          </div>
        </div>

        {/* Dynamic Static Maps Visualizer (SVG) */}
        <div className="w-full h-[220px] bg-petblue-50/40 rounded-3xl border border-petpink-100 overflow-hidden relative">
          <svg className="w-full h-full" viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
            <rect width="500" height="220" fill="#f0f7ff" />
            
            {/* Grid street layout mapping */}
            <g stroke="#fff" strokeWidth="3">
              <line x1="-50" y1="50" x2="600" y2="50" />
              <line x1="-50" y1="140" x2="600" y2="140" />
              <line x1="100" y1="-50" x2="100" y2="300" />
              <line x1="280" y1="-50" x2="280" y2="300" />
              <line x1="420" y1="-50" x2="420" y2="300" />
            </g>
            
            {/* River layout */}
            <path d="M -50,190 Q 250,210 550,180" fill="none" stroke="#bae0fd" strokeWidth="16" />
            
            {/* Green parks */}
            <rect x="310" y="20" width="80" height="90" rx="10" fill="#f0fdf4" opacity="0.8" stroke="#dcfce7" />
            
            {/* Center Pet Shop Marker */}
            <g transform="translate(280, 140)">
              <circle cx="0" cy="0" r="28" fill="rgba(14,165,233,0.15)" stroke="var(--petblue-500, #0ea5e9)" strokeWidth="2" className="pulsing-border" />
              <circle cx="0" cy="0" r="10" fill="var(--petblue-500, #0ea5e9)" />
              <circle cx="0" cy="0" r="4" fill="#fff" />
              <text x="0" y="-14" textAnchor="middle" fontSize="18">🏠🐾</text>
            </g>
          </svg>
          <div className="absolute bottom-2 left-3 bg-white/70 backdrop-blur-sm border border-petpink-100 rounded px-2 py-0.5 text-[8px] text-petneutral-400 font-mono uppercase tracking-wider">
            PetShop Base: Praça da Sé
          </div>
        </div>
      </div>

      {/* Right Column - Email Form (50%) */}
      <div className="lg:col-span-6 bg-white border border-petpink-100 rounded-[32px] p-6 shadow-xl flex flex-col justify-between gap-4 h-full">
        <div>
          <h3 className="font-display font-black text-lg text-petblue-600 border-b border-petpink-100 pb-3 mb-4">
            ENVIE UMA MENSAGEM
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Seu Nome</label>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex: Gabriel Souza"
                className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-xs text-petneutral-800 px-3.5 py-3 rounded-xl outline-none transition-all"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">E-mail de Contato</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seuemail@provedor.com"
                className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-xs text-petneutral-800 px-3.5 py-3 rounded-xl outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Mensagem</label>
              <textarea
                rows="4"
                required
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Tire suas dúvidas conosco..."
                className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-xs text-petneutral-850 p-3.5 rounded-xl outline-none resize-none transition-all"
              ></textarea>
            </div>

            {success && (
              <div className="flex gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 p-3.5 rounded-xl text-xs font-semibold">
                <Sparkles className="w-4 h-4 shrink-0 text-emerald-500 fill-emerald-500" />
                <span>Mensagem enviada com sucesso! Responderemos em até 2 horas.</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-petblue-500 to-petblue-600 hover:from-petblue-600 hover:to-petblue-700 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Enviar Mensagem</span>
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}
