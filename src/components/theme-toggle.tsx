// Light/dark switch. Shows the theme it switches to; hidden until
// /theme.js wires it up (without JavaScript the site follows the system).
export function ThemeToggle() {
  return (
    <button type="button" className="theme-toggle" id="theme-toggle" aria-label="Switch between light and dark theme" hidden>
      <svg className="sun" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
        <rect x="5" y="5" width="6" height="6" />
        <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" />
      </svg>
      <svg className="moon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M13.5 9.8A6 6 0 0 1 6.2 2.5a6 6 0 1 0 7.3 7.3z" />
      </svg>
    </button>
  );
}
