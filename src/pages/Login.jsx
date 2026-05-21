import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")

  async function entrar(e) {

    e.preventDefault()

    console.log("Tentando login...")

    try {

      const resposta = await fetch(
        "http://localhost:3000/login",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email,
            senha
          })

        }
      )

      const dados = await resposta.json()

      console.log(dados)

      if (dados.success) {

        localStorage.setItem(
          "token",
          dados.token
        )

        localStorage.setItem(
          "usuario",
          JSON.stringify(dados.usuario)
        )

        alert("Login realizado!")

        navigate("/")

      } else {

        alert(
          dados.message ||
          "Erro no login"
        )

      }

    } catch (erro) {

      console.log(erro)

      alert("Erro no servidor")

    }

  }

  return (

    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 w-full max-w-md">

        <h1 className="text-white text-4xl font-bold text-center">
          Login
        </h1>

        <p className="text-zinc-400 text-center mt-2">
          Entre na sua conta FeedSmart
        </p>

        <form
          onSubmit={entrar}
          className="mt-8 flex flex-col gap-4"
        >

          <input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-4 text-white outline-none"
          />

          <input
            type="password"
            placeholder="Sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-4 text-white outline-none"
          />

          <button
            type="submit"
            className="bg-white text-black py-4 rounded-xl font-bold"
          >
            Entrar
          </button>

        </form>

      </div>

    </div>

  )

}
