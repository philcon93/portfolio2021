import type { Metadata } from "next";
import product from "../../../product.json";
import { Analytics } from "@/components/analytics";
import { SiteShell } from "@/components/site-shell";
import { itemPaths } from "@/lib/items";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: product.name, template: `${product.name} | %s` },
  description: product.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="light">
      <body>
        <SiteShell>{children}</SiteShell>
        <Analytics itemPaths={itemPaths()} />
      </body>
    </html>
  );
}
