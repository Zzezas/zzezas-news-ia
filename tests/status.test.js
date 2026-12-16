import { describe, expect, test } from "vitest";
import { URL_BASE } from "./support/servidor.js";

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados reais do banco", async () => {
    const resposta = await fetch(`${URL_BASE}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(atualizadoEm.toISOString());
    expect(Math.abs(Date.now() - atualizadoEm.getTime())).toBeLessThan(10_000);

    const { database } = corpo.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    // A própria consulta da rota está aberta enquanto conta as conexões.
    expect(database.opened_connections).toBe(1);
  });
});

describe("Teste sem expect (quebra proposital)", () => {
  test("não verifica nada", async () => {
    await fetch(`${URL_BASE}/api/v1/status`);
  });
});
