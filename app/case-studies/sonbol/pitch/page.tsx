import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Anton } from "next/font/google";
import { ArrowLeft, ArrowUpRight, Download, Play } from "lucide-react";
import { deckChapters, deckSlides } from "@/lib/data/sonbol-deck";
import { siteConfig } from "@/lib/site";

const anton = Anton({ subsets: ["latin"], weight: "400", display: "swap" });

// Flip to true once the compressed explainer video is in public/assets/sonbol/.
const VIDEO_AVAILABLE = true;

export const metadata: Metadata = {
  title: "Sonbol — the pitch, slide by slide",
  description:
    "The Sonbol pitch rebuilt as a page: the customer, the service, the working prototype, the six gates, the business model, pilot economics, validation and the four-month plan.",
  alternates: { canonical: `${siteConfig.siteUrl}/case-studies/sonbol/pitch` },
};

function Slide({ slide }: { slide: (typeof deckSlides)[number] }) {
  return (
    <article
      id={`slide-${slide.n}`}
      className="scroll-mt-24 rounded-[1.75rem] border border-[#1F5138]/15 bg-white/70 overflow-hidden shadow-[0_1px_0_rgba(31,81,56,0.04)]"
    >
      <div className="flex items-center justify-between px-6 py-3 border-b border-[#1F5138]/10 bg-[#F4EEDD]/60">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#1F5138]">
          {slide.kicker}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#1F5138]/50">
          Slide {String(slide.n).padStart(2, "0")} / 16
        </span>
      </div>

      <div className="p-6 md:p-9">
        <h3 className={`${anton.className} text-xl md:text-3xl leading-tight text-[#16301F]`}>
          {slide.title}
        </h3>
        {slide.lead && (
          <p className="mt-4 max-w-3xl text-sm md:text-base text-[#3B4A3F] leading-relaxed">
            {slide.lead}
          </p>
        )}

        {slide.points && (
          <div className="mt-6 grid sm:grid-cols-2 gap-px bg-[#1F5138]/10 rounded-2xl overflow-hidden border border-[#1F5138]/10">
            {slide.points.map((point) => (
              <div key={point.label} className="bg-[#FDFBF4] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#1F5138]">
                  {point.label}
                </p>
                <p className="mt-1.5 text-sm text-[#3B4A3F] leading-relaxed">{point.text}</p>
              </div>
            ))}
          </div>
        )}

        {slide.bullets && (
          <ul className="mt-6 space-y-3">
            {slide.bullets.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-[#3B4A3F] leading-relaxed">
                <span className="text-[#C9A227] mt-0.5 shrink-0">{"▸"}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {slide.note && (
          <p className="mt-6 border-t border-[#1F5138]/10 pt-4 text-xs text-[#5A6A5E] leading-relaxed max-w-3xl">
            <span className="font-mono uppercase tracking-[0.15em] text-[#1F5138]/70">Note · </span>
            {slide.note}
          </p>
        )}
      </div>
    </article>
  );
}

export default function SonbolPitchPage() {
  return (
    <section className="rounded-3xl overflow-hidden border border-[#1F5138]/20 bg-[#FBF7EC] text-[#16301F]">
      {/* top bar */}
      <div className="flex items-center justify-between px-5 md:px-6 py-3 border-b border-[#1F5138]/15">
        <div className="flex items-center gap-3">
          <Image unoptimized src="/assets/sonbol/logo.png" alt="Sonbol" width={22} height={22} className="rounded" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#1F5138]">
            Sonbol · Pitch deck
          </span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#1F5138]/60">
          DEPI entrepreneurship track · Nov 2026
        </span>
      </div>

      {/* hero */}
      <div className="px-6 md:px-10 lg:px-12 pt-10 pb-8 border-b border-[#1F5138]/10">
        <div className="flex items-center gap-4">
          <Image unoptimized src="/assets/sonbol/logo.png" alt="Sonbol logo" width={56} height={56} className="rounded-lg" />
          <div>
            <p className={`${anton.className} text-2xl text-[#16301F]`}>SONBOL · سُنبُل</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1F5138]/70">
              Grow smarter. Harvest better.
            </p>
          </div>
        </div>

        <h1 className={`${anton.className} mt-8 text-3xl md:text-5xl lg:text-6xl leading-[1.05] max-w-4xl`}>
          Soil analysis, expert advice and trusted organic inputs for farms in West Minya
        </h1>

        <p className="mt-5 max-w-2xl text-base md:text-lg text-[#3B4A3F] leading-relaxed">
          The pitch that went to the programme, rebuilt as a page you can read at your own pace. Same
          order, same numbers, without the slides that carry teammates&apos; names.
        </p>

        <p className="mt-4 max-w-2xl text-sm md:text-base text-[#3B4A3F] leading-relaxed">
          I was the Technical Lead on the four-person team, and a member of it in the plan and the
          pitch. The deck, this page and the explainer video are my work; the market research, the
          interviews and the business-model and financial research were the team&apos;s.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/assets/sonbol/sonbol-pitch.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1F5138] px-4 py-2.5 text-sm font-medium text-[#FBF7EC] hover:bg-[#173D2A] transition-colors"
          >
            <Download size={15} /> Download the deck (PDF)
          </a>
          <a
            href="https://sonbol-self.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#1F5138]/30 px-4 py-2.5 text-sm font-medium text-[#1F5138] hover:bg-[#1F5138]/5 transition-colors"
          >
            <ArrowUpRight size={15} /> Open the live prototype
          </a>
          <Link
            href="/case-studies/sonbol"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-[#5A6A5E] hover:text-[#16301F] transition-colors"
          >
            <ArrowLeft size={15} /> Full case study
          </Link>
        </div>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1F5138]/60 leading-relaxed">
          Pre-launch · 16 slides · 3-minute explainer video · 4-month pilot plan · every price and
          market figure labelled as a planning estimate or team research
        </p>
      </div>

      {/* video */}
      <div className="px-6 md:px-10 lg:px-12 py-8 border-b border-[#1F5138]/10">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#1F5138]">
            The three-minute explainer
          </span>
          <span className="h-px flex-1 bg-[#1F5138]/10" />
        </div>
        {VIDEO_AVAILABLE ? (
          <video
            className="w-full rounded-2xl border border-[#1F5138]/15"
            controls
            preload="none"
            poster="/assets/sonbol/sonbol-explainer-poster.jpg"
          >
            <source src="/assets/sonbol/sonbol-explainer.mp4" type="video/mp4" />
          </video>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-dashed border-[#1F5138]/25 bg-white/50 p-5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1F5138]/10 text-[#1F5138]">
              <Play size={16} />
            </span>
            <div>
              <p className="text-sm font-medium text-[#16301F]">
                The explainer video is being prepared for this page
              </p>
              <p className="mt-1 text-xs text-[#5A6A5E] leading-relaxed max-w-2xl">
                It is a three-minute English-voiceover film with Arabic captions and real prototype
                recordings. It is being compressed to load only when you press play, rather than
                shipping the 35&nbsp;MB original.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* chapters */}
      <div className="px-6 md:px-10 lg:px-12 py-10">
        <nav className="mb-8 flex flex-wrap gap-2">
          {deckChapters.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="px-3 py-1.5 rounded-md border border-[#1F5138]/20 bg-white/60 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1F5138] hover:bg-[#1F5138]/10 transition-colors"
            >
              {chapter.label}
            </a>
          ))}
        </nav>

        {deckChapters.map((chapter) => (
          <div key={chapter.id} id={chapter.id} className="mb-12 scroll-mt-24">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#C9A227]">
                {chapter.label}
              </span>
              <span className="h-px flex-1 bg-[#1F5138]/10" />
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

        <p className="rounded-2xl border border-[#1F5138]/15 bg-white/50 p-5 text-xs text-[#5A6A5E] leading-relaxed max-w-3xl">
          Published version of the deck. The cover and the team slide are replaced here by roles only,
          teammates&apos; names and employers are omitted, an unverified national-statistics figure is
          removed, and supplier costs are not shown. Financial figures stay as the team labelled them:
          planning estimates, not validated results.
        </p>
      </div>

      <div className="flex items-center justify-between px-5 md:px-6 py-3 border-t border-[#1F5138]/15 bg-[#F4EEDD]/60">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#1F5138]">
          Status: pre-launch
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1F5138]/70">
          Slides: {deckSlides.length} / 16 published
        </span>
      </div>
    </section>
  );
}
