"use client";

import { useEffect, useState } from "react";

interface LogoProps {
  reelMode: boolean;
}

const fonts = [
  "Soge-Regular",
  "Arial, sans-serif",
  "Verdana, sans-serif",
  "Palatino, serif",
  "Didot, serif",
  "Courier New, monospace",
  "Futura, sans-serif",
  "Helvetica Neue XBlkCn",
  "Cooper LT BT",
  "Futura Std",
  "Neutralis Rounded",
  "Bootzy",
  "Monigue",
  "Relaxe",
  "MidcentDisco-Regular",
];

export default function Logo({
  reelMode,
}: LogoProps) {

  const [fontIndex, setFontIndex] = useState(0);
  const [active, setActive] = useState(false);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {

    setActive(true);

    const timings = [
      80,
      90,
      100,
      110,
      120,
      140,
      160,
      180,
      220,
      260,
      320,
      380,
      460,
      560,
      700,
    ];

    let accumulated = 0;

    const timeouts: NodeJS.Timeout[] = [];

    timings.forEach((delay, index) => {

      accumulated += delay;

      if (index >= fonts.length) return;

      const timeout = setTimeout(() => {

        setFontIndex(index);

      }, accumulated);

      timeouts.push(timeout);

    });

    const handleMouseMove = (e: MouseEvent) => {

      const x =
        (e.clientX / window.innerWidth - 0.5) * 12;

      const y =
        (e.clientY / window.innerHeight - 0.5) * 12;

      setPosition({ x, y });

    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    return () => {

      timeouts.forEach(clearTimeout);

      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

    };

  }, []);

  return (

    <h1
      className={
        active
          ? reelMode
            ? "logo active logo-light"
            : "logo active"
          : "logo"
      }
      style={{
        fontFamily: fonts[fontIndex],
        translate: `${position.x}px ${position.y}px`,
      }}
    >
      Gabriel Ferraz
    </h1>

  );
}