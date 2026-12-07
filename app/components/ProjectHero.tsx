"use client";

import { ViewTransition, useSyncExternalStore } from "react";

import { Project, roleLabel } from "../data/projects";

/*
 * Topo da página do projeto: título e o vídeo grande, que
 * começa a tocar sozinho.
 *
 * Navegadores só deixam um vídeo tocar sozinho COM som se a
 * pessoa já clicou em algo no site. Vindo de um clique na Works
 * ou na home, toca com som; abrindo o link direto, começa mudo
 * (é só tocar no volume do player).
 */
function useHasInteracted() {
  return useSyncExternalStore(
    () => () => {},
    () => navigator.userActivation?.hasBeenActive ?? false,
    () => null // no servidor ainda não se sabe
  );
}

function embedUrl(project: Project, muted: boolean) {
  if (project.videoProvider === "vimeo") {
    return `https://player.vimeo.com/video/${project.videoId}?autoplay=1&title=0&byline=0&portrait=0${muted ? "&muted=1" : ""}`;
  }

  return `https://www.youtube.com/embed/${project.videoId}?autoplay=1&rel=0&playsinline=1${muted ? "&mute=1" : ""}`;
}

export default function ProjectHero({
  project,
}: {
  project: Project;
}) {
  const interacted = useHasInteracted();

  const scrollToDetails = () => {
    document
      .getElementById("film-details")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="film-hero">

      <ViewTransition name={`film-${project.slug}`}>
        <div className="film-hero-frame">

          {/* Título por cima do vídeo */}
          <header className="film-hero-header">
            <h1>{project.title}</h1>

            <p>
              {roleLabel(project)}
              {" • "}
              {project.category}
              {" • "}
              {project.year}
            </p>
          </header>

          {interacted === null ? null : project.published ? (
            <iframe
              src={embedUrl(project, !interacted)}
              title={project.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={project.scene ?? project.video}
              poster={project.videoPoster}
              autoPlay
              muted={!interacted || !project.scene}
              loop={!project.scene}
              controls
              playsInline
            />
          )}
        </div>
      </ViewTransition>

      <button
        type="button"
        className="film-hero-scroll"
        onClick={scrollToDetails}
      >
        Scroll for film details
        <span aria-hidden="true">↓</span>
      </button>

    </section>
  );
}
