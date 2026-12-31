import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CyberButton } from "@/components/ui/cyber-button";
import { rabbitHoles } from "@/data/rabbit-holes";
import styles from "./RabbitHoles.module.css";

export function RabbitHoles() {
  return (
    <section id="rabbit-holes" aria-labelledby="rabbit-holes-heading" className="scroll-mt-20 border-t border-border pt-6">
      <h2 id="rabbit-holes-heading" className="text-2xl font-semibold tracking-tight text-foreground">
        The rabbit holes I’m into
      </h2>
      <nav aria-labelledby="rabbit-holes-heading" className={styles.field}>
        <ul className={styles.links}>
          {Object.values(rabbitHoles).map(({ slug, title }, index) => (
            <li key={slug}>
              <CyberButton asChild size="sm" variant={index % 2 === 0 ? "primary" : "secondary"}>
                <Link
                  href={`/rabbit-holes/${slug}`}
                  className="h-auto min-h-11 max-w-full bg-background/80 px-3 py-2.5 text-left text-xs whitespace-normal tracking-[0.065em] sm:px-4"
                >
                  <span className="wrap-anywhere">{title}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                  />
                </Link>
              </CyberButton>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
