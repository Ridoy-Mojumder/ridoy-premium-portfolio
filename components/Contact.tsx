import ContactForm from "./ContactForm";

/**
 * Contact + giant cropped footer wordmark — outline hairline type
 * cut by the viewport bottom, one ember dot. The name as architecture.
 */
export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <div className="head-block" data-reveal>
          <p className="eyebrow">Got a project?</p>
          <h2>Let&rsquo;s build<br />something remembered</h2>
        </div>
        <a className="contact-mail" href="mailto:hridoymoju463@gmail.com" data-reveal>
          hridoymoju463@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <div className="contact-row">
          <p className="note">
            Start with one free fix, a template, or a full build — replies within
            a day, in plain English, with a clear price before we begin.
          </p>
          <nav className="socials" aria-label="Social links">
            <a href="https://github.com/Ridoy-Mojumder" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://x.com/170Ridoy16533" target="_blank" rel="noreferrer">X</a>
            <a href="https://ridoy-mojumder.framer.website/" target="_blank" rel="noreferrer">Framer portfolio</a>
          </nav>
        </div>
        <div className="contact-form-wrap" data-reveal>
          <ContactForm variant="project" />
        </div>
        <div className="footer-bar">
          <span>© 2026 Ridoy Mojumder</span>
          <span>Dhaka, Bangladesh</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">
        RIDOY MOJUMDER<i>.</i>
      </div>
    </footer>
  );
}
