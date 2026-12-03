import Link from "next/link";
import { Brand } from "@/components/brand";

export default function NotFound() {
  return (
    <>
      <header className="topbar">
        <Brand />
      </header>
      <main className="band" id="main">
        <p className="eyebrow">404</p>
        <h1 className="band-title">This page doesn&apos;t exist</h1>
        <div className="hero-ctas">
          <Link className="btn" href="/">
            Back to the home page
          </Link>
        </div>
      </main>
    </>
  );
}
