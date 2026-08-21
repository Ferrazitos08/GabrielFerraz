"use client";

import { useEffect } from "react";
import { Project } from "../data/projects";

interface VideoModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function VideoModal({
  project,
  onClose,
}: VideoModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    // Impede o scroll da página enquanto o vídeo está aberto
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  const playerUrl =
    project.videoProvider === "vimeo"
      ? `https://player.vimeo.com/video/${project.videoId}?autoplay=1&title=0&byline=0&portrait=0`
      : `https://www.youtube.com/embed/${project.videoId}?autoplay=1&rel=0`;

  return (
    <div className="video-modal">

      <button
        type="button"
        className="video-modal-close"
        onClick={onClose}
        aria-label="Close video"
      >
        ×
      </button>

      <div className="video-modal-content">

        <iframe
          src={playerUrl}
          title={project.title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />

      </div>

      <div className="video-modal-info">

        <h2>{project.title}</h2>

        <p>
          {project.year}
          {" • "}
          {project.category}
        </p>

      </div>

    </div>
  );
}
