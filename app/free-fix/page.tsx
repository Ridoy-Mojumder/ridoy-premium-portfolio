import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "One free fix — Ridoy Mojumder",
  description: "Send one broken section of your website. Ridoy fixes it first, you judge the quality, then we talk about the bigger build.",
};

export default function FreeFixPage() {
  return (
    <>
      <Motion />
      <Nav />
      <main>
        <section className="page-dark freefix-hero">
          <div className="wrap">
            <p className="eyebrow">Start small</p>
            <h1 className="page-title">One free <span className="serif">fix</span><em>.</em></h1>
            <p className="page-lede">
              Send one broken section. I fix it first, you judge the quality,
              then we talk about the bigger build. No pitch deck, no pressure.
            </p>
          </div>
        </section>

        <section className="case-body">
          <div className="wrap case-body-grid">
            <div>
              <p className="eyebrow">How it works</p>
              <ol className="built-list numbered">
                <li>Send your website URL and what is broken, using the form below.</li>
                <li>I reply within a day with what I found and how I would fix it.</li>
                <li>The fix is done and shown to you — then you decide what is next.</li>
              </ol>
            </div>
            <div>
              <p className="eyebrow">Scope</p>
              <ul className="built-list">
                <li><strong>Free:</strong> one section — layout, spacing, mobile view, a broken form or button, a motion glitch.</li>
                <li><strong>Quoted separately:</strong> full pages, redesigns, new features, ongoing work.</li>
                <li>Clear price before any paid work begins. Nothing starts without your word.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-dark freefix-form">
          <div className="wrap">
            <p className="eyebrow">Request the fix</p>
            <div className="contact-form-wrap">
              <ContactForm variant="free-fix" />
            </div>
            <div className="footer-bar">
              <span>© 2026 Ridoy Mojumder</span>
              <span>Dhaka, Bangladesh</span>
              <a href="/work">See the work →</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
