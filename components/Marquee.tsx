const WORDS = ["BUILD", "MOTION", "ELEVATE"];

/**
 * Giant marquee — BUILD · MOTION · ELEVATE with ember dots, infinite,
 * skews with scroll velocity (Motion.tsx). The hero object rejoins behind
 * this band (HeroCanvas act 3).
 */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {[0, 1].map((rep) => (
        <span className="marquee-set" key={rep}>
          {WORDS.map((w) => (
            <span className="marquee-word" key={w}>
              {w}
              <i className="marquee-dot" aria-hidden="true" />
            </span>
          ))}
        </span>
      ))}
    </div>
  );
  return (
    <section className="marquee-band" aria-label="Build, motion, elevate">
      <div className="marquee-skew">
        <div className="marquee-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
