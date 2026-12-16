import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { BookingProvider } from "../contexts/BookingContext";
import SnacksPage from "./SnacksPage";

const fakeSnacks = [
  {
    id: 1,
    name: "Pipoca Teste",
    category: "Pipoca",
    price: 10,
    description: "Descrição",
    badge: null,
    image: "pipoca.png",
  },
  {
    id: 2,
    name: "Suco Teste",
    category: "Bebidas",
    price: 5,
    description: "Descrição",
    badge: null,
    image: "suco.png",
  },
];

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: true, json: async () => fakeSnacks })),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const renderSnacksPage = () =>
  render(
    <MemoryRouter>
      <BookingProvider>
        <SnacksPage />
      </BookingProvider>
    </MemoryRouter>,
  );

describe("SnacksPage", () => {
  it("mostra os itens do cardápio", async () => {
    renderSnacksPage();

    expect(await screen.findByText("Pipoca Teste")).toBeInTheDocument();
    expect(screen.getByText("Suco Teste")).toBeInTheDocument();
  });

  it("filtra por categoria", async () => {
    const user = userEvent.setup();
    renderSnacksPage();

    await user.click(await screen.findByRole("button", { name: "Bebidas" }));

    expect(screen.getByText("Suco Teste")).toBeInTheDocument();
    expect(screen.queryByText("Pipoca Teste")).not.toBeInTheDocument();
  });

  it("adiciona ao carrinho e calcula o total", async () => {
    const user = userEvent.setup();
    renderSnacksPage();

    const addButtons = await screen.findAllByRole("button", {
      name: "Add to Order",
    });
    await user.click(addButtons[0]);
    await user.click(
      screen.getByRole("button", {
        name: "Aumentar quantidade de Pipoca Teste",
      }),
    );

    expect(screen.getByText("2x Pipoca Teste")).toBeInTheDocument();
    expect(screen.getByText("R$ 22.50")).toBeInTheDocument();
  });

  it("mostra erro quando o cardápio não carrega", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: false, status: 500 })),
    );
    renderSnacksPage();

    expect(await screen.findByRole("alert")).toHaveTextContent("Erro 500");
  });
});
