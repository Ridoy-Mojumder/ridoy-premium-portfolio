import { services } from "@/data/content";

/**
 * Services — black chapter, carved-stone slab. Dark noise-textured
 * panel, engraved type, numbered rows; hover flips the number ember
 * and lifts the row off the stone.
 */
export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="slab">
          <div className="slab-head">
            <div className="head-block" data-reveal>
              <p className="eyebrow">What I do</p>
              <h2>Carved in<br />four ways</h2>
            </div>
            <p className="side" data-reveal>
              Frontend first, Framer equally — pick the route that fits your team.
              Every build ships responsive, typed and documented.
            </p>
          </div>
          <div className="service-list">
            {services.map((s) => (
              <article className="service-row" key={s.index} data-reveal>
                <span className="num">{s.index}</span>
                <div className="service-main">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
                <div className="tags">
                  {s.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </article>
            ))}
          </div>
          <p className="slab-foot mono-label" data-reveal>
            No gradients. No clutter. One signature moment per page.
          </p>
        </div>
      </div>
    </section>
  );
}
