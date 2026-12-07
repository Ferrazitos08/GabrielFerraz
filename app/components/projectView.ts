/*
 * Como os projetos abrem quando alguém clica num card da Works
 * ou no vídeo da home:
 *
 * - "page":   página do filme, com vídeo grande que toca sozinho,
 *             e ficha técnica / stills ao rolar (PROTÓTIPO).
 * - "player": player em tela cheia por cima da página, com
 *             anterior / próximo (versão anterior).
 *
 * Projetos sem vídeo público sempre abrem a página.
 */
export const PROJECT_VIEW: "page" | "player" = "page";
