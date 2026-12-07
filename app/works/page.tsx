"use client";

import WorkCard from "../components/WorkCard";
import VideoModal from "../components/VideoModal";

import { projects } from "../data/projects";
import { useProjectPlayer } from "../components/useProjectPlayer";

export default function WorksPage() {
  const player = useProjectPlayer();

  return (
    <main className="works-page">

      <header className="works-header">
        <h1>Works</h1>

        <span>
          {projects.length} Projects
        </span>
      </header>

      <section className="works-list">

        {projects.map((project) => (
          <WorkCard
            key={project.slug}
            project={project}
            onOpen={player.open}
          />
        ))}

      </section>

      <VideoModal
        project={player.project}
        onClose={player.close}
        onNavigate={player.navigate}
      />

    </main>
  );
}
