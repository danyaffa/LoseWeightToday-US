"use client";

import { useState } from "react";

// Click-to-play YouTube embed: no YouTube iframe or cookies load until the visitor asks for the video.
export default function VideoEmbed({ id, title }) {
  const [play, setPlay] = useState(false);

  if (play) {
    return (
      <div className="video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <button type="button" className="video video-poster" onClick={() => setPlay(true)} aria-label={`Play video: ${title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`} alt="" loading="lazy" width="480" height="360" />
      <span className="play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
      </span>
      <span className="video-label">{title}</span>
    </button>
  );
}
