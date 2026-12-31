/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useRef, useState } from "react";

export function Video({ story, tall }) {
  const [playing, setPlaying] = useState(false);
  const boxRef = useRef(null);
  useEffect(() => {
    if (!playing || !boxRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!(entry.isIntersecting || document.fullscreenElement)) {
        setPlaying(false);
      }
    });
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, [playing]);
  const source = story.youtube || story.video;
  const label = story.approved ? `${story.name}, ${story.company}` : "Your client video goes here";
  return (
    <div ref={boxRef} className={`video ${tall ? "tall" : ""}`}>
      {playing && story.youtube && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(story.youtube)}?autoplay=1`}
          title={label}
          allow="autoplay; encrypted-media; fullscreen"
        />
      )}
      {playing && !story.youtube && story.video && <video src={story.video} controls autoPlay playsInline />}
      {!(playing && source) && (
        <>
          {story.poster && <img src={story.poster} alt="" loading="lazy" />}
          <button
            type="button"
            className="play"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${label}`}
          >
            <svg width="28" height="32" viewBox="0 0 30 34" fill="#fff" aria-hidden="true">
              <path d="M3 1l26 16L3 33z" />
            </svg>
          </button>
          {!story.poster && <span className="tag">{label}</span>}
        </>
      )}
    </div>
  );
}
