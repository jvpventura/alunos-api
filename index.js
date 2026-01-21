const express = require("express");

const app = express();
const port = 3000;

const alunos = [
  { id: 1, nome: "Ana", mediaMatematica: 8.5 },
  { id: 2, nome: "Bruno", mediaMatematica: 7.2 },
  { id: 3, nome: "Carla", mediaMatematica: 9.0 },
  { id: 4, nome: "Diego", mediaMatematica: 6.8 },
  { id: 5, nome: "Eduarda", mediaMatematica: 8.9 },
];

app.get("/alunos", (req, res) => {
  res.json(alunos);
});

app.get("/alunos/:id", (req, res) => {
  const alunoId = req.params;
  const aluno = alunos.find((a) => a.id === parseInt(alunoId));
  if (aluno) {
    res.json(aluno);
  } else {
    res.status(404).json({ message: "Aluno não encontrado" });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
