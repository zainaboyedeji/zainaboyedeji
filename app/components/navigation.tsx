"use client";

import { useEffect, useState } from "react";

const links = [
  ["About", "/#about"],
  ["Products", "/products"],
  ["Experience", "/#experience"],
  ["Education", "/#education"],
  ["Certifications", "/#certifications"],
  ["Off the clock", "/#off-the-clock"],
  ["Get in touch", "/#contact"],
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("zainab-portfolio-theme");
    const initialTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    document.documentElement.dataset.theme = initialTheme;
    setTheme(initialTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("zainab-portfolio-theme", nextTheme);
    setTheme(nextTheme);
  }

  return (
    <header className="sticky top-0 z-10 border-b border-line/70 bg-paper/90 backdrop-blur-xl">
      <nav
        className="shell relative flex min-h-[76px] items-center justify-between max-[1100px]:min-h-[67px]"
        aria-label="Main navigation"
      >
        <a
          className="flex items-center gap-2.5 font-serif text-[1.1rem] font-bold tracking-[-.035em] text-ink no-underline"
          href="/#home"
          aria-label="Zainab Oyedeji home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-[9px] bg-green-deep font-sans text-[.72rem] font-extrabold tracking-[-.04em] text-white">
            ZO
          </span>
          <span>Zainab Oyedeji</span>
        </a>
        <div className="flex items-center gap-2">
          <button
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            aria-pressed={theme === "dark"}
            className="theme-toggle"
            onClick={toggleTheme}
            type="button"
          >
            {theme === "dark" ? (
              <svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            ) : (
              <svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
                <path d="M20.7 15.3A8.5 8.5 0 0 1 8.7 3.3 8.5 8.5 0 1 0 20.7 15.3Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
          <button
            className="hidden border-0 bg-transparent px-0 py-2 pl-3 text-[.9rem] font-semibold text-ink max-[1100px]:block"
            type="button"
            aria-expanded={isOpen}
            aria-controls="nav-links"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
        <div
          id="nav-links"
          className={`flex items-center gap-[27px] max-[1100px]:absolute max-[1100px]:left-0 max-[1100px]:right-0 max-[1100px]:top-[66px] max-[1100px]:items-stretch max-[1100px]:gap-0 max-[1100px]:border max-[1100px]:border-line max-[1100px]:bg-paper max-[1100px]:px-[17px] max-[1100px]:py-2 max-[1100px]:shadow-[0_18px_36px_rgba(99,53,76,.1)] ${
            isOpen ? "max-[1100px]:grid" : "max-[1100px]:hidden"
          }`}
        >
          {links.map(([label, href], index) => (
            <a
              className={`text-[.82rem] font-semibold text-muted no-underline transition-colors hover:text-coral max-[1100px]:border-b max-[1100px]:border-line/70 max-[1100px]:py-3 ${
                index === links.length - 1
                  ? "rounded-full border border-line bg-white px-[15px] text-green-deep transition-colors hover:bg-[#f9edf3] max-[1100px]:rounded-none max-[1100px]:border-0 max-[1100px]:bg-transparent max-[1100px]:py-3"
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
