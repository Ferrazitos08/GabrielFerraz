"use client";

import { useState } from "react";

import WorkCard from "../components/WorkCard";
import VideoModal from "../components/VideoModal";

import { projects, Project } from "../data/projects";

export default function WorksPage() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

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
            onOpen={setSelectedProject}
          />
        ))}

      </section>

      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </main>
  );
}
