import express from "express"
import cors from "cors"
import { createConnection } from "mysql2"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const app = express()

app.use(cors())
app.use(express.json())

const db = createConnection({

  host: "localhost",
  user: "root",
  password: "",
  database: "feedsmart"

})

db.connect((erro) => {

  if (erro) {

    console.log("Erro ao conectar no MySQL")
    console.log(erro)

    return

  }

  console.log("MySQL conectado")

})

app.get("/", (req, res) => {

  res.json({
    message: "Backend funcionando"
  })

})

app.post("/register", async (req, res) => {

  const {
    nome,
    email,
    senha,
    tipo
  } = req.body

  try {

    const senhaCriptografada =
      await bcrypt.hash(senha, 10)

    const sql = `
      INSERT INTO usuarios
      (nome, email, senha, tipo)
      VALUES (?, ?, ?, ?)
    `

    db.query(

      sql,

      [
        nome,
        email,
        senhaCriptografada,
        tipo
      ],

      (erro) => {

        if (erro) {

          console.log(erro)

          return res.status(500).json({

            success: false,
            erro: erro.message

          })

        }

        res.json({

          success: true,
          message: "Usuário cadastrado!"

        })

      }

    )

  } catch (erro) {

    console.log(erro)

    res.status(500).json({

      success: false,
      erro: erro.message

    })

  }

})

app.post("/login", (req, res) => {

  const { email, senha } = req.body

  const sql = `
    SELECT * FROM usuarios
    WHERE email = ?
  `

  db.query(sql, [email], async (erro, resultados) => {

    if (erro) {

      console.log(erro)

      return res.status(500).json({

        success: false,
        erro: erro.message

      })

    }

    if (resultados.length === 0) {

      return res.status(401).json({

        success: false,
        message: "Usuário não encontrado"

      })

    }

    const usuario = resultados[0]

    const senhaCorreta =
      await bcrypt.compare(
        senha,
        usuario.senha
      )

    if (!senhaCorreta) {

      return res.status(401).json({

        success: false,
        message: "Senha incorreta"

      })

    }

    const token = jwt.sign(

      {
        id: usuario.id,
        email: usuario.email
      },

      "segredo_super_secreto",

      {
        expiresIn: "7d"
      }

    )

    res.json({

      success: true,

      token,

      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        tipo: usuario.tipo
      }

    })

  })

})

app.listen(3000, () => {

  console.log("Servidor rodando na porta 3000")

})