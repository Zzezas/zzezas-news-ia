import { Client } from "pg";

function configuracao() {
  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  };
}

// Abre uma conexão por consulta e a fecha ao final, para não deixar
// conexões penduradas no banco.
async function query(consulta) {
  const cliente = new Client(configuracao());

  try {
    await cliente.connect();
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}

const database = { query };

export default database;
