<p align="center">
  💸
</p>

<h1 align="center">
  FinPy
</h1>

<p align="center">
  Sistema de Controle Financeiro Pessoal Híbrido desenvolvido em <strong>PHP</strong> e <strong>Python</strong>, unindo a velocidade da web com o poder de processamento de dados.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/php-8.x-blue.svg" alt="PHP">
  <img src="https://img.shields.io/badge/python-3.x-yellow.svg" alt="Python">
  <img src="https://img.shields.io/badge/postgres-database-blue.svg" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/status-active-success.svg" alt="Status">
</p>

---

## 🎯 Sobre o Projeto

O <strong>FinPy</strong> é uma aplicação fullstack de gestão financeira focada em <strong>organização, simplicidade e integração de tecnologias</strong>.

O grande diferencial deste projeto é sua <strong>arquitetura híbrida</strong>: o sistema utiliza <strong>PHP</strong> para gerenciar a interface web e a API, enquanto delega tarefas complexas de processamento de dados e geração de relatórios para o <strong>Python</strong>.

Este projeto foi desenvolvido com fins de <strong>estudo de integração entre linguagens, manipulação de banco de dados SQL e arquitetura MVC</strong>.

---

## 🚀 Tecnologias Utilizadas

- <strong>PHP (Backend & API)</strong><br>
  Responsável pelo controlador, rotas, conexão com o banco e orquestração das chamadas ao sistema.

- <strong>Python (Pandas & FPDF)</strong><br>
  Utilizado como "worker" para processar dados massivos e gerar relatórios em PDF detalhados.

- <strong>PostgreSQL</strong><br>
  Banco de dados relacional robusto para armazenar histórico de transações com segurança.

- <strong>JavaScript (Vanilla)</strong><br>
  Gerencia a interatividade do frontend, chamadas assíncronas (Fetch API) e manipulação do DOM.

- <strong>HTML5 & CSS3</strong><br>
  Interface moderna, responsiva e limpa, utilizando variáveis CSS e Phosphor Icons.

---

## 📋 Funcionalidades

O sistema oferece um dashboard completo para controle de gastos:

- 💰 <strong>Gestão de Fluxo de Caixa</strong><br>
  Registro rápido de receitas e despesas com categorização (Fixa, Variável, Dívida, Extra).

- 📊 <strong>Dashboard Interativo</strong><br>
  Visualização em tempo real do <strong>Saldo Disponível</strong>, total de entradas e total de saídas pagas.

- ✅ <strong>Controle de Status</strong><br>
  Sistema de checkbox inteligente para marcar contas como "Pagas" ou "Pendentes", alterando o cálculo do saldo automaticamente.

- 📄 <strong>Relatórios em PDF (Python)</strong><br>
  Ao solicitar um relatório, o PHP aciona um script Python que analisa os dados no banco, gera uma tabela colorida com saldo acumulado e entrega um arquivo PDF pronto para download.

---

## 🛠️ Como Executar o Projeto

### 1️⃣ Pré-requisitos

- Servidor Web (Apache/XAMPP ou PHP Built-in Server)
- Python <strong>3.x</strong> instalado
- PostgreSQL instalado

---

### 2️⃣ Configuração do Banco de Dados

Crie um banco de dados no PostgreSQL chamado `finpy_db` e execute o script SQL fornecido:

```sql
- Execute o conteúdo do arquivo schema.sql no seu gerenciador de banco de dados
``` 

<strong>Nota:</strong> Certifique-se de configurar o arquivo conexao.php com suas credenciais do Postgres.

---

### 3️⃣ Instalação das dependências Python

No terminal, execute:

```bash
pip install -r requirements.txt
```

---

### 4️⃣ Executar a aplicação

Inicie o servidor PHP na pasta do projeto:

```bash
php -S localhost:8000
```

Acesse a aplicação em: <strong>http://localhost:8000</strong>

---

## 🏗️ Arquitetura do Sistema

O fluxo de dados do <strong>FinPy</strong> funciona da seguinte maneira:

- <strong>Frontend:</strong> O usuário interage com a interface (HTML/JS).

- <strong>Backend (PHP):</strong> Recebe as requisições, valida e salva no PostgreSQL.

- <strong>Integração:</strong> Quando o usuário pede o relatório, o PHP executa um comando de terminal (shell_exec).

- <strong>Processamento (Python):</strong> O script Python acorda, busca os dados no banco, compila o PDF e devolve o caminho do arquivo.

- <strong>Entrega:</strong> O PHP captura o arquivo e força o download no navegador do usuário.

---

## 👤 Autor

Desenvolvido por <strong>Guilherme Delfino</strong>