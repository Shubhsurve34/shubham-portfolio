import { Seen } from "./effects";
import { esports, placementTone, SHOW_SAMPLES } from "./esports";

function SampleTag({ show }: { show?: boolean }) {
  if (!show) return null;
  return <span className="sample-tag">Sample</span>;
}

export function EsportsSection() {
  const { player, games, tournaments, clips } = esports;
  const anySample =
    SHOW_SAMPLES &&
    (player?.sample ||
      games.some((g) => g.sample) ||
      tournaments.some((t) => t.sample) ||
      clips.some((c) => c.sample));

  const podiums = tournaments.filter((t) => placementTone(t.placement) !== "run").length;
  const wins = tournaments.filter((t) => placementTone(t.placement) === "win").length;

  return (
    <section id="esports" className="section wrap esports" aria-labelledby="esports-title">
      <div className="section-head">
        <h2 id="esports-title">Off the clock, on the server</h2>
        <p>
          When I&apos;m not building, I&apos;m competing. The same habits carry over: review the
          tape, fix one thing, play again.
        </p>
      </div>

      {anySample ? (
        <p className="sample-note" role="note">
          These are placeholders. Fill in <code>app/esports.ts</code> and they&apos;re replaced.
          Samples never show on the live site.
        </p>
      ) : null}

      <div className="esports-grid">
        {player || games.length > 0 ? (
          <Seen as="div" className="badge">
            <span className="badge-slot" aria-hidden="true" />
            <header className="badge-head">
              <span className="badge-kind">Player card</span>
              <SampleTag show={player?.sample} />
            </header>
            {player ? (
              <div className="badge-id">
                <p className="badge-ign">{player.ign}</p>
                {player.team ? <p className="badge-team">{player.team}</p> : null}
                {player.tagline ? <p className="badge-tagline">{player.tagline}</p> : null}
              </div>
            ) : null}
            {games.length > 0 ? (
              <ul className="badge-games" aria-label="Games I play">
                {games.map((game) => (
                  <li key={game.name}>
                    <div>
                      <p className="badge-game">
                        {game.name}
                        <SampleTag show={game.sample} />
                      </p>
                      {game.role ? <p className="badge-role">{game.role}</p> : null}
                    </div>
                    {game.rank ? (
                      <p className="badge-rank">
                        {game.rank}
                        {game.rankNote ? <span>{game.rankNote}</span> : null}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}
            {tournaments.length > 0 ? (
              <dl className="badge-tally">
                <div>
                  <dt>Events</dt>
                  <dd>{tournaments.length}</dd>
                </div>
                <div>
                  <dt>Podiums</dt>
                  <dd>{podiums}</dd>
                </div>
                <div>
                  <dt>Wins</dt>
                  <dd>{wins}</dd>
                </div>
              </dl>
            ) : null}
          </Seen>
        ) : null}

        {tournaments.length > 0 ? (
          <div className="scoresheet">
            <h3 className="scoresheet-title">Tournament log</h3>
            <ol className="scoresheet-rows">
              {tournaments.map((t, i) => {
                const tone = placementTone(t.placement);
                return (
                  <Seen as="li" key={`${t.name}-${i}`} className="score-row">
                    <p className="score-date">{t.date}</p>
                    <div className="score-main">
                      <p className="score-name">
                        {t.link ? (
                          <a href={t.link} target="_blank" rel="noopener noreferrer">
                            {t.name}
                          </a>
                        ) : (
                          t.name
                        )}
                        <SampleTag show={t.sample} />
                      </p>
                      <p className="score-meta">
                        {[t.game, t.team, t.detail].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    <span className={`stamp score-stamp place-${tone}`}>{t.placement}</span>
                  </Seen>
                );
              })}
            </ol>
          </div>
        ) : null}
      </div>

      {clips.length > 0 ? (
        <div className="clips">
          <h3 className="clips-title">Clips</h3>
          <ul className="clips-strip">
            {clips.map((clip, i) => (
              <li key={`${clip.title}-${i}`}>
                <a
                  className="clip"
                  href={clip.href}
                  {...(clip.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="clip-play" aria-hidden="true" />
                  <span className="clip-title">{clip.title}</span>
                  <span className="clip-game">
                    {clip.game}
                    <SampleTag show={clip.sample} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
