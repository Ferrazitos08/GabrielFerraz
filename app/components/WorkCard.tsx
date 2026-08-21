"use client";

import Link from "next/link";
import { Project } from "../data/projects";
import { useRef } from "react";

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
      <video
        ref={videoRef}
        className="work-thumbnail"
        src={project.video}
        poster={project.thumbnail}
        muted
        playsInline
        preload="metadata"
      />

      <div className="work-info">
        <h2>{project.title}</h2>

        <p>
          {project.year}
          {" • "}
          {project.category}
        </p>
      </div>
    </>
  );

  // Projetos ainda não publicados
  // abrem a página editorial do filme.
  if (!project.published) {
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
