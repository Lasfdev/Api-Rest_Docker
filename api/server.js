const express = require('express')
const mysql = require('require');
const app = express();
const port = 3000;

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit:10,
    queueLimit: 0
});

pool.getConnection((error, connection) =>{
    if(error){
        console.log("Erro ao conectar no db: " + error);
    }else{
        console.log("conectado ao Mysql com sucesso");
        connection.release(); // libera a coneção de volta para pool
    }
});

app.get('/tarefas', (req,res) => {
    pool.query('SELECT * FROM tarefas', (err, results) => {
        if (err) res.status(500).send('Erro no banco: ' + err.message);
        else res.json(results);
    });
});

app.listen(port, () => console.log(`API rodando na porta ${port}`));