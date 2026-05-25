CREATE DATABASE IF NOT EXISTS gymcard;
USE gymcard;


CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL, -- Onde guardaremos a senha
    matricula VARCHAR(20) NOT NULL UNIQUE,
    validade_cartao VARCHAR(10) NOT NULL, -- Ex: '12/2026'
    perfil VARCHAR(20) NOT NULL DEFAULT 'aluno', -- 'aluno' ou 'admin'
    status VARCHAR(20) NOT NULL DEFAULT 'ATIVO' -- 'ATIVO' ou 'VENCIDO'
);


CREATE TABLE IF NOT EXISTS historico_acessos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    data_hora DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id) ON DELETE CASCADE
);


INSERT INTO usuarios (nome, email, senha, matricula, validade_cartao, perfil, status) 
VALUES 
('João Silva', 'joao@universidade.edu.br', '123456', '20230001', '12/2026', 'aluno', 'ATIVO'),
('Maria Lima', 'maria@universidade.edu.br', '123456', '20230018', '06/2026', 'aluno', 'ATIVO'),
('Pedro Souza', 'pedro@universidade.edu.br', '123456', '20230033', '01/2025', 'aluno', 'VENCIDO'),
('Ana Costa', 'ana@universidade.edu.br', '123456', '20230047', '12/2027', 'aluno', 'ATIVO'),
('Admin Academia', 'admin@gymcard.com', 'admin123', '00000000', '99/9999', 'admin', 'ATIVO')
ON DUPLICATE KEY UPDATE nome=nome;


INSERT INTO historico_acessos (id_usuario, data_hora) 
VALUES 
(1, NOW()), 
(1, DATE_SUB(NOW(), INTERVAL 1 DAY));
