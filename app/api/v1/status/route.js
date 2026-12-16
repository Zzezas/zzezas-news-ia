import database from "@/infra/database.js";

// Sempre consulta o banco na hora: o status nunca deve vir de cache.
export const dynamic = "force-dynamic";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versao = await database.query("SHOW server_version;");
  const maximoDeConexoes = await database.query("SHOW max_connections;");
  const conexoesAbertas = await database.query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: "16.0", // Quebra proposital: versão errada.
        max_connections: Number(maximoDeConexoes.rows[0].max_connections),
        opened_connections: conexoesAbertas.rows[0].total,
      },
    },
  });
}
