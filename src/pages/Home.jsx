import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      <header className="flex items-center justify-between px-10 py-6 border-b border-zinc-800">
        <h1 className="text-2xl font-bold">
          FeedSmart
        </h1>

        <nav className="flex gap-4">
          <Link
            to="/login"
            className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
          >
            Entrar
          </Link>
        </nav>
      </header>

      <main className="flex flex-col items-center justify-center text-center px-6 py-32">

        <h1 className="text-7xl font-black max-w-4xl leading-tight">
          Transforme feedbacks em decisões inteligentes
        </h1>

        <p className="text-zinc-400 text-xl mt-8 max-w-2xl">
          O FeedSmart conecta empresas e clientes através de análises inteligentes,
          dashboards modernos e insights gerados por inteligência artificial.
        </p>

        <div className="flex gap-4 mt-10">

          <Link
            to="/search"
            className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
          >
            Avaliar empresa
          </Link>

          <Link
            to="/dashboard"
            className="border border-zinc-700 px-8 py-4 rounded-2xl font-bold hover:bg-zinc-900 transition"
          >
            Dashboard
          </Link>

        </div>

      </main>

    </div>
  )
}