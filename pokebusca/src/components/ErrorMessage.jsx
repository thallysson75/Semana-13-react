export default function ErrorMessage({ mensagem, onTentarNovamente }) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 p-6 text-center shadow-sm"
    >
      <div className="text-4xl" aria-hidden="true">
        ⚠️
      </div>
      <h2 className="mt-2 text-lg font-bold text-red-700">Algo deu errado</h2>
      <p className="mt-1 text-sm text-red-600">{mensagem}</p>
      {onTentarNovamente && (
        <button
          onClick={onTentarNovamente}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
}
