"use client";

import { useEffect, useState } from "react";
import { Seen, StretchName, WorkPass } from "./effects";
import { esports, hasEsports } from "./esports";
import { EsportsSection } from "./esports-section";

const EMAIL = "shubhamsurve571@gmail.com";
const GITHUB = "https://github.com/Shubhsurve34";
const LINKEDIN = "https://www.linkedin.com/in/shubhamsurve11";
const RESUME = "/Shubham-Surve-Resume.pdf";

type Project = {
  name: string;
  kind: string;
  summary: string;
  stack: string[];
  role: string;
  status: "Live" | "In progress" | "Next up";
  accent: "carbon" | "lime" | "ink";
  link?: { href: string; label: string };
};

const projects: Project[] = [
  {
    name: "Dropzuu",
    kind: "File and text sharing",
    summary:
      "Send text, links and files through links that expire, lock with a password or open only once. It has accounts, drop inboxes that collect files from anyone, end-to-end encryption in the browser and Premium plans billed through Razorpay.",
    stack: ["Next.js", "TypeScript", "Firebase", "Upstash", "Razorpay"],
    role: "Solo build",
    status: "Live",
    accent: "carbon",
    link: { href: "https://dropzuu.vercel.app", label: "Open Dropzuu" },
  },
  {
    name: "Tactora",
    kind: "Tactics board for 12 sports",
    summary:
      "Draw a play step by step and watch it run. Football, cricket, basketball, kabaddi, hockey, rugby and six more, each with its own surface, tools and rule checks like the offside line, rotation overlap or a kabaddi raid. Ready-made moves for every sport, share as a link, export a 9:16 reel.",
    stack: ["Next.js", "TypeScript", "SVG", "WebCodecs"],
    role: "Solo build",
    status: "Live",
    accent: "ink",
    link: { href: "https://tactora-gray.vercel.app", label: "Open Tactora" },
  },
  {
    name: "CrowdGrid",
    kind: "Pilgrim services for the Simhastha Kumbh",
    summary:
      "Verified stays, free meals, shuttles to the ghats and 24/7 SOS for pilgrims at the Simhastha Kumbh 2026–28 in Nashik and Trimbakeshwar. Everything a family books sits under one QR pass that works offline. Our final-year capstone, where I worked across the frontend and backend.",
    stack: [],
    role: "Full-stack, team capstone",
    status: "Live",
    accent: "ink",
    link: { href: "https://crowdgridevents.vercel.app", label: "Open CrowdGrid" },
  },
  {
    name: "ShubhTechIN",
    kind: "This site",
    summary:
      "My portfolio and the home of everything I make. It sets the look Dropzuu and my later projects share.",
    stack: ["Next.js", "TypeScript", "CSS"],
    role: "Solo build",
    status: "Live",
    accent: "lime",
  },
];

const skills = [
  { title: "Languages", items: ["C", "C++", "Java", "Python"] },
  { title: "Web", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"] },
  { title: "Data and tools", items: ["SQL", "Firebase", "Git", "GitHub", "VS Code"] },
];

const semesters = [
  { label: "Semester 1", score: 79.75 },
  { label: "Semester 2", score: 81.24 },
  { label: "Semester 3", score: 86.25 },
  { label: "Semester 4", score: 87.66 },
];

function Wordmark() {
  return (
    <span className="wordmark" aria-label="ShubhTechIN">
      ShubhTech<span className="wordmark-in">IN</span>
    </span>
  );
}

const mainGame = esports.games[0];
const nowPlaying = mainGame
  ? mainGame.rank
    ? `${mainGame.name}, ${mainGame.rank}`
    : mainGame.name
  : null;

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState("2026");

  useEffect(() => {
    const id = window.setTimeout(() => setYear(String(new Date().getFullYear())), 0);
    return () => window.clearTimeout(id);
  }, []);

  const [copyFailed, setCopyFailed] = useState(false);

  function legacyCopy(text: string) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }

  async function copyEmail() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      ok = true;
    } catch {
      ok = legacyCopy(EMAIL);
    }

    if (ok) {
      setCopyFailed(false);
      setCopied(false);
      // restart the stamp even on repeat clicks
      window.requestAnimationFrame(() => setCopied(true));
      window.setTimeout(() => setCopied(false), 2600);
      return;
    }

    // Copying is blocked: select the address so Ctrl+C / long-press works.
    setCopyFailed(true);
    const text = document.querySelector(".contact-address");
    if (text) {
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="top">
        <div className="top-inner">
          <a href="#main" className="top-brand">
            <Wordmark />
          </a>
          <nav aria-label="Main" className="top-nav">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            {hasEsports ? <a href="#esports">Esports</a> : null}
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href={RESUME} download className="top-resume">
              Resume
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero: who, plus the work pass */}
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="hero-hello">Hi, I&apos;m</p>
            <StretchName lines={["Shubham", "Surve"]} />
            <p className="hero-line">
              I study computer engineering in Mumbai and build web apps people can actually use.
              Lately that&apos;s <a href="#work">Dropzuu</a>, a way to send things that
              don&apos;t stick around, and <a href="#work">Tactora</a>, a tactics board for
              12 sports.{hasEsports ? " Off the clock, I compete in esports." : null}
            </p>
            <div className="hero-actions">
              <a className="btn btn-ink" href="#work">
                See my work
              </a>
            </div>
          </div>

          <WorkPass
            front={
              <>
                <span className="pass-hole" aria-hidden="true" />
                <header className="pass-head">
                  <Wordmark />
                  <span className="pass-kind">Work pass</span>
                </header>
                <dl className="pass-fields">
                  <div className="pass-field pass-field-wide">
                    <dt>Name</dt>
                    <dd className="pass-name">Shubham Anant Surve</dd>
                  </div>
                  <div className="pass-field pass-field-wide">
                    <dt>Studying</dt>
                    <dd>Diploma in Computer Engineering</dd>
                  </div>
                  <div className="pass-field pass-field-wide">
                    <dt>At</dt>
                    <dd>St. Xavier&apos;s Technical Institute, Mumbai</dd>
                  </div>
                  <div className="pass-field">
                    <dt>Builds with</dt>
                    <dd>Next.js and TypeScript</dd>
                  </div>
                  <div className="pass-field">
                    <dt>Latest score</dt>
                    <dd>87.66%</dd>
                  </div>
                </dl>
                <footer className="pass-foot">
                  <div className="pass-valid">
                    <span>Valid from {year}</span>
                    <span className="pass-code" aria-hidden="true" />
                  </div>
                  <span className="stamp pass-stamp">
                    Open to
                    <br />
                    internships
                  </span>
                </footer>
              </>
            }
            back={
              <>
                <span className="pass-hole" aria-hidden="true" />
                <header className="pass-head">
                  <Wordmark />
                  <span className="pass-kind">Back of pass</span>
                </header>
                <div className="pass-found">
                  <p className="pass-found-label">If found, please return to</p>
                  <p className="pass-found-name">Shubham Surve</p>
                </div>
                <ul className="pass-links">
                  <li>
                    <a href={`mailto:${EMAIL}`}>Email</a>
                    <span>{EMAIL}</span>
                  </li>
                  <li>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                    <span>shubhamsurve11</span>
                  </li>
                  <li>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                    <span>Shubhsurve34</span>
                  </li>
                  <li>
                    <a href={RESUME} download>
                      Resume
                    </a>
                    <span>PDF, one page</span>
                  </li>
                </ul>
                <p className="pass-back-note">No reward offered. A reply would be nice, though.</p>
              </>
            }
          />
        </section>

        {/* What I'm on right now, pinned to the board */}
        <section className="desk wrap" aria-label="Right now">
          <ul className="desk-slips">
            <li className="slip slip-build">
              <span className="slip-label">Building</span>
              <a href="#work" className="slip-text">
                Tactora, now coaching 12 sports
              </a>
            </li>
            <li className="slip slip-study">
              <span className="slip-label">Studying</span>
              <span className="slip-text">Final year of my diploma, 87.66% last semester</span>
            </li>
            {nowPlaying ? (
              <li className="slip slip-play">
                <span className="slip-label">Playing</span>
                <a href="#esports" className="slip-text">
                  {nowPlaying}
                </a>
              </li>
            ) : null}
            <li className="slip slip-want">
              <span className="slip-label">Looking for</span>
              <a href="#contact" className="slip-text">
                An internship on a real software team
              </a>
            </li>
          </ul>
        </section>

        {/* Work */}
        <section id="work" className="section wrap" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">Things I&apos;ve built</h2>
            <p>
              Three apps live, including our team capstone, plus this site. Every new one gets the
              same look, so you can tell they come from the same place.
            </p>
          </div>

          <ol className="tickets">
            {projects.map((project) => (
              <Seen as="li" key={project.name} className={`ticket accent-${project.accent}`}>
                <div className="ticket-main">
                  <p className="ticket-kind">{project.kind}</p>
                  <h3 className="ticket-name">{project.name}</h3>
                  <p className="ticket-summary">{project.summary}</p>
                  {project.stack.length > 0 ? (
                    <ul className="ticket-stack" aria-label="Built with">
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {project.link ? (
                    <a
                      className="ticket-link"
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.link.label}
                    </a>
                  ) : null}
                </div>
                <div className="ticket-stub">
                  <span className={`stamp stamp-${project.status === "Live" ? "live" : "wait"}`}>
                    {project.status}
                  </span>
                  <span className="ticket-role">{project.role}</span>
                </div>
              </Seen>
            ))}
          </ol>
        </section>

        {/* Experience */}
        <section id="experience" className="section wrap" aria-labelledby="experience-title">
          <div className="section-head">
            <h2 id="experience-title">Internship experience</h2>
          </div>

          <Seen as="div" className="edu-card exp-card">
            <div className="exp-head">
              <div>
                <h3>Digital Marketing Intern</h3>
                <p className="edu-where">Cyhex Infotech Pvt. Ltd.</p>
              </div>
              <span className="stamp stamp-live">Internship</span>
            </div>
          </Seen>
        </section>

        {hasEsports ? <EsportsSection /> : null}

        {/* About + skills */}
        <section id="about" className="section wrap about" aria-labelledby="about-title">
          <div className="section-head">
            <h2 id="about-title">Curious, practical, still learning</h2>
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <p>
                I&apos;m in the final year of a Diploma in Computer Engineering at St. Xavier&apos;s
                Technical Institute, Mumbai. I learn best by building: pick a real problem, break it
                into small steps, ship something that works, then make it better.
              </p>
              <p>
                Dropzuu is where most of that has happened. It taught me authentication, rate
                limiting, encryption, payments and how much care goes into an error message. With my
                team I built CrowdGrid, our capstone, as a full-stack developer.
              </p>
              <p>
                I&apos;m looking for an internship where I can work on real software with people
                who know more than I do. I work well in a team, I communicate clearly, and I like
                being given a hard problem.
              </p>
            </div>

            <div className="skills">
              {skills.map((group) => (
                <div key={group.title} className="skill-group">
                  <h3>{group.title}</h3>
                  <p>{group.items.join(", ")}</p>
                </div>
              ))}
              <div className="skill-group">
                <h3>How I work</h3>
                <p>Communication, teamwork, leadership, problem-solving and managing my time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="section wrap" aria-labelledby="edu-title">
          <div className="section-head">
            <h2 id="edu-title">Education</h2>
          </div>

          <div className="edu-grid">
            <div className="edu-card">
              <h3>Diploma in Computer Engineering</h3>
              <p className="edu-where">St. Xavier&apos;s Technical Institute, Mumbai</p>
              <Seen as="ol" className="grades">
                {semesters.map((sem, i) => (
                  <li key={sem.label} style={{ ["--i" as string]: i }}>
                    <span className="grade-label">{sem.label}</span>
                    <span className="grade-track">
                      <span className="grade-bar" style={{ width: `${sem.score}%` }} />
                    </span>
                    <span className="grade-value">{sem.score.toFixed(2)}%</span>
                  </li>
                ))}
              </Seen>
              <p className="edu-note">Up every semester so far.</p>
            </div>

            <div className="edu-card edu-card-quiet">
              <h3>CBSE Secondary</h3>
              <p className="edu-where">SSL English School</p>
              <p className="edu-score">
                73.80%<span>March 2021</span>
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="contact wrap" aria-labelledby="contact-title">
          <span className={`stamp contact-stamp${copied ? " is-on" : ""}`} aria-hidden="true">
            Copied
          </span>
          <h2 id="contact-title">
            Have an internship, a project or a question? Write to me.
          </h2>
          <div className="contact-row">
            <button type="button" className="btn btn-ink contact-email" onClick={copyEmail}>
              <span className="contact-address">{EMAIL}</span>
            </button>
            <a className="btn btn-line" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="btn btn-line" href={GITHUB} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
          <p className="contact-hint" aria-live="polite">
            {copied
              ? "Copied to your clipboard. Talk soon."
              : copyFailed
                ? "Your browser blocked copying. The address is selected, so press Ctrl+C."
                : "Click the address to copy it."}
          </p>
        </section>
      </main>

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
        <p>© {year} Shubham Surve</p>
      </footer>
    </>
  );
}
