import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const SEM_MOCKS =
  "Mocks são proibidos: os testes usam o servidor e o banco de verdade (ver AGENTS.md).";

const eslintConfig = defineConfig([
  // Regras recomendadas do JavaScript.
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  // Regras recomendadas do Vitest, só nos arquivos de teste.
  {
    files: ["tests/**/*.test.{js,mjs}"],
    ...vitest.configs.recommended,
  },
  // Proíbe mocks em tudo que os testes usam, inclusive nos arquivos de apoio.
  {
    files: ["tests/**/*.{js,mjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: SEM_MOCKS,
          doMock: SEM_MOCKS,
          importMock: SEM_MOCKS,
          mockObject: SEM_MOCKS,
          fn: SEM_MOCKS,
          spyOn: SEM_MOCKS,
          stubGlobal: SEM_MOCKS,
        },
      ],
    },
  },
  // Desliga regras do ESLint que conflitam com a formatação do Prettier.
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
