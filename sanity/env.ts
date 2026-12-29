// Both values are public identifiers, not secrets. They are set here so the live site
// works without any Vercel settings; environment variables still override them.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "2b2tcm2h";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

/** With an empty project ID, the site runs on app/content/defaults.ts. */
export const isConnected = projectId !== "";
