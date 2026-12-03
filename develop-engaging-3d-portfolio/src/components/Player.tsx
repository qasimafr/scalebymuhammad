import { useEffect, useState } from "react";
import { driveUrl, previewUrl, type Clip } from "../data";

type Props = { clip: Clip | null; onClose: () => void };

export default function Player({ clip, onClose }: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!clip) return;
    setReady(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [clip, onClose]);

  if (!clip) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0E0D0B]/92 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={clip.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl border border-[#2A2620] bg-[#16140F] shadow-[0_40px_120px_rgba(0,0,0,0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#2A2620] px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="h-2 w-2 shrink-0 bg-[#FF6B00]" />
            <span className="f-mono truncate text-[10px] uppercase tracking-[0.18em] text-[#FF6B00]">
              {clip.tc}
            </span>
            <span className="f-display hidden truncate text-sm text-[#EFE9DE] sm:block">
              {clip.title}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="f-mono shrink-0 border border-[#2A2620] px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#8C877C] transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
          >
            Close ✕
          </button>
        </div>

        <div className="relative aspect-video bg-black">
          {!ready && (
            <div className="absolute inset-0 z-10 grid place-items-center bg-[#0E0D0B]">
              <div className="text-center">
                <div className="mx-auto mb-3 h-8 w-8 animate-spin border-2 border-[#2A2620] border-t-[#FF6B00]" />
                <span className="f-mono text-[10px] uppercase tracking-[0.24em] text-[#8C877C]">
                  Loading stream…
                </span>
              </div>
            </div>
          )}
          <iframe
            key={clip.id}
            src={previewUrl(clip.id)}
            title={clip.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            onLoad={() => setReady(true)}
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2A2620] px-3 py-3 sm:px-4">
          <span className="f-mono text-[9px] uppercase tracking-[0.16em] text-[#8C877C]">
            Streamed from Google Drive · press Esc to exit
          </span>
          <a
            href={driveUrl(clip.id)}
            target="_blank"
            rel="noreferrer"
            className="f-mono border border-[#2A2620] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#EFE9DE] transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
          >
            Open in Drive ↗
          </a>
        </div>
      </div>
    </div>
  );
}
