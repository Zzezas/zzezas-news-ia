# AGENTS.md

## Sobre o projeto

**zzezas-news-ia** é uma implementação do **TabNews** seguindo o **curso.dev**, porém desta vez construída com o auxílio de agentes de IA.

## Stack

- Next.js (App Router)
- React
- JavaScript

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: roda o build de produção
- `npm run lint`: roda o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm run services:up`: sobe o Postgres local no Docker (credenciais em `.env.development`)
- `npm run services:stop`: para o container do Postgres
- `npm run services:down`: remove o container do Postgres
- `npm test`: sobe o Postgres, faz o build de produção, sobe o servidor, roda os testes com o Vitest e desliga o servidor ao final
- `npm run test:watch`: roda o Vitest em modo watch, sem refazer o build (exige um `npm run build` antes)

## Convenções

- Idioma do projeto, commits e conteúdo: português do Brasil.

## Testes

- Toda rota precisa de um teste E2E em `tests/`. O teste faz requisições HTTP ao servidor de verdade (`next start`), que por sua vez acessa o banco de dados de verdade. Nada de mocks do servidor ou do banco.

## Fluxo de trabalho (GitHub Flow)

- Nunca faça commit direto na `main`. Toda mudança entra por uma branch própria e um pull request.
- Antes de criar a branch, atualize a `main`: `git switch main && git pull --ff-only`. Crie a nova branch sempre a partir dela.
- Nomeie a branch como `tipo/descricao-curta` (ex.: `feat/status-banco`, `ci/workflow-linting`).
- Só faça o merge do PR com o CI passando.
- Depois do merge, volte para a `main`, atualize-a e apague a branch local e a remota.
