# 📺 API Central de Streaming

API desenvolvida com **Node.js** e **Express** para simular o backend de uma plataforma de streaming.

Este projeto foi criado com fins **educacionais**, com foco em introdução ao desenvolvimento Back-End, rotas, parâmetros e manipulação de dados em memória.

---

## 🚀 Tecnologias Utilizadas

- Node.js  
- Express  
- JavaScript  

---

## 🎯 Objetivo do Projeto

Esta API foi construída para ensinar:

- Criação de servidor com Express  
- Estrutura básica de uma aplicação backend  
- Rotas GET e POST  
- Parâmetros de rota  
- Uso de `req.body`  
- Middleware `express.json()`  
- Simulação de banco de dados com arrays  

O projeto simula uma **plataforma de streaming**, permitindo o gerenciamento de:

- 🎬 Filmes  
- 📺 Séries  

---

## 📂 Estrutura da Aplicação

A API possui:

- Rota principal `/`
- Rotas de filmes (`/filmes`)
- Rotas de séries (`/series`)
- Banco de dados fictício em memória (arrays)

---

## 📌 Rotas Disponíveis

### 🔹 GET /

Retorna mensagem inicial da API.

http://localhost:3000/

Resposta:

API Central de Streaming

---

### 🔹 GET /filmes

Lista todos os filmes cadastrados.


http://localhost:3000/filmes


---

### 🔹 GET /filmes/:id

Busca um filme específico pelo ID.

Exemplo:

http://localhost:3000/filmes/1


---

### 🔹 POST /filmes

Cadastra um novo filme.

Exemplo de JSON enviado no body:

```json
{
  "id": 4,
  "titulo": "Vingadores",
  "genero": "Ação"
}
```
---

### 🔹 GET /series

Lista todas as séries cadastradas.

http://localhost:3000/series

---

### 🔹 POST /series

Cadastra uma nova série.

Exemplo de JSON:

```json
{
  "titulo": "Dark",
  "genero": "Ficção Científica"
}
```
---

## 🧠 Observação Importante

Este projeto contém **comentários mais detalhados do que o comum em projetos profissionais**.

Isso foi feito intencionalmente para:

- Auxiliar estudantes iniciantes  
- Explicar cada parte do código  
- Facilitar revisões futuras  
- Servir como material de apoio  

Em ambientes profissionais, os comentários costumam ser mais objetivos e enxutos.

---

## 💾 Banco de Dados

O projeto utiliza **arrays em memória** para simular um banco de dados.

⚠️ Isso significa que:

- Ao reiniciar o servidor, os dados voltam ao estado inicial.  
- Não há persistência real de dados.  

O objetivo é focar na lógica de backend antes de introduzir bancos de dados reais.

---

## ▶️ Como Executar o Projeto

### 1️⃣ Clone o repositório

```bash
git clone <https://github.com/NandaCorreaa/API_CentralDeStreaming.git>
```
### 2️⃣ Instale as dependências

```bash
npm install express
```
```bash
npm install nodemon --save-dev
```
### 3️⃣ Execute o servidor
```bash
npm run dev
```
### 4️⃣ Acesse no navegador ou no Postman
http://localhost:3000

---

## 👩‍🏫 Sobre a Autora

Desenvolvido por Fernanda Correa para fins educativos.

Fernanda Correa é instrutora em escola de programação e utiliza este projeto como material didático para introdução ao desenvolvimento Back-End com Node.js.

Este repositório tem como objetivo apoiar estudantes em seu primeiro contato com APIs e lógica de servidor.

---

## ⭐ Gostou do projeto?

Se este projeto te ajudou nos estudos ou serviu como material de apoio,  
considere deixar uma ⭐ no repositório.

Isso ajuda o projeto a alcançar mais estudantes e incentiva a continuidade de novos conteúdos educacionais.
