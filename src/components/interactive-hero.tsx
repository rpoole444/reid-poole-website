"use client";

import { useRef, useState } from "react";

const valves = [0, 1, 2];

type TrumpetNote = {
  frequency: number;
  valves: number[];
  duration: number;
  attack?: number;
  bend?: number;
  volume?: number;
};

const westEndIntroMotif: TrumpetNote[] = [
  { frequency: 523.25, valves: [], duration: 0.22, bend: 0.96 },
  { frequency: 659.25, valves: [0, 1], duration: 0.18, bend: 0.98 },
  { frequency: 783.99, valves: [], duration: 0.2, volume: 0.18 },
  { frequency: 1046.5, valves: [], duration: 0.34, volume: 0.16 },
  { frequency: 932.33, valves: [0], duration: 0.18, bend: 1.02 },
  { frequency: 783.99, valves: [], duration: 0.18 },
  { frequency: 698.46, valves: [0], duration: 0.2, bend: 0.97 },
  { frequency: 659.25, valves: [0, 1], duration: 0.24 },
  { frequency: 587.33, valves: [0], duration: 0.18 },
  { frequency: 523.25, valves: [], duration: 0.42, bend: 1.04, volume: 0.2 },
];

function getAudioContext() {
  const AudioContextConstructor =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  return AudioContextConstructor ? new AudioContextConstructor() : null;
}

function playTrumpetTone(
  audio: AudioContext,
  note: TrumpetNote,
  startTime: number,
) {
  const duration = note.duration;
  const attack = note.attack || 0.018;
  const releaseStart = Math.max(attack + 0.04, duration * 0.62);
  const gain = audio.createGain();
  const filter = audio.createBiquadFilter();
  const compressor = audio.createDynamicsCompressor();
  const bend = note.bend || 1.015;
  const peakVolume = note.volume || 0.22;

  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1350, startTime);
  filter.frequency.exponentialRampToValueAtTime(2200, startTime + duration);
  filter.Q.setValueAtTime(4.2, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(peakVolume, startTime + attack);
  gain.gain.exponentialRampToValueAtTime(peakVolume * 0.42, startTime + releaseStart);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  [0, 1, 2].forEach((voice) => {
    const oscillator = audio.createOscillator();
    oscillator.type = voice === 0 ? "sawtooth" : voice === 1 ? "triangle" : "square";
    oscillator.frequency.setValueAtTime(
      note.frequency * (voice === 0 ? 1 : voice === 1 ? 2.01 : 0.5),
      startTime,
    );
    oscillator.detune.setValueAtTime(voice === 0 ? -7 : voice === 1 ? 5 : 2, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      note.frequency * (voice === 0 ? bend : voice === 1 ? 2.02 : 0.505),
      startTime + Math.min(0.14, duration * 0.7),
    );
    oscillator.connect(filter);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.03);
  });

  filter.connect(gain);
  gain.connect(compressor);
  compressor.connect(audio.destination);
}

export function InteractiveHero() {
  const sceneRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const [noteIndex, setNoteIndex] = useState(0);

  function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    sceneRef.current?.style.setProperty("--pointer-x", `${x * 11}deg`);
    sceneRef.current?.style.setProperty("--pointer-y", `${y * -11}deg`);
  }

  function playTrumpetNote() {
    const audio = audioRef.current || getAudioContext();
    if (!audio) {
      return;
    }

    audioRef.current = audio;
    void audio.resume();

    const selectedNote = westEndIntroMotif[noteIndex % westEndIntroMotif.length];
    const now = audio.currentTime;

    playTrumpetTone(audio, selectedNote, now);

    setNoteIndex((current) => current + 1);
  }

  const hasPlayed = noteIndex > 0;
  const activeValves = hasPlayed
    ? westEndIntroMotif[(noteIndex - 1) % westEndIntroMotif.length].valves
    : [];

  return (
    <button
      className={`visual-stage${hasPlayed ? " has-played" : ""}`}
      ref={sceneRef}
      type="button"
      onClick={playTrumpetNote}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        sceneRef.current?.style.setProperty("--pointer-x", "0deg");
        sceneRef.current?.style.setProperty("--pointer-y", "0deg");
      }}
      aria-label="Play the next West End Blues inspired trumpet note"
    >
      <span className="orbit orbit-one" aria-hidden="true" />
      <span className="orbit orbit-two" aria-hidden="true" />
      <span className="orbit orbit-three" aria-hidden="true" />
      <svg className="instrument" viewBox="0 0 900 390" role="presentation">
        <defs>
          <linearGradient id="brass-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff5ba" />
            <stop offset="0.18" stopColor="#f4c968" />
            <stop offset="0.45" stopColor="#a85d29" />
            <stop offset="0.72" stopColor="#e3a84d" />
            <stop offset="1" stopColor="#6e3418" />
          </linearGradient>
          <linearGradient id="brass-horizontal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#603017" />
            <stop offset="0.18" stopColor="#c97932" />
            <stop offset="0.48" stopColor="#fff0a7" />
            <stop offset="0.72" stopColor="#d8953f" />
            <stop offset="1" stopColor="#633119" />
          </linearGradient>
          <linearGradient id="bell-flare" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7a3c1b" />
            <stop offset="0.28" stopColor="#dc9440" />
            <stop offset="0.58" stopColor="#fff2a8" />
            <stop offset="0.8" stopColor="#d17e32" />
            <stop offset="1" stopColor="#743519" />
          </linearGradient>
          <radialGradient id="bell-face" cx="41%" cy="44%" r="76%">
            <stop offset="0" stopColor="#170b06" />
            <stop offset="0.35" stopColor="#3a1a0d" />
            <stop offset="0.62" stopColor="#8d461f" />
            <stop offset="0.86" stopColor="#edae4f" />
            <stop offset="1" stopColor="#fff2a8" />
          </radialGradient>
          <radialGradient id="bell-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff2a8" stopOpacity="0.95" />
            <stop offset="0.52" stopColor="#d5ab5f" stopOpacity="0.35" />
            <stop offset="1" stopColor="#d5ab5f" stopOpacity="0" />
          </radialGradient>
          <filter id="brass-shadow" x="-20%" y="-35%" width="155%" height="190%">
            <feDropShadow
              dx="16"
              dy="22"
              stdDeviation="14"
              floodColor="#000"
              floodOpacity="0.48"
            />
          </filter>
          <filter id="brass-glow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="trumpet" filter="url(#brass-shadow)">
          <path
            className="trumpet-tube trumpet-leadpipe"
            d="M96 161 H292 C318 161 330 176 330 198"
          />
          <path
            className="trumpet-tube trumpet-upper-loop"
            d="M288 161 H225 C194 161 178 180 178 208 V238 C178 267 195 285 226 285 H348"
          />
          <path
            className="trumpet-tube trumpet-lower-pipe"
            d="M300 224 H590 C622 224 646 209 669 187"
          />
          <path
            className="trumpet-tube trumpet-bell-tail"
            d="M505 183 C558 184 602 181 643 159"
          />

          <g className="trumpet-valves">
            {valves.map((valve) => {
              const x = 330 + valve * 58;
              const isActive = activeValves.includes(valve);

              return (
                <g
                  className={`trumpet-valve${isActive ? " is-active" : ""}`}
                  key={x}
                >
                  <rect
                    x={x}
                    y="126"
                    width="38"
                    height="126"
                    rx="8"
                    fill="url(#brass-body)"
                    stroke="#f3ce78"
                    strokeWidth="2.5"
                  />
                  <path
                    d={`M${x + 8} 143 H${x + 30}`}
                    stroke="#fff4b8"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                  <rect
                    x={x + 6}
                    y="108"
                    width="26"
                    height="25"
                    rx="5"
                    fill="url(#brass-horizontal)"
                    stroke="#f8d986"
                    strokeWidth="1.5"
                  />
                  <path
                    d={`M${x + 19} 109 V82`}
                    stroke="url(#brass-body)"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <ellipse
                    cx={x + 19}
                    cy="76"
                    rx="22"
                    ry="7.5"
                    fill="url(#brass-horizontal)"
                    stroke="#fff0a7"
                    strokeWidth="1.6"
                  />
                  <rect
                    x={x - 2}
                    y="247"
                    width="42"
                    height="11"
                    rx="5"
                    fill="url(#brass-horizontal)"
                  />
                </g>
              );
            })}
          </g>

          <path
            className="trumpet-tube trumpet-first-slide"
            d="M369 235 V279 C369 297 382 308 400 308 H414 C432 308 445 297 445 279 V235"
          />
          <path
            className="trumpet-tube trumpet-third-slide"
            d="M491 235 V271 C491 289 504 300 523 300 H554 C573 300 586 288 586 269 V226"
          />
          <path
            className="trumpet-brace"
            d="M318 183 H531"
            stroke="#fff1a8"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.62"
          />
          <path
            className="trumpet-brace"
            d="M314 224 H560"
            stroke="#5f2c15"
            strokeWidth="5"
            strokeLinecap="round"
          />

          <rect
            x="307"
            y="178"
            width="16"
            height="51"
            rx="7"
            fill="url(#brass-body)"
          />
          <path
            d="M308 181 C293 154 268 151 254 169"
            fill="none"
            stroke="url(#brass-body)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle
            cx="252"
            cy="169"
            r="9"
            fill="none"
            stroke="#edbd62"
            strokeWidth="4"
          />

          <path
            className="bell-throat"
            d="M574 194 C618 186 654 164 695 126 C722 101 752 83 787 73 L787 317 C750 304 719 283 692 259 C652 224 616 202 574 194 Z"
            fill="url(#bell-flare)"
            stroke="#f6cf79"
            strokeWidth="3.2"
          />
          <ellipse
            className="bell-glow"
            cx="796"
            cy="195"
            rx="78"
            ry="134"
            fill="url(#bell-glow)"
            opacity="0.35"
          />
          <ellipse
            className="bell-rim"
            cx="790"
            cy="195"
            rx="45"
            ry="121"
            fill="url(#bell-face)"
            stroke="#f7d783"
            strokeWidth="7"
          />
          <ellipse
            cx="785"
            cy="195"
            rx="19"
            ry="80"
            fill="#1f0e08"
            opacity="0.9"
          />
          <path
            d="M601 190 C652 174 710 116 768 91"
            fill="none"
            stroke="#fff2ad"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M623 223 C674 242 724 285 768 303"
            fill="none"
            stroke="#673017"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.48"
          />

          <path
            d="M96 161 H70"
            stroke="url(#brass-body)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M70 161 H45"
            stroke="url(#brass-horizontal)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M45 161 H30"
            stroke="#edc36d"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M16 149 H30 V173 H16 C24 166 24 156 16 149 Z"
            fill="url(#brass-horizontal)"
            stroke="#f0cb77"
            strokeWidth="2"
          />

          <path
            d="M297 275 H324"
            stroke="#edbd62"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle
            cx="288"
            cy="275"
            r="8"
            fill="none"
            stroke="#e5ad52"
            strokeWidth="4"
          />
          <path
            d="M543 267 H574"
            stroke="#edbd62"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>

        {hasPlayed && (
          <g
            className="sound-bursts"
            filter="url(#brass-glow)"
            aria-hidden="true"
            key={`bursts-${noteIndex}`}
          >
            <path className="burst burst-one" d="M830 143 C858 124 877 102 890 75" />
            <path className="burst burst-two" d="M846 194 H894" />
            <path className="burst burst-three" d="M830 246 C858 266 877 289 890 317" />
          </g>
        )}
      </svg>
      {hasPlayed && (
        <span key={`effects-${noteIndex}`} aria-hidden="true">
          <span className="sound-wave wave-one" />
          <span className="sound-wave wave-two" />
          <span className="sound-wave wave-three" />
          <span className="spark spark-one" />
          <span className="spark spark-two" />
          <span className="spark spark-three" />
        </span>
      )}
      <span className="hero-hint">Tap the cadenza</span>
    </button>
  );
}
