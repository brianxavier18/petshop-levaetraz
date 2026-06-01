# 🐾 Petshop Leva e Traz — Sistema Inteligente de Agendamento e Logística

> Sistema Full-Stack projetado para automatizar o agendamento de banho/tosa com controle integrado de logística de busca e entrega (Leva e Traz).

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](.)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](.)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](.)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](.)

---

## 💡 O Problema e a Solução

**O Problema**: Petshops perdem eficiência ao coordenar manualmente rotas de motoristas (Leva e Traz) com a capacidade de atendimento dos tosadores.

**A Solução**: Centraliza a reserva de serviços pelo cliente e roteiriza automaticamente a coleta/entrega do pet, cruzando horários disponíveis com o backend em tempo real.

## 🛠️ Tech Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React + Vite + TailwindCSS + TypeScript |
| Backend | Node.js + Express |
| Banco | SQL (database.sql) |
| Build | Vite |

## 🚀 Como Executar

```bash
# Backend
cd backend && npm install && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```

## 📁 Estrutura
```
├── frontend/          # React + Vite + Tailwind
│   ├── src/           # Componentes e páginas
│   └── package.json
├── backend/
│   ├── server.js      # API Express
│   ├── routes/        # Rotas da API
│   ├── config/        # Configurações
│   └── database.sql   # Schema do banco
```

---
*Desenvolvido por [brianxavier18](https://github.com/brianxavier18)*
