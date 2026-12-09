import { ArrowDownRight, Mail } from "lucide-react";
import Aurora from "@/components/Aurora";
import BlurText from "@/components/BlurText";
import ShinyText from "@/components/ShinyText";
import RotatingText from "@/components/RotatingText";
import Magnet from "@/components/Magnet";
import { EMAIL } from "@/data";

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-80">
        <Aurora colorStops={["#0f766e", "#22d3ee", "#4f46e5"]} amplitude={1.1} blend={0.55} speed={0.6} />
      </div>
      {/* fade aurora into the page + fine grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_0%,transparent_45%,#050505_95%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 pt-28 pb-16 sm:px-8">
        <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
          </span>
          <ShinyText
            text="AI / ML Engineer · Pune, India · open to roles"
            color="#a3a3a3"
            shineColor="#ffffff"
            speed={3}
            className="font-mono text-xs tracking-wide"
          />
        </div>

        <h1 className="sr-only">Ayan Peerzade, AI and ML engineer. I ship models past the notebook.</h1>
        <div aria-hidden="true" className="font-serif text-[clamp(3.5rem,12vw,8.5rem)] leading-[0.92] tracking-tight text-white">
          <BlurText text="I ship models" animateBy="words" delay={120} trigger="load" className="block" />
          <span className="flex flex-wrap items-baseline gap-x-[0.25em]">
            <BlurText text="past the" animateBy="words" delay={120} trigger="load" className="italic text-neutral-400" />
            <BlurText text="notebook." animateBy="words" delay={160} trigger="load" className="italic" />
          </span>
        </div>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-neutral-400">
            I'm <span className="text-white">Ayan Peerzade</span>. I build{" "}
            <RotatingText
              texts={["RAG systems", "LLM evals", "computer vision", "ML services"]}
              mainClassName="inline-flex overflow-hidden rounded-md bg-teal-400/15 px-2 py-0.5 align-bottom text-teal-200"
              staggerDuration={0.02}
              rotationInterval={2400}
            />{" "}
            end to end, and measure them with real evals.
          </p>

          <div className="flex flex-wrap gap-3">
            <Magnet padding={60} magnetStrength={4}>
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition hover:bg-neutral-200"
              >
                See the work
                <ArrowDownRight className="size-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnet>
            <Magnet padding={60} magnetStrength={4}>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10"
              >
                <Mail className="size-4" /> Email me
              </a>
            </Magnet>
          </div>
        </div>
      </div>
    </section>
  );
}
