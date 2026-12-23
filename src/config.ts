// Read at build time: the site is static, so these are baked into the HTML.
// Set them as build arguments (docker-compose.yml passes them through).
const trim = (u: string) => u.replace(/\/$/, "");

/** The product site's own URL, e.g. https://openharness.tech. */
export const SITE_URL = trim(process.env.SITE_URL || "http://localhost:3001");
/** The app, e.g. https://app.openharness.tech. Every "sign in" or "build" link goes there. */
export const APP_URL = trim(process.env.APP_URL || "http://localhost:3000");
/** True for the staging build (SITE_ENV=staging): not indexed. */
export const STAGING = process.env.SITE_ENV === "staging";
/** The documentation site. */
export const DOCS_URL = "https://docs.openharness.tech";
