const express = require('express');
const cors = require('cors');
require('dotenv').config();

const appointmentRoutes = require('./routes/appointments');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas da API
app.use('/api/appointments', appointmentRoutes);

// Status
app.get('/api/status', (req, res) => {
  res.json({
    status: 'ONLINE',
    message: 'Portal Pet Shop Leva e Traz operacional.',
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor Express do Pet Shop ativo na porta ${PORT}`);
});
