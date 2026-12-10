const BASE_URL = "https://pokeapi.co/api/v2";

/**
 * Busca um Pokémon pelo nome ou número na PokeAPI.
 *
 * - Erro de REDE (sem conexão, DNS, CORS): o próprio fetch rejeita a Promise
 *   e o erro cai no catch de quem chamou.
 * - Erro HTTP (404, 500...): o fetch NÃO rejeita sozinho, por isso checamos
 *   `resposta.ok` e lançamos o erro manualmente.
 *
 * Erros lançados carregam uma propriedade `tipo`:
 *   "nao-encontrado" -> 404
 *   "http"           -> demais status != 2xx
 */
export async function buscarPokemon(termo) {
  const consulta = termo.trim().toLowerCase();

  const resposta = await fetch(`${BASE_URL}/pokemon/${encodeURIComponent(consulta)}`);

  if (!resposta.ok) {
    if (resposta.status === 404) {
      const erro = new Error("Pokémon não encontrado");
      erro.tipo = "nao-encontrado";
      throw erro;
    }
    const erro = new Error(`Erro HTTP ${resposta.status}`);
    erro.tipo = "http";
    throw erro;
  }

  const dados = await resposta.json();

  // Validação / normalização: só devolvemos o que a interface usa.
  return {
    id: dados.id,
    nome: dados.name,
    imagem:
      dados.sprites?.other?.["official-artwork"]?.front_default ??
      dados.sprites?.front_default ??
      null,
    tipos: dados.types.map((t) => t.type.name),
    altura: dados.height / 10, // decímetros -> metros
    peso: dados.weight / 10, // hectogramas -> kg
    stats: dados.stats.map((s) => ({ nome: s.stat.name, valor: s.base_stat })),
  };
}
