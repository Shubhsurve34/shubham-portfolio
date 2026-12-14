"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EMAIL, GITHUB, LINKEDIN, RESUME, caseStudies, projects } from "./data";

type Action =
  | { type: "route"; href: string }
  | { type: "section"; id: string }
  | { type: "open"; href: string }
  | { type: "copy" }
  | { type: "resume" }
  | { type: "theme" };

type Item = {
  id: string;
  group: "Go to" | "Projects" | "Do";
  label: string;
  hint?: string;
  keywords?: string;
  action: Action;
};

const SECTIONS: [string, string][] = [
  ["work", "Things I've built"],
  ["log", "Shipping log"],
  ["experience", "Internship"],
  ["about", "About me"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const ITEMS: Item[] = [
  { id: "home", group: "Go to", label: "Home", action: { type: "route", href: "/" } },
  ...SECTIONS.map(([id, label]) => ({
    id: `go-${id}`,
    group: "Go to" as const,
    label,
    action: { type: "section" as const, id },
  })),
  ...caseStudies.map((p) => ({
    id: `case-${p.slug}`,
    group: "Projects" as const,
    label: `${p.name}: how I built it`,
    hint: p.kind,
    action: { type: "route" as const, href: `/work/${p.slug}` },
  })),
  ...projects
    .filter((p) => p.link)
    .map((p) => ({
      id: `open-${p.slug}`,
      group: "Projects" as const,
      label: `Open ${p.name}`,
      hint: "New tab",
      keywords: "live site visit",
      action: { type: "open" as const, href: p.link!.href },
    })),
  {
    id: "copy-email",
    group: "Do",
    label: "Copy my email",
    hint: EMAIL,
    keywords: "mail contact",
    action: { type: "copy" },
  },
  { id: "resume", group: "Do", label: "Download my resume", hint: "PDF", keywords: "cv", action: { type: "resume" } },
  { id: "theme", group: "Do", label: "Switch light or dark mode", keywords: "theme dark light", action: { type: "theme" } },
  { id: "github", group: "Do", label: "GitHub", hint: "Shubhsurve34", action: { type: "open", href: GITHUB } },
  { id: "linkedin", group: "Do", label: "LinkedIn", hint: "shubhamsurve11", action: { type: "open", href: LINKEDIN } },
];

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
}

/**
 * Press K (or Ctrl/Cmd+K) anywhere: a small ticket with every place and
 * action on the site. Type to filter, arrows to move, Enter to go.
 */
export function CommandMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [note, setNote] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const show = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    setNote("");
    dialog.showModal();
    setOpen(true);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    // best first: label starts with it, then a word starts with it, then anywhere
    const score = (item: Item) => {
      const label = item.label.toLowerCase();
      if (label.startsWith(q)) return 0;
      if (label.split(/[\s:]+/).some((w) => w.startsWith(q))) return 1;
      return 2;
    };
    return ITEMS.filter((item) =>
      `${item.label} ${item.hint ?? ""} ${item.keywords ?? ""}`.toLowerCase().includes(q),
    )
      .map((item, i) => ({ item, i, s: score(item) }))
      .sort((x, y) => x.s - y.s || x.i - y.i)
      .map((x) => x.item);
  }, [query]);

  async function run(item: Item | undefined) {
    if (!item) return;
    const a = item.action;
    switch (a.type) {
      case "route":
        close();
        router.push(a.href);
        return;
      case "section":
        close();
        if (pathname === "/") {
          document.getElementById(a.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
          history.replaceState(null, "", `#${a.id}`);
        } else {
          router.push(`/#${a.id}`);
        }
        return;
      case "open":
        close();
        window.open(a.href, "_blank", "noopener,noreferrer");
        return;
      case "copy":
        try {
          await navigator.clipboard.writeText(EMAIL);
          setNote("Email copied. Talk soon.");
        } catch {
          setNote(`Copying is blocked here. The address is ${EMAIL}`);
        }
        return;
      case "resume": {
        close();
        const link = document.createElement("a");
        link.href = RESUME;
        link.download = "";
        link.click();
        return;
      }
      case "theme":
        (document.querySelector(".theme-toggle") as HTMLButtonElement | null)?.click();
        return;
    }
  }

  // global shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && k === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else show();
        return;
      }
      if (k === "k" && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping(e.target)) {
        if (dialogRef.current?.open) return;
        e.preventDefault();
        show();
      }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-menu", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-menu", onOpen);
    };
  }, [close, show]);

  function onListKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      void run(filtered[active]);
    }
  }

  useEffect(() => {
    if (!open) return;
    document
      .getElementById(`cmd-${filtered[active]?.id}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, filtered, open]);

  return (
    <dialog
      ref={dialogRef}
      className="cmd"
      aria-label="Shortcut menu"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      <div className="cmd-ticket">
        <div className="cmd-head">
          <input
            ref={inputRef}
            className="cmd-input"
            type="text"
            placeholder="Where to?"
            aria-label="Search pages and actions"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setNote("");
            }}
            onKeyDown={onListKey}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="cmd-esc">Esc</kbd>
        </div>
        <ul id="cmd-list" className="cmd-list" role="listbox" aria-label="Results">
          {filtered.length === 0 ? (
            <li className="cmd-empty">Nothing matches. Try &ldquo;resume&rdquo; or &ldquo;Tactora&rdquo;.</li>
          ) : null}
          {filtered.map((item, i) => {
            const header = i === 0 || filtered[i - 1].group !== item.group ? item.group : null;
            return (
              <li key={item.id} role="presentation">
                {header ? <p className="cmd-group">{header}</p> : null}
                <div
                  id={`cmd-${item.id}`}
                  role="option"
                  aria-selected={i === active}
                  className={`cmd-item${i === active ? " is-active" : ""}`}
                  onMouseMove={() => setActive(i)}
                  onClick={() => void run(item)}
                >
                  <span>{item.label}</span>
                  {item.hint ? <span className="cmd-hint">{item.hint}</span> : null}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="cmd-foot" aria-live="polite">
          {note || (
            <>
              <kbd>↑</kbd> <kbd>↓</kbd> to move, <kbd>Enter</kbd> to go
            </>
          )}
        </p>
      </div>
    </dialog>
  );
}

/** A small "Press K" chip for people who'd never guess there's a menu. */
export function CommandHint({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`cmd-hint-btn ${className}`}
      onClick={() => window.dispatchEvent(new Event("open-command-menu"))}
    >
      <span className="cmd-hint-key">K</span>
      <span>Shortcuts</span>
    </button>
  );
}
