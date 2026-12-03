import { useCallback, useEffect, useState, type CSSProperties } from "react";
import {
  BRAND,
  CLIPS,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROCESS,
  SERVICES,
  SUITE_IMG,
  WHATSAPP,
} from "./data";
import Drum from "./components/Drum";
import Player from "./components/Player";
import WorkGrid from "./components/WorkGrid";

const d = (ms: number): CSSProperties => ({ "--d": `${ms}ms` } as CSSProperties);

const MARQUEE = [
  "Short-form edits",
  "Long-form YouTube",
  "Motion graphics",
  "Colour grading",
  "Sound design",
  "Social ads",
];

function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="13" width="30" height="18" fill="none" stroke="#EFE9DE" strokeWidth="2" />
      <path d="M1 5h30v8H1z" fill="#FF6B00" />
      <path
        d="M7 5l-4 8M14 5l-4 8M21 5l-4 8M28 5l-4 8"
        stroke="#0E0D0B"
        strokeWidth="2.4"
        fill="none"
      />
      <path d="M7 19h7v6H7z" fill="#FF6B00" />
    </svg>
  );
}

function Slug({ tc, label }: { tc: string; label: string }) {
  return (
    <div className="flex items-center gap-3 f-mono text-[10px] uppercase tracking-[0.22em] text-[#8C877C]">
      <span className="text-[#FF6B00]">{tc}</span>
      <span className="h-px w-8 bg-[#2A2620]" />
      <span>{label}</span>
    </div>
  );
}

function TimeRail() {
  const [tc, setTc] = useState("00:00:00:00");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setPct(p);
      const total = Math.round(p * 160 * 25); // 00:02:40:00 reel at 25fps
      const f = total % 25;
      const s = Math.floor(total / 25) % 60;
      const m = Math.floor(total / 1500) % 60;
      setTc(
        `00:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-12 flex-col items-center justify-between border-r border-[#2A2620] bg-[#0E0D0B] py-4 lg:flex">
      <span className="h-3 w-3 bg-[#FF6B00]" />
      <span className="vrl f-mono text-[9px] uppercase tracking-[0.3em] text-[#8C877C]">
        {BRAND} — Reel 2026
      </span>
      <div className="flex flex-col items-center gap-3">
        <span className="f-mono text-[9px] tracking-[0.08em] text-[#FF6B00] [writing-mode:vertical-rl]">
          {tc}
        </span>
        <span className="relative block h-24 w-px bg-[#2A2620]">
          <span
            className="absolute left-0 top-0 block w-px bg-[#FF6B00]"
            style={{ height: `${Math.round(pct * 100)}%` }}
          />
        </span>
      </div>
    </aside>
  );
}

export default function App() {
  const [active, setActive] = useState<number | null>(null);
  const clip = active !== null ? CLIPS[active] : null;

  const open = useCallback((i: number) => setActive(i), []);
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grain relative min-h-screen bg-[#0E0D0B] lg:pl-12">
      <TimeRail />

      {/* ---------------- header ---------------- */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#2A2620] bg-[#0E0D0B]/90 backdrop-blur-md lg:left-12">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <Mark />
            <span className="f-display text-[13px] leading-none sm:text-[15px]">
              Work <span className="text-[#FF6B00]">With</span> Muhammad
            </span>
          </a>
          <nav className="hidden items-center gap-7 f-mono text-[10px] uppercase tracking-[0.2em] text-[#8C877C] md:flex">
            {[
              ["Work", "#work"],
              ["Services", "#services"],
              ["Process", "#process"],
              ["About", "#about"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="transition-colors hover:text-[#EFE9DE]"
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${EMAIL}`}
            className="f-mono shrink-0 border border-[#FF6B00] px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] text-[#FF6B00] transition hover:bg-[#FF6B00] hover:text-[#0E0D0B]"
          >
            Hire me
          </a>
        </div>
      </header>

      <main id="top">
        {/* ---------------- hero ---------------- */}
        <section className="relative overflow-hidden border-b border-[#2A2620] pb-14 pt-24 sm:pb-20 sm:pt-28">
          <div className="grid-rules pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 f-mono text-[10px] uppercase tracking-[0.2em] text-[#8C877C]">
                  <span className="text-[#FF6B00]">00:00:00:00</span>
                  <span className="h-px w-6 bg-[#2A2620]" />
                  <span>Reel 2026 · 25 fps</span>
                  <span className="border border-[#2A2620] px-2 py-1 text-[#EFE9DE]">
                    Available for freelance
                  </span>
                </div>

                <h1 className="f-display mt-7 text-[clamp(3rem,6.4vw,5.6rem)]">
                  <span className="block">I edit video</span>
                  <span className="block">
                    people <span className="outline-word">finish</span>.
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#8C877C] sm:text-base">
                  Video editing, motion graphics and colour for creators, brands
                  and agencies. Hook in the first frame, cut on the beat, graded
                  and loudness-matched — delivered on deadline.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => open(0)}
                    className="f-mono inline-flex items-center gap-3 bg-[#FF6B00] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[#0E0D0B] transition hover:bg-[#FFA05C]"
                  >
                    <svg viewBox="0 0 12 14" className="h-3 w-3" aria-hidden="true">
                      <path d="M0 0l12 7-12 7z" fill="currentColor" />
                    </svg>
                    Play the reel
                  </button>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noreferrer"
                    className="f-mono inline-flex items-center gap-3 border border-[#2A2620] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[#EFE9DE] transition hover:border-[#EFE9DE]"
                  >
                    WhatsApp {PHONE_DISPLAY}
                  </a>
                </div>

                <dl className="mt-10 grid max-w-xl grid-cols-3 border-t border-[#2A2620] pt-5">
                  {[
                    ["07", "Selected edits"],
                    ["24–72h", "First cut"],
                    ["3", "Formats"],
                  ].map(([v, k], i) => (
                    <div
                      key={k}
                      className={i > 0 ? "border-l border-[#2A2620] pl-4" : "pr-4"}
                    >
                      <dt className="f-display text-2xl text-[#EFE9DE] sm:text-3xl">
                        {v}
                      </dt>
                      <dd className="mt-1.5 f-mono text-[9px] uppercase tracking-[0.16em] text-[#8C877C]">
                        {k}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-6">
                <Drum onOpen={open} />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- marquee ---------------- */}
        <div className="overflow-hidden border-b border-[#2A2620] bg-[#FF6B00] py-3 text-[#0E0D0B]">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center gap-7 pr-7">
                {MARQUEE.map((m) => (
                  <span key={m} className="flex items-center gap-7">
                    <span className="f-display text-[15px] sm:text-[18px]">{m}</span>
                    <span className="text-[10px]">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- work ---------------- */}
        <section
          id="work"
          className="border-b border-[#2A2620] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
            <div className="mb-9 flex flex-wrap items-end justify-between gap-6 border-b border-[#2A2620] pb-7">
              <div className="reveal">
                <Slug tc="00:00:12:04" label="Selected work" />
                <h2 className="f-display mt-4 text-[clamp(2.3rem,5.2vw,4.4rem)]">
                  Seven cuts,
                  <br />
                  one standard.
                </h2>
              </div>
              <p
                className="reveal max-w-sm text-sm leading-relaxed text-[#8C877C]"
                style={d(120)}
              >
                Tap any frame to play it right here — every file streams
                straight from Google Drive, no downloads, no re-uploads.
              </p>
            </div>
            <WorkGrid onOpen={open} />
          </div>
        </section>

        {/* ---------------- services ---------------- */}
        <section
          id="services"
          className="border-b border-[#2A2620] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
            <div className="reveal">
              <Slug tc="00:01:04:11" label="Services" />
              <h2 className="f-display mt-4 text-[clamp(2.3rem,5.2vw,4.4rem)]">
                What I do
              </h2>
            </div>

            <div className="mt-10 border-t border-[#2A2620]">
              {SERVICES.map((s, i) => (
                <div
                  key={s.n}
                  className="reveal group grid gap-3 border-b border-[#2A2620] py-7 transition-colors hover:bg-[#16140F] md:grid-cols-12 md:gap-6"
                  style={d(i * 80)}
                >
                  <div className="f-mono text-[11px] tracking-[0.2em] text-[#FF6B00] md:col-span-1">
                    {s.n}
                  </div>
                  <h3 className="f-display text-[clamp(1.6rem,3vw,2.5rem)] transition-colors group-hover:text-[#FF6B00] md:col-span-4">
                    {s.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#8C877C] md:col-span-5">
                    {s.body}
                  </p>
                  <div className="f-mono text-[10px] uppercase tracking-[0.16em] text-[#8C877C] md:col-span-2 md:text-right">
                    {s.meta}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- process ---------------- */}
        <section
          id="process"
          className="border-b border-[#2A2620] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
            <div className="reveal">
              <Slug tc="00:01:38:06" label="Process" />
              <h2 className="f-display mt-4 text-[clamp(2.3rem,5.2vw,4.4rem)]">
                Brief to master
              </h2>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((p, i) => (
                <div
                  key={p.n}
                  className="reveal relative border-t border-[#2A2620] pt-6"
                  style={d(i * 90)}
                >
                  <span className="absolute -top-[5px] left-0 block h-2.5 w-2.5 bg-[#FF6B00]" />
                  <div className="f-mono text-[10px] tracking-[0.2em] text-[#8C877C]">
                    {p.n}
                  </div>
                  <h3 className="f-display mt-2 text-2xl">{p.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8C877C]">
                    {p.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- about ---------------- */}
        <section
          id="about"
          className="border-b border-[#2A2620] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="reveal relative lg:col-span-5">
                <span className="absolute -bottom-4 -right-4 block h-full w-full border border-[#FF6B00]" />
                <div className="relative overflow-hidden border border-[#2A2620]">
                  <img
                    src={SUITE_IMG}
                    alt="The grading suite after hours"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 f-mono text-[9px] uppercase tracking-[0.18em] text-[#EFE9DE]">
                    Suite · 02:14 PKT
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-6">
                <div className="reveal">
                  <Slug tc="00:02:06:19" label="About" />
                  <h2 className="f-display mt-4 text-[clamp(2.3rem,5.2vw,4.4rem)]">
                    Behind the cuts
                  </h2>
                </div>
                <div
                  className="reveal mt-6 space-y-4 text-[15px] leading-relaxed text-[#8C877C] sm:text-base"
                  style={d(100)}
                >
                  <p>
                    I'm <span className="text-[#EFE9DE]">Muhammad</span> — a video
                    editor and motion designer working with creators, brands and
                    agencies. I cut for retention first: pattern interrupts on the
                    right beat, captions that read in the first frame, sound
                    design that carries every transition.
                  </p>
                  <p>
                    Send the footage, the reference and the deadline. You get a
                    watchable first cut back in 24–72 hours, then two rounds of
                    timestamped revisions until it's right — exported for every
                    platform you're posting to.
                  </p>
                </div>
                <blockquote
                  className="reveal mt-8 border-l-2 border-[#FF6B00] pl-5 text-[19px] italic leading-snug text-[#EFE9DE] sm:text-[22px]"
                  style={d(180)}
                >
                  “A good edit is invisible. A great one is unskippable.”
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- contact ---------------- */}
        <section id="contact" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
            <div className="reveal">
              <Slug tc="00:02:40:00" label="Contact" />
              <h2 className="f-display mt-4 text-[clamp(2.6rem,7vw,6rem)]">
                Got footage?
                <br />
                <span className="text-[#FF6B00]">Let's cut.</span>
              </h2>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <a
                href={`mailto:${EMAIL}`}
                className="tilt-card reveal group border border-[#2A2620] bg-[#16140F] p-5 sm:col-span-2 lg:col-span-2"
                style={d(0)}
              >
                <span className="f-mono block text-[10px] uppercase tracking-[0.2em] text-[#8C877C]">
                  Email
                </span>
                <span className="f-mono mt-3 block break-all text-[clamp(1.05rem,3vw,1.9rem)] tracking-[0.02em] text-[#EFE9DE] transition-colors group-hover:text-[#FF6B00]">
                  {EMAIL}
                </span>
                <span className="mt-4 block h-px w-0 bg-[#FF6B00] transition-all duration-500 group-hover:w-full" />
              </a>

              <a
                href={PHONE_HREF}
                className="tilt-card reveal group border border-[#2A2620] bg-[#16140F] p-5"
                style={d(90)}
              >
                <span className="f-mono block text-[10px] uppercase tracking-[0.2em] text-[#8C877C]">
                  Call
                </span>
                <span className="f-display mt-3 block text-[clamp(1.4rem,3vw,2rem)] text-[#EFE9DE] transition-colors group-hover:text-[#FF6B00]">
                  {PHONE_DISPLAY}
                </span>
                <span className="f-mono mt-3 block text-[10px] tracking-[0.16em] text-[#8C877C]">
                  +92 314 771 7389
                </span>
              </a>

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="tilt-card reveal group border border-[#2A2620] bg-[#16140F] p-5"
                style={d(140)}
              >
                <span className="f-mono block text-[10px] uppercase tracking-[0.2em] text-[#8C877C]">
                  WhatsApp
                </span>
                <span className="f-display mt-3 block text-[clamp(1.4rem,3vw,2rem)] text-[#EFE9DE] transition-colors group-hover:text-[#FF6B00]">
                  Message me ↗
                </span>
                <span className="f-mono mt-3 block text-[10px] tracking-[0.16em] text-[#8C877C]">
                  Replies in a few hours
                </span>
              </a>

              <div
                className="reveal border border-[#2A2620] bg-[#16140F] p-5 sm:col-span-2 lg:col-span-2"
                style={d(190)}
              >
                <span className="f-mono block text-[10px] uppercase tracking-[0.2em] text-[#8C877C]">
                  Availability
                </span>
                <p className="mt-3 text-[15px] leading-relaxed text-[#EFE9DE]">
                  Taking new edits now — reels, YouTube, brand films.
                </p>
                <p className="f-mono mt-3 text-[10px] tracking-[0.16em] text-[#8C877C]">
                  Working hours 10:00 – 02:00 PKT
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ---------------- footer ---------------- */}
      <footer className="border-t border-[#2A2620] py-7">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <span className="f-mono flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#8C877C]">
            <span className="h-2 w-2 bg-[#FF6B00]" />
            End of reel · 00:02:40:00
          </span>
          <span className="f-mono text-[9px] uppercase tracking-[0.2em] text-[#8C877C]">
            © 2026 {BRAND}
          </span>
          <span className="f-mono text-[9px] uppercase tracking-[0.2em] text-[#8C877C]">
            Cut in Pakistan · Available worldwide
          </span>
        </div>
      </footer>

      <Player clip={clip} onClose={close} />
    </div>
  );
}
