import { CLIPS } from "../data";
import Thumb from "./Thumb";

type Props = { onOpen: (index: number) => void };

export default function WorkGrid({ onOpen }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
      {CLIPS.map((clip, i) => (
        <button
          key={clip.id}
          type="button"
          onClick={() => onOpen(i)}
          className={`tilt-card reveal group border border-[#2A2620] bg-[#16140F] text-left ${clip.span}`}
          style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}
          aria-label={`Play ${clip.title}`}
        >
          <span className="relative block aspect-video overflow-hidden bg-[#0E0D0B]">
            <Thumb
              id={clip.id}
              index={i}
              alt={`${clip.title} — ${clip.tag}`}
              className="h-full w-full object-cover opacity-85 transition duration-[900ms] ease-out group-hover:scale-[1.04] group-hover:opacity-100"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-[#0E0D0B]/10 to-transparent" />
            <span className="absolute left-3 top-3 border border-[#2A2620] bg-[#0E0D0B]/75 px-2 py-1 f-mono text-[9px] tracking-[0.14em] text-[#EFE9DE]/85">
              {clip.tc}
            </span>
            <span className="absolute bottom-3 left-3 f-mono text-[9px] uppercase tracking-[0.18em] text-[#8C877C]">
              {String(i + 1).padStart(2, "0")} / 07
            </span>
            <span className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center border border-[#EFE9DE]/35 bg-[#0E0D0B]/70 text-[#EFE9DE] transition duration-300 group-hover:border-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-[#0E0D0B]">
              <svg viewBox="0 0 12 14" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M0 0l12 7-12 7z" fill="currentColor" />
              </svg>
            </span>
          </span>
          <span className="flex items-baseline justify-between gap-3 border-t border-[#2A2620] px-4 py-3.5">
            <span className="f-display text-[17px] text-[#EFE9DE] transition-colors group-hover:text-[#FF6B00] sm:text-xl">
              {clip.title}
            </span>
            <span className="f-mono shrink-0 text-[9px] uppercase tracking-[0.18em] text-[#8C877C]">
              {clip.tag}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
