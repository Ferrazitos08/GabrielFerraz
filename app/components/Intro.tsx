"use client";

import { useEffect, useState } from "react";

import Logo from "./Logo";
import Cursor from "./Cursor";
import ReelPlayer from "./ReelPlayer";
import ProjectTitle from "./ProjectTitle";
import VideoModal from "./VideoModal";

import { projects } from "../data/projects";
import { useProjectPlayer } from "./useProjectPlayer";
import {
  INTRO_DURATION,
  markIntroPlayed,
  shouldPlayIntro,
} from "./introTiming";

export default function Intro() {
  // Intro completa só ao abrir o site pela home
  // (regras em introTiming.ts)
  const [playIntro] = useState(shouldPlayIntro);
  const [reelMode, setReelMode] = useState(!playIntro);
  const [currentProject, setCurrentProject] = useState(0);
  const [showCursor, setShowCursor] = useState(false);

  const player = useProjectPlayer();

  useEffect(() => {
    if (!playIntro) return;

    markIntroPlayed();

    const timer = setTimeout(() => {
      setReelMode(true);
    }, INTRO_DURATION);

    return () => clearTimeout(timer);
  }, [playIntro]);

  return (
    <section className={reelMode ? "intro reel-mode" : "intro"}>

      <Cursor visible={showCursor} />

      <ReelPlayer
        reelMode={reelMode}
        currentProject={currentProject}
        setCurrentProject={setCurrentProject}
        setShowCursor={setShowCursor}
        onOpen={player.open}
        paused={player.project !== null}
      />

      <Logo reelMode={reelMode} />

      {reelMode && (
        <ProjectTitle
          title={projects[currentProject].title}
        />
      )}

      <VideoModal
        project={player.project}
        onClose={player.close}
        onNavigate={player.navigate}
      />

    </section>
  );
}
