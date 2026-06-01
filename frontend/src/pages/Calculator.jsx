import React, { useState } from 'react';
import { Sparkles, Calculator, MapPin, Loader2, ArrowRight, Truck } from 'lucide-react';
import RouteMap from '../components/RouteMap';

export default function CalculatorPage({ addSqlLog }) {
  const [address, setAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Calculated route state
  const [routeData, setRouteData] = useState(null);

  // Simulated coordinate hash geocoder
  const getCoordinates = (addr) => {
    const lower = addr.toLowerCase().trim();
    
    // Fixed spots
    const spots = {
      'paulista': { lat: -23.5614, lng: -46.6558, name: 'Bela Vista, São Paulo - SP' },
      'faria lima': { lat: -23.5786, lng: -46.6896, name: 'Itaim Bibi, São Paulo - SP' },
      'guarulhos': { lat: -23.4356, lng: -46.4731, name: 'Cumbica, Guarulhos - SP' },
      'santo andré': { lat: -23.6574, lng: -46.5317, name: 'Centro, Santo André - SP' },
      'santos': { lat: -23.9608, lng: -46.3339, name: 'Gonzaga, Santos - SP' },
      'campinas': { lat: -22.9056, lng: -47.0608, name: 'Centro, Campinas - SP' }
    };

    for (const [key, val] of Object.entries(spots)) {
      if (lower.includes(key)) return val;
    }

    // Hash fallback
    let hash = 0;
    for (let i = 0; i < lower.length; i++) {
      hash = lower.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const seedLat = Math.abs((hash * 23456) % 1000) / 1000;
    const seedLng = Math.abs((hash * 78901) % 1000) / 1000;
    
    const lat = -23.50 - seedLat * 0.20;
    const lng = -46.50 - seedLng * 0.30;
    
    return { lat, lng, name: addr };
  };

  const handleCalculateRoute = async (e) => {
    e.preventDefault();
    if (!address.trim()) return;

    setIsLoading(true);
    setRouteData(null);
    addSqlLog(`-- MAPS MATRIX: Calculando distância viária até '${address}'...`);

    // Simulated Pet Shop base coordinates (Centro de São Paulo, Praça da Sé)
    const baseCoord = { lat: -23.5505, lng: -46.6333, name: 'Pet Amado SPA, Sé, São Paulo - SP' };
    
    setTimeout(() => {
      const destCoord = getCoordinates(address);
      
      // Compute Haversine straight line distance
      const R = 6371;
      const dLat = (destCoord.lat - baseCoord.lat) * Math.PI / 180;
      const dLng = (destCoord.lng - baseCoord.lng) * Math.PI / 180;
      const a = Math.sin(dLat/2)**2 + Math.cos(baseCoord.lat * Math.PI/180) * Math.cos(destCoord.lat * Math.PI/180) * Math.sin(dLng/2)**2;
      const straight = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      
      // Road multipliers
      const coordSum = Math.abs(baseCoord.lat + baseCoord.lng + destCoord.lat + destCoord.lng);
      const roadMultiplier = 1.25 + (coordSum % 0.15);
      
      const distance = +(straight * roadMultiplier).toFixed(1);
      
      // Speed multiplier
      const mins = Math.max(8, Math.round(distance * 2.2));
      const durationStr = mins > 59 ? `${Math.floor(mins / 60)}h ${mins % 60}min` : `${mins} min`;
      
      // Logistics Pick up fee: R$ 4,50 per km
      const fee = +(distance * 4.50).toFixed(2);

      setRouteData({
        orig: baseCoord,
        dest: destCoord,
        km: distance,
        duration: durationStr,
        fee: fee
      });

      setIsLoading(false);

      addSqlLog(
        `-- MAPS MATRIX SUCCESS:\n` +
        `- Origem: ${baseCoord.name}\n` +
        `- Destino: ${destCoord.name}\n` +
        `- Rota Viária: ${distance} km | Duração: ${durationStr}\n` +
        `- Taxa de Deslocamento B2B (R$ 4,50/km): R$ ${fee.toFixed(2)}`
      );
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-8 pb-10">
      
      {/* Header Panel */}
      <div className="bg-white border border-petpink-100 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display font-black text-2xl md:text-3xl text-petblue-600 leading-none">
            CALCULADORA DE LEVA E TRAZ 🚐
          </h2>
          <p className="text-sm text-petneutral-500 mt-1 font-bold">
            Digite seu endereço e veja a taxa de deslocamento e tempo de rota estimulados
          </p>
        </div>
        
        <div className="flex items-center gap-3 bg-petblue-50/50 border border-petblue-100 p-4 rounded-2xl shrink-0">
          <Truck className="w-8 h-8 text-petblue-500" />
          <div>
            <div className="text-[10px] text-petneutral-500 font-bold uppercase tracking-wider">Tarifa Logística</div>
            <div className="text-lg font-black text-petpink-400">R$ 4,50 / km Rodado</div>
          </div>
        </div>
      </div>

      {/* Split Layout Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[400px]">
        
        {/* Left Column Input Panel (40%) */}
        <div className="lg:col-span-5 bg-white border border-petpink-100 rounded-3xl p-6 shadow-xl flex flex-col justify-between gap-6 h-full">
          <div>
            <h3 className="font-display font-black text-lg text-petblue-600 border-b border-petpink-100 pb-3 mb-4">
              DADOS DO CÁLCULO
            </h3>
            
            <form onSubmit={handleCalculateRoute} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Endereço do Cliente</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-petpink-400" />
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Ex: Avenida Paulista, São Paulo - SP"
                    className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-sm text-petneutral-800 pl-10 pr-10 py-3.5 rounded-2xl outline-none transition-all"
                  />
                  {isLoading && (
                    <Loader2 className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-petblue-500 animate-spin" />
                  )}
                </div>
                <span className="text-[10px] text-petneutral-400 mt-1">
                  Dicas Teste: <span className="underline cursor-pointer text-petblue-500" onClick={() => { setAddress('Avenida Paulista, São Paulo - SP'); }}>Paulista (Sampa)</span>, <span className="underline cursor-pointer text-petpink-400" onClick={() => { setAddress('Gonzaga, Santos - SP'); }}>Gonzaga (Baixada)</span> ou <span className="underline cursor-pointer text-emerald-500" onClick={() => { setAddress('Centro, Santo André - SP'); }}>Santo André (ABC)</span>
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-petblue-500 to-petblue-600 hover:from-petblue-600 hover:to-petblue-700 text-white text-xs font-black uppercase tracking-wider rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-petblue-100 flex items-center justify-center gap-2"
              >
                <span>Calcular Rota de Viagem</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </form>
          </div>

          {/* Pricing calculations breakdown */}
          {routeData ? (
            <div className="bg-petneutral-50 border border-petpink-100 rounded-2xl p-4 flex flex-col gap-2.5 text-xs animate-fadeIn">
              <div className="flex justify-between text-petneutral-500">
                <span>Distância Total (Viária):</span>
                <span className="font-bold text-petneutral-800">{routeData.km} km</span>
              </div>
              <div className="flex justify-between text-petneutral-500">
                <span>Tempo de Viagem Estimado:</span>
                <span className="font-bold text-petblue-500">{routeData.duration}</span>
              </div>
              <div className="flex justify-between text-sm font-black border-t border-petneutral-200 pt-2.5 mt-0.5 text-petneutral-800">
                <span>Taxa de Leva e Traz:</span>
                <span className="text-lg text-petpink-400">R$ {routeData.fee.toFixed(2)}</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 text-petneutral-400 text-xs italic border border-dashed border-petpink-100 rounded-2xl">
              Aguardando endereço para calcular taxas e tempos logísticos...
            </div>
          )}
        </div>

        {/* Right Column Interactive Map (60% split layout) */}
        <div className="lg:col-span-7 h-[420px] lg:h-auto">
          {routeData ? (
            <RouteMap 
              orig={routeData.orig} 
              dest={routeData.dest} 
              distanceKm={routeData.km} 
              activeModality="🚐"
            />
          ) : (
            <div className="w-full h-full min-h-[300px] bg-petneutral-100 border border-dashed border-petneutral-200 rounded-3xl flex flex-col items-center justify-center gap-4 text-petneutral-400 text-sm">
              <span className="text-5xl">🗺️</span>
              <span>O mapa com a animação da rota será desenhado aqui após o cálculo.</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
