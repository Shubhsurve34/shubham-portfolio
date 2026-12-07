/*
 * Esports: everything the Esports section shows comes from this file.
 *
 * To add a real entry, copy a block, fill it in and delete `sample: true`.
 * Entries marked `sample: true` are placeholders. They show locally and on
 * Vercel preview deploys (with a "Sample" stamp) but never on the live site.
 * If nothing real is left in a list, that part of the section is hidden on
 * the live site; if nothing real is left at all, the whole section and its
 * nav link are hidden.
 */

export type Player = {
  /** In-game name, shown big on the player card. */
  ign: string;
  /** The team or clan you play for, if any. */
  team?: string;
  /** Short line about you as a player. */
  tagline?: string;
  sample?: boolean;
};

export type Game = {
  name: string;
  /** Your role or main agent / hero / character. */
  role?: string;
  /** Current or peak rank, written the way the game writes it. */
  rank?: string;
  /** e.g. "Peak, Season 3" or "Current". */
  rankNote?: string;
  sample?: boolean;
};

export type Tournament = {
  name: string;
  game: string;
  /** Shown as written, e.g. "Mar 2026". */
  date: string;
  /** e.g. "1st", "2nd", "Top 8", "Quarterfinal", "Group stage". */
  placement: string;
  team?: string;
  /** Organiser or format, e.g. "Online, 64 teams". */
  detail?: string;
  /** Bracket, results page or certificate. */
  link?: string;
  sample?: boolean;
};

export type Clip = {
  title: string;
  game: string;
  /** YouTube, Instagram, Medal, etc. */
  href: string;
  sample?: boolean;
};

export const player: Player = {
  ign: "YourIGN",
  team: "Team name",
  tagline: "One line about how you play.",
  sample: true,
};

export const games: Game[] = [
  { name: "Main game", role: "Your role", rank: "Peak rank", rankNote: "Peak", sample: true },
  { name: "Second game", role: "Your role", rank: "Current rank", rankNote: "Current", sample: true },
];

export const tournaments: Tournament[] = [
  {
    name: "Tournament name",
    game: "Main game",
    date: "Month 2026",
    placement: "1st",
    team: "Team name",
    detail: "Organiser, format",
    sample: true,
  },
  {
    name: "Another tournament",
    game: "Main game",
    date: "Month 2026",
    placement: "Top 8",
    team: "Team name",
    detail: "Online, 64 teams",
    sample: true,
  },
  {
    name: "College event",
    game: "Second game",
    date: "Month 2025",
    placement: "Quarterfinal",
    detail: "LAN",
    sample: true,
  },
];

export const clips: Clip[] = [
  { title: "Clip title", game: "Main game", href: "#esports", sample: true },
  { title: "Another clip", game: "Second game", href: "#esports", sample: true },
];

/* ------------------------------------------------------------------------- */

/** Samples show everywhere except the live (production) Vercel deploy. */
export const SHOW_SAMPLES = process.env.NEXT_PUBLIC_VERCEL_ENV !== "production";

function keep<T extends { sample?: boolean }>(item: T) {
  return SHOW_SAMPLES || !item.sample;
}

export const esports = {
  player: keep(player) ? player : null,
  games: games.filter(keep),
  tournaments: tournaments.filter(keep),
  clips: clips.filter(keep),
};

export const hasEsports =
  esports.player !== null ||
  esports.games.length > 0 ||
  esports.tournaments.length > 0 ||
  esports.clips.length > 0;

/** Which ink a placement stamp gets. */
export function placementTone(placement: string): "win" | "podium" | "run" {
  const p = placement.trim().toLowerCase();
  if (/^(1st|first|winner|champion)/.test(p)) return "win";
  if (/^(2nd|3rd|second|third|runner|final)/.test(p)) return "podium";
  return "run";
}
