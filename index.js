const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const express = require('express');
const app = express();
app.use(express.json());
const port = 5174;
const tasks = [
    { id: 1, titulo: "Estudar React", descricao: "Ver documentação oficial", status: "por-fazer" },
];

app.get('/tasks', async (req, res) => {
    const tasks = await prisma.task.findMany();
    res.json(tasks);
});

app.post('/tasks', async (req, res) => {
    const { titulo, descricao, status } = req.body;
    const newTask = await prisma.task.create({
        data: {
            titulo,
            descricao,
            status
        }
    });
    res.status(201).json(newTask);
});

app.put('/tasks/:id', async (req, res) => {
    const { id } = req.params;
    const { titulo, descricao, status } = req.body;
    const task = await prisma.task.findUnique({
        where: {
            id: parseInt(id)
        }
    });
    if (task) {
        const updatedTask = await prisma.task.update({
            where: {
                id: parseInt(id)
            },
            data: {
                titulo,
                descricao,
                status
            }
        });
        res.json(updatedTask);
    } else {
        res.status(404).json({ message: "Tarefa não encontrada" });
    }
});

app.delete('/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const task = await prisma.task.findUnique({ where: { id: parseInt(id) } });
  if (task) {
    await prisma.task.delete({ where: { id: parseInt(id) } });
    res.status(204).send();
  } else {
    res.status(404).json({ message: "Tarefa não encontrada" });
  }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
