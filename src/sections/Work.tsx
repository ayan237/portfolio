import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import BlurText from "@/components/BlurText";
import { projects } from "@/data";
import { cn } from "@/lib/utils";

// row 1: FinRAG (featured, 2 cols) + CorrosionSense; row 2: three equal cards
const layout = ["md:col-span-2", "", "", "", "md:col-span-2 lg:col-span-1"];

export function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="mb-4 font-mono text-xs tracking-[0.2em] text-teal-300/80 uppercase">{eyebrow}</p>
        <BlurText
          text={title}
          animateBy="words"
          delay={80}
          className="font-serif text-5xl leading-none tracking-tight text-white md:text-7xl"
        />
      </div>
      {sub && <p className="max-w-sm text-neutral-400">{sub}</p>}
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-28 sm:px-8">
      <SectionHead eyebrow="01 — Selected work" title="Five systems, shipped." sub="From SEBI regulations to a cattle shed. Every one runs past the notebook." />

      <div className="grid auto-rows-[minmax(0,auto)] gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const featured = i === 0;
          const Wrapper = p.href ? "a" : "div";
          return (
            <SpotlightCard
              key={p.name}
              spotlightColor={p.accent}
              className={cn("!rounded-3xl !p-0", layout[i])}
            >
              <Wrapper
                {...(p.href ? { href: p.href, target: "_blank", rel: "noreferrer" } : {})}
                className="group relative flex h-full flex-col p-7 md:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase">{p.tag}</span>
                  {p.href && (
                    <ArrowUpRight className="size-5 shrink-0 text-neutral-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  )}
                </div>
                <h3 className={cn("mt-6 font-serif leading-none text-white", featured ? "text-6xl md:text-7xl" : "text-4xl")}>
                  {p.name}
                </h3>
                <p className={cn("mt-3 text-neutral-300", featured && "text-lg")}>{p.tagline}</p>
                <ul className={cn("mt-6 space-y-2.5 text-sm leading-relaxed text-neutral-400", featured && "md:text-base")}>
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-neutral-600" />
                      {pt}
                    </li>
                  ))}
                </ul>
                {featured && (
                  <a href="#finrag" className="mt-6 w-fit text-sm text-teal-300 underline-offset-4 hover:underline">
                    Open the pipeline and evals ↓
                  </a>
                )}
                <div className="mt-auto flex flex-wrap gap-1.5 pt-8">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-neutral-400">
                      {s}
                    </span>
                  ))}
                </div>
              </Wrapper>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
