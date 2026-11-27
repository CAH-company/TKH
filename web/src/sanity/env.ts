// Public values only. Never put tokens here – this code ships to the browser.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? ''
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
export const apiVersion = '2025-01-01'
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
  /\/$/,
  '',
)

/** Preview builds (no production URL set) must not be indexed by search engines. */
export const isProduction = Boolean(process.env.NEXT_PUBLIC_SITE_URL)

/** Without a project id we build from local sample data (dev / design preview). */
export const useSampleData = !projectId
