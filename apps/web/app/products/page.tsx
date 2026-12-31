import type { Metadata } from "next";
import { ItemCards } from "@/components/item-cards";
import { Intro, PageWrapper } from "@/components/page";
import { getItems } from "@/lib/items";

export const metadata: Metadata = { title: "Products" };

export default function Products() {
  return (
    <PageWrapper>
      <Intro title="Products." subtitle="Things I'm building for people to use." />
      <ItemCards items={getItems("products")} />
    </PageWrapper>
  );
}
