import type { Snack } from "../data/snacks";

export async function fetchSnacks(): Promise<Snack[]> {
  const response = await fetch("/snacks.json");

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao carregar o cardápio de snacks`);
  }

  try {
    return (await response.json()) as Snack[];
  } catch {
    throw new Error("O cardápio veio de um formato inválido");
  }
}
