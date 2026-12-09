import { expect, test } from "@playwright/test";

const SECTIONS = ["Überblick", "Briefing", "Medien", "Konzept", "Vorschau", "Bearbeiten", "Versionen"];
const PATHS = ["", "/briefing", "/medien", "/konzept", "/vorschau", "/bearbeiten", "/versionen"];

test("overview leads into the pilot workspace and every section", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Kfz-Werkstatt Thomas Kern/ }).click();
  await expect(page).toHaveURL(/\/projekte\/kfz-kern$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kfz-Werkstatt Thomas Kern");

  const nav = page.getByRole("navigation", { name: "Projektbereiche" });
  for (const label of SECTIONS) {
    await nav.getByRole("link", { name: new RegExp(label) }).click();
    await expect(nav.getByRole("link", { name: new RegExp(label) })).toHaveAttribute("aria-current", "page");
  }
});

test("unknown project shows the studio 404", async ({ page }) => {
  const res = await page.goto("/projekte/gibt-es-nicht");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Diese Seite gibt es nicht." })).toBeVisible();
});

test("unknown section shows the studio 404", async ({ page }) => {
  const res = await page.goto("/projekte/kfz-kern/gibt-es-nicht");
  expect(res?.status()).toBe(404);
});

test("first tab stop is the skip link", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Zum Inhalt springen" })).toBeFocused();
});

test("reduced motion disables entrance animations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const name = await page.locator("h1").evaluate((el) => getComputedStyle(el).animationName);
  expect(name).toBe("none");
});

for (const width of [375, 768, 1440]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const p of ["/", ...PATHS.map((s) => `/projekte/kfz-kern${s}`)]) {
      await page.goto(p);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, p).toBeLessThanOrEqual(0);
    }
  });
}

test("screenshots for manual review", async ({ page }) => {
  test.skip(!process.env.SCREENSHOTS, "nur mit SCREENSHOTS=1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: width < 800 ? 812 : 900 });
    for (const p of ["/", "/projekte/kfz-kern", "/projekte/kfz-kern/konzept", "/projekte/gibt-es-nicht"]) {
      await page.goto(p);
      const name = (p === "/" ? "uebersicht" : p.replaceAll("/", "_")) + `-${width}.png`;
      await page.screenshot({ path: `e2e/screenshots/${name}`, fullPage: true });
    }
  }
});
