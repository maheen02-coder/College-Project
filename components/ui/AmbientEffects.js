"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CursorFx = dynamic(() => import("@/components/ui/CursorFx"), { ssr: false });
const Spotlight = dynamic(() => import("@/components/ui/Spotlight"), { ssr: false });

// Decorative effects never block first paint; load them once the page is idle.
export default function AmbientEffects() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setShow(true), { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;
  return (
    <>
      <CursorFx />
      <Spotlight />
    </>
  );
}