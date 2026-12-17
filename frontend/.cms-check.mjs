import { chromium } from "playwright-core";

const BASE = "http://localhost:3000";
const OUT = "C:/Projects/OPES/screenshots";

const browser = await chromium.launch({ channel: "msedge", headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 960 },
  locale: "ka-GE",
});
const page = await context.newPage();
const errors = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`${page.url()} :: ${message.text()}`);
});
page.on("pageerror", (error) => errors.push(`${page.url()} :: ${error.message}`));

await page.goto(`${BASE}/admin/login`, { waitUntil: "domcontentloaded" });
await page.waitForSelector("form", { timeout: 15000 });
await page.screenshot({ path: `${OUT}/cms-login.png`, fullPage: true });

await page.fill("input[type=email]", "verify@opes.local");
await page.fill("input[type=password]", "TmpOpes!2026x");
await page.click("button[type=submit]");
await page.waitForURL(`${BASE}/admin`, { timeout: 20000 });
await page.waitForLoadState("networkidle");

const routes = [
  ["dashboard", "/admin", true],
  ["pages", "/admin/pages", true],
  ["page-editor", "/admin/pages/1", true],
  ["services", "/admin/services", true],
  ["service-editor", "/admin/services/1", true],
  ["team", "/admin/team", true],
  ["blog", "/admin/blog", true],
  ["news", "/admin/news", true],
  ["media", "/admin/media", true],
  ["settings", "/admin/settings", true],
  ["translations", "/admin/translations", false],
  ["inbox", "/admin/inbox", true],
  ["inbox-new-messages", "/admin/inbox?tab=messages&status=new", true],
  ["users", "/admin/users", true],
  ["audit", "/admin/audit", false],
  ["profile", "/admin/profile", true],
];

for (const [name, path, fullPage] of routes) {
  await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/cms-${name}.png`, fullPage });
  const heading = await page.locator("h1").first().textContent().catch(() => "?");
  console.log(`captured ${name} (${path}) -> "${heading?.trim()}"`);
}

// Dirty state on the page editor: type into the first text input and confirm Save appears.
await page.goto(`${BASE}/admin/pages/1`, { waitUntil: "domcontentloaded" });
const firstInput = page.locator("input[type=text], input:not([type])").first();
await firstInput.fill(`${(await firstInput.inputValue()) } `);
await page.waitForTimeout(400);
const saveVisible = await page.getByRole("button", { name: "შენახვა" }).first().isVisible().catch(() => false);
await page.screenshot({ path: `${OUT}/cms-page-editor-dirty.png`, fullPage: true });
console.log("dirty save button visible:", saveVisible);

// BFF write path: read and re-save the same settings payload (round trip, no data change).
const settingsResponse = await context.request.get(`${BASE}/api/cms/admin/site-settings`);
const settings = await settingsResponse.json();
const values = settings.map((row) => ({ key: row.key, locale: row.locale, value: row.value }));
const saveResponse = await context.request.put(`${BASE}/api/cms/admin/site-settings`, { data: { values } });
console.log("settings round trip status:", saveResponse.status());

const uiResponse = await context.request.get(`${BASE}/api/cms/admin/ui-translations?scope=nav`);
const uiRows = await uiResponse.json();
if (Array.isArray(uiRows) && uiRows.length > 0) {
  const row = uiRows[0];
  const putResponse = await context.request.put(`${BASE}/api/cms/admin/ui-translations`, {
    data: { scope: row.scope, key: row.key, locale: row.locale, value: row.value },
  });
  console.log("ui translation round trip status:", putResponse.status());
}

console.log("CONSOLE ERRORS:", errors.length === 0 ? "none" : JSON.stringify(errors, null, 2));
await browser.close();
