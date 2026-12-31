import type { Metadata } from "next";
import Link from "next/link";
import { Intro, PageWrapper } from "@/components/page";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <PageWrapper>
      <Intro title="Not found." subtitle="There's no page at this address." />
      <Link href="/" className="underline hover:no-underline">
        Go home
      </Link>
    </PageWrapper>
  );
}
