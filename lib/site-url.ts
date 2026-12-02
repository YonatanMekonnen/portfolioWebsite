/** The production address. Vercel sets this at build time, so a new domain needs no code change. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
