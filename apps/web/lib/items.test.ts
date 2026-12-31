import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { byNewest, formatCreated, getItems, parseItem } from "./items";

const source = (fields: string) => `---
title: Example
created: "2026-12-30"
image: /img/products/example.webp
imageAlt: The example's home page
${fields}
---

What it is.
`;

describe("parseItem", () => {
  it("reads the front matter and description", () => {
    const item = parseItem("products", "example", source("status: Live\nurl: https://example.com"));
    expect(item).toMatchObject({
      title: "Example",
      path: "/products/example",
      status: "Live",
      url: "https://example.com",
      description: "What it is.",
    });
  });

  it("refuses a status, link or field the pages don't know", () => {
    expect(() => parseItem("products", "example", source("status: Soon"))).toThrow();
    expect(() => parseItem("products", "example", source("url: http://example.com"))).toThrow();
    expect(() => parseItem("products", "example", source("link: https://example.com"))).toThrow();
  });
});

describe("sorting and dates", () => {
  it("puts the newest first, then goes by title", () => {
    const item = (title: string, created: string) => ({
      ...parseItem("projects", title, source("")),
      title,
      created,
    });
    const sorted = [
      item("Old", "2024-06-17"),
      item("B", "2026-12-23"),
      item("A", "2026-12-23"),
    ].sort(byNewest);
    expect(sorted.map(({ title }) => title)).toEqual(["A", "B", "Old"]);
  });

  it("shows the month and year, whatever the time zone", () => {
    expect(formatCreated("2026-12-01")).toBe("December 2026");
    expect(formatCreated("2026-12-31")).toBe("December 2026");
  });
});

describe("the site's own items", () => {
  const items = [...getItems("products"), ...getItems("projects")];

  it("reads every markdown file", () => {
    expect(getItems("products").map(({ slug }) => slug)).toEqual([
      "tax-assistant",
      "toro",
      "causeos",
      "fuel-cost-for-maps",
    ]);
    expect(getItems("projects")).toHaveLength(6);
  });

  it.each(items.map((item) => [item.path, item] as const))("%s has its image", (_path, item) => {
    expect(fs.existsSync(path.join(process.cwd(), "public", item.image))).toBe(true);
    expect(item.description).not.toBe("");
  });

  it("keeps the anniversary page private: no link and no address in the text", () => {
    const anniversary = items.find(({ slug }) => slug === "anniversary");
    expect(anniversary?.url).toBeUndefined();
    expect(JSON.stringify(anniversary)).not.toMatch(/https?:|vercel\.app/);
  });
});
