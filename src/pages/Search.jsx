export default function Search() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white px-6 py-12">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold">
          Pesquisar empresa
        </h1>

        <p className="text-zinc-400 mt-3">
          Encontre uma empresa cadastrada para avaliar sua experiência.
        </p>

        <input
          type="text"
          placeholder="Digite o nome da empresa..."
          className="w-full mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-5 text-lg outline-none focus:border-white transition"
        />

        <div className="mt-10 flex flex-col gap-4">

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-white transition cursor-pointer">

            <h2 className="text-2xl font-bold">
              Virtex
            </h2>

            <p className="text-zinc-400 mt-2">
              Tecnologia e suporte técnico
            </p>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-white transition cursor-pointer">

            <h2 className="text-2xl font-bold">
              TechNova
            </h2>

            <p className="text-zinc-400 mt-2">
              Desenvolvimento de software
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}