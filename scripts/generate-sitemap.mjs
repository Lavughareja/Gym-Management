// Generates public/sitemap.xml and public/robots.txt from the marketing content.
// Runs before every build (see package.json "build"). Domain: VITE_SITE_URL or the default below.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const envFile = path.join(root, ".env");
const envUrl = fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8").match(/^VITE_SITE_URL=(.+)$/m)?.[1]?.trim() : undefined;
const SITE = (process.env.VITE_SITE_URL || envUrl || "https://www.gyminvite.com").replace(/\/$/, "");

const features = fs.readFileSync(path.join(root, "src/features/marketing/content/features.ts"), "utf8");
const slugs = [...features.matchAll(/^\s{4}slug: "([a-z0-9-]+)"/gm)].map((m) => m[1]);
if (slugs.length === 0) throw new Error("No feature slugs found in content/features.ts");

const today = new Date().toISOString().slice(0, 10);
const pages = [
  { loc: "/", priority: "1.0", freq: "weekly" },
  { loc: "/features", priority: "0.9", freq: "monthly" },
  { loc: "/pricing", priority: "0.9", freq: "monthly" },
  ...slugs.map((s) => ({ loc: `/features/${s}`, priority: "0.8", freq: "monthly" })),
  { loc: "/product-tour", priority: "0.7", freq: "monthly" },
  { loc: "/integrations", priority: "0.7", freq: "monthly" },
  { loc: "/blogs", priority: "0.7", freq: "weekly" },
  { loc: "/about", priority: "0.5", freq: "yearly" },
  { loc: "/contact", priority: "0.6", freq: "yearly" },
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p.loc}</loc><lastmod>${today}</lastmod><changefreq>${p.freq}</changefreq><priority>${p.priority}</priority></url>`).join("\n")}
</urlset>
`;

const robots = `User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /member
Disallow: /super-admin
Disallow: /login
Disallow: /reset-password
Disallow: /owner-onboarding
Disallow: /manager-setup
Disallow: /trainer-setup
Disallow: /member-setup
Disallow: /trial-expired

Sitemap: ${SITE}/sitemap.xml
`;

fs.writeFileSync(path.join(root, "public/sitemap.xml"), xml);
fs.writeFileSync(path.join(root, "public/robots.txt"), robots);
console.log(`sitemap.xml: ${pages.length} URLs (${slugs.length} features) for ${SITE}`);
