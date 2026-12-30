"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/**
 * Takes the place of Remote IQ's client messages: Solidus has no published reviews for this
 * course, so the proof is the trainer himself, in two real clips from the Solidus classroom.
 */
const CLIPS = [
  { id: "class-1", title: "ادّي عشان تاخد", length: "1:33" },
  { id: "class-2", title: "بتحاول كتير ولسه مش بتوصل؟", length: "2:00" },
];

function Clip({ id, title, length }: (typeof CLIPS)[number]) {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <figure className="clip">
      <div className="clip-frame">
        {on ? (
          <video
            ref={ref} src={`/media/${id}.mp4`} poster={`/media/${id}.jpg`} controls autoPlay playsInline
            onPlay={() => document.querySelectorAll("video").forEach((v) => v !== ref.current && v.pause())}
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`شغّل الفيديو: ${title}`}>
            <Image src={`/media/${id}.jpg`} alt="" fill sizes="(max-width: 700px) 50vw, 320px" />
            <span className="play">
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption>
        {title} <span>{length}</span>
      </figcaption>
    </figure>
  );
}

export function Classroom() {
  return (
    <section className="classroom">
      <h2>اتفرج على شرحه قبل ما تقرر</h2>
      <p className="lead">فيديوهين من تدريب الأستاذ أحمد بهاء الدين في قاعة سوليدوس.</p>
      <div className="clips">
        {CLIPS.map((c) => (
          <Clip key={c.id} {...c} />
        ))}
      </div>
    </section>
  );
}
