import { useEffect, useState } from "react"

export default function Dashboard() {

  const [feedbacks, setFeedbacks] = useState([])


  buscarFeedbacks()
  
  useEffect(() => {


  }, [])

  async function buscarFeedbacks() {

    try {

      const resposta = await fetch(
        "http://localhost:3000/feedbacks"
      )

      const dados = await resposta.json()

      setFeedbacks(dados)

    } catch (erro) {

      console.log(erro)

    }

  }

  const totalAvaliacoes = feedbacks.length

  const mediaAvaliacoes =
    feedbacks.length > 0
      ? (
          feedbacks.reduce((acc, item) => acc + item.nota, 0)
          / feedbacks.length
        ).toFixed(1)
      : 0

  const negativos =
    feedbacks.filter((item) => item.nota <= 2).length

  return (

    <div className="min-h-screen bg-zinc-950 text-white p-8">

      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between">

          <div>
            <h1 className="text-5xl font-bold">
              Dashboard
            </h1>

            <p className="text-zinc-400 mt-2">
              Visão geral dos feedbacks da empresa
            </p>
          </div>

          <button className="bg-white text-black px-6 py-3 rounded-2xl font-bold">
            Exportar relatório
          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

            <p className="text-zinc-400">
              Avaliações totais
            </p>

            <h2 className="text-5xl font-bold mt-4">
              {totalAvaliacoes}
            </h2>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

            <p className="text-zinc-400">
              Satisfação média
            </p>

            <h2 className="text-5xl font-bold mt-4">
              {mediaAvaliacoes}⭐
            </h2>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

            <p className="text-zinc-400">
              Feedbacks negativos
            </p>

            <h2 className="text-5xl font-bold mt-4">
              {negativos}
            </h2>

          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

            <h2 className="text-3xl font-bold">
              Insights da IA
            </h2>

            <div className="mt-6 flex flex-col gap-4">

              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">

                <p className="font-semibold">
                  Problema detectado:
                </p>

                <p className="text-zinc-400 mt-2">
                  Muitos clientes relataram demora no suporte.
                </p>

              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">

                <p className="font-semibold">
                  Sugestão da IA:
                </p>

                <p className="text-zinc-400 mt-2">
                  Melhorar tempo de resposta da equipe.
                </p>

              </div>

            </div>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

            <h2 className="text-3xl font-bold">
              Últimos feedbacks
            </h2>

            <div className="mt-6 flex flex-col gap-4">

              {feedbacks.map((feedback) => (

                <div
                  key={feedback.id}
                  className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5"
                >

                  <p className="font-semibold text-2xl">
                    {"⭐".repeat(feedback.nota)}
                  </p>

                  <p className="text-zinc-400 mt-2">
                    {feedback.comentario}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}