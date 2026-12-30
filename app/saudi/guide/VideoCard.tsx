"use client";

import Link from "next/link";
import { useState } from "react";
import type { Video } from "./videos";

/** Shows a thumbnail and only loads the YouTube player when it is pressed, so pages stay fast. */
export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const frame = "block w-full aspect-[9/16] rounded-xl bg-gray-900 overflow-hidden";
  return (
    <div>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`} title={video.title} allowFullScreen
          allow="autoplay; encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" className={frame}
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${video.title}`} className={`${frame} relative cursor-pointer group`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- YouTube already serves these resized */}
          <img src={`https://i.ytimg.com/vi/${video.id}/oar2.jpg`} alt="" loading="lazy" className="w-full h-full object-cover" />
          <span className="absolute inset-0 m-auto size-14 rounded-full bg-white/90 grid place-items-center group-hover:bg-white">
            <svg viewBox="0 0 24 24" className="size-7 translate-x-0.5 fill-gray-900" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
          </span>
        </button>
      )}
      <p className="mt-2 text-sm leading-snug font-medium text-gray-900 dark:text-white">{video.title}</p>
      {video.beforeAttacks && (
        <p className="mt-1 text-sm leading-snug text-gray-600 dark:text-gray-400">
          Recorded before the 2026 attacks. <Link href="/saudi/guide/is-riyadh-safe" className="underline">See current advice</Link>.
        </p>
      )}
    </div>
  );
}
