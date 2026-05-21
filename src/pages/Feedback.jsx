import { useState } from "react"

export default function Feedback() {

  const [nota, setNota] = useState(0)
  const [comentario, setComentario] = useState("")

  async function enviarFeedback() {

    const novoFeedback = {
      empresa: "Virtex",
      nota,
      comentario,
    }

    try {

      const resposta = await fetch("http://localhost:3000/feedback", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(novoFeedback)

      })

      const dados = await resposta.json()

      console.log(dados)

      alert("Feedback enviado com sucesso!")

      setNota(0)
      setComentario("")

    } catch (erro) {

      console.log(erro)

      alert("Erro ao enviar feedback")

    }

  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white px-6 py-12">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-5xl font-bold">
          Avaliar empresa
        </h1>

        <p className="text-zinc-400 mt-3">
          Compartilhe sua experiência com a empresa.
        </p>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mt-10">

          <h2 className="text-3xl font-bold">
            Virtex
          </h2>

          <p className="text-zinc-400 mt-2">
            Tecnologia e suporte técnico
          </p>

          <div className="mt-8">

            <p className="text-lg mb-4">
              Como foi sua experiência?
            </p>

            <div className="flex gap-3 text-4xl">

              {[1,2,3,4,5].map((estrela) => (

                <button
                  key={estrela}
                  onClick={() => setNota(estrela)}
                  className={
                    estrela <= nota
                      ? "scale-110"
                      : "opacity-40"
                  }
                >
                  ⭐
                </button>

              ))}

            </div>

          </div>

          <div className="mt-8">

            <p className="text-lg mb-4">
              Conte mais detalhes
            </p>

            <textarea
              placeholder="Descreva sua experiência..."
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              className="w-full h-40 bg-zinc-950 border border-zinc-800 rounded-2xl p-5 outline-none resize-none focus:border-white transition"
            />

          </div>

          <button
            onClick={enviarFeedback}
            className="w-full mt-8 bg-white text-black py-4 rounded-2xl font-bold hover:scale-[1.01] transition"
          >
            Enviar feedback
          </button>

        </div>

      </div>

    </div>
  )
}