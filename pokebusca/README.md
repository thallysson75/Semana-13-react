# PokéBusca

App React que consome a [PokeAPI](https://pokeapi.co/) com estados de **loading**, **erro**, **sucesso** e **não encontrado**, estilizado com Tailwind CSS.

🔗 **Repositório:** _cole aqui o link do seu GitHub_

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── App.jsx                      # Abas: Buscador e Destaque
├── services/pokeApi.js          # Função assíncrona de busca (fetch + response.ok)
└── components/
    ├── PokemonInicial.jsx       # Parte 1 – async/await dentro do useEffect
    ├── Buscador.jsx             # Partes 2 e 3 – formulário, estados e "não encontrado"
    ├── PokemonCard.jsx          # Card Tailwind com os dados
    ├── Spinner.jsx              # Estado Loading
    ├── ErrorMessage.jsx         # Estado Error
    └── NotFound.jsx             # Estado Vazio / 404 com botão "Limpar"
```

## O que cada parte entrega

| Parte | Onde está | O que faz |
|-------|-----------|-----------|
| 1 – Manipulação e validação de dados | `PokemonInicial.jsx` + `services/pokeApi.js` | Função `async/await` chamada dentro de um `useEffect`; valida `response.ok` e normaliza os dados |
| 2 – Mini projeto | `Buscador.jsx` | Formulário com `useState`; estados Loading, Error e Success; dados em Card Tailwind |
| 3 – Desafio | `Buscador.jsx` + `NotFound.jsx` | Se a API retorna 404, mostra tela amigável com botão **Limpar** que reseta a busca |
| 4 – Reflexão | abaixo | Respostas teóricas |

## Parte 4 – Reflexão

### Por que o `useEffect` é o local ideal para chamadas de API?

Chamar uma API é um **efeito colateral**: algo que acontece fora do fluxo de renderização do React. O corpo do componente roda a cada renderização, então um `fetch` colocado diretamente ali seria executado de novo a cada atualização de estado, e como a resposta atualiza o estado, isso causaria um **loop infinito** de requisições.

O `useEffect` resolve isso porque:

- roda **depois** da renderização, sem bloquear a tela;
- só roda quando as **dependências** mudam (com `[]`, roda uma única vez, ao montar);
- permite uma função de **limpeza** (`return () => ...`), usada aqui para ignorar respostas de um componente já desmontado.

Vale a ressalva: o `useEffect` é o lugar certo para chamadas que acontecem **sozinhas** (ao abrir a tela, ou quando uma prop muda). Quando a busca é disparada por uma **ação do usuário**, como o clique em "Buscar", a chamada fica no **handler do evento** (`handleSubmit`). É o que fazemos em `Buscador.jsx`.

### Como `try/catch` e `response.ok` ajudam a lidar com erros?

Existem dois tipos de falha, e o `fetch` trata cada um de um jeito:

1. **Erro de rede** (sem internet, DNS, servidor fora do ar): o `fetch` **rejeita** a Promise. O `try/catch` captura essa exceção e permite mostrar uma mensagem como "Falha na conexão".
2. **Erro HTTP** (404, 500...): o servidor respondeu, então a Promise **é resolvida normalmente**, sem exceção. O `fetch` não considera isso um erro. Por isso verificamos `response.ok` (que é `true` só para status 200–299) e, se for `false`, lançamos o erro com `throw new Error(...)`.

Com `response.ok` transformando erros HTTP em exceções, o `catch` passa a tratar **os dois casos num único lugar**. Na aplicação, diferenciamos ainda o 404 (Pokémon não existe → tela "não encontrado") dos demais erros (tela de erro com "Tentar novamente"). O `finally` garante que o estado de loading termine em qualquer cenário.
