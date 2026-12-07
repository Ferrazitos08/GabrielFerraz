"use client";

import Link from "next/link";
import { ViewTransition, useEffect, useRef, useState } from "react";

import { PROJECT_VIEW } from "./projectView";

import { projects, Project } from "../data/projects";

interface ReelPlayerProps {
  reelMode: boolean;
  currentProject: number;

  setCurrentProject: React.Dispatch<
    React.SetStateAction<number>
  >;

  setShowCursor: React.Dispatch<
    React.SetStateAction<boolean>
  >;

  onOpen: (project: Project) => void;

  // true enquanto o player de um projeto está aberto:
  // o reel para de tocar e de trocar, para não disputar
  // internet com o Vimeo/YouTube.
  paused: boolean;
}

// Tempo que cada projeto fica na tela (ms)
const CLIP_DURATION = 10000;

// Abaixo desta largura o navegador baixa a versão 720p
const MOBILE_QUERY = "(max-width: 800px)";

type ClipState = "active" | "next" | "leaving";

/*
 * Um vídeo do reel.
 *
 * - "next": baixa em segundo plano, invisível e pausado,
 *   para já estar pronto quando chegar a vez dele.
 * - "active": visível, toca do começo.
 * - "leaving": some com fade enquanto o próximo aparece.
 */
function ReelClip({
  project,
  state,
  paused,
}: {
  project: Project;
  state: ClipState;
  paused: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (state === "active") {
      video.currentTime = 0;
    } else if (state === "next") {
      video.pause();
    } else {
      // Para de decodificar depois que o fade termina
      const timer = setTimeout(() => video.pause(), 1300);
      return () => clearTimeout(timer);
    }
  }, [state]);

  // Toca / pausa o vídeo ativo
  useEffect(() => {
    const video = ref.current;
    if (!video || state !== "active") return;

    if (paused) video.pause();
    else video.play().catch(() => {});
  }, [state, paused]);

  return (
    <video
      ref={ref}
      className={`reel-clip ${
        state === "active" ? "is-active" : ""
      }`}
      poster={project.videoPoster}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    >
      <source
        src={project.videoMobile}
        type="video/mp4"
        media={MOBILE_QUERY}
      />
      <source src={project.video} type="video/mp4" />
    </video>
  );
}

export default function ReelPlayer({
  reelMode,
  currentProject,
  setCurrentProject,
  setShowCursor,
  onOpen,
  paused,
}: ReelPlayerProps) {

  // Só existe vídeo "saindo" depois da primeira troca;
  // antes disso o anterior nunca apareceu e não deve ser baixado.
  const [hasAdvanced, setHasAdvanced] = useState(false);

  useEffect(() => {
    if (!reelMode || paused) return;

    const interval = setInterval(() => {
      setHasAdvanced(true);
      setCurrentProject(
        (prev) => (prev + 1) % projects.length
      );
    }, CLIP_DURATION);

    return () => clearInterval(interval);

  }, [reelMode, paused, setCurrentProject]);


  const total = projects.length;
  const project = projects[currentProject];

  /*
   * Quais vídeos ficam montados:
   * - durante a intro do nome, só o primeiro, baixando;
   * - no reel, o anterior (saindo), o atual e o próximo.
   *
   * A chave é o slug, então o vídeo que estava em "next"
   * continua o mesmo elemento quando vira "active" e não
   * baixa de novo.
   */
  const clips: { project: Project; state: ClipState }[] =
    reelMode
      ? [
          ...(hasAdvanced
            ? [
                {
                  project:
                    projects[
                      (currentProject - 1 + total) % total
                    ],
                  state: "leaving" as const,
                },
              ]
            : []),
          { project, state: "active" },
          {
            project: projects[(currentProject + 1) % total],
            state: "next",
          },
        ]
      : [{ project: projects[0], state: "next" }];

  // Com menos de 3 projetos o mesmo vídeo apareceria duas
  // vezes: fica só uma cópia, dando preferência à ativa.
  // (A ordem leaving → active → next não muda entre trocas,
  // então o React nunca move um vídeo no DOM, o que o pausaria.)
  const uniqueClips = clips.filter(
    (clip) =>
      clip.state === "active" ||
      !clips.some(
        (other) =>
          other !== clip &&
          other.project.slug === clip.project.slug &&
          (other.state === "active" ||
            clips.indexOf(other) < clips.indexOf(clip))
      )
  );

  const hoverHandlers = {
    onMouseEnter: () => setShowCursor(true),
    onMouseLeave: () => setShowCursor(false),
  };

  return (
    <>
      {/* Ao abrir o projeto, o vídeo da home "vira" o vídeo da página */}
      <ViewTransition name={`film-${project.slug}`}>
      <div className="reel-stack">
        {uniqueClips.map((clip) => (
          <ReelClip
            key={clip.project.slug}
            project={clip.project}
            state={clip.state}
            paused={paused}
          />
        ))}
      </div>
      </ViewTransition>

      {reelMode &&
        (project.published && PROJECT_VIEW === "player" ? (
          /* Projetos publicados abrem direto no VideoModal */
          <button
            type="button"
            className="reel-link reel-hit"
            aria-label={`Play ${project.title}`}
            onClick={() => onOpen(project)}
            {...hoverHandlers}
          />
        ) : (
          /* Projetos não publicados abrem a página do projeto */
          <Link
            href={`/works/${project.slug}`}
            className="reel-link reel-hit"
            aria-label={project.title}
            {...hoverHandlers}
          />
        ))}
    </>
  );
}
