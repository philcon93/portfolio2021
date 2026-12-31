import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

export type Collection = "products" | "projects";

const frontMatter = z.strictObject({
  title: z.string().min(1),
  // The day of the repo's first commit. Pages show the month and year.
  created: z.iso.date(),
  image: z.string().startsWith("/img/"),
  imageAlt: z.string().min(1),
  status: z.enum(["Live", "Waitlist", "Coming soon"]).optional(),
  url: z.url({ protocol: /^https$/ }).optional(),
});

export type Item = z.infer<typeof frontMatter> & {
  collection: Collection;
  slug: string;
  path: string;
  description: string;
};

const contentDirectory = path.join(process.cwd(), "content");

export function parseItem(collection: Collection, slug: string, source: string): Item {
  const { content, data } = matter(source);
  return {
    ...frontMatter.parse(data),
    collection,
    slug,
    path: `/${collection}/${slug}`,
    description: content.trim(),
  };
}

/** Newest first; items made on the same day go by title. */
export function byNewest(a: Item, b: Item): number {
  return b.created.localeCompare(a.created) || a.title.localeCompare(b.title);
}

export function getItems(collection: Collection): Item[] {
  const directory = path.join(contentDirectory, collection);
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) =>
      parseItem(
        collection,
        path.basename(file, ".md"),
        fs.readFileSync(path.join(directory, file), "utf8"),
      ),
    )
    .sort(byNewest);
}

export function getItem(collection: Collection, slug: string): Item | undefined {
  return getItems(collection).find((item) => item.slug === slug);
}

export function itemPaths(): string[] {
  return [...getItems("products"), ...getItems("projects")].map((item) => item.path);
}

const monthAndYear = new Intl.DateTimeFormat("en-AU", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatCreated(created: string): string {
  return monthAndYear.format(new Date(created));
}
