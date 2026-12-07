import { describe, expect, test } from "vitest";
import { URL_BASE } from "./support/servidor.js";

describe("GET /", () => {
  test("retorna 200 e mostra a mensagem de em construção", async () => {
    const resposta = await fetch(`${URL_BASE}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toContain("Em construção");
  });
});

describe("GET em um endereço inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${URL_BASE}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
