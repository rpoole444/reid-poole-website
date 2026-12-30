"use client";
import { useState } from "react";

export function LazyPlayer({ src, title, video = false }: { src: string; title: string; video?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return loaded ? <iframe src={src} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow={video ? "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" : undefined} allowFullScreen={video} /> :
    <button className="player-launch" type="button" onClick={() => setLoaded(true)} aria-label={`Load ${title}`}><span aria-hidden="true">▶</span><strong>{title}</strong><small>{video ? "Load video" : "Load audio player"}</small></button>;
}
