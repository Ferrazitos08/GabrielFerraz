"use client";

import { useEffect, useState } from "react";

interface CursorProps {
  visible: boolean;
}

export default function Cursor({ visible }: CursorProps) {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="cursor-open"
      style={{
        left: position.x,
        top: position.y,
      }}
    >
      <div className="cursor-circle" />
      <span>OPEN</span>
    </div>
  );
}
