"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CommandHint } from "./command-menu";
import { hasEsports } from "./esports";
import { RESUME } from "./data";

export function Wordmark() {
  return (
    <span className="wordmark" aria-label="ShubhTechIN">
      ShubhTech<span className="wordmark-in">IN</span>
    </span>
  );
}

type Theme = "light" | "dark";

function currentTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function paintThemeColor(theme: Theme) {
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", theme === "dark" ? "#111814" : "#E3E8E4"));
}

/** Lamp switch: paper by day, ink by night. Remembers the choice. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const id = window.setTimeout(() => {
      const t = currentTheme();
      setTheme(t);
      paintThemeColor(t);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: the choice lasts for this visit */
    }
    paintThemeColor(next);
    setTheme(next);
  }

  const dark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-knob" />
      </span>
    </button>
  );
}

/**
 * The top bar. On the home page links are in-page anchors; elsewhere they
 * point back to the home page sections.
 */
export function SiteHeader({ home = false }: { home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <header className="top">
      <div className="top-inner">
        {home ? (
          <a href="#main" className="top-brand">
            <Wordmark />
          </a>
        ) : (
          <Link href="/" className="top-brand">
            <Wordmark />
          </Link>
        )}
        <nav aria-label="Main" className="top-nav">
          <a href={`${base}#work`}>Work</a>
          <a href={`${base}#log`}>Log</a>
          <a href={`${base}#experience`}>Experience</a>
          {hasEsports ? <a href={`${base}#esports`}>Esports</a> : null}
          <a href={`${base}#about`}>About</a>
          <a href={`${base}#contact`}>Contact</a>
          <a href={RESUME} download className="top-resume">
            Resume
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const [year, setYear] = useState("2026");
  useEffect(() => {
    const id = window.setTimeout(() => setYear(String(new Date().getFullYear())), 0);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <footer className="foot wrap">
      <Wordmark />
      <p>
        Also from ShubhTechIN:{" "}
        <a href="https://dropzuu.vercel.app" target="_blank" rel="noopener noreferrer">
          Dropzuu
        </a>{" "}
        and{" "}
        <a href="https://tactora-gray.vercel.app" target="_blank" rel="noopener noreferrer">
          Tactora
        </a>
      </p>
      <CommandHint />
      <p>© {year} Shubham Surve</p>
    </footer>
  );
}
