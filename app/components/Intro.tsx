"use client";

import { useEffect, useState } from "react";

import Logo from "./Logo";
import Cursor from "./Cursor";
import ReelPlayer from "./ReelPlayer";
import ProjectTitle from "./ProjectTitle";
import VideoModal from "./VideoModal";

import { projects, Project } from "../data/projects";

export default function Intro() {
  const [reelMode, setReelMode] = useState(false);
  const [currentProject, setCurrentProject] = useState(0);
  const [showCursor, setShowCursor] = useState(false);

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setReelMode(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={reelMode ? "intro reel-mode" : "intro"}>

      <Cursor visible={showCursor} />

      <ReelPlayer
        reelMode={reelMode}
        currentProject={currentProject}
        setCurrentProject={setCurrentProject}
        setShowCursor={setShowCursor}
        onOpen={setSelectedProject}
      />

      <Logo reelMode={reelMode} />

      {reelMode && (
        <ProjectTitle
          title={projects[currentProject].title}
        />
      )}

      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </section>
  );
}
