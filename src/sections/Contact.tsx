import { ArrowUpRight } from "lucide-react";
import DecryptedText from "@/components/DecryptedText";
import Magnet from "@/components/Magnet";
import { EMAIL, GITHUB, LINKEDIN, RESUME } from "@/data";

export default function Contact() {
  const links = [
    ["GitHub", GITHUB],
    ["LinkedIn", LINKEDIN],
    ["Resume (PDF)", RESUME],
  ];
  return (
    <footer id="contact" className="relative mt-10 overflow-hidden border-t border-white/10">
      <div className="pointer-events-none absolute -bottom-1/2 left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-teal-500/15 blur-[140px]" />
      <div className="mx-auto max-w-6xl px-4 py-28 sm:px-8">
        <p className="mb-6 font-mono text-xs tracking-[0.2em] text-teal-300/80 uppercase">05 — Contact</p>
        <h2 className="font-serif text-[clamp(2.8rem,8vw,7rem)] leading-[0.95] tracking-tight text-white">
          <DecryptedText text="Building with LLMs," animateOn="view" sequential speed={35} revealDirection="start" />
          <br />
          <span className="italic text-neutral-400">
            <DecryptedText text="models or data?" animateOn="view" sequential speed={35} revealDirection="start" />
          </span>
        </h2>

        <Magnet padding={80} magnetStrength={6} wrapperClassName="mt-12 !inline-block">
          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex items-center gap-3 rounded-full bg-white py-4 pr-4 pl-7 text-lg font-medium text-black transition hover:bg-teal-200 md:text-xl"
          >
            {EMAIL}
            <span className="grid size-10 place-items-center rounded-full bg-black text-white transition group-hover:rotate-45">
              <ArrowUpRight className="size-5" />
            </span>
          </a>
        </Magnet>

        <div className="mt-24 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
          <p>Ayan Peerzade · Pune, Maharashtra, India</p>
          <ul className="flex flex-wrap gap-6">
            {links.map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noreferrer" className="text-neutral-300 transition hover:text-white">
                  {name} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
