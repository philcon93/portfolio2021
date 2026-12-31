import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ItemPage } from "@/components/item-page";
import { getItem, getItems } from "@/lib/items";

// Every item is a markdown file, so any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getItems("projects").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  return { title: getItem("projects", (await params).slug)?.title };
}

export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  const item = getItem("projects", (await params).slug);
  if (!item) notFound();
  return <ItemPage item={item} />;
}
