import { expect, test, type Page } from "@playwright/test";

const painting = (page: Page) => page.getByTestId("painting").locator("canvas");

const openMenuOnPhone = async (page: Page) => {
  const menu = page.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible()) await menu.click();
};

test("the sidebar leads to every page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Goat Thoughts." })).toBeVisible();
  // The painting loads last and covers the page, so check that taps still reach the menu.
  await expect(painting(page)).toBeVisible();
  for (const name of ["About", "Products", "Projects"]) {
    await openMenuOnPhone(page);
    await page.getByRole("navigation", { name: "Pages" }).getByRole("link", { name }).click();
    await expect(page.getByRole("heading", { level: 1, name: `${name}.` })).toBeVisible();
    await expect(page).toHaveTitle(`Goat Thoughts | ${name}`);
  }
});

test("a product card opens its page, and the page opens the site in a new tab", async ({
  page,
}) => {
  await page.goto("/products");
  const cards = page.getByRole("main").getByRole("listitem");
  await expect(cards).toHaveCount(4);
  await expect(cards.filter({ hasText: "Tōrō" })).toContainText("Live");

  await cards.filter({ hasText: "Tōrō" }).getByRole("link").click();
  await expect(page).toHaveURL("/products/toro");
  await expect(page.getByText("December 2026")).toBeVisible();
  const site = page.getByRole("link", { name: /Visit Tōrō/ });
  await expect(site).toHaveAttribute("href", "https://toro-plum.vercel.app");
  await expect(site).toHaveAttribute("target", "_blank");
});

test("Tax Ledger is linked from its existing product page", async ({ page }) => {
  await page.goto("/products");
  const card = page.getByRole("main").getByRole("listitem").filter({ hasText: "Tax Ledger" });
  await expect(card).toContainText("Waitlist");
  await card.getByRole("link").click();
  await expect(page).toHaveURL("/products/tax-assistant");
  await expect(page.getByRole("heading", { level: 1, name: "Tax Ledger" })).toBeVisible();
  const link = page.getByRole("link", { name: "Visit Tax Ledger" });
  await expect(link).toHaveAttribute("href", "https://tax-assistant-rho.vercel.app");
  await expect(link).toHaveAttribute("target", "_blank");
});

test("items without a site have no link out", async ({ page }) => {
  await page.goto("/projects/anniversary");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link")).toHaveCount(0);
});

test("projects are listed newest first", async ({ page }) => {
  await page.goto("/projects");
  const titles = page.getByRole("main").getByRole("heading", { level: 2 });
  await expect(titles).toHaveCount(6);
  await expect(titles.first()).toHaveText("Portal Shader");
  await expect(titles.last()).toHaveText("Pickle Adventure");
});

test("old sketch links go to projects", async ({ page }) => {
  for (const path of ["/sketch-book", "/sketch-book/2021-02-08"]) {
    await page.goto(path);
    await expect(page).toHaveURL("/projects");
  }
});

test("an unknown item is a 404", async ({ page }) => {
  const response = await page.goto("/products/nothing-here");
  expect(response?.status()).toBe(404);
});

test("dark mode stays on from page to page", async ({ page }) => {
  await page.goto("/");
  await openMenuOnPhone(page);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page
    .getByRole("navigation", { name: "Pages" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page.getByRole("heading", { level: 1, name: "About." })).toBeVisible();
  await expect(page.locator("html")).toHaveClass("dark");
});

test("nothing scrolls sideways", async ({ page }) => {
  for (const path of ["/", "/about", "/products", "/projects", "/projects/whats-changed"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBe(0);
  }
});

test("the painting shows through where the pointer moves", async ({ page }) => {
  await page.goto("/");
  await expect(painting(page)).toBeVisible();

  // A strip below the text, which stays one plain colour until the pointer crosses it.
  const { width, height } = page.viewportSize() ?? { width: 0, height: 0 };
  const strip = { x: width / 2, y: height - 100, width: width / 2, height: 100 };
  const before = await page.screenshot({ clip: strip });

  await expect(async () => {
    await page.mouse.move(strip.x, height - 80);
    await page.mouse.move(width - 20, height - 20, { steps: 15 });
    expect((await page.screenshot({ clip: strip })).equals(before)).toBe(false);
  }).toPass({ timeout: 20_000 });
});
