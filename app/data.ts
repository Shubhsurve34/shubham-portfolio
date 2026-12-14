/*
 * Site content: projects (and their case studies), the shipping log, the
 * skills punch card and the internship. Edit here; the pages read from it.
 */

export const EMAIL = "shubhamsurve571@gmail.com";
export const GITHUB = "https://github.com/Shubhsurve34";
export const LINKEDIN = "https://www.linkedin.com/in/shubhamsurve11";
export const RESUME = "/Shubham-Surve-Resume.pdf";
export const SITE_URL = "https://shubham-portfolio-mu-puce.vercel.app";

export type Shot = { src: string; alt: string };

export type CaseStudy = {
  /** One line under the title. */
  pitch: string;
  problem: string;
  built: string[];
  hard: { title: string; body: string }[];
  learned: string;
  facts: { label: string; value: string }[];
  timeline: { date: string; text: string }[];
  gallery: Shot[];
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  stack: string[];
  role: string;
  status: "Live" | "In progress" | "Next up";
  accent: "carbon" | "lime" | "ink";
  link?: { href: string; label: string };
  shot?: Shot;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "dropzuu",
    name: "Dropzuu",
    kind: "File and text sharing",
    summary:
      "Send text, links and files through links that expire, lock with a password or open only once. It has accounts, drop inboxes that collect files from anyone, end-to-end encryption in the browser and Premium plans billed through Razorpay.",
    stack: ["Next.js", "TypeScript", "Firebase", "Cloudflare R2", "Upstash", "Razorpay"],
    role: "Solo build",
    status: "Live",
    accent: "carbon",
    link: { href: "https://dropzuu.vercel.app", label: "Open Dropzuu" },
    shot: { src: "/work/dropzuu.webp", alt: "Dropzuu's new drop screen with expiry and open limits" },
    caseStudy: {
      pitch: "Send things that don't stick around.",
      problem:
        "Passwords, addresses and files get pasted into chats and stay there forever. I wanted a link that does its job and then disappears: it expires, it can be locked with a password, and it can open only as many times as you say.",
      built: [
        "Text, link and file drops with an expiry, an open limit, an optional password and a one-time mode.",
        "End-to-end encryption for text and links. The browser encrypts with AES-256-GCM and keeps the key in the part of the link the server never sees.",
        "Files go straight from the sender's browser to Cloudflare R2 and back through short-lived signed links, so file bytes never touch my server.",
        "Drop inboxes: share one link and anyone can send you a message or a link.",
        "Accounts that start as a guest and keep your drops when you sign up, a My drops dashboard with QR codes and instant revoke, and Guest, Free and Premium plans with Razorpay subscriptions.",
      ],
      hard: [
        {
          title: "Counting opens fairly",
          body: "A refresh shouldn't use up a one-time link. After a recipient is let in, the server sets a signed, HttpOnly cookie scoped to that drop, so the same browser can come back without spending another open, while a new device counts as a new recipient.",
        },
        {
          title: "Stopping password guessing",
          body: "Wrong passwords are rate-limited per IP and drop, per drop and per IP across drops using Upstash Redis. If Redis is down, password checks fail closed rather than letting guesses through.",
        },
        {
          title: "Cleaning up after itself",
          body: "A daily job deletes expired drops and their files, and uploads that were never finished are removed within the hour. Security logs record what happened without ever storing passwords, content or raw IPs.",
        },
      ],
      learned:
        "Dropzuu taught me authentication, rate limiting, encryption, payments and how much care goes into an error message. Most of the work in a security feature is deciding what happens when something goes wrong.",
      facts: [
        { label: "Built", value: "Solo, November 2026" },
        { label: "Plans", value: "Guest, Free, Premium" },
        { label: "Largest file", value: "2 GB on Premium" },
        { label: "Encryption", value: "AES-256-GCM in the browser" },
      ],
      timeline: [
        { date: "10 Nov 2026", text: "First version live as DropNexa" },
        { date: "11 Nov 2026", text: "Monthly and yearly Premium through Razorpay" },
        { date: "12 Nov 2026", text: "Renamed to Dropzuu with a new logo" },
      ],
      gallery: [
        { src: "/work/dropzuu.webp", alt: "Writing a new text drop and choosing how long it lives" },
      ],
    },
  },
  {
    slug: "tactora",
    name: "Tactora",
    kind: "Tactics board for 12 sports",
    summary:
      "Draw a play step by step and watch it run. Football, cricket, basketball, kabaddi, hockey, rugby and six more, each with its own surface, tools and rule checks like the offside line, rotation overlap or a kabaddi raid. Ready-made moves for every sport, share as a link, export a 9:16 reel.",
    stack: ["Next.js", "TypeScript", "SVG", "WebCodecs", "Vitest"],
    role: "Solo build",
    status: "Live",
    accent: "ink",
    link: { href: "https://tactora-gray.vercel.app", label: "Open Tactora" },
    shot: { src: "/work/tactora-board.webp", alt: "Tactora's football board with two teams lined up" },
    caseStudy: {
      pitch: "Draw the game before it's played.",
      problem:
        "Most tactics boards are a picture of a pitch with counters on it. They can't tell you whether a player is offside, who controls the space or whether your cricket field breaks the rules. I wanted a board that understands the game it's drawing.",
      built: [
        "Moves built step by step that play back as an animation, with captions, a presentation mode and a library of ready-made moves.",
        "Live analysis as you drag: who controls the space, the offside line, team shape, the gaps between lines in metres, cover shadows and open passing lanes.",
        "12 sports, each with its own surface, toolbar and rule checks: fielding limits in cricket, rotation overlap in volleyball, the raid in kabaddi, the offside line in rugby and more.",
        "Player quizzes: send a link and your players have to find the right move.",
        "Share any board as a link, export a 30 fps video or a 9:16 reel, and install it as an app that works offline.",
      ],
      hard: [
        {
          title: "No backend at all",
          body: "There's no database. A whole board, every step included, is packed into the link itself, so sharing is instant and free to run. Adding sports meant keeping old links working, so new sports are only ever added at the end of the list.",
        },
        {
          title: "One engine, 12 sports",
          body: "Each sport is a 'kit': its surface, the players, the tools and the rules. Every surface is scaled to real metres, so the same analysis works on a kabaddi mat and a cricket ground.",
        },
        {
          title: "Video in the browser",
          body: "Videos are rendered frame by frame with WebCodecs on the user's device, so exporting a reel needs no upload and no server.",
        },
      ],
      learned:
        "Tactora taught me to design data first. Once the sport kit format was right, adding a new sport took a fraction of the time the first one did.",
      facts: [
        { label: "Built", value: "Solo, Nov–Dec 2026" },
        { label: "Sports", value: "12" },
        { label: "Server cost", value: "None: boards live in the link" },
        { label: "Export", value: "Image, 30 fps video, 9:16 reel" },
      ],
      timeline: [
        { date: "21 Nov 2026", text: "Football board live with animated moves and video export" },
        { date: "4 Dec 2026", text: "Stadium redesign, captions, reels and a moves library" },
        { date: "5 Dec 2026", text: "Goes multi-sport: 12 sports, rule checks and player quizzes" },
      ],
      gallery: [
        { src: "/work/tactora-home.webp", alt: "Tactora's home page" },
        { src: "/work/tactora-board.webp", alt: "Football board with two teams" },
        { src: "/work/tactora-cricket.webp", alt: "Cricket field with the 30-yard circle and fielders" },
        { src: "/work/tactora-kabaddi.webp", alt: "Kabaddi mat with a raider and defenders" },
      ],
    },
  },
  {
    slug: "crowdgrid",
    name: "CrowdGrid",
    kind: "Pilgrim services for the Simhastha Kumbh",
    summary:
      "Verified stays, free meals, shuttles to the ghats and 24/7 SOS for pilgrims at the Simhastha Kumbh 2026–28 in Nashik and Trimbakeshwar. Everything a family books sits under one QR pass that works offline. Our final-year capstone, where I worked across the frontend and backend.",
    stack: ["React", "Vite", "Tailwind CSS", "Express", "MongoDB", "Socket.IO"],
    role: "Full-stack, team capstone",
    status: "Live",
    accent: "ink",
    link: { href: "https://crowdgridevents.vercel.app", label: "Open CrowdGrid" },
    shot: { src: "/work/crowdgrid.webp", alt: "CrowdGrid's home page with pilgrimages, public events and campus events" },
    caseStudy: {
      pitch: "Every crowd, cared for.",
      problem:
        "The Simhastha Kumbh brings millions of pilgrims to Nashik and Trimbakeshwar. Families need somewhere safe to stay, food, transport to the ghats and help when something goes wrong, often on a weak phone signal.",
      built: [
        "Pages for each yatra with lodging, food, transport, seva, SOS and lost and found.",
        "A passbook that holds every booking as a QR pass and still opens with no network.",
        "A QR scanner for staff and volunteers, with a clear green or red result.",
        "A control room for authorities: occupancy by sector, the SOS queue, NGO verification and seva approvals.",
        "An NGO dashboard for beds, meal quotas and check-ins, plus access codes and badges for corporate and campus events.",
      ],
      hard: [
        {
          title: "Working offline",
          body: "Passes are cached on the phone and the QR codes are drawn on the device, so a pilgrim can show their pass at the gate without signal.",
        },
        {
          title: "Many roles, one app",
          body: "Pilgrims, volunteers, NGOs, authorities and admins each see different screens. The interface only hides what you can't use; the API checks every permission again.",
        },
        {
          title: "Built for a crowd",
          body: "Large tap targets, high-contrast text and fonts ready for Hindi and Marathi, because many users will be on small phones, outdoors, in a hurry.",
        },
      ],
      learned:
        "CrowdGrid was my first big team project. Working across the frontend and backend with teammates taught me to agree on the API early, review each other's work and keep the shared code tidy.",
      facts: [
        { label: "Built", value: "Team capstone, 2026" },
        { label: "My role", value: "Full-stack developer" },
        { label: "Roles in the app", value: "Pilgrim, volunteer, NGO, authority, admin" },
        { label: "Works offline", value: "Passbook and QR passes" },
      ],
      timeline: [
        { date: "Nov 2026", text: "Live for the Simhastha Kumbh 2026–28" },
      ],
      gallery: [
        { src: "/work/crowdgrid.webp", alt: "CrowdGrid's home page" },
      ],
    },
  },
  {
    slug: "shubhtechin",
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

export const caseStudies = projects.filter(
  (p): p is Project & { caseStudy: CaseStudy } => Boolean(p.caseStudy),
);

export function getProject(slug: string) {
  return caseStudies.find((p) => p.slug === slug);
}

/* Shipping log: newest first. */
export const shippingLog: { date: string; project: string; text: string; href?: string }[] = [
  { date: "Dec 2026", project: "Tactora", text: "Goes multi-sport: 12 sports, rule checks and player quizzes", href: "/work/tactora" },
  { date: "Dec 2026", project: "Tactora", text: "Step captions, 9:16 reels, presentation mode and a moves library", href: "/work/tactora" },
  { date: "Nov 2026", project: "Tactora", text: "Launches as a football board with live analysis and video export", href: "/work/tactora" },
  { date: "Nov 2026", project: "Dropzuu", text: "DropNexa becomes Dropzuu, with a new logo", href: "/work/dropzuu" },
  { date: "Nov 2026", project: "Dropzuu", text: "Premium plans go live through Razorpay", href: "/work/dropzuu" },
  { date: "Nov 2026", project: "CrowdGrid", text: "Our team capstone goes live for the Simhastha Kumbh", href: "/work/crowdgrid" },
  { date: "Nov 2026", project: "ShubhTechIN", text: "This site gets the ShubhTechIN house style" },
  { date: "Nov 2026", project: "Dropzuu", text: "First version live: expiring, locked and one-time links", href: "/work/dropzuu" },
  { date: "Oct 2026", project: "ShubhTechIN", text: "First version of this portfolio" },
];

/* Skills punch card: which skill was used where. */
export const punchColumns = ["Dropzuu", "Tactora", "CrowdGrid", "This site", "Coursework"] as const;
type Col = (typeof punchColumns)[number];

export const punchCard: { group: string; rows: { skill: string; used: Col[] }[] }[] = [
  {
    group: "Languages",
    rows: [
      { skill: "TypeScript", used: ["Dropzuu", "Tactora", "This site"] },
      { skill: "JavaScript", used: ["CrowdGrid", "Coursework"] },
      { skill: "Java", used: ["Coursework"] },
      { skill: "Python", used: ["Coursework"] },
      { skill: "C and C++", used: ["Coursework"] },
    ],
  },
  {
    group: "Web",
    rows: [
      { skill: "React", used: ["Dropzuu", "Tactora", "CrowdGrid", "This site"] },
      { skill: "Next.js", used: ["Dropzuu", "Tactora", "This site"] },
      { skill: "HTML and CSS", used: ["Dropzuu", "Tactora", "CrowdGrid", "This site", "Coursework"] },
      { skill: "Tailwind CSS", used: ["CrowdGrid"] },
      { skill: "Node.js and Express", used: ["CrowdGrid"] },
    ],
  },
  {
    group: "Data and tools",
    rows: [
      { skill: "Firebase", used: ["Dropzuu"] },
      { skill: "MongoDB", used: ["CrowdGrid"] },
      { skill: "SQL", used: ["Coursework"] },
      { skill: "Payments (Razorpay)", used: ["Dropzuu"] },
      { skill: "Git and GitHub", used: ["Dropzuu", "Tactora", "CrowdGrid", "This site"] },
    ],
  },
];

/*
 * Internship. `dates` and `points` are left empty until Shubham sends them;
 * the card shows only what's filled in.
 */
export const internship: {
  role: string;
  company: string;
  dates?: string;
  points: string[];
} = {
  role: "Digital Marketing Intern",
  company: "Cyhex Infotech Pvt. Ltd.",
  dates: undefined,
  points: [],
};
