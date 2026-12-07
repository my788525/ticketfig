"use client";

import { useState } from "react";

interface VideoWalkthroughEmbedProps {
  videoId?: string;
  title?: string;
  caption?: string;
}

export default function VideoWalkthroughEmbed({
  videoId = "QOev8IID7T8",
  title = "Paying a Speeding Ticket Online vs. Contesting: 3-Year Insurance Hike Walkthrough",
  caption = "Watch the 3-year auto insurance surcharge breakdown and Trial by Written Declaration walkthrough (click to load YouTube player).",
}: VideoWalkthroughEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;

  return (
    <section
      aria-label="Video Walkthrough"
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#c8a24a]">
          Video Walkthrough
        </span>
        <span className="text-[11px] font-semibold text-slate-500">
          Privacy-Enhanced Embed (Click to Play)
        </span>
      </div>

      <h2 className="text-lg font-bold text-[#0f2747]">{title}</h2>

      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
        {loaded ? (
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Play video: ${title}`}
            className="group relative w-full h-full block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a24a]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnailUrl}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
              <span className="inline-flex items-center justify-center w-16 h-11 rounded-xl bg-red-600 group-hover:bg-red-500 text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-7 h-7 ml-0.5"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
          </button>
        )}
      </div>

      {caption && <p className="text-xs text-slate-600 leading-relaxed">{caption}</p>}
    </section>
  );
}
