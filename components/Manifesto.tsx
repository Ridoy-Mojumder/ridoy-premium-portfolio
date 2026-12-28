const words: { t: string; cls?: string }[] = [
  { t: "Most" }, { t: "websites" }, { t: "are" }, { t: "forgotten" },
  { t: "in", cls: "serifw" }, { t: "seconds.", cls: "serifw" },
  { t: "I" }, { t: "build" }, { t: "the" }, { t: "ones" },
  { t: "people", cls: "ember serifw" }, { t: "remember", cls: "ember serifw" },
  { t: "—" }, { t: "clean" }, { t: "code," }, { t: "honest" },
  { t: "motion," }, { t: "and" }, { t: "one" },
  { t: "signature", cls: "ember" }, { t: "moment", cls: "ember" },
  { t: "per" }, { t: "page." },
];

/**
 * Manifesto — the hero core/spheres drift apart across this text (HeroCanvas
 * act 2) while the words light up with scroll. Dark chapter so the
 * shards stay visible; the light chapter comes after the marquee.
 */
export default function Manifesto() {
  return (
    <section className="manifesto">
      <div className="wrap">
        <div className="manifesto-inner">
          <p className="eyebrow">The idea</p>
          <p
            className="manifesto-text"
            aria-label="Most websites are forgotten in seconds. I build the ones people remember — clean code, honest motion, and one signature moment per page."
          >
            {words.map((w, i) => (
              <span key={i} aria-hidden="true" className={`w${w.cls ? " " + w.cls : ""}`}>{w.t} </span>
            ))}
          </p>
          <p className="manifesto-foot mono-label">Minimal on the surface — masterful underneath</p>
        </div>
      </div>
    </section>
  );
}
