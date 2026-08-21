"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navigation() {
  const pathname = usePathname();

  const [hovered, setHovered] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) {
      setVisible(true);
      return;
    }

    setVisible(false);

    const timer = setTimeout(() => {
      setVisible(true);
    }, 5500);

    return () => clearTimeout(timer);
  }, [isHome]);

  return (
    <nav
      className={`navigation ${
        isHome ? "navigation-light" : ""
      } ${visible ? "navigation-visible" : "navigation-hidden"}`}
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
