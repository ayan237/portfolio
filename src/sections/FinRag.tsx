import CountUp from "@/components/CountUp";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { evals, pipeline } from "@/data";
import { SectionHead } from "./Work";

export default function FinRag() {
  return (
    <section id="finrag" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-28 sm:px-8">
      <SectionHead
        eyebrow="02 — Case study: FinRAG"
        title="Measured, not vibed."
        sub="Ask about SEBI regulations, get an answer cited to the page. Scored on a 60-question hand-labelled set."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {evals.map((e) => (
          <div key={e.label} className="relative rounded-3xl border border-white/10 p-1.5">
            <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
            <div className="relative flex h-full flex-col justify-between gap-6 rounded-[1.1rem] bg-neutral-950 p-5">
              <p className="text-sm text-neutral-400">{e.label}</p>
              <div>
                <p className="font-serif text-6xl leading-none text-white tabular-nums">
                  <CountUp to={e.value} decimals={e.decimals} duration={1.6} />
                  <span className="text-teal-300">{e.suffix}</span>
                </p>
                <p className="mt-2 font-mono text-[11px] text-neutral-500">{e.note}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
        {pipeline.map(([step, what], i) => (
          <li key={step} className="group bg-[#070707] p-7 transition-colors hover:bg-neutral-900">
            <span className="font-mono text-xs text-teal-300/70">0{i + 1}</span>
            <h3 className="mt-3 font-serif text-3xl text-white">{step}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">{what}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-2xl text-sm text-neutral-500">
        The evals caught two indexing bugs; fixing them lifted MRR from 0.88 to 0.91.
      </p>
    </section>
  );
}
