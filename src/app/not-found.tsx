import { Button } from "@carbon/react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";

export default function NotFound() {
  return (
    <>
      <header className="topbar">
        <Brand />
        <nav className="topbar-nav" aria-label="Main">
          <ThemeToggle />
        </nav>
      </header>
      <main className="band" id="main">
        <p className="eyebrow">404</p>
        <h1 className="band-title">This page doesn&apos;t exist</h1>
        <div className="hero-ctas">
          <Button href="/">Back to the home page</Button>
        </div>
      </main>
    </>
  );
}
