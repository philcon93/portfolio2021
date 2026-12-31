import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ItemPage } from "@/components/item-page";
import { getItem, getItems } from "@/lib/items";

// Every item is a markdown file, so any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getItems("products").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  return { title: getItem("products", (await params).slug)?.title };
}

export default async function Page({ params }: PageProps<"/products/[slug]">) {
  const item = getItem("products", (await params).slug);
  if (!item) notFound();
  return <ItemPage item={item} />;
}
