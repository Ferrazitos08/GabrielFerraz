"use client";

import { useEffect, useState } from "react";

interface LogoProps {
  reelMode: boolean;
}

const fonts = [
  "Helvetica Neue, Helvetica, sans-serif",
  "Arial, sans-serif",
  "Gill Sans, sans-serif",
  "Trebuchet MS, sans-serif",
  "Verdana, sans-serif",
  "Georgia, serif",
  "Palatino, serif",
  "Didot, serif",
  "Bodoni 72, serif",
  "Times New Roman, serif",
  "Courier New, monospace",
  "American Typewriter, serif",
  "Avenir Next, sans-serif",
  "Futura, sans-serif",
  "Optima, sans-serif",
  "Inter, sans-serif"
];

export default function Logo({
  reelMode,
}: LogoProps) {

  const [fontIndex, setFontIndex] = useState(0);
  const [active, setActive] = useState(false);

  const [position, setPosition] = useState({
    x: 0,
    y: 0
  });

  useEffect(() => {

    setActive(true);

    const timings = [
      80,90,100,110,120,
      140,160,180,220,
      260,320,380,460,
      560,700
    ];

    let accumulated = 0;

    const timeouts: NodeJS.Timeout[] = [];

    timings.forEach((delay,index)=>{

      accumulated += delay;

      const timeout = setTimeout(()=>{

        setFontIndex(index+1);

      },accumulated);

      timeouts.push(timeout);

    });

    const handleMouseMove = (e: MouseEvent)=>{

      const x = (e.clientX/window.innerWidth - .5)*12;

      const y = (e.clientY/window.innerHeight - .5)*12;

      setPosition({x,y});

    };

    window.addEventListener("mousemove",handleMouseMove);

    return ()=>{

      timeouts.forEach(clearTimeout);

      window.removeEventListener("mousemove",handleMouseMove);

    };

  },[]);

  return(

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
        translate: `${position.x}px ${position.y}px`
      }}
    >
      Gabriel Ferraz
    </h1>

  );

}