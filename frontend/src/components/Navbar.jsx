import React from 'react';
import { Heart, Calendar, Calculator, Sparkles, User, MessageCircle, MapPin, Database } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, showDb, setShowDb, appointmentsCount }) {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-petpink-100 h-20 flex items-center px-6">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
        
        {/* Playful Brand Logo */}
        <div 
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => setActivePage('home')}
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-petblue-400 to-petpink-400 flex items-center justify-center shadow-lg shadow-petpink-100 group-hover:scale-105 transition-all">
            <Heart className="w-6 h-6 text-white fill-white stroke-[2.5]" />
          </div>
          <div>
            <div className="font-display font-black text-2xl tracking-tight leading-none text-petblue-600">
              PET<span className="text-petpink-400">AMADO</span>
            </div>
            <div className="text-[10px] text-petneutral-500 font-bold tracking-widest uppercase mt-0.5">
              Spa & Leva e Traz 🐾
            </div>
          </div>
        </div>

        {/* Dynamic Pages Menu links */}
        <div className="hidden lg:flex items-center gap-1.5">
          <button
            onClick={() => setActivePage('home')}
            className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${
              activePage === 'home' 
                ? 'text-petblue-600 bg-petblue-50' 
                : 'text-petneutral-500 hover:text-petblue-500 hover:bg-petneutral-100/50'
            }`}
          >
            Serviços
          </button>
          <button
            onClick={() => setActivePage('booking')}
            className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${
              activePage === 'booking' 
                ? 'text-petblue-600 bg-petblue-50' 
                : 'text-petneutral-500 hover:text-petblue-500 hover:bg-petneutral-100/50'
            }`}
          >
            Agendar Banho
          </button>
          <button
            onClick={() => setActivePage('calculator')}
            className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${
              activePage === 'calculator' 
                ? 'text-petblue-600 bg-petblue-50' 
                : 'text-petneutral-500 hover:text-petblue-500 hover:bg-petneutral-100/50'
            }`}
          >
            Calculadora Km
          </button>
          <button
            onClick={() => setActivePage('client')}
            className={`px-4 py-2 text-sm font-bold rounded-xl transition-all relative ${
              activePage === 'client' 
                ? 'text-petblue-600 bg-petblue-50' 
                : 'text-petneutral-500 hover:text-petblue-500 hover:bg-petneutral-100/50'
            }`}
          >
            Área do Cliente
            {appointmentsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-petpink-400 text-white text-[9px] font-black flex items-center justify-center animate-bounce">
                {appointmentsCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActivePage('contact')}
            className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${
              activePage === 'contact' 
                ? 'text-petblue-600 bg-petblue-50' 
                : 'text-petneutral-500 hover:text-petblue-500 hover:bg-petneutral-100/50'
            }`}
          >
            Localização
          </button>
        </div>

        {/* Database switch and CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowDb(!showDb)}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-full border transition-all ${
              showDb 
                ? 'bg-petpink-50 border-petpink-300 text-petpink-600 shadow-md shadow-petpink-50' 
                : 'bg-petneutral-50 border-petneutral-200 text-petneutral-500 hover:border-petneutral-300'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>SQL Database</span>
          </button>

          <button
            onClick={() => setActivePage('booking')}
            className="flex items-center gap-1.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-petblue-500 to-petblue-600 hover:from-petblue-600 hover:to-petblue-700 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-petblue-100 transition-all hover:-translate-y-0.5"
          >
            <Calendar className="w-4 h-4 stroke-[2.5]" />
            <span>Agendar Coleta</span>
          </button>
        </div>

      </div>
    </nav>
  );
}
