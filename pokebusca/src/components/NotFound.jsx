export default function NotFound({ termo, onLimpar }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div className="text-5xl" aria-hidden="true">
        🔍
      </div>
      <h2 className="mt-3 text-xl font-bold text-slate-800">Nada por aqui...</h2>
      <p className="mt-2 text-sm text-slate-600">
        Não encontramos nenhum Pokémon chamado{" "}
        <span className="font-semibold text-slate-800">“{termo}”</span>. Confira
        a grafia ou tente buscar pelo número da Pokédex.
      </p>
      <button
        onClick={onLimpar}
        className="mt-5 rounded-lg bg-slate-800 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
      >
        Limpar busca
      </button>
    </div>
  );
}
