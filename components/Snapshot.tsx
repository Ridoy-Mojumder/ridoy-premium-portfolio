import { experience } from "@/data/content";

/**
 * Light snapshot chapter — the hero object fades out as this takes over.
 * Proof stats + experience rows on #E6E4E2, hairlines, mono labels.
 */
export default function Snapshot() {
  return (
    <section className="snapshot">
      <div className="wrap">
        <div className="snapshot-head">
          <div className="head-block" data-reveal>
            <p className="eyebrow eyebrow-dark">Snapshot — proof, not promises</p>
            <h2>Two years<br />of shipping</h2>
          </div>
          <p className="side side-dark" data-reveal>
            Frontend first, Framer equally. Client sites in Dhaka, templates on the
            Framer Marketplace, and one rule everywhere: the craft is the pitch.
          </p>
        </div>

        <div className="stats" data-reveal>
          <div className="stat">
            <b>1.5<em> yrs</em></b>
            <span>Frontend — React, Next.js and TypeScript in production</span>
          </div>
          <div className="stat">
            <b>50<em>+</em></b>
            <span>Framer projects built across 200+ pages</span>
          </div>
          <div className="stat">
            <b>Top 1<em>%</em></b>
            <span>Framer creator, Published &rsquo;26 — 6,067 publishes</span>
          </div>
        </div>

        <div className="exp-list" data-reveal>
          {experience.map((e) => (
            <div className="exp-row" key={e.place}>
              <span className="period">{e.period}</span>
              <h3>{e.role}</h3>
              <span className="place">{e.place}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
