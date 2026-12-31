"use client";

import { useEffect } from "react";
import { initialiseAnalytics } from "@/lib/analytics";

export function Analytics({ itemPaths }: { itemPaths: string[] }) {
  useEffect(() => initialiseAnalytics(itemPaths), [itemPaths]);
  return null;
}
