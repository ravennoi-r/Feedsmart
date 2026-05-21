import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Register() {

  const navigate = useNavigate()

  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [tipo, setTipo] = useState("cliente")

  async function cadastrar(e) {

    e.preventDefault()

    try {

      const resposta = await fetch(
        "http://localhost:3000/register",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            nome,
            email,
            senha,
            tipo
          })

        }
      )

      const dados = await resposta.json()

      console.log(dados)

      if (dados.success) {

        alert("Conta criada!")

        navigate("/login")

      } else {

        alert(
          dados.erro ||
          dados.message ||
          "Erro ao cadastrar"
        )

      }

    } catch (erro) {

      console.log(erro)

      alert(erro.message)

    }

  }

  return (

    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 w-full max-w-md">

        <h1 className="text-white text-4xl font-bold text-center">
          Criar conta
        </h1>

        <p className="text-zinc-400 text-center mt-2">
          Cadastre-se no FeedSmart
        </p>

        <form
          onSubmit={cadastrar}
          className="mt-8 flex flex-col gap-4"
        >

          <input
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-4 text-white outline-none"
          />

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

          <select

            value={tipo}

            onChange={(e) => setTipo(e.target.value)}

            className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-4 text-white outline-none"

          >

            <option value="cliente">
              Cliente
            </option>

            <option value="empresa">
              Empresa
            </option>

          </select>

          <button
            type="submit"
            className="bg-white text-black py-4 rounded-xl font-bold hover:scale-[1.02] transition"
          >
            Criar conta
          </button>

        </form>

      </div>

    </div>

  )

}