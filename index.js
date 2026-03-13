const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

const matriculas = []

app.get("/cursos", (req, res) => {
  res.json([
    { id: 1, nome: "Informática" },
    { id: 2, nome: "Administração" },
    { id: 3, nome: "Design" }
  ])
})

app.post("/matricula", (req, res) => {

  const { nome, email, curso } = req.body

  const novaMatricula = {
    id: matriculas.length + 1,
    nome,
    email,
    curso
  }

  matriculas.push(novaMatricula)

  res.status(201).json({
    mensagem: "Matrícula realizada"
  })

})

app.get("/matriculas", (req, res) => {
  res.json(matriculas)
})

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000")
})