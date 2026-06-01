import React from 'react';
import { Sparkles, Calendar, Heart, Shield, Star, Smile } from 'lucide-react';

export default function Home({ setActivePage, feedbacks }) {
  
  const services = [
    { title: '🧼 Banho Relaxante', price: 'R$ 49,00', desc: 'Higienização profunda com shampoos premium neutros, corte de unhas e limpeza auricular.', icon: 'bg-blue-50 text-blue-500' },
    { title: '✂️ Tosa Higiênica', price: 'R$ 69,00', desc: 'Aparação cuidadosa das patinhas, região íntima e contornos corporais para o bem-estar do pet.', icon: 'bg-pink-50 text-pink-500' },
    { title: '🎀 Banho + Tosa Estética', price: 'R$ 99,00', desc: 'Banho completo + tosa estilizada da raça à tesoura ou máquina + gravata/laço perfumado.', icon: 'bg-emerald-50 text-emerald-500' },
    { title: '👑 SPA Completo (Leva e Traz)', price: 'R$ 149,00', desc: 'Tudo incluso: Banho + Tosa + Hidratação de Pelos + Escovação de Dentes + Coleta e Entrega.', icon: 'bg-amber-50 text-amber-500' }
  ];

  const gallery = [
    { name: 'Toby', breed: 'Golden Retriver', photo: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=300&auto=format&fit=crop', color: 'border-petblue-300' },
    { name: 'Luna', breed: 'Persa', photo: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=300&auto=format&fit=crop', color: 'border-petpink-300' },
    { name: 'Thor', breed: 'Pug', photo: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=300&auto=format&fit=crop', color: 'border-emerald-300' },
    { name: 'Mel', breed: 'Spitz Alemão', photo: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=300&auto=format&fit=crop', color: 'border-amber-300' }
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-petblue-100/50 via-white to-petpink-100/30 rounded-[32px] border border-petpink-100/50 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 mt-4 shadow-xl shadow-petpink-100/10">
        
        <div className="flex-1 flex flex-col gap-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-petpink-100 border border-petpink-200 text-petpink-500 text-xs font-bold uppercase tracking-wider self-start">
            <Sparkles className="w-3.5 h-3.5 fill-petpink-500" />
            <span>Coleta e Entrega em domicílio</span>
          </div>

          <h1 className="font-display font-black text-4xl md:text-6xl text-petblue-700 leading-none tracking-tight">
            SEU AMIGUINHO <br/>
            CUIDADO COM <span className="text-petpink-400">AMOR</span>
          </h1>

          <p className="text-petneutral-500 text-sm md:text-base max-w-xl font-medium leading-relaxed">
            Serviço profissional de Banho e Tosa com motoristas dedicados. 
            Buscamos seu pet em sua residência, cuidamos dele no nosso SPA e entregamos cheirosinho de volta!
          </p>

          <div className="flex flex-wrap gap-4 mt-2">
            <button 
              onClick={() => setActivePage('booking')}
              className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-petblue-500 to-petblue-600 hover:from-petblue-600 hover:to-petblue-700 text-white font-black text-sm rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-petblue-100"
            >
              <Calendar className="w-4 h-4 stroke-[2.5]" />
              <span>Agendar Banho e Tosa</span>
            </button>
            
            <button 
              onClick={() => setActivePage('calculator')}
              className="px-6 py-4 bg-white hover:bg-petneutral-50 border border-petpink-200 hover:border-petpink-300 text-petneutral-600 font-bold text-sm rounded-2xl transition-all shadow-md shadow-petneutral-100"
            >
              Calcular Frete Km
            </button>
          </div>
        </div>

        {/* Hero Circular Pet Showcase Frame */}
        <div className="flex-1 flex items-center justify-center relative">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-[10px] border-white shadow-2xl relative overflow-hidden bg-petpink-100 pulsing-border">
            <img 
              src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=400&auto=format&fit=crop" 
              alt="Cute dog" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -top-4 -left-4 w-14 h-14 bg-white shadow-lg border border-petpink-100 rounded-full flex items-center justify-center text-2xl animate-bounce">
            🧼
          </div>
          <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-white shadow-lg border border-petblue-100 rounded-full flex items-center justify-center text-2xl animate-pulse">
            🎀
          </div>
        </div>

      </div>

      {/* Corporate Features Checkboxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-petpink-100 p-6 rounded-3xl flex items-start gap-4 shadow-md shadow-petpink-50/20">
          <div className="w-12 h-12 rounded-2xl bg-petblue-50 border border-petblue-100 flex items-center justify-center text-petblue-500 shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-black text-base text-petblue-600 mb-1">Garantia de Segurança</h3>
            <p className="text-xs text-petneutral-500 leading-relaxed font-medium">
              Transporte climatizado seguro com cintos adaptados e caixas esterilizadas para cães e gatos.
            </p>
          </div>
        </div>
        <div className="bg-white border border-petpink-100 p-6 rounded-3xl flex items-start gap-4 shadow-md shadow-petpink-50/20">
          <div className="w-12 h-12 rounded-2xl bg-petpink-50 border border-petpink-100 flex items-center justify-center text-petpink-400 shrink-0">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-black text-base text-petpink-500 mb-1">Produtos Premium</h3>
            <p className="text-xs text-petneutral-500 leading-relaxed font-medium">
              Shampoos dermatológicos hipoalergênicos e secadores silenciosos para proteger a audição.
            </p>
          </div>
        </div>
        <div className="bg-white border border-petpink-100 p-6 rounded-3xl flex items-start gap-4 shadow-md shadow-petpink-50/20">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 shrink-0">
            <Smile className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-black text-base text-emerald-600 mb-1">Equipe Especializada</h3>
            <p className="text-xs text-petneutral-500 leading-relaxed font-medium">
              Groomers certificados e experientes no manejo calmo e afetivo de animais de todos os portes.
            </p>
          </div>
        </div>
      </div>

      {/* Spa Services List */}
      <div className="flex flex-col gap-8">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="font-display font-black text-2xl md:text-3xl text-petblue-600">Serviços e Valores de Tabela</h2>
          <p className="text-sm text-petneutral-500 font-medium mt-1">Cuidado sob medida com preços transparentes e fáceis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div key={i} className="bg-white border border-petpink-100 p-6 rounded-3xl flex justify-between items-start hover:border-petblue-200 hover:shadow-lg transition-all">
              <div className="flex flex-col gap-2 max-w-sm">
                <h3 className="font-display font-black text-lg text-petblue-600">{s.title}</h3>
                <p className="text-xs text-petneutral-400 leading-relaxed font-medium">{s.desc}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs text-petneutral-400 font-bold uppercase tracking-wider">A partir de</div>
                <div className="text-xl font-black text-petpink-400">{s.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Attended Pets Circular frame visual galleries */}
      <div className="flex flex-col gap-8">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="font-display font-black text-2xl md:text-3xl text-petblue-600">Amiguinhos da Semana</h2>
          <p className="text-sm text-petneutral-500 font-medium mt-1">Confira alguns dos pets cheirosos pós-banho</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {gallery.map((g, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className={`w-32 h-32 md:w-36 md:h-36 rounded-full border-[6px] ${g.color} shadow-lg overflow-hidden`}>
                <img src={g.photo} alt={g.name} className="w-full h-full object-cover" />
              </div>
              <div className="text-center">
                <h4 className="font-display font-black text-sm text-petblue-600 leading-none">{g.name} 🐾</h4>
                <span className="text-[10px] text-petneutral-400 font-bold uppercase mt-1 inline-block">{g.breed}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Reviews from Feedbacks Table */}
      <div className="flex flex-col gap-8">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="font-display font-black text-2xl md:text-3xl text-petblue-600">O que os Pais de Pets dizem</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {feedbacks.slice(0, 3).map((f, i) => (
            <div key={i} className="bg-white border border-petpink-100 p-6 rounded-3xl flex flex-col gap-4 shadow-md shadow-petpink-50/10">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star 
                    key={starIndex} 
                    className={`w-4 h-4 ${
                      starIndex < f.estrelas ? 'text-amber-400 fill-amber-400' : 'text-petneutral-200'
                    }`} 
                  />
                ))}
              </div>
              <p className="text-xs text-petneutral-500 leading-relaxed font-medium italic">
                "{f.comentario}"
              </p>
              <div className="border-t border-petpink-100 pt-3 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-petpink-50 border border-petpink-100 flex items-center justify-center text-xs">
                  🐾
                </div>
                <div>
                  <div className="text-xs font-bold text-petblue-600">Pai do {f.pet_name}</div>
                  <span className="text-[9px] text-petneutral-400 font-bold uppercase">Cliente Verificado</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
