// ─────────────────────────────────────────────────────────────────────────────
// Captures real product screenshots for the marketing site → public/product/<key>.png
//
// One-time setup:   npm i -D playwright && npx playwright install chromium
// Run (app must be running: npm run dev):
//
//   CAPTURE_OWNER_EMAIL=owner@demo.com CAPTURE_OWNER_PASSWORD=*** \
//   CAPTURE_MEMBER_EMAIL=member@demo.com CAPTURE_MEMBER_PASSWORD=*** \
//   [CAPTURE_GYM_CODE=DEMO123] [CAPTURE_BASE_URL=http://localhost:5173] \
//   node scripts/capture-screenshots.mjs [key ...]
//
// Use a DEMO gym filled with realistic sample data — never real member data.
// Keys must match ShotKey in src/features/marketing/content/features.ts.
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium");
  process.exit(1);
}

const BASE = (process.env.CAPTURE_BASE_URL || "http://localhost:5173").replace(/\/$/, "");
const OUT = path.resolve("public/product");
fs.mkdirSync(OUT, { recursive: true });

const clickText = (text) => async (page) => {
  await page.getByText(text, { exact: false }).first().click();
  await page.waitForTimeout(800);
};

/** @type {{key:string, role:"owner"|"member", path:string, before?:(p:any)=>Promise<void>, mobile?:boolean}[]} */
const SHOTS = [
  // Owner dashboard
  { key: "dashboard", role: "owner", path: "/dashboard/overview" },
  { key: "members", role: "owner", path: "/dashboard/members" },
  { key: "trial-members", role: "owner", path: "/dashboard/trial-members" },
  { key: "crm", role: "owner", path: "/dashboard/crm" },
  { key: "trainers", role: "owner", path: "/dashboard/trainers" },
  { key: "pt", role: "owner", path: "/dashboard/pt" },
  { key: "announcements", role: "owner", path: "/dashboard/announcements" },
  { key: "attendance", role: "owner", path: "/dashboard/attendance" },
  { key: "plans", role: "owner", path: "/dashboard/plans" },
  { key: "expenses", role: "owner", path: "/dashboard/expenses" },
  { key: "biometric", role: "owner", path: "/dashboard/settings", before: clickText("Biometric Devices") },
  { key: "branding", role: "owner", path: "/dashboard/settings", before: clickText("Gym Branding") },
  // Member app
  { key: "member-app", role: "member", path: "/member/overview" },
  { key: "workouts", role: "member", path: "/member/workouts" },
  { key: "workout-library", role: "member", path: "/member/workout-video" },
  { key: "challenges", role: "member", path: "/member/challenges" },
  { key: "bmi", role: "member", path: "/member/health-monitor" },
  { key: "diet", role: "member", path: "/member/diet" },
  { key: "invoices", role: "member", path: "/member/plan-invoices" },
  { key: "mobile", role: "member", path: "/member/overview", mobile: true },
];

const only = process.argv.slice(2);
const todo = only.length ? SHOTS.filter((s) => only.includes(s.key)) : SHOTS;

const creds = {
  owner: { email: process.env.CAPTURE_OWNER_EMAIL, password: process.env.CAPTURE_OWNER_PASSWORD },
  member: { email: process.env.CAPTURE_MEMBER_EMAIL, password: process.env.CAPTURE_MEMBER_PASSWORD },
};

async function login(context, role) {
  const { email, password } = creds[role];
  if (!email || !password) throw new Error(`Missing CAPTURE_${role.toUpperCase()}_EMAIL / _PASSWORD`);
  const page = await context.newPage();
  await page.goto(`${BASE}/login`, { waitUntil: "networkidle" });
  const gymCode = page.getByPlaceholder("e.g. GYM123");
  if (await gymCode.isVisible().catch(() => false)) {
    if (!process.env.CAPTURE_GYM_CODE) throw new Error("Login asks for a gym code: set CAPTURE_GYM_CODE");
    await gymCode.fill(process.env.CAPTURE_GYM_CODE);
    await page.locator('button[type="submit"]').first().click();
  }
  await page.locator('input[type="email"]').fill(email);
  await page.locator('input[type="password"]').fill(password);
  await page.locator('button[type="submit"]').last().click();
  await page.waitForURL(/\/(dashboard|member)\//, { timeout: 20000 });
  await page.close();
}

const browser = await chromium.launch();
try {
  for (const role of ["owner", "member"]) {
    const shots = todo.filter((s) => s.role === role);
    if (!shots.length) continue;

    const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, colorScheme: "light" });
    await desktop.addInitScript(() => localStorage.setItem("theme", "light"));
    await login(desktop, role);
    const mobileCtx = shots.some((s) => s.mobile)
      ? await browser.newContext({ storageState: await desktop.storageState(), viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true })
      : null;

    for (const s of shots) {
      const page = await (s.mobile ? mobileCtx : desktop).newPage();
      await page.goto(`${BASE}${s.path}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(1200); // let charts and lazy panels settle
      if (s.before) await s.before(page);
      const file = path.join(OUT, `${s.key}.png`);
      await page.screenshot({ path: file });
      console.log(`✓ ${s.key}  ${s.path}`);
      await page.close();
    }
    await desktop.close();
    await mobileCtx?.close();
  }

  // Social preview image (1200×630) from the dashboard
  if (!only.length || only.includes("og-image")) {
    const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await ctx.addInitScript(() => localStorage.setItem("theme", "light"));
    await login(ctx, "owner");
    const page = await ctx.newPage();
    await page.goto(`${BASE}/dashboard/overview`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT, "og-image.png") });
    console.log("✓ og-image");
    await ctx.close();
  }
} finally {
  await browser.close();
}
