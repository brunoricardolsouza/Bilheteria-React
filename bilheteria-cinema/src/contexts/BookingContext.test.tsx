import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import type { ReactNode } from "react";
import { BookingProvider, useBooking } from "./BookingContext";
import type { Snack } from "../data/snacks";

const wrapper = ({ children }: { children: ReactNode }) => (
  <BookingProvider>{children}</BookingProvider>
);

beforeEach(() => {
  localStorage.clear();
});

describe("BookingContext - assentos", () => {
  it("Adiciona um assento com o tipo escolhido", () => {
    const { result } = renderHook(() => useBooking(), { wrapper });

    act(() => {
      result.current.toggleSeat("D6", "half");
    });

    expect(result.current.selectedSeats).toEqual([
      { seatId: "D6", ticketType: "half" },
    ]);
  });

  it("Remova o assento quando ele é alternado de novo", () => {
    const { result } = renderHook(() => useBooking(), { wrapper });

    act(() => {
      result.current.toggleSeat("D6", "full");
    });

    act(() => {
      result.current.toggleSeat("D6", "full");
    });

    expect(result.current.selectedSeats).toEqual([]);
  });

  it("clearSeats remove todos os assentos selecionados", () => {
    const { result } = renderHook(() => useBooking(), { wrapper });

    act(() => {
      result.current.toggleSeat("D6", "full");
      result.current.toggleSeat("D7", "half");
    });
    act(() => {
      result.current.clearSeats();
    });

    expect(result.current.selectedSeats).toEqual([]);
  });
});

const mockSnack: Snack = {
  id: 1,
  name: "Pipoca Jumbo Cinema",
  category: "Pipoca",
  price: 32.5,
  description: "Descrição de teste",
  badge: null,
  image: "https://placehold.co/400x300",
};

describe("BookingContext - snacks", () => {
  it("Adiciona um snack novo com a quantidade informada ao carrinho", () => {
    const { result } = renderHook(() => useBooking(), { wrapper });

    act(() => {
      result.current.updateSnackQuantity(mockSnack, 2);
    });

    expect(result.current.selectedSnacks).toEqual([
      { snack: mockSnack, quantity: 2 },
    ]);
  });
});

it("Atualiza a quantidade de um snack já existente no carrinho", () => {
  const { result } = renderHook(() => useBooking(), { wrapper });

  act(() => {
    result.current.updateSnackQuantity(mockSnack, 1);
  });
  act(() => {
    result.current.updateSnackQuantity(mockSnack, 3);
  });

  expect(result.current.selectedSnacks).toEqual([
    { snack: mockSnack, quantity: 3 },
  ]);
});

it("Remove o snack do carrinho quando a quantidade é atualizada para 0", () => {
  const { result } = renderHook(() => useBooking(), { wrapper });

  act(() => {
    result.current.updateSnackQuantity(mockSnack, 2);
  });
  act(() => {
    result.current.updateSnackQuantity(mockSnack, 0);
  });

  expect(result.current.selectedSnacks).toEqual([]);
});

describe("BookingContext - resetBooking", () => {
  it("Limpa os assentos, snacks e dados do cliente", () => {
    const { result } = renderHook(() => useBooking(), { wrapper });

    act(() => {
      result.current.toggleSeat("D6", "full");
      result.current.updateSnackQuantity(mockSnack, 2);
      result.current.setCustomerData({
        name: "Bruno Ricardo",
        email: "bruno.ricardo@example.com",
      });
    });
    act(() => {
      result.current.resetBooking();
    });

    expect(result.current.selectedSeats).toEqual([]);
    expect(result.current.selectedSnacks).toEqual([]);
    expect(result.current.customerData).toBeNull();
  });
});
