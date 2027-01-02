"use client";

import { useState } from "react";

const scenes = [
  {
    title: "A sunny little moment",
    label: "A little sunshine",
    background: "#f8eaf1",
    accent: "#e0b4c8",
    shirt: "#9a607f",
    detail: "A playful illustrated stand-in for your gallery.",
  },
  {
    title: "A quiet reset",
    label: "Taking a breather",
    background: "#f0eaf4",
    accent: "#c9b7d6",
    shirt: "#897995",
    detail: "Pick a scene to see another avatar illustration.",
  },
  {
    title: "Good music, good mood",
    label: "On repeat",
    background: "#fff1f6",
    accent: "#e7c1d2",
    shirt: "#a16f89",
    detail: "Swap these illustrations for your own photos anytime.",
  },
] as const;

function AvatarArtwork({ sceneIndex }: { sceneIndex: number }) {
  const scene = scenes[sceneIndex];

  return (
    <svg
      aria-hidden="true"
      className="soft-arrive h-full w-full"
      key={sceneIndex}
      viewBox="0 0 400 300"
      fill="none"
    >
      <circle cx="200" cy="150" r="108" fill={scene.accent} opacity=".2" />
      <circle cx="326" cy="54" r="22" fill="#f8f7f3" opacity=".8" />
      <path
        d="M42 300c12-50 52-80 111-80h94c59 0 99 30 111 80H42Z"
        fill={scene.shirt}
      />
      <path
        d="M143 127c0-43 25-72 59-72s59 29 59 72v24c0 43-25 67-59 67s-59-24-59-67v-24Z"
        fill="#94715f"
      />
      <path
        d="M140 135c-10-54 16-93 62-93 40 0 65 31 62 83-11-8-20-22-24-37-19 20-52 30-98 29l-2 18Z"
        fill="#35463c"
      />
      <path
        d="M164 133c5-4 12-4 17 0m31 0c5-4 12-4 17 0"
        stroke="#35463c"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="174" cy="146" r="3.5" fill="#35463c" />
      <circle cx="222" cy="146" r="3.5" fill="#35463c" />
      <path
        d="M184 173c9 8 19 8 28 0"
        stroke="#6f5147"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M178 217v17m44-17v17"
        stroke="#94715f"
        strokeWidth="14"
        strokeLinecap="round"
      />
      {sceneIndex === 0 && (
        <path
          d="m93 105 5 12 12 5-12 5-5 12-5-12-12-5 12-5 5-12Zm221 81 4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z"
          fill="#f8f7f3"
        />
      )}
      {sceneIndex === 1 && (
        <g transform="rotate(-8 201 250)">
          <rect x="157" y="238" width="88" height="54" rx="8" fill="#f8f7f3" />
          <path d="M201 239v51" stroke="#cbc9c1" strokeWidth="2" />
          <path d="M170 252h21m-21 8h18m24-8h20m-20 8h16" stroke="#aaa99f" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {sceneIndex === 2 && (
        <g>
          <path
            d="M133 145v-9c0-39 27-66 67-66s67 27 67 66v9"
            stroke="#35463c"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <rect x="124" y="133" width="22" height="42" rx="10" fill="#35463c" />
          <rect x="254" y="133" width="22" height="42" rx="10" fill="#35463c" />
        </g>
      )}
    </svg>
  );
}

export function PortraitGallery() {
  const [activeScene, setActiveScene] = useState(0);
  const scene = scenes[activeScene];

  return (
    <div className="mb-5 grid grid-cols-[minmax(0,1.15fr)_minmax(230px,.85fr)] gap-4 max-[800px]:grid-cols-1">
      <div
        className="relative flex min-h-[285px] items-end overflow-hidden rounded-[22px] p-5 transition-colors duration-300"
        style={{ backgroundColor: scene.background }}
        role="img"
        aria-label={`Cartoon avatar placeholder: ${scene.title}`}
      >
        <div className="absolute inset-0">
          <AvatarArtwork sceneIndex={activeScene} />
        </div>
        <span className="relative rounded-full border border-white/70 bg-white/75 px-3 py-1.5 text-[.65rem] font-bold uppercase tracking-[.1em] text-green-deep backdrop-blur">
          Cartoon avatar placeholder
        </span>
      </div>

      <div className="flex flex-col justify-between rounded-[22px] border border-line bg-[#faf9f6] p-5">
        <div>
          <p className="mb-2 text-[.65rem] font-extrabold uppercase tracking-[.13em] text-green">
            A mini gallery
          </p>
          <h3 className="mb-2 font-serif text-[1.65rem] font-normal leading-[1.12] tracking-[-.045em]">
            {scene.title}
          </h3>
          <p
            aria-live="polite"
            className="mb-5 text-[.82rem] leading-[1.65] text-muted"
          >
            {scene.detail}
          </p>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[.7rem] font-semibold text-[#728075]">
              {String(activeScene + 1).padStart(2, "0")} /{" "}
              {String(scenes.length).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <button
                aria-label="Previous gallery illustration"
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white/70 text-green-deep transition duration-200 hover:scale-105 hover:bg-[#e9ece5] active:scale-95"
                onClick={() =>
                  setActiveScene((activeScene - 1 + scenes.length) % scenes.length)
                }
                type="button"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                aria-label="Next gallery illustration"
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white/70 text-green-deep transition duration-200 hover:scale-105 hover:bg-[#e9ece5] active:scale-95"
                onClick={() => setActiveScene((activeScene + 1) % scenes.length)}
                type="button"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {scenes.map((item, index) => (
              <button
                aria-label={`Show illustration: ${item.label}`}
                aria-pressed={activeScene === index}
                className={`rounded-[10px] border px-2 py-2 text-left text-[.65rem] font-semibold transition-colors ${
                  activeScene === index
                    ? "border-green-deep bg-[#e8ece5] text-green-deep"
                    : "border-line bg-white/70 text-muted hover:bg-[#f3f3ed]"
                }`}
                key={item.label}
                onClick={() => setActiveScene(index)}
                type="button"
              >
                <span
                  aria-hidden="true"
                  className="mb-1.5 block h-5 rounded-md"
                  style={{ backgroundColor: item.background }}
                />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
