"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

import { Project, findPublished } from "../data/projects";

/*
 * Player de projeto com endereço próprio.
 *
 * Abrir um projeto muda o endereço para /works/<slug>
 * sem sair da página (history.pushState), então:
 * - dá para copiar e mandar o link de um projeto específico;
 * - o botão "voltar" do navegador fecha o player;
 * - quem abre o link direto cai na página /works/<slug>,
 *   que mostra o mesmo player.
 */
export function useProjectPlayer() {
  const pathname = usePathname();
  const router = useRouter();

  // true quando o player foi aberto nesta página (pushState),
  // para o "fechar" voltar no histórico em vez de navegar.
  const openedHere = useRef(false);

  const slug = pathname.match(/^\/works\/([^/]+)\/?$/)?.[1];

  const project = slug
    ? findPublished(decodeURIComponent(slug)) ?? null
    : null;

  // Fechado pelo botão "voltar" do navegador
  useEffect(() => {
    if (!project) openedHere.current = false;
  }, [project]);

  const open = useCallback((next: Project) => {
    openedHere.current = true;
    window.history.pushState(null, "", `/works/${next.slug}`);
  }, []);

  // Anterior / próximo: troca sem empilhar histórico
  const navigate = useCallback((next: Project) => {
    window.history.replaceState(null, "", `/works/${next.slug}`);
  }, []);

  const close = useCallback(() => {
    if (openedHere.current) {
      openedHere.current = false;
      window.history.back();
    } else {
      // Chegou pelo link direto: fechar leva para a Works
      router.push("/works");
    }
  }, [router]);

  return { project, open, navigate, close };
}
