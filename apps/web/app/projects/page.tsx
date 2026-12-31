import type { Metadata } from "next";
import { ItemCards } from "@/components/item-cards";
import { Intro, PageWrapper } from "@/components/page";
import { getItems } from "@/lib/items";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <PageWrapper>
      <Intro
        title="Projects."
        subtitle="One-off builds, made to try an idea or for the fun of it."
      />
      <ItemCards items={getItems("projects")} />
    </PageWrapper>
  );
}
