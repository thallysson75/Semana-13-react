import { useEffect, useState } from "react";
import { buscarPokemon } from "../services/pokeApi";
import Spinner from "./Spinner";
import ErrorMessage from "./ErrorMessage";
import PokemonCard from "./PokemonCard";

/**
 * PARTE 1 – Exercício guiado.
 *
 * Carrega automaticamente um Pokémon "destaque" quando o componente monta.
 * A função assíncrona (async/await) é declarada DENTRO do useEffect e
 * chamada logo em seguida, porque o callback do useEffect não pode ser async.
 *
 * Aqui a chamada fica no useEffect porque ela acontece sozinha, ao montar,
 * sem nenhum clique do usuário.
 */
export default function PokemonInicial({ id = 25 }) {
  const [pokemon, setPokemon] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let cancelado = false; // evita setState se o componente desmontar

    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const dados = await buscarPokemon(String(id));
        if (!cancelado) setPokemon(dados);
      } catch (e) {
        if (!cancelado) {
          setErro(
            e.tipo
              ? "A API respondeu com um erro. Tente novamente em instantes."
              : "Falha na conexão. Verifique sua internet."
          );
        }
      } finally {
        if (!cancelado) setCarregando(false);
      }
    }

    carregar();

    return () => {
      cancelado = true;
    };
  }, [id, tentativa]);

  if (carregando) return <Spinner texto="Carregando Pokémon destaque..." />;
  if (erro)
    return (
      <ErrorMessage
        mensagem={erro}
        onTentarNovamente={() => setTentativa((t) => t + 1)}
      />
    );
  return <PokemonCard pokemon={pokemon} />;
}
