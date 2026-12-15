import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import HomePage from "./HomePage";
import { MoviesProvider } from "../contexts/MoviesContext";

// 1. Dados falsos, no mesmo formato que o TMDB devolve
const fakeMovie = (id: number) => ({
  id,
  title: `Filme ${id}`,
  overview: "Sinopse de teste",
  poster_path: null,
  backdrop_path: null,
  genre_ids: [28],
  vote_average: 8,
});

const fakeMovies = { results: [fakeMovie(1), fakeMovie(2)] };
const fakeGenres = { genres: [{ id: 28, name: "Ação" }] };

// 2. Troca o fetch de verdade por um falso
beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: URL) => ({
      ok: true,
      json: async () =>
        String(url).includes("/genre/") ? fakeGenres : fakeMovies,
    })),
  );
});

// 3. Devolve o fetch original
afterEach(() => {
  vi.unstubAllGlobals();
});

const renderHomePage = () =>
  render(
    <MemoryRouter>
      <MoviesProvider>
        <HomePage />
      </MoviesProvider>
    </MemoryRouter>,
  );

describe("HomePage - newsletter", () => {
  it("mostra erro quando o e-mail é inválido", async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.type(
      await screen.findByLabelText("Endereço de e-mail"),
      "email-invalido",
    );
    await user.click(screen.getByRole("button", { name: "Join Now" }));

    expect(
      await screen.findByText("Digite um e-mail válido!"),
    ).toBeInTheDocument();
  });

  it("mostra mensagem de sucesso quando o e-mail é válido", async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.type(
      await screen.findByLabelText("Endereço de e-mail"),
      "teste@email.com",
    );
    await user.click(screen.getByRole("button", { name: "Join Now" }));

    expect(await screen.findByText(/Inscrito com sucesso/)).toBeInTheDocument();
  });
});

describe("HomePage - busca dos filmes", () => {
  it("mostra o carregando antes de os filmes chegarem", async () => {
    renderHomePage();

    expect(screen.getByText("Carregando filmes...")).toBeInTheDocument();

    expect(
      await screen.findByLabelText("Endereço de e-mail"),
    ).toBeInTheDocument();
  });

  it("mostra a mensagem de erro quando o TMDB falha", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: false, status: 500 })),
    );

    renderHomePage();

    expect(await screen.findByRole("alert")).toHaveTextContent("Erro 500");
  });
});
