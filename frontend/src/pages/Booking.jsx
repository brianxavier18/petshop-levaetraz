import React, { useState } from 'react';
import { Sparkles, Calendar, Heart, Shield, MessageCircle, MapPin, Loader2, Star, CheckCircle } from 'lucide-react';

export default function Booking({ onAddAppointment, addSqlLog }) {
  
  const [ownerName, setOwnerName] = useState('');
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState('Cão');
  const [petSize, setPetSize] = useState('Pequeno');
  const [serviceType, setServiceType] = useState('Banho');
  const [levaETraz, setLevaETraz] = useState(true);
  
  // ViaCEP address states
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState('');
  const [numero, setNumero] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [cepError, setCepError] = useState('');

  // Date and Time
  const [dataAgendada, setDataAgendada] = useState('');
  const [horaAgendada, setHoraAgendada] = useState('');

  // Success State
  const [successData, setSuccessData] = useState(null);

  const getServiceBasePrice = (service) => {
    switch (service) {
      case 'Tosa Higiênica': return 69.00;
      case 'Banho + Tosa Estética': return 99.00;
      case 'SPA Completo (Leva e Traz)': return 149.00;
      default: return 49.00; // Banho
    }
  };

  const getPorteMultiplier = (size) => {
    switch (size) {
      case 'Grande': return 1.40; // 40% surcharge
      case 'Médio': return 1.20; // 20% surcharge
      default: return 1.00;
    }
  };

  const calculateTotal = () => {
    const base = getServiceBasePrice(serviceType);
    const multiplier = getPorteMultiplier(petSize);
    
    let subtotal = base * multiplier;
    
    // Pick up simulated logistics surcharge (flat rate for booking, maps does km rate)
    let pickFee = 0;
    if (levaETraz) {
      pickFee = 15.00; // Standard flat pick up rate
    }

    return {
      subtotal: subtotal,
      pickFee: pickFee,
      total: subtotal + pickFee
    };
  };

  const handleCepChange = async (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length > 8) return;
    
    setCep(value);
    setCepError('');

    if (value.length === 8) {
      setIsLoadingCep(true);
      addSqlLog(`-- VIACEP: Pesquisando CEP ${value}...`);
      
      try {
        const res = await fetch(`https://viacep.com.br/ws/${value}/json/`);
        const data = await res.json();
        
        if (data.erro) {
          setCepError('❌ CEP não encontrado.');
          addSqlLog(`-- ALERTA VIACEP: CEP ${value} não localizado.`);
        } else {
          setEndereco(data.logradouro || '');
          setBairro(data.bairro || '');
          setCidade(data.localidade || '');
          setEstado(data.uf || '');
          addSqlLog(`-- VIACEP: CEP localizado. Logradouro: ${data.logradouro}, ${data.localidade} - ${data.uf}.`);
        }
      } catch (err) {
        setCepError('⚠️ Falha ao consultar ViaCEP.');
      } finally {
        setIsLoadingCep(false);
      }
    }
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    
    const costs = calculateTotal();
    const fullAddr = `${endereco}, ${numero} - ${bairro}, ${cidade} - ${estado}`;

    // Stable distance geocoding simulation
    let distanceKm = 0;
    let pickFee = costs.pickFee;
    
    if (levaETraz) {
      // Hashed distance between 3 and 15 km based on CEP characters
      let seed = 0;
      for (let i = 0; i < cep.length; i++) {
        seed += cep.charCodeAt(i);
      }
      distanceKm = +((seed % 12) + 3.4).toFixed(1);
      pickFee = +(distanceKm * 4.50).toFixed(2); // R$ 4,50 per km
    }

    const valorTotalFinal = costs.subtotal + pickFee;

    const appointment = {
      owner_name: ownerName,
      pet_name: petName,
      pet_type: petType,
      pet_size: petSize,
      service_type: serviceType,
      leva_e_traz: levaETraz,
      cep: cep,
      endereco: fullAddr,
      data_agendada: dataAgendada,
      hora_agendada: horaAgendada,
      distancia_km: distanceKm,
      taxa_deslocamento: pickFee,
      valor_total: valorTotalFinal
    };

    onAddAppointment(appointment);

    // Create WhatsApp prefilled message
    const levaTrazText = levaETraz 
      ? `🚐 *Leva e Traz:* Sim (Coleta em: ${fullAddr} | Taxa: R$ ${pickFee.toFixed(2)})` 
      : `🚪 *Leva e Traz:* Não (Dono levará o pet)`;

    const msg = encodeURIComponent(
      `🐾 *Novo Agendamento — Pet Amado* 🐾\n\n` +
      `👤 *Dono:* ${ownerName}\n` +
      `🐶 *Pet:* ${petName} (${petType} | Porte ${petSize})\n` +
      `🧼 *Serviço:* ${serviceType}\n` +
      `📅 *Data/Hora:* ${new Date(dataAgendada).toLocaleDateString('pt-BR')} às ${horaAgendada}\n\n` +
      `${levaTrazText}\n\n` +
      `💰 *Valor Total:* R$ ${valorTotalFinal.toFixed(2)}\n\n` +
      `Por favor, confirme meu agendamento! ❤️`
    );

    const waLink = `https://wa.me/5511999991234?text=${msg}`;

    setSuccessData({
      code: `PET-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      total: valorTotalFinal,
      waLink: waLink
    });

    addSqlLog(
      `-- TRANSACTION BEGIN:\nINSERT INTO appointments (owner_name, pet_name, pet_type, pet_size, service_type, leva_e_traz, cep, endereco, data_agendada, hora_agendada, distancia_km, taxa_deslocamento, valor_total) \nVALUES ('${ownerName}', '${petName}', '${petType}', '${petSize}', '${serviceType}', ${levaETraz}, '${cep}', '${fullAddr}', '${dataAgendada}', '${horaAgendada}', ${distanceKm}, ${pickFee}, ${valorTotalFinal});\nCOMMIT;\n-- Agendamento faturado no PostgreSQL.`
    );
  };

  const costs = calculateTotal();

  if (successData) {
    return (
      <div className="max-w-md w-full mx-auto bg-white border border-petpink-100 rounded-[32px] p-8 shadow-xl text-center flex flex-col items-center gap-6 mt-8 animate-pageFadeIn">
        <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500">
          <CheckCircle className="w-10 h-10" />
        </div>
        
        <div>
          <h2 className="font-display font-black text-2xl text-petblue-600 leading-none">AGENDADO COM SUCESSO!</h2>
          <p className="text-xs text-petneutral-400 mt-1 font-bold">Solicitação de Spa registrada no banco de dados.</p>
        </div>

        <div className="w-full bg-petneutral-50 border border-petpink-100 rounded-2xl p-4 flex flex-col gap-2">
          <div className="flex justify-between text-[11px] text-petneutral-400">
            <span>Protocolo Local:</span>
            <span className="font-bold text-petneutral-700">{successData.code}</span>
          </div>
          <div className="flex justify-between text-[11px] text-petneutral-400">
            <span>Pet Agendado:</span>
            <span className="font-bold text-petblue-500">{petName} 🐾</span>
          </div>
          <div className="flex justify-between text-[11px] text-petneutral-400">
            <span>Valor Total:</span>
            <span className="font-bold text-petpink-400">R$ {successData.total.toFixed(2)}</span>
          </div>
        </div>

        <p className="text-xs text-petneutral-500 leading-relaxed font-medium">
          Clique no botão abaixo para nos enviar os dados diretamente via **WhatsApp** e confirmar seu horário.
        </p>

        <div className="flex flex-col gap-3 w-full">
          <a
            href={successData.waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5 fill-white stroke-[2.5]" />
            <span>Enviar no WhatsApp</span>
          </a>
          
          <button
            onClick={() => {
              setSuccessData(null);
              setOwnerName('');
              setPetName('');
              setCep('');
              setEndereco('');
              setBairro('');
              setCidade('');
              setEstado('');
              setNumero('');
              setDataAgendada('');
              setHoraAgendada('');
            }}
            className="w-full py-3 bg-petneutral-100 hover:bg-petneutral-200 text-petneutral-600 text-xs font-bold uppercase tracking-wider rounded-2xl transition-colors"
          >
            Agendar Outro Pet
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl w-full mx-auto bg-white border border-petpink-100 rounded-[32px] p-8 shadow-xl relative mt-4">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-petpink-100 to-transparent opacity-40 rounded-tr-[32px] pointer-events-none"></div>

      <h2 className="font-display font-black text-2xl text-petblue-600 mb-1 leading-none">
        MARCAR BANHO E TOSA 🧼
      </h2>
      <p className="text-xs text-petneutral-400 font-bold mb-6 uppercase tracking-wider">
        Spa de carinho com faturamento e leva e traz incluso
      </p>

      <form onSubmit={handleBookingSubmit} className="flex flex-col gap-5">
        
        {/* Owner and Pet names Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Seu Nome (Dono)</label>
            <input
              type="text"
              required
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="Ex: Amanda Rocha"
              className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-sm text-petneutral-800 px-4 py-3 rounded-2xl outline-none transition-all"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Nome do Pet</label>
            <input
              type="text"
              required
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Ex: Luna 🐾"
              className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-sm text-petneutral-800 px-4 py-3 rounded-2xl outline-none transition-all"
            />
          </div>
        </div>

        {/* Pet size and Service type Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Espécie do Animal</label>
            <select
              value={petType}
              onChange={(e) => setPetType(e.target.value)}
              className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-sm text-petneutral-850 px-3 py-3 rounded-2xl outline-none"
            >
              <option>Cão</option>
              <option>Gato</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Porte do Pet</label>
            <select
              value={petSize}
              onChange={(e) => setPetSize(e.target.value)}
              className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-sm text-petneutral-850 px-3 py-3 rounded-2xl outline-none"
            >
              <option value="Pequeno">Pequeno (Até 10kg)</option>
              <option value="Médio">Médio (10 a 25kg)</option>
              <option value="Grande">Grande (Acima de 25kg)</option>
            </select>
          </div>
        </div>

        {/* Service Type Selection */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Serviço de SPA Desejado</label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-sm text-petneutral-850 px-3 py-3 rounded-2xl outline-none"
          >
            <option value="Banho">🧼 Banho Relaxante (R$ 49,00)</option>
            <option value="Tosa Higiênica">✂️ Tosa Higiênica (R$ 69,00)</option>
            <option value="Banho + Tosa Estética">🎀 Banho + Tosa Estética (R$ 99,00)</option>
            <option value="SPA Completo (Leva e Traz)">👑 SPA Completo (Leva e Traz incluso) (R$ 149,00)</option>
          </select>
        </div>

        {/* Leva e Traz Checkbox */}
        <div className="flex items-center gap-3 bg-petblue-50/50 border border-petblue-100 p-4 rounded-2xl">
          <input
            type="checkbox"
            id="chk-leva"
            checked={levaETraz || serviceType.includes('SPA Completo')}
            disabled={serviceType.includes('SPA Completo')}
            onChange={(e) => setLevaETraz(e.target.checked)}
            className="w-5 h-5 accent-petblue-500 rounded border-petneutral-300"
          />
          <label htmlFor="chk-leva" className="text-xs font-bold text-petblue-600 cursor-pointer">
            Solicitar serviço de Coleta e Entrega (Leva e Traz) + R$ 15,00 fixo
          </label>
        </div>

        {/* Dynamic CEP Address inputs (ViaCEP lookup) */}
        {(levaETraz || serviceType.includes('SPA Completo')) && (
          <div className="bg-petpink-50/20 border border-petpink-100/50 p-5 rounded-2xl flex flex-col gap-4 animate-fadeIn">
            <div className="flex flex-col gap-1.5 relative">
              <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">CEP da Coleta</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-petpink-400" />
                <input
                  type="text"
                  required
                  value={cep}
                  onChange={handleCepChange}
                  placeholder="00000-000"
                  className="w-full bg-white border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-sm text-petneutral-800 pl-10 pr-10 py-3 rounded-2xl outline-none transition-all"
                />
                {isLoadingCnpj && (
                  <Loader2 className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-petpink-400 animate-spin" />
                )}
              </div>
              <span className="text-[10px] text-petneutral-400 mt-1">
                Dica Teste: <span className="underline cursor-pointer text-petblue-500" onClick={() => handleCepChange({ target: { value: '01311-200' } })}>01311-200 (Paulista)</span> ou <span className="underline cursor-pointer text-petpink-400" onClick={() => handleCepChange({ target: { value: '09030-000' } })}>09030-000 (Santo André)</span>
              </span>
            </div>

            {cepError && (
              <span className="text-[10px] text-red-500 font-bold block">{cepError}</span>
            )}

            {endereco && (
              <div className="grid grid-cols-12 gap-3 animate-fadeIn">
                <div className="col-span-8 flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-petneutral-500">Rua / Av.</label>
                  <input
                    type="text"
                    required
                    value={endereco}
                    onChange={(e) => setEndereco(e.target.value)}
                    className="w-full bg-white border border-petneutral-200 text-xs px-3 py-2.5 rounded-lg outline-none"
                  />
                </div>
                <div className="col-span-4 flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-petneutral-500">Número</label>
                  <input
                    type="text"
                    required
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    placeholder="123"
                    className="w-full bg-white border border-petneutral-200 text-xs px-3 py-2.5 rounded-lg outline-none focus:border-petblue-400"
                  />
                </div>
              </div>
            )}
            
            {bairro && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fadeIn">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-petneutral-500">Bairro</label>
                  <input type="text" required value={bairro} onChange={(e) => setBairro(e.target.value)} className="w-full bg-white border border-petneutral-200 text-xs px-3 py-2.5 rounded-lg" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-petneutral-500">Cidade</label>
                  <input type="text" required value={cidade} onChange={(e) => setCidade(e.target.value)} className="w-full bg-white border border-petneutral-200 text-xs px-3 py-2.5 rounded-lg" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-petneutral-500">UF</label>
                  <input type="text" required value={estado} onChange={(e) => setEstado(e.target.value)} className="w-full bg-white border border-petneutral-200 text-xs px-3 py-2.5 rounded-lg" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Date and Time Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Data do Banho</label>
            <input
              type="date"
              required
              value={dataAgendada}
              onChange={(e) => setDataAgendada(e.target.value)}
              className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-sm text-petneutral-800 px-4 py-3 rounded-2xl outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-petneutral-500 uppercase tracking-wider">Horário Desejado</label>
            <input
              type="time"
              required
              value={horaAgendada}
              onChange={(e) => setHoraAgendada(e.target.value)}
              className="w-full bg-petneutral-50 border border-petneutral-200 hover:border-petpink-200 focus:border-petblue-400 text-sm text-petneutral-800 px-4 py-3 rounded-2xl outline-none"
            />
          </div>
        </div>

        {/* Pricing Summary Breakdown */}
        <div className="bg-petneutral-50 border border-petneutral-200 rounded-2xl p-4 flex flex-col gap-2 text-xs">
          <div className="flex justify-between text-petneutral-500">
            <span>Valor Base do Serviço:</span>
            <span>R$ {getServiceBasePrice(serviceType).toFixed(2)}</span>
          </div>
          {petSize !== 'Pequeno' && (
            <div className="flex justify-between text-petpink-400 font-semibold">
              <span>Taxa Porte {petSize} (x{getPorteMultiplier(petSize).toFixed(1)}):</span>
              <span>+R$ {(getServiceBasePrice(serviceType) * (getPorteMultiplier(petSize) - 1)).toFixed(2)}</span>
            </div>
          )}
          {(levaETraz || serviceType.includes('SPA Completo')) && (
            <div className="flex justify-between text-petblue-500 font-semibold">
              <span>Taxa Mínima Leva e Traz:</span>
              <span>+R$ {costs.pickFee.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-black border-t border-petneutral-200 pt-2.5 mt-0.5 text-petneutral-800">
            <span>Total Estimado:</span>
            <span className="text-lg text-petpink-500">R$ {costs.total.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-petblue-500 to-petblue-600 hover:from-petblue-600 hover:to-petblue-700 text-white text-sm font-black uppercase tracking-wider rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-petblue-100"
        >
          Confirmar SPA Agendamento
        </button>

      </form>
    </div>
  );
}
