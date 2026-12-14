import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "../../chrome";
import { SITE_URL, caseStudies, getProject } from "../../data";

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name}: how I built it`;
  const description = `${project.caseStudy.pitch} ${project.kind}. ${project.role}.`;
  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/work/${project.slug}`,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const cs = project.caseStudy;

  const index = caseStudies.findIndex((p) => p.slug === project.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const [lead, ...rest] = cs.gallery;

  // Says who wrote this and what it is about, so search engines can credit the author.
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.name}: how I built it`,
    description: cs.pitch,
    url: `${SITE_URL}/work/${project.slug}`,
    image: `${SITE_URL}/work/${project.slug}/opengraph-image`,
    author: {
      "@id": `${SITE_URL}/#person`,
      "@type": "Person",
      name: "Shubham Surve",
      url: SITE_URL,
    },
    publisher: { "@id": `${SITE_URL}/#org` },
    about: {
      "@type": "WebApplication",
      name: project.name,
      ...(project.link ? { url: project.link.href } : {}),
    },
    inLanguage: "en-IN",
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main" className={`case accent-${project.accent}`}>
        <section className="case-hero wrap">
          <Link href="/#work" className="case-back">
            All projects
          </Link>
          <p className="case-kind">{project.kind}</p>
          <h1 className="case-name">{project.name}</h1>
          <p className="case-pitch">{cs.pitch}</p>
          <p className="case-byline">
            Written by{" "}
            <Link href="/#about" rel="author">
              Shubham Surve
            </Link>
            {" · "}
            {project.role}
          </p>
          <div className="case-actions">
            {project.link ? (
              <a
                className="btn btn-ink"
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.link.label}
              </a>
            ) : null}
            <span className="stamp stamp-live case-stamp">
              {project.status}
            </span>
          </div>
        </section>

        {lead ? (
          <figure className="case-lead wrap">
            <span className="shot-frame shot-frame-big">
              <span className="shot-bar" />
              <Image
                src={lead.src}
                alt={lead.alt}
                width={1600}
                height={1000}
                priority
                sizes="(max-width: 1160px) 100vw, 1120px"
              />
            </span>
          </figure>
        ) : null}

        <div className="case-body wrap">
          <aside className="case-facts" aria-label="Project facts">
            <span className="pass-hole" aria-hidden="true" />
            <dl>
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              {cs.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div>
                <dt>Built with</dt>
                <dd>{project.stack.join(", ")}</dd>
              </div>
            </dl>
          </aside>

          <div className="case-story">
            <section aria-labelledby="problem">
              <h2 id="problem">The problem</h2>
              <p>{cs.problem}</p>
            </section>

            <section aria-labelledby="built">
              <h2 id="built">What I built</h2>
              <ul className="case-built">
                {cs.built.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="hard">
              <h2 id="hard">The hard parts</h2>
              <ol className="case-hard">
                {cs.hard.map((h, i) => (
                  <li key={h.title} className="case-hard-card">
                    <span className="case-hard-no">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{h.title}</h3>
                    <p>{h.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="learned">
              <h2 id="learned">What I learned</h2>
              <p className="case-learned">{cs.learned}</p>
            </section>

            <section aria-labelledby="timeline">
              <h2 id="timeline">Timeline</h2>
              <ol className="log log-compact">
                {cs.timeline.map((t) => (
                  <li key={t.text} className="log-row">
                    <span className="log-date">{t.date}</span>
                    <span className="log-dot" aria-hidden="true" />
                    <span className="log-body">
                      <span className="log-text">{t.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        {rest.length > 0 ? (
          <section className="case-gallery wrap" aria-label="More screens">
            {rest.map((shot) => (
              <figure key={shot.src}>
                <span className="shot-frame">
                  <span className="shot-bar" />
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1600}
                    height={1000}
                    sizes="(max-width: 900px) 100vw, 540px"
                  />
                </span>
                <figcaption>{shot.alt}</figcaption>
              </figure>
            ))}
          </section>
        ) : null}

        {next && next.slug !== project.slug ? (
          <section className="case-next wrap">
            <Link href={`/work/${next.slug}`} className="case-next-link">
              <span className="case-next-label">Next project</span>
              <span className="case-next-name">{next.name}</span>
              <span className="case-next-kind">{next.kind}</span>
            </Link>
          </section>
        ) : null}
      </main>

      <SiteFooter />
    </>
  );
}
