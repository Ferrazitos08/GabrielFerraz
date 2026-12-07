// Duração da animação do nome na home (ms). Quando ela termina,
// o vídeo do reel entra e o menu (Works, About, Contact) aparece
// junto. Mude aqui para ajustar os dois ao mesmo tempo.
export const INTRO_DURATION = 4000;

/*
 * Quando a intro completa (tela clara, nome surgindo e trocando
 * de fonte, depois o vídeo) acontece:
 *
 * - SIM: toda vez que alguém ABRE o site pela home (digitando o
 *   endereço, por um link, recarregando a página, aba nova).
 * - NÃO: quando a pessoa já está navegando no site e clica em
 *   Home. Aí o vídeo e o menu aparecem na hora, e só a troca de
 *   fontes do nome roda, por cima do vídeo.
 *
 * Esta variável vive só enquanto a página está aberta: recarregar
 * ou abrir de novo o site zera tudo.
 */
let introPlayed = false;

// Página por onde a pessoa entrou no site nesta abertura
function landingPath() {
  const entry = performance.getEntriesByType("navigation")[0];
  return entry ? new URL(entry.name).pathname : "/";
}

export function shouldPlayIntro() {
  if (typeof window === "undefined") return true;

  return !introPlayed && landingPath() === "/";
}

export function markIntroPlayed() {
  introPlayed = true;
}
