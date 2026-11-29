import express from "express"
import cors from "cors"
import mysql2 from "mysql2"
import "dotenv/config"

const app = express()
app.use(express.json())
app.use(cors())

const sql = mysql2.createPool({
    host: process.env.BANCO_HOST,
    user: process.env.USUARIO_BANCO,
    password: process.env.SENHA_BANCO,
    database: process.env.NOME_BANCO
})

app.get("/", (request, response) => {
<<<<<<< HEAD
    const comandoSelect = "SELECT * FROM musicas_janainalima" // Substitua pelo nome da sua tabela
=======
    const comandoSelect = "SELECT * FROM musicas_janainalima"
>>>>>>> 7f0f89b7c578bf9b4d2723f2c729e0e924d183e8

    sql.query(comandoSelect, (error, data) => {
        if (error) {
            console.log(error)
            return
        }
        response.json(data)
    })
})

app.post("/cadastrar", (request, response) => {
    const { titulo, artista, genero, ano, duracao } = request.body

    const comandoInsert = "INSERT INTO musicas_janainalima(titulo, artista, genero, ano, duracao) VALUES (?, ?, ?, ?, ?)"

    sql.query(comandoInsert, [titulo, artista, genero, ano, duracao], (error) => {
        if (error) {
            console.log(error)
            return
        }

        response.status(201).json({ mensagem: "Música cadastrada com sucesso!" })
    })
})
<<<<<<< HEAD
=======

app.delete("/apagar/:id", (request, response) => {
    const { id } = request.params
    const comandoDelete = "DELETE FROM musicas_janainalima WHERE id = ?"

    sql.query(comandoDelete, [id], (error) => {
        if (error) {
            console.log(error)
            return
        }

        response.status(200).json({ mensagem: "Música apagada com sucesso!" })
    })
})

app.get("/musica/:id", (request, response) => {
    const { id } = request.params;
    const comandoSelect = "SELECT * FROM musicas_janainalima WHERE id = ?";

    sql.query(comandoSelect, [id], (error, data) => {
        if (error) {
            console.error("Erro ao buscar a música:", error);
            return response.status(500).json({ erro: "Erro ao consultar o banco de dados" });
        }

        response.json(data[0]);
    });
});

app.put("/editar/:id", (request, response) => { 
    const { id } = request.params;
    const { titulo, artista, genero, ano, duracao } = request.body;
    const comandoUpdate = "UPDATE musicas_janainalima SET titulo = ?, artista = ?, genero = ?, ano = ?, duracao = ? WHERE id = ?";
    
    sql.query(comandoUpdate, [titulo, artista, genero, ano, duracao, id], (error, data) => {
        if (error) {
            console.error("Erro ao atualizar a música:", error);
            return response.status(500).json({ erro: "Erro ao atualizar no banco de dados" });
        }

        response.json({ mensagem: "Música alterada com sucesso!" });
    });
});

app.listen(3000, () => {
    console.log("Servidor online na porta 3000")
})

export default app
>>>>>>> 7f0f89b7c578bf9b4d2723f2c729e0e924d183e8
