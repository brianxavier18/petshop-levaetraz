const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// 1. Rota para Listar todos os Agendamentos
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM appointments ORDER BY data_agendada DESC, hora_agendada DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao carregar os agendamentos de banho e tosa.' });
  }
});

// 2. Rota para Registrar Novo Agendamento
router.post('/', async (req, res) => {
  const {
    owner_name, pet_name, pet_type, pet_size, service_type,
    leva_e_traz, cep, endereco, data_agendada, hora_agendada,
    distancia_km, taxa_deslocamento, valor_total
  } = req.body;

  if (!owner_name || !pet_name || !service_type || !data_agendada || !hora_agendada) {
    return res.status(400).json({ error: 'Preencha todos os campos obrigatórios.' });
  }

  // Pre-loaded post-service cute images based on species to show in client area!
  const dogPhotos = [
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=300&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=300&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=300&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300&auto=format&fit=crop'
  ];
  const catPhotos = [
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=300&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=300&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=300&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=300&auto=format&fit=crop'
  ];

  const poolPhotos = pet_type.toLowerCase() === 'gato' ? catPhotos : dogPhotos;
  const randomPhoto = poolPhotos[Math.floor(Math.random() * poolPhotos.length)];

  try {
    const result = await pool.query(
      `INSERT INTO appointments (
        owner_name, pet_name, pet_type, pet_size, service_type,
        leva_e_traz, cep, endereco, data_agendada, hora_agendada,
        distancia_km, taxa_deslocamento, valor_total, status, pet_photo
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) RETURNING *`,
      [
        owner_name, pet_name, pet_type, pet_size, service_type,
        leva_e_traz, cep, endereco, data_agendada, hora_agendada,
        distancia_km || 0.00, taxa_deslocamento || 0.00, valor_total, 'Pendente', randomPhoto
      ]
    );

    res.status(201).json({
      message: 'Agendamento cadastrado com sucesso!',
      appointment: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao registrar agendamento.' });
  }
});

// 3. Rota para Listar todos os Feedbacks (Avaliações pós-banho)
router.get('/feedbacks', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM feedbacks ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao carregar as avaliações.' });
  }
});

// 4. Rota para Registrar Novo Feedback
router.post('/feedbacks', async (req, res) => {
  const { appointment_id, pet_name, estrelas, comentario } = req.body;

  if (!pet_name || !estrelas) {
    return res.status(400).json({ error: 'Nome do pet e classificação por estrelas são obrigatórios.' });
  }

  try {
    // Inicia transação
    await pool.query('BEGIN');

    // 1. Insere o feedback
    const feedbackResult = await pool.query(
      'INSERT INTO feedbacks (appointment_id, pet_name, estrelas, comentario) VALUES ($1, $2, $3, $4) RETURNING *',
      [appointment_id || null, pet_name, estrelas, comentario || '']
    );

    // 2. Se houver vinculo de agendamento, atualiza o status dele para 'Concluído'
    if (appointment_id) {
      await pool.query('UPDATE appointments SET status = \'Concluído\' WHERE id = $1', [appointment_id]);
    }

    await pool.query('COMMIT');

    res.status(201).json({
      message: 'Avaliação registrada com sucesso!',
      feedback: feedbackResult.rows[0]
    });
  } catch (err) {
    await pool.query('ROLLBACK');
    console.error(err);
    res.status(500).json({ error: 'Erro de transação ao postar feedback.' });
  }
});

module.exports = router;
