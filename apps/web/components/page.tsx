import type { ReactNode } from "react";

export function PageWrapper({
  narrow = false,
  children,
}: {
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <main
      className={`relative p-4 text-gray-600 md:p-8 lg:mx-auto dark:text-gray-300 ${narrow ? "lg:max-w-2xl" : ""}`}
    >
      {children}
    </main>
  );
}

export function Intro({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="my-12 flex flex-col">
      <h1 className="text-6xl leading-tight font-bold tracking-tighter md:pr-8 md:text-8xl md:leading-none">
        {title}
      </h1>
      {subtitle && <p className="mt-5 text-lg">{subtitle}</p>}
    </section>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-gray-200 px-2 py-1 text-xs font-semibold whitespace-nowrap text-gray-600 uppercase">
      {children}
    </span>
  );
}
