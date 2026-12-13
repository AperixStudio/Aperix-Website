"use client";

import { useLayoutEffect } from "react";
import { markIntroDone, releaseIntroGate } from "@/lib/introState";

/**
 * App Store reviewers open these URLs for the policy text. Skip the studio
 * intro so the page is readable on the first paint instead of after the cover.
 */
export default function ZonedPageReady() {
  useLayoutEffect(() => {
    const logo = document.getElementById("site-logo-fixed");
    if (logo) logo.style.opacity = "1";
    releaseIntroGate();
    markIntroDone();
  }, []);

  return null;
}
