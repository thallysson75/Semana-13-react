export default function Spinner({ texto = "Carregando..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center gap-3 py-10 text-slate-600"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-red-500" />
      <p className="text-sm font-medium">{texto}</p>
    </div>
  );
}
