const CORES_TIPO = {
  normal: "bg-stone-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  electric: "bg-yellow-400 text-slate-900",
  grass: "bg-green-500",
  ice: "bg-cyan-300 text-slate-900",
  fighting: "bg-red-700",
  poison: "bg-purple-500",
  ground: "bg-amber-600",
  flying: "bg-indigo-300 text-slate-900",
  psychic: "bg-pink-500",
  bug: "bg-lime-500 text-slate-900",
  rock: "bg-yellow-700",
  ghost: "bg-violet-700",
  dragon: "bg-indigo-600",
  dark: "bg-slate-700",
  steel: "bg-slate-400 text-slate-900",
  fairy: "bg-pink-300 text-slate-900",
};

const ROTULOS_STATS = {
  hp: "HP",
  attack: "Ataque",
  defense: "Defesa",
  "special-attack": "Atq. Esp.",
  "special-defense": "Def. Esp.",
  speed: "Velocidade",
};

export default function PokemonCard({ pokemon }) {
  return (
    <article className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200">
      <div className="bg-gradient-to-b from-slate-100 to-white p-6 text-center">
        <p className="text-sm font-semibold text-slate-400">
          #{String(pokemon.id).padStart(3, "0")}
        </p>
        {pokemon.imagem ? (
          <img
            src={pokemon.imagem}
            alt={pokemon.nome}
            className="mx-auto h-48 w-48 object-contain drop-shadow-md"
          />
        ) : (
          <div className="mx-auto flex h-48 w-48 items-center justify-center text-6xl">
            ❔
          </div>
        )}
        <h2 className="mt-2 text-2xl font-extrabold capitalize text-slate-800">
          {pokemon.nome}
        </h2>
        <div className="mt-3 flex justify-center gap-2">
          {pokemon.tipos.map((tipo) => (
            <span
              key={tipo}
              className={`rounded-full px-3 py-1 text-xs font-bold capitalize text-white ${
                CORES_TIPO[tipo] ?? "bg-slate-500"
              }`}
            >
              {tipo}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-slate-100 px-6 py-4 text-center">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">Altura</p>
          <p className="font-semibold text-slate-700">{pokemon.altura} m</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">Peso</p>
          <p className="font-semibold text-slate-700">{pokemon.peso} kg</p>
        </div>
      </div>

      <ul className="space-y-2 border-t border-slate-100 px-6 py-4">
        {pokemon.stats.map((s) => (
          <li key={s.nome} className="flex items-center gap-3 text-sm">
            <span className="w-24 text-slate-500">
              {ROTULOS_STATS[s.nome] ?? s.nome}
            </span>
            <span className="w-8 text-right font-semibold text-slate-700">
              {s.valor}
            </span>
            <div className="h-2 flex-1 rounded-full bg-slate-100">
              <div
                className="h-2 rounded-full bg-red-500"
                style={{ width: `${Math.min((s.valor / 150) * 100, 100)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}
