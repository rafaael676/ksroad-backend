const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());


const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "ksroad"
});

db.connect(err => {
    if (err) {
        console.error("Erro ao conectar ao banco:", err);
    } else {
        console.log("Conectado ao banco de dados ksroad!");
    }
});


app.post("/cadastro", (req, res) => {
    const { nome, rg, cpf, nascimento, endereco, cep, bairro, cidade, telefone, email, instagram } = req.body;

    const sql = `
        INSERT INTO clientes 
        (nome, rg, cpf, nascimento, endereco, cep, bairro, cidade, telefone, email, instagram)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [nome, rg, cpf, nascimento, endereco, cep, bairro, cidade, telefone, email, instagram],
        (err, result) => {
            if (err) {
                console.error("Erro ao inserir:", err);
                res.status(500).send("Erro ao cadastrar cliente.");
            } else {
                res.send("Cliente cadastrado com sucesso!");
            }
        }
    );
});


app.get("/clientes", (req, res) => {
    db.query("SELECT * FROM clientes", (err, results) => {
        if (err) {
            res.status(500).send("Erro ao buscar clientes.");
        } else {
            res.json(results);
        }
    });
});


app.delete("/clientes/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM clientes WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("Erro ao excluir:", err);
            res.status(500).send("Erro ao excluir cliente.");
        } else if (result.affectedRows === 0) {
            res.status(404).send("Cliente não encontrado.");
        } else {
            res.send("Cliente excluído com sucesso!");
        }
    });
});


const PORT = process.env.PORT | 3000;
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
