"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CaptionStudio.module.css";

const words = "We left before sunrise and reached the summit just in time.".split(" ");
const times = [0, 289, 639, 1039, 1774, 1974, 2364, 2474, 2939, 3289, 3439, 4000];
const lengths = [
  { label: "2 words", breaks: [0, 2, 4, 6, 8, 10, 11] },
  { label: "2–3 words", breaks: [0, 2, 4, 6, 8, 11] },
  { label: "4–5 words", breaks: [0, 4, 8, 11] },
];
const presets = ["Active word", "Highlight box", "Classic bold"];
const peaks = [0,0,23,29,27,23,35,33,27,7,13,4,30,24,6,33,36,36,25,18,15,33,31,25,23,39,40,37,31,23,12,20,27,26,23,33,35,29,20,25,10,6,26,23,14,14,35,33,29,29,18,12,28,30,29,14,10,24,27,29,23,23,32,30,29,23,19,15,11,5];

function timestamp(ms: number) {
  return "00:00:0" + (ms / 1000).toFixed(3).replace(".", ",");
}

function Summit() {
  return (
    <svg className={styles.art} viewBox="0 0 600 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="dawn" x2="0" y2="1">
          <stop stopColor="#465990"/><stop offset=".47" stopColor="#ffa990"/><stop offset=".7" stopColor="#ffd69c"/>
        </linearGradient>
        <path id="fir" d="M0 0l-6 18 3-1-7 14 5-2-9 18h28L5 29l5 2-7-14 3 1Z"/>
      </defs>
      <rect width="600" height="270" fill="url(#dawn)"/>
      <circle cx="356" cy="112" r="41" fill="#fff2c0"/>
      <path fill="#b47780" d="M0 80l72 37 53-18 69 38 61-28 31 14 30-5 32 13 81-54 45 31 47-18 79 43v137H0Z"/>
      <path fill="#665776" d="M0 120l89-55 60 49 21-5 48 35 41-15 65 36 75-39 37 14 89-64 75 35v159H0Z"/>
      <path fill="#ffd2b8" d="M51 89l38-24 60 49-38-20-9 3-14-18-17 15 1-8ZM481 108l44-32 29 14-27-5-13 14 3-10Z"/>
      <path fill="#383955" d="M0 113l107 36 47 4 100 39 65-7 100-41 89 8 92-48v166H0Z"/>
      <path fill="#192336" d="M0 157q130 16 212 53t212-11l176-50v121H0Z"/>
      <g fill="#101a29">
        {Array.from({length: 60}, (_, i) => (
          <use key={i} href="#fir" transform={`translate(${i*10} ${144+Math.sin(i/19)*92-(i*37%31)}) scale(${1+(i*7%9)/9})`}/>
        ))}
        <path d="M0 162Q300 330 600 170V270H0Z"/>
      </g>
    </svg>
  );
}

export function CaptionStudio({ detailed = false }: { detailed?: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [length, setLength] = useState(2);
  const [style, setStyle] = useState(0);
  const [error, setError] = useState(false);
  const [transcript, setTranscript] = useState(words);
  useEffect(() => {
    if (!playing) return;
    let frame: number;
    function tick() {
      if (!audio.current || audio.current.paused) return;
      setPosition(Math.round(audio.current.currentTime * 1000));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const { breaks } = lengths[length];
  const active = times.filter(t => t <= Math.min(position, 3999)).length - 1;
  const cues = breaks.slice(0, -1).map((start, i) => ({
    start, end: breaks[i+1], text: transcript.slice(start, breaks[i+1]).join(" "),
  }));
  const cue = cues.find(c => c.start <= active && active < c.end)!;
  const srt = cues.map(({start,end,text}, i) =>
    `${i+1}\r\n${timestamp(times[start])} --> ${timestamp(times[end])}\r\n${text}\r\n`
  ).join("\r\n");

  function seek(ms: number) {
    setPosition(ms);
    if (audio.current) audio.current.currentTime = ms / 1000;
  }

  function toggle() {
    const el = audio.current;
    if (!el) return;
    if (!el.paused) return el.pause();
    if (position >= 4000) seek(0);
    setError(false);
    el.play().catch(() => setError(true));
  }

  return (
    <section className={styles.studio} aria-label="CaptionAlign interactive walkthrough">
      <header><strong><span aria-hidden="true">CC</span> CaptionAlign</strong><small>Sample clip</small></header>
      <div className={styles.frame}>
        <Summit />
        <div className={styles.caption} data-style={style}>
          {transcript.slice(cue.start, cue.end).map((word, index) => (
            <span key={cue.start+index} data-active={active === cue.start+index}>{word}</span>
          ))}
        </div>
      </div>
      <audio ref={audio} src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/summit.wav`} preload="metadata"
        aria-label="Summit narration" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => seek(0)} />
      <div className={styles.transport}>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause narration" : "Play narration"}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M4 1L15 8 4 15Z"}/>
          </svg>
        </button>
        <div className={styles.wave}>
          {peaks.map((peak,i) => <i key={i} style={{height: Math.max(3,peak)}} data-played={i*4000/peaks.length < position}/>)}
          <input type="range" min="0" max="4000" step="1" value={position} aria-label="Scrub narration"
            aria-valuetext={`${(position/1000).toFixed(2)} seconds`} onChange={e => seek(Number(e.target.value))}/>
        </div>
        <small>{(position/1000).toFixed(1)} / 4.0s</small>
      </div>
      {error && <p role="status">Audio unavailable. Drag the timeline to preview captions.</p>}
      <div className={styles.controls}>
        <div role="group" aria-label="Caption length">
          {lengths.map((item,i) => <button key={item.label} type="button" aria-pressed={i===length} onClick={() => setLength(i)}>{item.label}</button>)}
        </div>
        <div role="group" aria-label="Caption style">
          {presets.map((item,i) => <button key={item} type="button" aria-pressed={i===style} onClick={() => setStyle(i)}>{item}</button>)}
        </div>
      </div>
      {detailed && <div className={styles.editor}>
        <p>Edit a word</p>
        {transcript.map((word,i) => <input key={i} aria-label={`Word ${i+1}`} value={word} size={Math.max(3,word.length)}
          maxLength={16} onFocus={() => { audio.current?.pause(); seek(times[i]); }}
          onChange={e => setTranscript(transcript.map((w,j) => j===i ? e.target.value.replace(/\s/g,"") : w))}
          onBlur={() => { if (!word) setTranscript(transcript.map((w,j) => j===i ? words[i] : w)); }}/>)}
      </div>}
      <footer>
        <small>{cues.length} captions</small>
        <a download="summit.srt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(srt)}`}>Download SRT ↓</a>
      </footer>
    </section>
  );
}
