"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/page";
import { captureCardClick } from "@/lib/analytics";
import type { Item } from "@/lib/items";

export function ItemCards({ items }: { items: Item[] }) {
  return (
    <ul className="mb-6 grid gap-x-8 gap-y-10 md:grid-cols-2">
      {items.map((item, index) => (
        <li key={item.slug}>
          <Link
            href={item.path}
            className="group block"
            onClick={() => captureCardClick(item.path)}
          >
            <Image
              src={item.image}
              alt=""
              width={1280}
              height={800}
              sizes="(min-width: 768px) 40vw, 100vw"
              preload={index === 0}
              className="mb-4 w-full rounded-lg border border-gray-200 dark:border-gray-700"
            />
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl leading-snug group-hover:underline">{item.title}</h2>
              {item.status && <Badge>{item.status}</Badge>}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
