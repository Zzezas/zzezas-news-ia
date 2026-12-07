import { notFound } from "next/navigation";
import Confete from "./components/Confete";

// ISR: a página é servida estática e regenerada em segundo plano a cada 60s,
// em vez de bloquear cada requisição esperando a API do TabNews.
export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${TABNEWS_URL}/api/v1/contents?per_page=1&strategy=new`,
      {
        next: { revalidate: 60 },
        // Evita que uma API lenta trave a geração da página.
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  // QUEBRADO DE PROPÓSITO: valida que o CI detecta a home fora do ar.
  notFound();

  const total = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />
      <h1>🚧 Em construção 🚧</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo TabNews, um lugar na internet
        para quem trabalha com tecnologia e precisa consumir conteúdos com valor
        concreto, agora chamado por mim zZezas News.
      </p>
      <p className="total">
        {total !== null ? (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        ) : (
          "Não foi possível obter o total de conteúdos do TabNews agora."
        )}
      </p>
      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Visite o TabNews oficial →
      </a>
    </main>
  );
}
