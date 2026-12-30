import Image from "next/image";
import Script from "next/script";
import { createElement } from "react";
import { VSL } from "@/lib/config";

/** The VSL frame. Source, poster and shape are set in lib/config.ts. */
export function VslPlayer() {
  const style = { aspectRatio: String(VSL.aspect), maxWidth: VSL.aspect < 1 ? 360 : undefined };

  if (VSL.wistiaId) {
    // Wistia's own blurred preview holds the frame until the player is ready.
    const swatch = `center / cover no-repeat url("https://fast.wistia.com/embed/medias/${VSL.wistiaId}/swatch")`;
    return (
      <div className="vsl" style={{ ...style, background: swatch }}>
        {createElement("wistia-player", { "media-id": VSL.wistiaId, aspect: String(VSL.aspect) })}
        <Script src="https://fast.wistia.com/player.js" strategy="afterInteractive" />
        <Script src={`https://fast.wistia.com/embed/${VSL.wistiaId}.js`} type="module" strategy="afterInteractive" />
      </div>
    );
  }
  if (VSL.src) {
    return (
      <div className="vsl" style={style}>
        <video src={VSL.src} poster={VSL.poster} controls playsInline preload="metadata" />
      </div>
    );
  }
  return (
    <div className="vsl vsl--empty" style={style}>
      <Image src={VSL.poster} alt="أحمد بهاء الدين أثناء التدريب في قاعة سوليدوس" fill priority sizes="(max-width: 800px) 100vw, 760px" />
      <span className="vsl-note">مكان فيديو الكورس</span>
    </div>
  );
}
