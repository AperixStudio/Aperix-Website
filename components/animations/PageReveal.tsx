"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { INTRO_FULL_MS, onIntroDone } from "./IntroScreen";

const REVEAL_FAILSAFE_MS = INTRO_FULL_MS + 2000;

function shouldShowImmediately(pathname: string) {
  return pathname.startsWith("/dev") || pathname.startsWith("/zoned");
}

export default function PageReveal({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showImmediately = shouldShowImmediately(pathname);
  // Once the page is shown, later renders must not put the opacity back to 0.
  // An imperative style write was getting overwritten, which hid the 404 after
  // it had already appeared.
  const [revealed, setRevealed] = useState(showImmediately);

  useEffect(() => {
    let done = false;

    const reveal = () => {
      if (done) return;
      done = true;

      const cover = document.getElementById("aperix-intro-cover");
      if (cover) {
        cover.style.transition = "opacity 0.25s ease";
        cover.style.opacity = "0";
        setTimeout(() => cover.remove(), 280);
      }

      setRevealed(true);
    };

    if (showImmediately || document.querySelector("[data-not-found]")) {
      reveal();
      return;
    }

    const unsubscribe = onIntroDone(reveal);
    const failsafe = window.setTimeout(reveal, REVEAL_FAILSAFE_MS);

    return () => {
      unsubscribe();
      window.clearTimeout(failsafe);
    };
  }, [showImmediately]);

  return (
    <div
      id="aperix-page"
      // Opacity-only hide: crawlers (and `innerText`) ignore
      // `visibility: hidden` and treat the page as empty. The intro cover
      // already blocks the visual flash for people.
      style={revealed ? undefined : { opacity: 0 }}
    >
      {children}
    </div>
  );
}
