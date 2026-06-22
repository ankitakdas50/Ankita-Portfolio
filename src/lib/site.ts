// NEXT_PUBLIC_* prefix is required so these values are inlined into client
// bundles too (e.g. the resume download link in Navbar/Contact), not just
// resolved during server-side rendering.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ankita-das-portfolio.vercel.app";
