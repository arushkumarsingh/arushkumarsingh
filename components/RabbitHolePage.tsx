import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

export function RabbitHolePage({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="layout-container space-y-5 py-12 sm:py-16">
      <Link
        href="/#rabbit-holes"
        className="inline-flex min-h-11 items-center gap-2 font-mono text-sm font-medium text-indigo-700 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:text-cyan-400"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Rabbit holes
      </Link>
      <h1 className="text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">{title}</h1>
      {children}
    </div>
  );
}
