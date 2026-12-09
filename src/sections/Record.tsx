import { Timeline } from "@/components/ui/timeline";
import { record } from "@/data";
import { SectionHead } from "./Work";

export default function Record() {
  return (
    <section id="record" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-28 sm:px-8">
      <SectionHead eyebrow="03 — The record" title="Where I've been." />
      <Timeline
        data={record.map((r) => ({
          title: r.when,
          content: (
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7">
              <h4 className="text-xl font-medium text-white md:text-2xl">{r.title}</h4>
              <p className="mt-1 font-mono text-xs text-teal-300/80">{r.where}</p>
              <p className="mt-4 leading-relaxed text-neutral-400">{r.detail}</p>
            </div>
          ),
        }))}
      />
    </section>
  );
}
