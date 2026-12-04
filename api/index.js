const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

//  Consiguração usando o nome do serviço do Docker compose (db)
const dbConfig = {
    host: process.env.DB_HOST || 'db',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root123',
    database: process.env.DB_NAME || 'crud_db'
};

// CREATE - cria tarefa 
app.post('/tarefas', async (req, res) => {
    const {titulo} = req.body;
    const conn = await mysql.createConnection(dbConfig);
    const [result] = await conn.execute('INSERT INTO tarefas (titulo) VALUES (?)', [titulo]);
    await conn.end();
    res.status(201).json({id: result.insertId, titulo, concluida: false})
});

// READ - Listar tarefas
app.get('/tarefas', async (req, res) => {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.execute('SELECT * FROM tarefas');
    await conn.end();
    res.json(rows);
});

// UPDATE - Atualizar tarefa
app.put('/tarefas/:id',async (req,res) => {
    const {id} = req.params;
    const {titulo, concluida} = req.body;
    const conn = await mysql.createConnection(dbConfig);
    await conn.execute('UPDATE tarefas SET titulo = ?, concluida = ? WHERE id = ?', [titulo, concluida, id]);
    await conn.end();
    res.json({id, titulo, concluida });
});

// DELETE - Remover tarefa
app.delete('/tarefas/:id', async (req, res) => {
    const {id} = req.params;
    const conn = await mysql.createConnection(dbConfig);
    await conn.execute('DELETE FROM tarefas WHERE id = ?', [id]);
    await conn.end();
    res.status(204).send();
});

app.listen(3000, () => console.log('API rodando na porta 3000'));