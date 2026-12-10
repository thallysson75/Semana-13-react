import { useState } from "react";
import Buscador from "./components/Buscador";
import PokemonInicial from "./components/PokemonInicial";

export default function App() {
  const [aba, setAba] = useState("buscador");

  const classeAba = (nome) =>
    `rounded-full px-4 py-1.5 text-sm font-semibold transition ${
      aba === nome
        ? "bg-red-600 text-white shadow"
        : "bg-white text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">
            Poké<span className="text-red-600">Busca</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            React + Tailwind consumindo a PokeAPI
          </p>
          <nav className="mt-4 inline-flex gap-2 rounded-full bg-slate-200 p-1">
            <button className={classeAba("buscador")} onClick={() => setAba("buscador")}>
              Buscador
            </button>
            <button className={classeAba("inicial")} onClick={() => setAba("inicial")}>
              Destaque (useEffect)
            </button>
          </nav>
        </header>

        <main>{aba === "buscador" ? <Buscador /> : <PokemonInicial id={25} />}</main>
      </div>
    </div>
  );
}
