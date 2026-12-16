# 🎬 Cineplex — Bilheteria de Cinema

Aplicação de bilheteria de cinema construída em React + TypeScript, cobrindo o fluxo completo de compra de ingresso: escolha do filme, sessão, assentos (com opção de meia-entrada/inteira), combos de bomboniere, checkout e confirmação da compra. O catálogo de filmes vem da **API do TMDB**.

**🔗 Deploy ao vivo:** [bilheteria-react.vercel.app](https://bilheteria-react.vercel.app/)

> Projeto de estudo com foco em React (hooks essenciais e personalizados, Context API), TypeScript, consumo de API, formulários com validação e testes automatizados — construído do zero como peça de portfólio.

---

## 📸 Fluxo da aplicação

`Home` → `Filme (sessão + assentos)` → `Bomboniere` → `Checkout` → `Confirmação`

## ✨ Funcionalidades

- Catálogo de filmes em cartaz **vindo da API do TMDB**, com destaque, filtro por gênero (gerado a partir dos dados da API) e estados de carregando e erro
- Busca na barra de navegação com *debounce* e sugestões com pôster
- Seleção de data, horário e assentos por mapa interativo (com assentos reservados simulados)
- Escolha de ingresso **meia-entrada ou inteira** por assento, com cálculo de preço proporcional
- Bomboniere com filtro por categoria e carrinho com controle de quantidade
- Checkout com formulário de dados do cliente, cupom de desconto e método de pagamento (validação completa via Zod)
- Resumo de pedido com subtotal, taxa de conveniência e imposto calculados dinamicamente
- Confirmação da compra com ticket digital (QR code) e opção de impressão
- **Persistência via `localStorage`**: o progresso da compra sobrevive a um recarregamento de página
- Página 404 e rótulos de acessibilidade (`aria-label`, `label`/`htmlFor`) nos controles interativos

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| [React 19](https://react.dev/) | Biblioteca de UI, hooks essenciais e personalizados |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática em todo o projeto |
| [Vite](https://vite.dev/) | Build tool e dev server |
| [React Router](https://reactrouter.com/) | Roteamento client-side (SPA) |
| [React Hook Form](https://react-hook-form.com/) | Gerenciamento de formulários |
| [Zod](https://zod.dev/) | Validação de schema, integrada ao React Hook Form |
| [Tailwind CSS](https://tailwindcss.com/) | Estilização utility-first |
| [TMDB API](https://www.themoviedb.org/documentation/api) | Dados dos filmes (títulos, sinopses, notas, pôsteres) |
| [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) | Testes automatizados |
| [Vercel](https://vercel.com/) | Deploy e hospedagem |

## 🏗️ Arquitetura

**Estado da reserva.** Filme, sessão, assentos, snacks e dados do cliente ficam num único **Context API** (`BookingContext`), consumido pelas páginas através do hook `useBooking`. Esse estado é sincronizado com o `localStorage` pelo hook genérico `useLocalStorage`, então a compra em andamento não se perde ao recarregar a página.

**Dados dos filmes.** A comunicação com o TMDB é separada em camadas:

1. `services/tmdb.ts` — faz as requisições (`fetch` com token Bearer, verificação de `response.ok`, busca de filmes e gêneros em paralelo com `Promise.all`) e converte o formato da API para o tipo `Movie` do projeto (padrão *mapper*).
2. `hooks/useMovies.ts` — controla os estados de `loading`, `error` e `movies`, com proteção contra atualização de estado após a desmontagem do componente.
3. `contexts/MoviesContext.tsx` — chama o hook **uma única vez** e compartilha o resultado com Home, página do filme e barra de busca, evitando requisições repetidas.

A página do filme é dividida em dois componentes: `MoviePage` (aguarda os dados e trata carregando, erro e filme não encontrado) e `MovieDetails` (só é criado quando o filme já existe, o que garante que os valores iniciais dos hooks estejam corretos).

```
src/
├── components/
│   ├── layout/            # Navbar, Footer, Logo
│   └── movie/             # MovieCard
├── contexts/
│   ├── BookingContext.tsx # Estado global da reserva + useBooking()
│   └── MoviesContext.tsx  # Filmes da API compartilhados + useMoviesContext()
├── data/
│   ├── movies.ts          # Tipos Movie, Session, ShowTime
│   └── snacks.ts          # Catálogo de bomboniere (mock)
├── hooks/
│   ├── useLocalStorage.ts # useState sincronizado com localStorage
│   ├── useDebounce.ts     # Atrasa um valor (usado na busca)
│   └── useMovies.ts       # Busca os filmes: loading, erro e dados
├── pages/                 # Home, Movie, Snacks, Checkout, Confirmation, NotFound
├── Schemas/               # Schemas Zod (checkout, cupom, newsletter)
├── services/
│   └── tmdb.ts            # Cliente da API do TMDB + mapper
├── utils/
│   ├── sessions.ts        # Gera as sessões (datas e horários)
│   └── ticket.ts          # Cálculo de preço por tipo de ingresso
└── App.tsx                # Rotas e providers
```

## 🧪 Testes

```bash
npm test
```

Testes com Vitest e React Testing Library, cobrindo funções puras, componentes, o contexto da reserva e a página inicial. Nos testes que dependem da API, o `fetch` é substituído por uma versão falsa, então eles não dependem de internet.

## 🚀 Como rodar localmente

```bash
npm install
```

Crie um arquivo `.env.local` na raiz do projeto com o seu token de leitura do TMDB ([como obter](https://developer.themoviedb.org/docs/getting-started)):

```
VITE_TMDB_TOKEN=seu_token_aqui
```

```bash
npm run dev
```

> Variáveis com prefixo `VITE_` são incluídas no código enviado ao navegador. O token usado é o de **leitura**, adequado a este projeto de portfólio.

## 📝 Observações

- Os **filmes** vêm do TMDB. **Sessões, horários, assentos reservados e snacks** são gerados/simulados localmente, pois não existem em APIs públicas de filmes.
- Os dados do cardápio de snacks ainda são mockados, e a migração para um arquivo carregado de forma assíncrona está planejada.
