"use client";

import { useState } from "react";

const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Certifications", "#certifications"],
  ["Get in touch", "#contact"],
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-line/80 bg-paper/95 backdrop-blur-xl">
      <nav
        className="shell relative flex min-h-[76px] items-center justify-between max-[600px]:min-h-[67px]"
        aria-label="Main navigation"
      >
        <a
          className="flex items-center gap-2.5 font-serif text-[1.1rem] font-bold tracking-[-.035em] text-ink no-underline"
          href="#home"
          aria-label="Zainab Oyedeji home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-[12px] bg-lime font-sans text-[.72rem] font-extrabold tracking-[-.04em] text-green-deep shadow-[0_4px_12px_rgba(80,107,37,.16)]">
            ZO
          </span>
          <span>Zainab Oyedeji</span>
        </a>
        <button
          className="hidden border-0 bg-transparent px-0 py-2 pl-3 text-[.9rem] font-semibold text-ink max-[600px]:block"
          type="button"
          aria-expanded={isOpen}
          aria-controls="nav-links"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
        <div
          id="nav-links"
          className={`flex items-center gap-[30px] max-[600px]:absolute max-[600px]:left-0 max-[600px]:right-0 max-[600px]:top-[66px] max-[600px]:items-stretch max-[600px]:gap-0 max-[600px]:border max-[600px]:border-line max-[600px]:bg-[#fffefa] max-[600px]:px-[17px] max-[600px]:py-2 max-[600px]:shadow-xl ${
            isOpen ? "max-[600px]:grid" : "max-[600px]:hidden"
          }`}
        >
          {links.map(([label, href], index) => (
            <a
              className={`text-[.83rem] font-semibold text-[#52635a] no-underline transition-colors hover:text-green max-[600px]:border-b max-[600px]:border-[#edf0e9] max-[600px]:py-3 ${
                index === links.length - 1
                  ? "rounded-full border border-[#c3d7aa] bg-[#eef4dc] px-[17px] text-green-deep transition-colors hover:bg-lime max-[600px]:rounded-none max-[600px]:border-0 max-[600px]:bg-transparent max-[600px]:py-3"
                  : ""
              }`}
              href={href}
              key={href}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
