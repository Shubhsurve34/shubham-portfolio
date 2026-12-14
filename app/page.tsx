"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SiteFooter, SiteHeader, Wordmark } from "./chrome";
import { CommandHint } from "./command-menu";
import {
  EMAIL,
  GITHUB,
  LINKEDIN,
  RESUME,
  internship,
  projects,
  punchCard,
  punchColumns,
  shippingLog,
} from "./data";
import { Seen, StretchName, WorkPass } from "./effects";
import { esports, hasEsports } from "./esports";
import { EsportsSection } from "./esports-section";

const semesters = [
  { label: "Semester 1", score: 79.75 },
  { label: "Semester 2", score: 81.24 },
  { label: "Semester 3", score: 86.25 },
  { label: "Semester 4", score: 87.66 },
];

const mainGame = esports.games[0];
const nowPlaying = mainGame
  ? mainGame.rank
    ? `${mainGame.name}, ${mainGame.rank}`
    : mainGame.name
  : null;

export default function Home() {
  const [copied, setCopied] = useState(false);
  const year = "2026";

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

      <SiteHeader home />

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
              <CommandHint className="hero-k" />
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
              <Seen
                as="li"
                key={project.name}
                className={`ticket accent-${project.accent}${project.shot ? " has-shot" : ""}`}
              >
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
                  {project.link || project.caseStudy ? (
                    <div className="ticket-actions">
                      {project.caseStudy ? (
                        <Link className="ticket-link" href={`/work/${project.slug}`}>
                          How I built it
                        </Link>
                      ) : null}
                      {project.link ? (
                        <a
                          className="ticket-link ticket-link-line"
                          href={project.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.link.label}
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
                {project.shot ? (
                  <Link
                    href={project.caseStudy ? `/work/${project.slug}` : project.link?.href ?? "#work"}
                    className="ticket-shot"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <span className="shot-frame">
                      <span className="shot-bar" />
                      <Image
                        src={project.shot.src}
                        alt=""
                        width={1600}
                        height={1000}
                        sizes="(max-width: 900px) 100vw, 420px"
                      />
                    </span>
                  </Link>
                ) : null}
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

        {/* Shipping log */}
        <section id="log" className="section wrap" aria-labelledby="log-title">
          <div className="section-head">
            <h2 id="log-title">Shipping log</h2>
            <p>
              What went out and when. I&apos;d rather ship a small thing this week than a big
              thing someday.
            </p>
          </div>

          <ol className="log">
            {shippingLog.map((entry, i) => (
              <li key={`${entry.text}-${i}`} className="log-row">
                <span className="log-date">{entry.date}</span>
                <span className="log-dot" aria-hidden="true" />
                <span className="log-body">
                  <span className="log-project">{entry.project}</span>
                  {entry.href ? (
                    <Link href={entry.href} className="log-text">
                      {entry.text}
                    </Link>
                  ) : (
                    <span className="log-text">{entry.text}</span>
                  )}
                </span>
              </li>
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
                <h3>{internship.role}</h3>
                <p className="edu-where">{internship.company}</p>
                {internship.dates ? <p className="exp-dates">{internship.dates}</p> : null}
              </div>
              <span className="stamp stamp-live">Internship</span>
            </div>
            {internship.points.length > 0 ? (
              <ul className="exp-points">
                {internship.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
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
              <div className="skill-group">
                <h3>How I work</h3>
                <p>Communication, teamwork, leadership, problem-solving and managing my time.</p>
              </div>
              <div className="skill-group">
                <h3>What I reach for</h3>
                <p>
                  Next.js and TypeScript for the web, and plain CSS so each project gets a look of
                  its own.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills punch card */}
        <section id="skills" className="section wrap" aria-labelledby="skills-title">
          <div className="section-head">
            <h2 id="skills-title">Where I&apos;ve used what</h2>
            <p>
              A skill only counts once it&apos;s been used for something. Each hole is a project
              where I actually used it.
            </p>
          </div>

          <Seen as="div" className="punch">
            <span className="punch-corner" aria-hidden="true" />
            <table className="punch-table">
              <caption className="sr-only">Skills and the projects they were used in</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Skill</span>
                  </th>
                  {punchColumns.map((col) => (
                    <th key={col} scope="col">
                      <span>{col}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              {punchCard.map((group) => (
                <tbody key={group.group}>
                  <tr className="punch-group">
                    <th scope="rowgroup" colSpan={punchColumns.length + 1}>
                      {group.group}
                    </th>
                  </tr>
                  {group.rows.map((row, r) => (
                    <tr key={row.skill}>
                      <th scope="row">{row.skill}</th>
                      {punchColumns.map((col, c) => {
                        const used = row.used.includes(col);
                        return (
                          <td key={col}>
                            <span
                              className={`hole${used ? " is-punched" : ""}`}
                              style={{ ["--d" as string]: `${(r * 5 + c) * 18}ms` }}
                            >
                              <span className="sr-only">{used ? "Used" : "Not used"}</span>
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </Seen>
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

      <SiteFooter />
    </>
  );
}
