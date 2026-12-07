"use client";

import Link from "next/link";
import { Project, roleLabel } from "../data/projects";
import { ViewTransition, useRef } from "react";

import { PROJECT_VIEW } from "./projectView";

interface WorkCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export default function WorkCard({
  project,
  onOpen,
}: WorkCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnter = () => {
    const video = videoRef.current;

    if (!video) return;

    video.currentTime = 0;
    video.play().catch(() => {});
  };

  const handleLeave = () => {
    const video = videoRef.current;

    if (!video) return;

    video.pause();
    video.currentTime = 0;
  };

  const cardContent = (
    <>
      <ViewTransition name={`film-${project.slug}`}>
      <video
        ref={videoRef}
        className="work-thumbnail"
        poster={project.thumbnail}
        muted
        playsInline
        preload="metadata"
      >
        <source
          src={project.videoMobile}
          type="video/mp4"
          media="(max-width: 800px)"
        />
        <source src={project.video} type="video/mp4" />
      </video>
      </ViewTransition>

      <div className="work-info">
        <h2>{project.title}</h2>

        <p className="work-role">{roleLabel(project)}</p>

        <p>
          {project.year}
          {" • "}
          {project.category}
        </p>
      </div>
    </>
  );

  // Abre a página do filme (sempre, no modo "page";
  // no modo "player", só para projetos sem vídeo público).
  if (!project.published || PROJECT_VIEW === "page") {
    return (
      <Link
        href={`/works/${project.slug}`}
        className="work-card"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        {cardContent}
      </Link>
    );
  }

  // Projetos publicados
  // abrem o player fullscreen.
  return (
    <button
      type="button"
      className="work-card"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onOpen(project)}
    >
      {cardContent}
    </button>
  );
}
