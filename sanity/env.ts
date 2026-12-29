// Both values are public identifiers, not secrets.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

/** Until a project ID is set, the site runs on app/content/defaults.ts. */
export const isConnected = projectId !== "";
