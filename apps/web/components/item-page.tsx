import Image from "next/image";
import Markdown from "react-markdown";
import { Badge, PageWrapper } from "@/components/page";
import { formatCreated, type Item } from "@/lib/items";

export function ItemPage({ item }: { item: Item }) {
  return (
    <PageWrapper narrow>
      <h1 className="mt-4 mb-6 text-4xl leading-tight font-bold tracking-tighter md:mt-12 md:leading-none">
        {item.title}
      </h1>
      <div className="mb-6 flex items-center gap-2 font-bold">
        <time dateTime={item.created}>{formatCreated(item.created)}</time>
        {item.status && (
          <>
            <span aria-hidden>•</span>
            <Badge>{item.status}</Badge>
          </>
        )}
      </div>
      <Image
        src={item.image}
        alt={item.imageAlt}
        width={1280}
        height={800}
        sizes="(min-width: 1024px) 640px, 100vw"
        preload
        className="mb-6 w-full rounded-lg border border-gray-200 dark:border-gray-700"
      />
      <div className="space-y-5">
        <Markdown>{item.description}</Markdown>
      </div>
      {item.url && (
        <p className="mt-6">
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="font-bold underline hover:no-underline"
          >
            Visit {item.title}
            <span aria-hidden> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      )}
    </PageWrapper>
  );
}
