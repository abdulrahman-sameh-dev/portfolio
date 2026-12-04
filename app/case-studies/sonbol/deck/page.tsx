import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deckChapters, deckSlides } from "@/lib/data/sonbol-deck";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sonbol — the pitch, slide by slide",
  description:
    "The 16-slide Sonbol pitch rebuilt as a web page: customer, service, product, business model, pilot economics, validation and the four-month plan.",
  alternates: {
    canonical: `${siteConfig.siteUrl}/case-studies/sonbol/deck`,
  },
};

function Slide({ slide }: { slide: (typeof deckSlides)[number] }) {
  return (
    <article
      id={`slide-${slide.n}`}
      className="scroll-mt-24 rounded-3xl border border-zinc-800/60 bg-zinc-900/30 overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-800/60">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-indigo-400">
          {slide.kicker}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
          Slide {String(slide.n).padStart(2, "0")} / 16
        </span>
      </div>

      <div className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white text-balance">
          {slide.title}
        </h3>
        {slide.lead && (
          <p className="mt-3 max-w-3xl text-sm md:text-base text-zinc-400 leading-relaxed">
            {slide.lead}
          </p>
        )}

        {slide.points && (
          <div className="mt-6 grid sm:grid-cols-2 gap-px bg-zinc-800/40 rounded-2xl overflow-hidden border border-zinc-800/50">
            {slide.points.map((point) => (
              <div key={point.label} className="bg-zinc-900/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-300">
                  {point.label}
                </p>
                <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">{point.text}</p>
              </div>
            ))}
          </div>
        )}

        {slide.bullets && (
          <ul className="mt-6 space-y-3">
            {slide.bullets.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-zinc-400 leading-relaxed">
                <span className="text-indigo-400 mt-0.5 shrink-0">{"▸"}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {slide.note && (
          <p className="mt-5 border-t border-zinc-800/60 pt-4 text-xs text-zinc-500 leading-relaxed max-w-3xl">
            <span className="font-mono uppercase tracking-[0.15em] text-zinc-400">Note · </span>
            {slide.note}
          </p>
        )}
      </div>
    </article>
  );
}

export default function SonbolDeckPage() {
  return (
    <section className="border border-zinc-800/80 rounded-3xl overflow-hidden bg-zinc-900/[0.03]">
      <div className="flex items-center justify-between px-5 md:px-6 py-3 border-b border-zinc-800/60">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500/30" />
            <span className="w-2 h-2 rounded-full bg-yellow-500/30" />
            <span className="w-2 h-2 rounded-full bg-green-500/30" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Case study / pitch deck
          </span>
        </div>
        <span className="font-mono text-[9px] tracking-wider text-zinc-400">SONBOL.DECK</span>
      </div>

      <div className="p-6 md:p-10 lg:p-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <Layers size={16} className="text-indigo-400" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-indigo-400">
              The deck, as a page
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
            The pitch<span className="text-indigo-500">.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-400 text-lg leading-relaxed">
            The 16-slide deck submitted to the DEPI programme, rebuilt as a page you can read at your
            own pace. Same order, same numbers, without the slides that carry teammates&apos; names.
          </p>
          <p className="mt-3 max-w-2xl font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500 leading-relaxed">
            Every price, margin and market figure here is labelled as a planning estimate or as team
            research. None of it is verified revenue.
          </p>
        </div>

        <nav className="mb-10 flex flex-wrap gap-2">
          {deckChapters.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="px-3 py-1.5 rounded-md border border-zinc-800 bg-zinc-900/50 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-400 hover:text-white hover:border-indigo-500/50 transition-colors"
            >
              {chapter.label}
            </a>
          ))}
        </nav>

        {deckChapters.map((chapter) => (
          <div key={chapter.id} id={chapter.id} className="mb-12 scroll-mt-24">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-indigo-400">
                {chapter.label}
              </span>
              <span className="h-px flex-1 bg-zinc-800/60" />
            </div>
            <div className="space-y-5">
              {deckSlides
                .filter((slide) => slide.chapter === chapter.id)
                .map((slide) => (
                  <Slide key={slide.n} slide={slide} />
                ))}
            </div>
          </div>
        ))}

        <div className="flex flex-wrap gap-4 border-t border-zinc-800/50 pt-6">
          <Button className="bg-white/0 text-white hover:bg-white/3 border-indigo-300/40 border" asChild>
            <Link href="/case-studies/sonbol">Read the full case study</Link>
          </Button>
          <Button variant="ghost" className="text-zinc-400 hover:text-white px-0" asChild>
            <Link href="/case-studies/sonbol">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between px-5 md:px-6 py-3 border-t border-zinc-800/60 bg-zinc-900/10">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-400">
          STATUS: PRE-LAUNCH
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-400">
          SLIDES: {deckSlides.length} / 16 PUBLISHED
        </span>
      </div>
    </section>
  );
}
