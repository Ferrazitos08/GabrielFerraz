"use client";

import { useEffect } from "react";
import {
  Project,
  adjacentPublished,
  roleLabel,
} from "../data/projects";

interface VideoModalProps {
  project: Project | null;
  onClose: () => void;

  // Troca para outro projeto publicado (anterior / próximo)
  onNavigate: (project: Project) => void;
}

export default function VideoModal({
  project,
  onClose,
  onNavigate,
}: VideoModalProps) {
  useEffect(() => {
    if (!project) return;

    const { previous, next } = adjacentPublished(project);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onNavigate(previous);
      if (event.key === "ArrowRight") onNavigate(next);
    };

    document.addEventListener("keydown", handleKeyDown);

    // Impede o scroll da página enquanto o vídeo está aberto
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const { previous, next } = adjacentPublished(project);

  const playerUrl =
    project.videoProvider === "vimeo"
      ? `https://player.vimeo.com/video/${project.videoId}?autoplay=1&title=0&byline=0&portrait=0`
      : `https://www.youtube.com/embed/${project.videoId}?autoplay=1&rel=0`;

  return (
    <div
      className="video-modal"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >

      <button
        type="button"
        className="video-modal-close"
        onClick={onClose}
        aria-label="Close video"
      >
        ×
      </button>

      <div className="video-modal-content">

        {/* key: recria o player ao trocar de projeto */}
        <iframe
          key={project.slug}
          src={playerUrl}
          title={project.title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />

      </div>

      <div className="video-modal-info">

        <h2>{project.title}</h2>

        <p>
          {roleLabel(project)}
          {" • "}
          {project.category}
          {" • "}
          {project.year}
        </p>

      </div>

      <button
        type="button"
        className="video-modal-arrow video-modal-previous"
        onClick={() => onNavigate(previous)}
        aria-label={`Previous: ${previous.title}`}
      >
        <span aria-hidden="true">←</span>
        <span className="video-modal-arrow-title">
          {previous.title}
        </span>
      </button>

      <button
        type="button"
        className="video-modal-arrow video-modal-next"
        onClick={() => onNavigate(next)}
        aria-label={`Next: ${next.title}`}
      >
        <span className="video-modal-arrow-title">
          {next.title}
        </span>
        <span aria-hidden="true">→</span>
      </button>

    </div>
  );
}
