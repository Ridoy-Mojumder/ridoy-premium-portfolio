import Link from "next/link";
import Nav from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="page-dark not-found">
        <div className="wrap">
          <p className="eyebrow">404</p>
          <h1 className="page-title">Lost in <span className="serif">motion</span><em>.</em></h1>
          <p className="page-lede">This page does not exist — but the work does.</p>
          <div className="hero-ctas">
            <Link href="/work" className="btn btn-solid">See the work →</Link>
            <Link href="/" className="btn btn-ghost">Back home</Link>
          </div>
        </div>
      </main>
    </>
  );
}
