"use client";

import VideoModal from "./VideoModal";
import { useProjectPlayer } from "./useProjectPlayer";

/*
 * Página aberta pelo link direto de um projeto publicado
 * (ex.: gabrielferraz.com/works/liniker). Mostra o mesmo
 * player da home e da Works; fechar leva para a Works.
 */
export default function ProjectPlayerPage() {
  const player = useProjectPlayer();

  return (
    <main className="project-player-page">
      <VideoModal
        project={player.project}
        onClose={player.close}
        onNavigate={player.navigate}
      />
    </main>
  );
}
