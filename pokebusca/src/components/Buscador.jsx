import { useState } from "react";
import { buscarPokemon } from "../services/pokeApi";
import Spinner from "./Spinner";
import ErrorMessage from "./ErrorMessage";
import NotFound from "./NotFound";
import PokemonCard from "./PokemonCard";

/**
 * PARTE 2 e 3 – Buscador com formulário.
 *
 * Status possíveis da busca:
 *   "idle"            -> nada buscado ainda
 *   "loading"         -> requisição em andamento
 *   "success"         -> dados recebidos
 *   "error"           -> falha de rede / erro HTTP (ex.: 500)
 *   "not-found"       -> API respondeu 404 (PARTE 3)
 *
 * A chamada à API fica no handler de submit (e NÃO no useEffect), porque
 * é disparada por uma ação do usuário.
 */
export default function Buscador() {
  const [termo, setTermo] = useState("");
  const [termoBuscado, setTermoBuscado] = useState("");
  const [status, setStatus] = useState("idle");
  const [pokemon, setPokemon] = useState(null);
  const [mensagemErro, setMensagemErro] = useState("");

  async function executarBusca(valor) {
    setStatus("loading");
    setPokemon(null);
    setTermoBuscado(valor);

    try {
      const dados = await buscarPokemon(valor);
      setPokemon(dados);
      setStatus("success");
    } catch (e) {
      if (e.tipo === "nao-encontrado") {
        setStatus("not-found");
      } else if (e.tipo === "http") {
        setMensagemErro("O servidor da API retornou um erro. Tente novamente mais tarde.");
        setStatus("error");
      } else {
        setMensagemErro("Falha na conexão. Verifique sua internet e tente novamente.");
        setStatus("error");
      }
    }
  }

  function handleSubmit(evento) {
    evento.preventDefault();
    const valor = termo.trim();
    if (!valor) return;
    executarBusca(valor);
  }

  function limpar() {
    setTermo("");
    setTermoBuscado("");
    setPokemon(null);
    setMensagemErro("");
    setStatus("idle");
  }

  return (
    <section>
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-md gap-2">
        <input
          type="text"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Nome ou número (ex.: charizard, 6)"
          aria-label="Buscar Pokémon"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-800 shadow-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
        />
        <button
          type="submit"
          disabled={status === "loading" || !termo.trim()}
          className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Buscar
        </button>
      </form>

      <div className="mt-8">
        {status === "idle" && (
          <p className="text-center text-sm text-slate-500">
            Digite o nome ou o número de um Pokémon para começar.
          </p>
        )}
        {status === "loading" && <Spinner texto={`Buscando “${termoBuscado}”...`} />}
        {status === "error" && (
          <ErrorMessage
            mensagem={mensagemErro}
            onTentarNovamente={() => executarBusca(termoBuscado)}
          />
        )}
        {status === "not-found" && <NotFound termo={termoBuscado} onLimpar={limpar} />}
        {status === "success" && pokemon && (
          <div className="space-y-4">
            <PokemonCard pokemon={pokemon} />
            <div className="text-center">
              <button
                onClick={limpar}
                className="text-sm font-medium text-slate-500 underline hover:text-slate-700"
              >
                Limpar busca
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
