import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";
import { preview } from "vite";

const themeColors = {
  dark: "rgb(220, 38, 38)",
  light: "rgb(14, 116, 144)",
};

const pages = [
  { path: "/journal", labels: ["Journal", "Field Note 1"] },
  { path: "/lab", labels: ["Systems Lab", "Analogy", "Why it matters"] },
];

test("Journal and Lab section labels follow the active theme", async (t) => {
  const server = await preview({
    preview: { host: "127.0.0.1", port: 0, strictPort: true },
  });
  t.after(() => new Promise((resolve) => server.httpServer.close(resolve)));

  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  });
  t.after(() => browser.close());

  const { port } = server.httpServer.address();
  for (const width of [390, 1440]) {
    for (const { path, labels } of pages) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
      });
      try {
        await page.goto(`http://127.0.0.1:${port}${path}`, { waitUntil: "domcontentloaded" });
        if (path === "/lab") {
          await page.locator("main details summary").first().click();
          await page.evaluate(() => window.scrollTo(0, 0));
        }
        if (width < 768) {
          await page.getByRole("button", { name: "Open menu" }).click();
        }
        const toggle = page.getByRole("button", { name: "Toggle theme" });
        for (const [index, theme] of ["dark", "light", "dark"].entries()) {
          if (index > 0) await toggle.click();
          await page.waitForFunction((activeTheme) => {
            return document.documentElement.classList.contains(activeTheme);
          }, theme);
          for (const label of labels) {
            const element = page.locator(".section-label").and(page.getByText(label, { exact: true })).first();
            const color = await element.evaluate((node) => getComputedStyle(node).color);
            assert.equal(color, themeColors[theme], `${path} · ${width}px · ${theme} · ${label}`);
          }
        }
      } finally {
        await page.close();
      }
    }
  }
});
