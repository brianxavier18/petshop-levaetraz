import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DbInspector from './components/DbInspector';
import Home from './pages/Home';
import Booking from './pages/Booking';
import CalculatorPage from './pages/Calculator';
import ClientArea from './pages/ClientArea';
import Contact from './pages/Contact';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [showDb, setShowDb] = useState(false);

  // PostgreSQL Simulated Virtual Tables
  const [dbAppointments, setDbAppointments] = useState([
    { id: 1, owner_name: 'Bruno Silveira', pet_name: 'Toby', pet_type: 'Cão', pet_size: 'Pequeno', service_type: 'Banho + Tosa Estética', leva_e_traz: true, cep: '01311-200', endereco: 'Avenida Paulista, 1000 - Bela Vista, São Paulo - SP', data_agendada: '2026-05-28', hora_agendada: '10:00', distancia_km: 4.2, taxa_deslocamento: 18.90, valor_total: 117.90, status: 'Concluído', pet_photo: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=300&auto=format&fit=crop' },
    { id: 2, owner_name: 'Amanda Rocha', pet_name: 'Luna', pet_type: 'Gato', pet_size: 'Pequeno', service_type: '🧼 Banho Relaxante', leva_e_traz: true, cep: '04538-133', endereco: 'Av. Brigadeiro Faria Lima, 3477 - Itaim Bibi, São Paulo - SP', data_agendada: '2026-05-29', hora_agendada: '14:30', distancia_km: 8.5, taxa_deslocamento: 38.25, valor_total: 87.25, status: 'Concluído', pet_photo: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=300&auto=format&fit=crop' },
    { id: 3, owner_name: 'Gabriel Souza', pet_name: 'Thor', pet_type: 'Cão', pet_size: 'Grande', service_type: '👑 SPA Completo (Leva e Traz)', leva_e_traz: true, cep: '09030-000', endereco: 'Rua das Flores, 123 - Centro, Santo André - SP', data_agendada: '2026-05-30', hora_agendada: '09:00', distancia_km: 18.2, taxa_deslocamento: 81.90, valor_total: 290.50, status: 'Pendente', pet_photo: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=300&auto=format&fit=crop' }
  ]);

  const [dbFeedbacks, setDbFeedbacks] = useState([
    { id: 1, appointment_id: 1, pet_name: 'Toby', estrelas: 5, comentario: 'Toby ficou cheiroso demais! O serviço de leva e traz foi super pontual e cuidadoso.' },
    { id: 2, appointment_id: 2, pet_name: 'Luna', estrelas: 4, comentario: 'Ótimo atendimento, Luna é muito medrosa mas voltou super tranquila. Recomendo!' }
  ]);

  const [sqlLogs, setSqlLogs] = useState([
    { timestamp: new Date().toLocaleTimeString(), sql: "CREATE TABLE appointments (id SERIAL PRIMARY KEY, owner_name VARCHAR(155)...);" },
    { timestamp: new Date().toLocaleTimeString(), sql: "CREATE TABLE feedbacks (id SERIAL PRIMARY KEY, appointment_id INT REFERENCES...);" },
    { timestamp: new Date().toLocaleTimeString(), sql: "INSERT INTO appointments (owner_name, pet_name, pet_type...) VALUES (...);" }
  ]);

  const addSqlLog = (sql) => {
    setSqlLogs(prev => [
      { timestamp: new Date().toLocaleTimeString(), sql },
      ...prev
    ]);
  };

  // Add Appointment booking handler
  const handleAddAppointment = (appt) => {
    const newId = dbAppointments.length + 1;
    const newAppt = { id: newId, ...appt, status: 'Pendente' };
    
    // Choose appropriate default image to showcase in client area
    const dogPhotos = [
      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=300&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=300&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=300&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300&auto=format&fit=crop'
    ];
    const catPhotos = [
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=300&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=300&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=300&auto=format&fit=crop'
    ];
    const pool = appt.pet_type.toLowerCase() === 'gato' ? catPhotos : dogPhotos;
    newAppt.pet_photo = pool[Math.floor(Math.random() * pool.length)];

    setDbAppointments(prev => [...prev, newAppt]);
  };

  // Add Feedback reviewer handler
  const handleAddFeedback = (fdb) => {
    const newId = dbFeedbacks.length + 1;
    const newFdb = { id: newId, ...fdb };
    
    setDbFeedbacks(prev => [newFdb, ...prev]);

    // If linked to an appointment, mark appointment as completed 'Concluído'
    if (fdb.appointment_id) {
      setDbAppointments(prev => prev.map(a => 
        a.id === fdb.appointment_id ? { ...a, status: 'Concluído' } : a
      ));
    }
  };

  return (
    <div className="min-h-screen bg-petneutral-50 text-petneutral-850 flex flex-col">
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        showDb={showDb}
        setShowDb={setShowDb}
        appointmentsCount={dbAppointments.filter(a => a.status === 'Pendente').length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-6 relative">
        {activePage === 'home' && <Home setActivePage={setActivePage} feedbacks={dbFeedbacks} />}
        {activePage === 'booking' && <Booking onAddAppointment={handleAddAppointment} addSqlLog={addSqlLog} />}
        {activePage === 'calculator' && <CalculatorPage addSqlLog={addSqlLog} />}
        {activePage === 'client' && (
          <ClientArea 
            appointments={dbAppointments} 
            feedbacks={dbFeedbacks}
            onAddFeedback={handleAddFeedback} 
            addSqlLog={addSqlLog}
          />
        )}
        {activePage === 'contact' && <Contact />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-petpink-100/60 py-6 text-center text-xs text-petneutral-500 font-medium z-10">
        <p>© 2026 PETAMADO • Spa de Animais com Leva e Traz • Rota Integrada ao Google Maps & ViaCEP</p>
      </footer>

      {/* Virtual SQL Postgres Inspector */}
      {showDb && (
        <DbInspector 
          appointments={dbAppointments} 
          feedbacks={dbFeedbacks} 
          sqlLogs={sqlLogs} 
        />
      )}
    </div>
  );
}
