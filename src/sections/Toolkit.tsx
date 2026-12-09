import { toolkit } from "@/data";
import { SectionHead } from "./Work";

export default function Toolkit() {
  return (
    <section id="toolkit" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-28 sm:px-8">
      <SectionHead eyebrow="04 — Toolkit" title="What I reach for." sub="AWS Academy Graduate, Cloud Foundations. Git and Version Control." />
      <dl className="grid gap-x-10 border-t border-white/10 md:grid-cols-2">
        {toolkit.map(([k, v]) => (
          <div key={k} className="grid gap-2 border-b border-white/10 py-6 sm:grid-cols-[10rem_1fr]">
            <dt className="font-mono text-xs tracking-wider text-neutral-500 uppercase">{k}</dt>
            <dd className="text-neutral-200">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
