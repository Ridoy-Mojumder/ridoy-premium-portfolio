import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Ridoy Mojumder",
  description: "Start a frontend or Framer project with Ridoy Mojumder, or request one free fix first.",
};

export default function ContactPage() {
  return (
    <>
      <Motion />
      <Nav />
      <main className="page-dark">
        <div className="wrap">
          <p className="eyebrow">Got a project?</p>
          <h1 className="page-title">Let&rsquo;s build<br />something <span className="serif">remembered</span></h1>
          <p className="page-lede">
            Tell me what you are building. Replies within a day, in plain English,
            with a clear price before we begin. Prefer email directly?{" "}
            <a className="inline-mail" href="mailto:hridoymoju463@gmail.com">hridoymoju463@gmail.com</a>
          </p>
          <div className="contact-form-wrap">
            <ContactForm variant="project" />
          </div>
          <div className="footer-bar">
            <span>© 2026 Ridoy Mojumder</span>
            <span>Dhaka, Bangladesh</span>
            <a href="/free-fix">One free fix first →</a>
          </div>
        </div>
      </main>
    </>
  );
}
