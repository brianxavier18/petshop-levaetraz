-- SQL para criação do Banco de Dados PostgreSQL (PETSHOP_LEVAETRAZ)

-- Tabela de Agendamentos (Banho e Tosa)
CREATE TABLE IF NOT EXISTS appointments (
    id SERIAL PRIMARY KEY,
    owner_name VARCHAR(155) NOT NULL,
    pet_name VARCHAR(155) NOT NULL,
    pet_type VARCHAR(50) NOT NULL, -- Cão, Gato
    pet_size VARCHAR(50) NOT NULL, -- Pequeno, Médio, Grande
    service_type VARCHAR(100) NOT NULL, -- Banho, Tosa, Banho + Tosa, Completo
    leva_e_traz BOOLEAN DEFAULT TRUE,
    cep VARCHAR(9) NOT NULL,
    endereco VARCHAR(255) NOT NULL,
    data_agendada DATE NOT NULL,
    hora_agendada TIME NOT NULL,
    distancia_km NUMERIC(5,2) DEFAULT 0.00,
    taxa_deslocamento NUMERIC(10,2) DEFAULT 0.00,
    valor_total NUMERIC(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pendente', -- Pendente, Concluído
    pet_photo VARCHAR(255), -- Foto pós-serviço
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Avaliações (Estrelas e Comentários)
CREATE TABLE IF NOT EXISTS feedbacks (
    id SERIAL PRIMARY KEY,
    appointment_id INT REFERENCES appointments(id) ON DELETE CASCADE,
    pet_name VARCHAR(100) NOT NULL,
    estrelas INT CHECK(estrelas >= 1 AND estrelas <= 5),
    comentario TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserção de Agendamentos Iniciais (Sementes)
INSERT INTO appointments (owner_name, pet_name, pet_type, pet_size, service_type, leva_e_traz, cep, endereco, data_agendada, hora_agendada, distancia_km, taxa_deslocamento, valor_total, status, pet_photo) VALUES
('Bruno Silveira', 'Toby', 'Cão', 'Pequeno', 'Banho + Tosa', true, '01311-200', 'Avenida Paulista, Bela Vista, São Paulo - SP', '2026-05-28', '10:00:00', 4.2, 18.90, 98.90, 'Concluído', 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=300&auto=format&fit=crop'),
('Amanda Rocha', 'Luna', 'Gato', 'Pequeno', 'Banho', true, '04538-133', 'Av. Faria Lima, Itaim Bibi, São Paulo - SP', '2026-05-29', '14:30:00', 8.5, 38.25, 108.25, 'Concluído', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=300&auto=format&fit=crop'),
('Gabriel Souza', 'Thor', 'Cão', 'Grande', 'Completo (Leva e Traz)', true, '09030-000', 'Rua das Flores, Centro, Santo André - SP', '2026-05-30', '09:00:00', 18.2, 81.90, 211.90, 'Concluído', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=300&auto=format&fit=crop');

-- Inserção de Avaliações Iniciais
INSERT INTO feedbacks (appointment_id, pet_name, estrelas, comentario) VALUES
(1, 'Toby', 5, 'Toby ficou cheiroso demais! O serviço de leva e traz foi super pontual e cuidadoso.'),
(2, 'Luna', 4, 'Ótimo atendimento, Luna é muito medrosa mas voltou super tranquila. Recomendo!'),
(3, 'Thor', 5, 'Excelente trabalho! Thor é enorme e dá trabalho, mas o banho ficou impecável e a gravatinha de pata ficou linda.');
