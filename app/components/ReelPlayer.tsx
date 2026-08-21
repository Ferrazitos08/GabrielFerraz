"use client";

import Link from "next/link";
import { useEffect } from "react";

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
}

export default function ReelPlayer({
  reelMode,
  currentProject,
  setCurrentProject,
  setShowCursor,
  onOpen,
}: ReelPlayerProps) {

  useEffect(() => {
    if (!reelMode) return;

    const interval = setInterval(() => {
      setCurrentProject((prev) => {

        if (prev === projects.length - 1) {
          return 0;
        }

        return prev + 1;
      });
    }, 10000);

    return () => clearInterval(interval);

  }, [reelMode, setCurrentProject]);


  if (!reelMode) {
    return null;
  }


  const project = projects[currentProject];


  /*
   * PROJETOS NÃO PUBLICADOS
   *
   * Abrem a página editorial do projeto.
   */

  if (!project.published) {

    return (
      <Link
        href={`/works/${project.slug}`}
        className="reel-link"

        onMouseEnter={() => setShowCursor(true)}

        onMouseLeave={() => setShowCursor(false)}
      >

        <video
          className="reel reel-visible"
          src={project.video}
          autoPlay
          muted
          loop
          playsInline
        />

      </Link>
    );
  }


  /*
   * PROJETOS PUBLICADOS
   *
   * Abrem diretamente no VideoModal.
   */

  return (
    <button
      type="button"

      className="reel-link"

      onClick={() => onOpen(project)}

      onMouseEnter={() => setShowCursor(true)}

      onMouseLeave={() => setShowCursor(false)}
    >

      <video
        className="reel reel-visible"
        src={project.video}
        autoPlay
        muted
        loop
        playsInline
      />

    </button>
  );
}
