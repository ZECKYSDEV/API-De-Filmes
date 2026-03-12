// Importa o framework Express que foi instalado pelo npm.
// O Express facilita a criação de servidores e rotas.
const express = require("express")

// Cria a aplicação (nosso servidor).
// Aqui estamos inicializando o Express.
const app = express()

// Middleware que permite que o servidor entenda JSON.
// Sem isso, o req.body viria como undefined.
app.use(express.json())

// Rota principal ("/").
// Quando alguém acessar http://localhost:3000/
// o servidor responderá com a mensagem "API de Filmes".
app.get("/", (req, res) => {
    res.send("API Central de Streaming")
})


// =============================
// BANCO DE DADOS FICTÍCIO (FILMES)
// =============================

// Aqui criamos um array simulando um banco de dados.
// Cada objeto representa um filme.
const filmes = [
    {
        id: 1,
        titulo: "Senhor dos Anéis",
        genero: "Fantasia"
    },
    {
        id: 2,
        titulo: "Premonição",
        genero: "Terror"
    },
    {
        id: 3,
        titulo: "Os Incríveis",
        genero: "Animação"
    }
]


// =============================
// ROTAS DE FILMES
// =============================

// Rota GET para listar todos os filmes.
// Quando alguém acessar /filmes,
// o servidor retorna o array completo em formato JSON.
app.get("/filmes", (req, res) => {
    res.json(filmes)
})



// Rota GET com parâmetro de rota (:id).
// Permite buscar um filme específico pelo ID.
app.get("/filmes/:id", (req, res) => {

  // O ID vem da URL como texto (string).
  // Por isso usamos Number() para converter para número.
  const id = Number(req.params.id);

  // O método find percorre o array até encontrar
  // o filme com o id correspondente.
  const filmeEncontrado = filmes.find(filme => filme.id === id);

  // Retorna o filme encontrado em formato JSON.
  res.json(filmeEncontrado);

});


// ---------- Testando no navegador:
// http://localhost:3000/filmes/1
// Resposta esperada:
// {
//   "id": 1,
//   "titulo": "Senhor dos Anéis",
//   "genero": "Fantasia"
// }

// Rota POST para cadastrar um novo filme.
// O cliente envia os dados no body (JSON).
app.post("/filmes", (req, res) => {

  // Adiciona o objeto recebido no final do array filmes.
  filmes.push(req.body);

  // Envia uma mensagem confirmando o cadastro.
  res.send("Filme cadastrado com sucesso!");

});



// =============================
// BANCO DE DADOS FICTÍCIO (SÉRIES)
// =============================

// Outro array simulando um banco de dados,
// agora para séries.
const series = [
  {
    id: 1,
    titulo: "Stranger Things",
    genero: "Ficção Científica"
  },
  {
    id: 2,
    titulo: "Friends",
    genero: "Comédia"
  },
  {
    id: 3,
    titulo: "O Mentalista",
    genero: "Drama"
  }
]


// =============================
// ROTAS DE SÉRIES
// =============================

// Rota GET para listar todas as séries.
app.get('/series', (req, res) => {
    res.json(series)
})


// Rota POST para cadastrar uma nova série.
app.post('/series', (req, res) => {

    // Criamos um novo objeto série.
    // O ID é gerado com base no tamanho do array.
    const novaSerie = {
        id: series.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    }

    // Adiciona a nova série ao array.
    series.push(novaSerie)

    // Envia uma mensagem personalizada confirmando o cadastro.
    res.send(`Série ${novaSerie.titulo} cadastrada com sucesso!`)
})


// =============================
// CONFIGURAÇÃO DO SERVIDOR
// =============================

// Define a porta onde o servidor vai rodar.
// Neste caso, porta 3000.
const PORT = 3000 

// Faz o servidor "escutar" (listen) a porta definida.
// Quando o servidor iniciar, ele mostra a mensagem no terminal.
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})