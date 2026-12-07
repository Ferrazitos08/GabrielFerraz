"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { INTRO_DURATION, shouldPlayIntro } from "./introTiming";

export default function Navigation() {
  const pathname = usePathname();

  const [hovered, setHovered] = useState<string | null>(null);

  const isHome = pathname === "/";

  // Abrindo o site pela home, o menu aparece junto com o
  // vídeo, quando a intro termina. Em qualquer outro caso
  // ele já aparece direto.
  const [visible, setVisible] = useState(
    () => !isHome || !shouldPlayIntro()
  );

  useEffect(() => {
    if (visible) return;

    const timer = setTimeout(() => {
      setVisible(true);
    }, INTRO_DURATION);

    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <nav
      className={`navigation ${
        isHome ? "navigation-light" : ""
      } ${
        visible || !isHome
          ? "navigation-visible"
          : "navigation-hidden"
      }`}
    >

      {!isHome && (
        <Link
          href="/"
          className="nav-item"
          onMouseEnter={() => setHovered("home")}
          onMouseLeave={() => setHovered(null)}
        >
          Home
        </Link>
      )}

      <div className="navigation-right">

        <Link
          href="/works"
          className="nav-item"
          onMouseEnter={() => setHovered("works")}
          onMouseLeave={() => setHovered(null)}
        >
          Works
        </Link>

        <Link
          href="/about"
          className="nav-item"
          onMouseEnter={() => setHovered("about")}
          onMouseLeave={() => setHovered(null)}
        >
          About
        </Link>

        <Link
          href="/contact"
          className="nav-item"
          onMouseEnter={() => setHovered("contact")}
          onMouseLeave={() => setHovered(null)}
        >
          Contact
        </Link>

      </div>
    </nav>
  );
}
