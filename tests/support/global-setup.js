import { spawn } from "node:child_process";
import { Client } from "pg";
import { PORTA, URL_BASE } from "./servidor.js";

const TEMPO_LIMITE_MS = 30_000;

async function esperarServidor(servidor) {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    if (servidor.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${servidor.exitCode}.`);
    }
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

async function esperarBanco() {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    const cliente = new Client({
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      user: process.env.POSTGRES_USER,
      database: process.env.POSTGRES_DB,
      password: process.env.POSTGRES_PASSWORD,
    });
    try {
      await cliente.connect();
      await cliente.query("SELECT 1;");
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    } finally {
      await cliente.end().catch(() => {});
    }
  }

  throw new Error(`O banco não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

export default async function setup() {
  // O `next start` roda em modo produção e não lê o `.env.development`;
  // carregamos aqui para que o servidor (que herda o ambiente) e o
  // próprio setup enxerguem as credenciais do banco local.
  process.loadEnvFile(".env.development");
  await esperarBanco();

  // `detached` cria um grupo de processos próprio, para que o teardown
  // consiga encerrar o Next e qualquer processo filho dele de uma vez.
  const servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    detached: true,
    stdio: "ignore",
  });

  const desligar = () => {
    if (servidor.exitCode === null) process.kill(-servidor.pid, "SIGTERM");
  };

  try {
    await esperarServidor(servidor);
  } catch (erro) {
    desligar();
    throw erro;
  }

  return desligar;
}
