import { expect, test, vi } from "vitest";

test("tem uma variável não usada", () => {
  const naoUsada = 1;

  expect(true).toBe(true);
});

test("usa um mock", () => {
  const consulta = vi.fn(() => "falso");

  expect(consulta()).toBe("falso");
});

test("tem um expect que nunca é executado", () => {
  const linhas = [];

  linhas.forEach((linha) => {
    expect(linha).toBe("valor");
  });
});
