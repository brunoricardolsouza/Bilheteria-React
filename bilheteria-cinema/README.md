# 🎬 Cineplex — Bilheteria de Cinema

Aplicação de bilheteria de cinema construída em React + TypeScript, cobrindo o fluxo completo de compra de ingresso: escolha do filme, sessão, assentos (com opção de meia-entrada/inteira), combos de bomboniere, checkout e confirmação da compra. O catálogo de filmes vem da **API do TMDB**.

**🔗 Deploy ao vivo:** [bilheteria-react.vercel.app](https://bilheteria-react.vercel.app/)

> Projeto de estudo com foco em React (hooks essenciais e personalizados, Context API), TypeScript, consumo de API, formulários com validação e testes automatizados — construído do zero como peça de portfólio.

---

## 📸 Fluxo da aplicação

`Home` → `Filme (sessão + assentos)` → `Bomboniere` → `Checkout` → `Confirmação`

## ✨ Funcionalidades

- Catálogo de filmes em cartaz **vindo da API do TMDB**, com destaque, carrossel e filtro por gênero gerado a partir dos dados
- Busca na barra de navegação com _debounce_ e sugestões com pôster
- Seleção de data, horário e assentos por mapa interativo (com assentos reservados simulados)
- Escolha de ingresso **meia-entrada ou inteira** por assento, com cálculo de preço proporcional
- Bomboniere com cardápio carregado de um arquivo JSON, filtro por categoria e carrinho com controle de quantidade
- Estados de **carregando** e **erro** em todas as telas que buscam dados
- Checkout com formulário de dados do cliente, cupom de desconto e método de pagamento (validação completa via Zod)
- Resumo de pedido com subtotal, taxa de conveniência e imposto calculados dinamicamente
- Confirmação da compra com ticket digital (QR code ilustrativo) e opção de impressão
- **Persistência via `localStorage`**: o progresso da compra sobrevive a um recarregamento de página
- Página 404 e rótulos de acessibilidade nos controles interativos

## 🛠️ Tecnologias

| Tecnologia                                                                      | Uso                                                  |
| ------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [React 19](https://react.dev/)                                                  | Biblioteca de UI, hooks essenciais e personalizados  |
| [TypeScript](https://www.typescriptlang.org/)                                   | Tipagem estática em todo o projeto                   |
| [Vite](https://vite.dev/)                                                       | Build tool e dev server                              |
| [React Router](https://reactrouter.com/)                                        | Roteamento client-side (SPA)                         |
| [React Hook Form](https://react-hook-form.com/)                                 | Gerenciamento de formulários                         |
| [Zod](https://zod.dev/)                                                         | Validação de schema, integrada ao React Hook Form    |
| [Tailwind CSS](https://tailwindcss.com/)                                        | Estilização utility-first                            |
| [TMDB API](https://developer.themoviedb.org/)                                   | Dados dos filmes (títulos, sinopses, notas, imagens) |
| [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) | Testes automatizados                                 |
| [Vercel](https://vercel.com/)                                                   | Deploy e hospedagem                                  |

## 🏗️ Arquitetura

**Estado da reserva.** Filme, sessão, assentos, snacks e dados do cliente ficam num único **Context API** (`BookingContext`), consumido pelas páginas através do hook `useBooking`. Esse estado é sincronizado com o `localStorage` pelo hook genérico `useLocalStorage`.

**Busca de dados.** A comunicação fica separada em camadas:

1. `services/` — faz as requisições e trata os erros. No caso do TMDB, também converte o formato da API para o tipo `Movie` do projeto (padrão _mapper_).
2. `hooks/` — `useMovies` e `useSnacks` controlam os estados de `loading`, `error` e dados, sem atualizar o estado após a desmontagem.
3. `contexts/MoviesContext.tsx` — busca os filmes **uma única vez** e compartilha com Home, página do filme e barra de busca.

A página do filme é dividida em dois componentes: `MoviePage` (aguarda os dados e trata carregando, erro e filme não encontrado) e `MovieDetails` (só é criado quando o filme já existe, o que garante os valores iniciais corretos dos hooks).

```
public/
└── snacks.json            # Cardápio da bomboniere
src/
├── components/
│   ├── layout/            # Navbar, Footer, Logo
│   └── movie/             # MovieCard
├── contexts/
│   ├── BookingContext.tsx # Estado global da reserva + useBooking()
│   └── MoviesContext.tsx  # Filmes compartilhados + useMoviesContext()
├── data/
│   ├── movies.ts          # Tipos Movie, Session, ShowTime
│   └── snacks.ts          # Tipo Snack
├── hooks/
│   ├── useLocalStorage.ts # useState sincronizado com localStorage
│   ├── useDebounce.ts     # Atrasa um valor (usado na busca)
│   ├── useMovies.ts       # Busca os filmes
│   └── useSnacks.ts       # Busca o cardápio
├── pages/                 # Home, Movie, Snacks, Checkout, Confirmation, NotFound
├── Schemas/               # Schemas Zod (checkout, cupom, newsletter)
├── services/
│   ├── tmdb.ts            # Cliente da API do TMDB + mapper
│   └── snacks.ts          # Carrega o cardápio
├── utils/
│   ├── sessions.ts        # Gera as sessões (datas e horários)
│   └── ticket.ts          # Cálculo de preço por tipo de ingresso
└── App.tsx                # Rotas e providers
```

## 🧪 Testes

```bash
npm test
```

Testes com Vitest e React Testing Library, cobrindo funções puras, componentes, o contexto da reserva e as páginas inicial e de bomboniere (incluindo os estados de carregando e erro). Nos testes que buscam dados, o `fetch` é substituído por uma versão falsa, então eles não dependem de internet.

## 🚀 Como rodar localmente

```bash
cd bilheteria-cinema
npm install
```

Crie um arquivo `.env.local` dentro da pasta `bilheteria-cinema` com o seu token de leitura do TMDB ([como obter](https://developer.themoviedb.org/docs/getting-started)):

```
VITE_TMDB_TOKEN=seu_token_aqui
```

```bash
npm run dev
```

> Variáveis com prefixo `VITE_` são incluídas no código enviado ao navegador. O token usado é o de **leitura**, adequado a este projeto de portfólio.

## 🗺️ Próximos passos

- Backend próprio (Node + Express + SQL) para o cardápio e os pedidos
- Cadastro e login **opcionais**, com histórico de compras e cupons para usuários cadastrados
- Melhorias de responsividade e desempenho

## 📝 Observações

- Os **filmes** vêm do TMDB. **Sessões, horários e assentos reservados** são simulados localmente, pois não existem em APIs públicas de filmes.
- O **cardápio de snacks** é um JSON estático que simula uma API.

---

_This product uses the TMDB API but is not endorsed or certified by TMDB._
O README descreve o projeto já limpo, e faltam duas coisas da etapa 6 antes do commit: tirar o array do data/snacks.ts (ele ainda está lá) e renomear SnackPage.test.tsx para SnacksPage.test.tsx.
