CREATE TABLE movimentacoes (
    id SERIAL PRIMARY KEY,
    descricao VARCHAR(255) NOT NULL,
    valor NUMERIC(10, 2) NOT NULL, 
    tipo VARCHAR(10) CHECK (tipo IN ('receita', 'despesa')) NOT NULL,
    
    classificacao VARCHAR(20) CHECK (classificacao IN ('fixa', 'variavel', 'divida', 'extra')) DEFAULT 'variavel',
    pago BOOLEAN DEFAULT FALSE, 
    
    categoria VARCHAR(50), 
    data_movimentacao DATE NOT NULL DEFAULT CURRENT_DATE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);