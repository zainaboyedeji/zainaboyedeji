"use client";

import { useEffect, useState } from "react";

export function SplashScreen() {
  const [status, setStatus] = useState<"visible" | "leaving" | "done">("visible");

  useEffect(() => {
    document.body.classList.add("splash-active");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const holdTimer = window.setTimeout(
      () => setStatus("leaving"),
      reduceMotion ? 300 : 2200,
    );

    return () => window.clearTimeout(holdTimer);
  }, []);

  useEffect(() => {
    if (status !== "leaving") return;

    const finishTimer = window.setTimeout(() => {
      document.body.classList.remove("splash-active");
      setStatus("done");
    }, 900);

    return () => window.clearTimeout(finishTimer);
  }, [status]);

  if (status === "done") return null;

  return (
    <div
      aria-label="Zainab Oyedeji portfolio"
      aria-live="polite"
      className="splash-screen"
      data-state={status}
      role="status"
    >
      <div className="splash-grain" aria-hidden="true" />
      <div className="splash-orb splash-orb-left" aria-hidden="true" />
      <div className="splash-orb splash-orb-right" aria-hidden="true" />

      <div className="splash-frame">
        <div className="splash-monogram" aria-hidden="true">
          <span>Z</span>
          <i />
          <span>O</span>
        </div>

        <div className="splash-identity">
          <p>Zainab Oyedeji</p>
          <span>Software engineer · Public health researcher</span>
        </div>

        <div className="splash-progress" aria-hidden="true">
          <span />
        </div>
      </div>

      <div className="splash-panel splash-panel-left" aria-hidden="true" />
      <div className="splash-panel splash-panel-right" aria-hidden="true" />
    </div>
  );
}
