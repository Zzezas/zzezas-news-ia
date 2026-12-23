import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.{js,mjs}"],
    // Sobe o `next start` antes dos testes e o desliga ao final.
    globalSetup: ["tests/support/global-setup.js"],
    // Reprova o teste que termina sem executar nenhum `expect`.
    expect: { requireAssertions: true },
  },
});
