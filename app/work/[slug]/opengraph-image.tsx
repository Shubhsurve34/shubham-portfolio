import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { caseStudies, getProject } from "../../data";

export const alt = "A ShubhTechIN case study by Shubham Surve";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

const accents: Record<string, string> = {
  carbon: "#2e37d4",
  ink: "#16201b",
  lime: "#16201b",
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const name = project?.name ?? "ShubhTechIN";
  const kind = project?.kind ?? "";
  const pitch = project?.caseStudy.pitch ?? "";
  const accent = accents[project?.accent ?? "ink"];

  let shot: string | null = null;
  try {
    const data = await readFile(join(process.cwd(), "assets/og", `${slug}.jpg`), "base64");
    shot = `data:image/jpeg;base64,${data}`;
  } catch {
    shot = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#e3e8e4",
          padding: 56,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 470,
            paddingRight: 36,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 800, color: "#16201b" }}>
            ShubhTech
            <span style={{ background: "#c8f53c", padding: "0 8px", marginLeft: 2 }}>IN</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, color: "#55625b" }}>{kind}</div>
            <div style={{ fontSize: 92, fontWeight: 900, color: accent, lineHeight: 1, letterSpacing: -3 }}>
              {name}
            </div>
            <div style={{ fontSize: 32, color: "#16201b", marginTop: 18, lineHeight: 1.25 }}>{pitch}</div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#55625b" }}>
            <span style={{ borderBottom: "6px solid #c8f53c" }}>How I built it</span>
            <span style={{ marginLeft: 12 }}>· Shubham Surve</span>
          </div>
        </div>
        {shot ? (
          <div
            style={{
              display: "flex",
              flex: 1,
              borderRadius: 18,
              overflow: "hidden",
              boxShadow: "0 18px 40px -20px rgba(22,32,27,.45)",
              border: "10px solid #f7f9f6",
              transform: "rotate(2deg)",
            }}
          >
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img src={shot} width={600} height={518} style={{ objectFit: "cover", objectPosition: "left top" }} />
          </div>
        ) : null}
      </div>
    ),
    { ...size },
  );
}
