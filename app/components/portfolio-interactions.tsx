"use client";

import { useState } from "react";

const focusAreas = [
  {
    label: "Engineering",
    title: "Thoughtful by design.",
    description:
      "Reliable products, clear interfaces, and systems built to earn trust.",
  },
  {
    label: "Public health",
    title: "Evidence in every decision.",
    description:
      "An epidemiology lens that brings context, access, and real outcomes into focus.",
  },
  {
    label: "People",
    title: "Technology in service of people.",
    description:
      "The best solutions start with the people who depend on them every day.",
  },
] as const;

export function HeroOrbit() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeArea = focusAreas[activeIndex];

  return (
    <div className="hero-orbit-card">
      <div className="orbit-topline">
        <span className="orbit-live-dot" />
        <span>What guides the work</span>
        <span className="orbit-topline-mark">ZO / 01</span>
      </div>

      <div className="orbit-stage" data-focus={activeIndex}>
        <span aria-hidden="true" className="orbit-ring orbit-ring-outer" />
        <span aria-hidden="true" className="orbit-ring orbit-ring-inner" />
        <span aria-hidden="true" className="orbit-satellite orbit-satellite-one" />
        <span aria-hidden="true" className="orbit-satellite orbit-satellite-two" />
        <span aria-hidden="true" className="orbit-satellite orbit-satellite-three" />
        <div className="orbit-core">
          <svg aria-hidden="true" viewBox="0 0 80 80" fill="none">
            <path
              d="M40 66S12 49 12 29c0-9 6-15 15-15 6 0 11 3 13 9 2-6 7-9 13-9 9 0 15 6 15 15 0 20-28 37-28 37Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M24 40h10l5-10 8 21 5-11h8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>people</span>
        </div>
        <span className="orbit-caption orbit-caption-one">TRUST</span>
        <span className="orbit-caption orbit-caption-two">EVIDENCE</span>
      </div>

      <div className="orbit-readout" aria-live="polite">
        <div className="orbit-readout-copy" key={activeArea.label}>
          <span className="orbit-index">
            0{activeIndex + 1} <i /> 03
          </span>
          <h2>{activeArea.title}</h2>
          <p>{activeArea.description}</p>
        </div>
        <div className="orbit-controls" role="group" aria-label="Choose a guiding focus">
          {focusAreas.map((area, index) => (
            <button
              aria-pressed={activeIndex === index}
              key={area.label}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              {area.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export type ExperienceItem = {
  dates: string;
  location: string;
  title: string;
  company: string;
  description: string;
  outcome: string;
};

export function ExperienceDeck({ roles }: { roles: ExperienceItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRole = roles[activeIndex];

  if (!activeRole) {
    return null;
  }

  function moveSelection(direction: -1 | 1) {
    setActiveIndex((index) => (index + direction + roles.length) % roles.length);
  }

  return (
    <div className="experience-deck">
      <div
        className="experience-picker motion-stagger"
        role="group"
        aria-label="Choose an experience to read"
      >
        {roles.map((role, index) => (
          <button
            aria-pressed={activeIndex === index}
            className="experience-choice"
            key={role.company}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <span className="experience-choice-index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="experience-choice-copy">
              <strong>{role.company}</strong>
              <span>{role.dates}</span>
            </span>
            <span aria-hidden="true" className="experience-choice-arrow">
              ↗
            </span>
          </button>
        ))}
      </div>

      <article
        aria-live="polite"
        className="experience-panel"
        key={activeRole.company}
      >
        <span aria-hidden="true" className="experience-panel-number">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
        <div className="experience-panel-meta">
          <span>{activeRole.dates}</span>
          <span>{activeRole.location}</span>
        </div>
        <p className="experience-panel-kicker">The role</p>
        <h3>{activeRole.title}</h3>
        <p className="experience-panel-company">{activeRole.company}</p>
        <p className="experience-panel-description">{activeRole.description}</p>
        <div className="experience-outcome">
          <span>What I brought to it</span>
          <p>{activeRole.outcome}</p>
        </div>
        <div className="experience-panel-controls">
          <span>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(roles.length).padStart(2, "0")}
          </span>
          <div>
            <button
              aria-label="Previous experience"
              onClick={() => moveSelection(-1)}
              type="button"
            >
              ←
            </button>
            <button
              aria-label="Next experience"
              onClick={() => moveSelection(1)}
              type="button"
            >
              →
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
