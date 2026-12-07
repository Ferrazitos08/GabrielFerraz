"use client";

import { useEffect, useState } from "react";
import { preload } from "react-dom";

// Arquivos das fontes do logo (WOFF2, só com as letras do nome).
// Começam a baixar junto com o HTML, antes da animação.
const fontFiles = [
  "Soge-Regular",
  "HelveticaNeueLTStd-XBlkCn",
  "CooperLtBTBold",
  "FuturaStd-Bold",
  "Neutralis-RegularRounded",
  "Bootzy_TM",
  "Monigue",
  "Relaxe",
  "MidcentDisco-Regular",
];

// Se uma fonte demorar mais que isso, a animação segue
// em frente em vez de travar esperando a internet.
const FONT_WAIT_LIMIT = 250;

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

export default function Logo({ reelMode }: LogoProps) {
  fontFiles.forEach((file) => {
    preload(`/fonts/${file}.woff2`, {
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
    });
  });

  const [fontIndex, setFontIndex] = useState(0);
  const [active, setActive] = useState(false);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    let mounted = true;

    const customFonts = [
      "Soge-Regular",
      "Helvetica Neue XBlkCn",
      "Cooper LT BT",
      "Futura Std",
      "Neutralis Rounded",
      "Bootzy",
      "Monigue",
      "Relaxe",
      "MidcentDisco-Regular",
    ];

    customFonts.forEach((font) => {
      document.fonts.load(`160px "${font}"`);
    });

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

    // A troca de fontes roda sempre que a home abre, inclusive
    // voltando de outra página (aí já por cima do vídeo).
    timings.forEach((delay, index) => {
      accumulated += delay;

      if (index >= fonts.length) return;

      const timeout = setTimeout(async () => {
        const font = fonts[index];

        if (
          !font.includes(",") &&
          ![
            "Arial",
            "Verdana",
            "Palatino",
            "Didot",
            "Courier New",
            "Futura",
          ].includes(font)
        ) {
          await Promise.race([
            document.fonts.load(`160px "${font}"`),
            new Promise((resolve) =>
              setTimeout(resolve, FONT_WAIT_LIMIT)
            ),
          ]);
        }

        if (!mounted) return;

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

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      mounted = false;

      timeouts.forEach(clearTimeout);

      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, []);

  return (
    <div className="logo-position">
      <div
        className="logo-mouse"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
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
          }}
        >
          Gabriel Ferraz
        </h1>
      </div>
    </div>
  );
}
