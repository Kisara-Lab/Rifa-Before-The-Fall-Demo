import { useEffect, useRef, useState } from "react";
import type { StemLyricCue, StoryLine, StoryNode } from "../engine/types";

export interface StemAudioPlayerProps {
  node: StoryNode | undefined;
  line: StoryLine | undefined;
  volume: number;
  paused?: boolean;
  resolveSrc: (src: string) => string;
}

export function resolveStemLyricIndex(
  lyrics: readonly StemLyricCue[] | undefined,
  time: number,
): number {
  if (!lyrics?.length || !Number.isFinite(time)) return -1;
  let found = -1;
  for (let i = 0; i < lyrics.length; i++) {
    if (time >= lyrics[i].at) found = i;
  }
  return found;
}

export function resolveStemLyric(
  lyrics: readonly StemLyricCue[] | undefined,
  time: number,
): StemLyricCue | null {
  const idx = resolveStemLyricIndex(lyrics, time);
  if (idx < 0 || !lyrics) return null;
  const cue = lyrics[idx];
  return cue.en.trim().length > 0 || (cue.zh ?? "").trim().length > 0
    ? cue
    : null;
}

const ALTITUDE_MAP: Record<string, { elev: string; tag: string; alert?: boolean }> = {
  "gh-1": { elev: "3,000M → 5,000M", tag: "EMERGENCY ASCENT", alert: true },
  "gh-2": { elev: "7,200M", tag: "ALARM OVERRIDDEN" },
  "gh-3": { elev: "8,800M", tag: "CLOUDBREAK" },
  "gh-4": { elev: "9,600M", tag: "GLASS HORIZON" },
  "gh-5": { elev: "9,850M", tag: "GLASS HORIZON" },
  "gh-6": { elev: "FLOOR: APEX CORE · 10,000M", tag: "ARRIVAL" },
};

export function StemAudioPlayer({
  node,
  line,
  volume,
  paused = false,
  resolveSrc,
}: StemAudioPlayerProps) {
  const stem = node?.stemAudio;
  const ctxRef = useRef<AudioContext | null>(null);
  const instGainRef = useRef<GainNode | null>(null);
  const vocalGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cueIndex, setCueIndex] = useState(-1);
  const [clockLabel, setClockLabel] = useState("");
  const playbackRef = useRef<{
    startAt: number;
    offset: number;
    duration: number;
    ready: boolean;
    failed: boolean;
    fallbackElapsed: number;
  }>({
    startAt: 0,
    offset: stem?.startOffset ?? 0,
    duration: 168.36,
    ready: false,
    failed: false,
    fallbackElapsed: 0,
  });

  const vocalTargetRef = useRef<number>(line?.stemVocalGain ?? 0);
  const volumeRef = useRef<number>(volume);
  const resolveSrcRef = useRef(resolveSrc);
  const vocalActive = (line?.stemVocalGain ?? 0) > 0;
  const vocalActiveRef = useRef<boolean>(vocalActive);

  vocalTargetRef.current = line?.stemVocalGain ?? 0;
  volumeRef.current = volume;
  resolveSrcRef.current = resolveSrc;
  vocalActiveRef.current = vocalActive;

  // Start / stop dual-stem sample-accurate Web Audio playback
  useEffect(() => {
    if (!stem) return;
    let cancelled = false;
    let instSrc: AudioBufferSourceNode | null = null;
    let vocalSrc: AudioBufferSourceNode | null = null;

    playbackRef.current = {
      startAt: 0,
      offset: stem.startOffset ?? 0,
      duration: 168.36,
      ready: false,
      failed: false,
      fallbackElapsed: 0,
    };
    setCueIndex(-1);
    setClockLabel("");

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      playbackRef.current.failed = true;
      return;
    }

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    const instGain = ctx.createGain();
    const vocalGain = ctx.createGain();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;

    instGain.gain.value = 0;
    vocalGain.gain.value = vocalTargetRef.current * volumeRef.current;

    instGain.connect(analyser);
    vocalGain.connect(analyser);
    analyser.connect(ctx.destination);

    instGainRef.current = instGain;
    vocalGainRef.current = vocalGain;
    analyserRef.current = analyser;

    (async () => {
      try {
        const resolve = resolveSrcRef.current;
        const [instResp, vocalResp] = await Promise.all([
          fetch(resolve(stem.inst)),
          fetch(resolve(stem.vocal)),
        ]);
        const [instBuf, vocalBuf] = await Promise.all([
          instResp.arrayBuffer().then((b) => ctx.decodeAudioData(b)),
          vocalResp.arrayBuffer().then((b) => ctx.decodeAudioData(b)),
        ]);
        if (cancelled) return;
        if (ctx.state === "suspended") {
          await ctx.resume().catch(() => {});
        }
        const offset = Math.max(
          0,
          Math.min(
            stem.startOffset ?? 0,
            Math.max(0, instBuf.duration - 0.1),
          ),
        );
        instSrc = ctx.createBufferSource();
        vocalSrc = ctx.createBufferSource();
        instSrc.buffer = instBuf;
        vocalSrc.buffer = vocalBuf;
        instSrc.loop = true;
        vocalSrc.loop = true;
        instSrc.loopStart = offset;
        vocalSrc.loopStart = offset;
        instSrc.loopEnd = instBuf.duration;
        vocalSrc.loopEnd = vocalBuf.duration;
        instSrc.connect(instGain);
        vocalSrc.connect(vocalGain);

        const startAt = ctx.currentTime + 0.04;
        instGain.gain.setValueAtTime(0, startAt);
        instGain.gain.linearRampToValueAtTime(
          volumeRef.current,
          startAt + 0.15,
        );
        vocalGain.gain.setValueAtTime(
          vocalTargetRef.current * volumeRef.current,
          startAt,
        );
        instSrc.start(startAt, offset);
        vocalSrc.start(startAt, offset);
        playbackRef.current = {
          startAt,
          offset,
          duration: instBuf.duration,
          ready: true,
          failed: false,
          fallbackElapsed: 0,
        };
      } catch {
        // Fallback wall clock drives LRC display cleanly if headless/offline decoding fails
        playbackRef.current.failed = true;
      }
    })();

    return () => {
      cancelled = true;
      try {
        instSrc?.stop();
      } catch {}
      try {
        vocalSrc?.stop();
      } catch {}
      instGainRef.current = null;
      vocalGainRef.current = null;
      analyserRef.current = null;
      ctxRef.current = null;
      void ctx.close().catch(() => {});
    };
  }, [stem?.inst, stem?.vocal, stem?.startOffset]);

  // Sample-locked real-time LRC sync loop
  useEffect(() => {
    const cues = stem?.lyrics;
    if (!cues?.length || paused) return;
    let lastIdx = -99;
    let lastSec = -99;
    let lastNow = performance.now();
    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.25, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;
      const st = playbackRef.current;
      let trackTime = st.offset;
      if (st.ready && ctxRef.current) {
        const loopSpan = Math.max(0.1, st.duration - st.offset);
        const raw = Math.max(0, ctxRef.current.currentTime - st.startAt);
        trackTime = st.offset + (raw % loopSpan);
      } else if (st.failed) {
        const loopSpan = Math.max(0.1, st.duration - st.offset);
        st.fallbackElapsed += dt;
        trackTime = st.offset + (st.fallbackElapsed % loopSpan);
      }
      const nextIdx = resolveStemLyricIndex(cues, trackTime);
      const sec = Math.floor(trackTime);
      if (nextIdx !== lastIdx) {
        lastIdx = nextIdx;
        setCueIndex(nextIdx);
      }
      if (sec !== lastSec) {
        lastSec = sec;
        setClockLabel(
          `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`,
        );
      }
    };
    tick();
    const id = setInterval(tick, 33);
    return () => clearInterval(id);
  }, [stem?.lyrics, paused, stem?.inst, stem?.vocal]);

  // Pause / resume AudioContext cleanly when modal/splash overlays open
  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    if (paused) {
      if (ctx.state === "running") {
        void ctx.suspend().catch(() => {});
      }
    } else if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }
  }, [paused, stem?.inst, stem?.vocal]);

  // Smoothly ramp vocal stem & master volume on line change
  useEffect(() => {
    const ctx = ctxRef.current;
    const instGain = instGainRef.current;
    const vocalGain = vocalGainRef.current;
    if (!ctx || !instGain || !vocalGain || !stem) return;

    const now = ctx.currentTime;
    const fade = stem.fadeSeconds ?? 1.0;
    instGain.gain.cancelScheduledValues(now);
    instGain.gain.setValueAtTime(instGain.gain.value, now);
    instGain.gain.linearRampToValueAtTime(volume, now + 0.2);

    const targetVocal = (line?.stemVocalGain ?? 0) * volume;
    vocalGain.gain.cancelScheduledValues(now);
    vocalGain.gain.setValueAtTime(vocalGain.gain.value, now);
    vocalGain.gain.linearRampToValueAtTime(targetVocal, now + fade);
  }, [line?.id, line?.stemVocalGain, volume, stem]);

  // 60fps spectrum + atmospheric speed-lines / luminescent particles canvas
  useEffect(() => {
    if (!stem && !line?.lyrics) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const streaks = Array.from({ length: 24 }, (_, i) => ({
      x: (i / 24) * 1 + Math.random() * 0.04,
      y: Math.random(),
      len: 36 + Math.random() * 64,
      speed: 0.7 + Math.random() * 0.9,
    }));

    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.4 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.03,
      vy: -0.04 - Math.random() * 0.06,
      hue: Math.random(),
    }));

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    let freqData: Uint8Array<ArrayBuffer> | null = null;

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!paused) elapsed += dt;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cw = canvas.clientWidth || 1280;
      const ch = canvas.clientHeight || 540;
      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const isVocal = vocalActiveRef.current;

      if (!isVocal) {
        // Subtle upward wind speed-streaks & crimson alert edge vignette
        const pulse = 0.25 + 0.2 * Math.sin(elapsed * 5.2);
        const edgeGrad = ctx.createRadialGradient(
          cw * 0.5,
          ch * 0.5,
          Math.min(cw, ch) * 0.3,
          cw * 0.5,
          ch * 0.5,
          Math.max(cw, ch) * 0.72,
        );
        edgeGrad.addColorStop(0, "rgba(244, 63, 94, 0)");
        edgeGrad.addColorStop(1, `rgba(225, 29, 72, ${(0.22 * pulse).toFixed(3)})`);
        ctx.fillStyle = edgeGrad;
        ctx.fillRect(0, 0, cw, ch);

        if (!reducedMotion) {
          ctx.strokeStyle = "rgba(186, 230, 253, 0.22)";
          ctx.lineWidth = 1.2;
          for (const s of streaks) {
            if (!paused) {
              s.y = (s.y + s.speed * dt) % 1.15;
            }
            const px = s.x * cw;
            const py = s.y * ch;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px, py - s.len);
            ctx.stroke();
          }
        }
      } else {
        // Floating luminescent data particles
        if (!reducedMotion) {
          for (const m of motes) {
            if (!paused) {
              m.x = (m.x + m.vx * dt + 1) % 1;
              m.y = (m.y + m.vy * dt + 1) % 1;
            }
            const px = m.x * cw;
            const py = m.y * ch;
            ctx.fillStyle =
              m.hue < 0.4
                ? "rgba(46, 242, 255, 0.55)"
                : m.hue < 0.75
                  ? "rgba(196, 181, 253, 0.52)"
                  : "rgba(253, 224, 71, 0.48)";
            ctx.beginPath();
            ctx.arc(px, py, m.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Audio-reactive spectrum bars along lower upper-stage band
        const analyser = analyserRef.current;
        const barCount = 44;
        if (analyser) {
          if (!freqData || freqData.length !== analyser.frequencyBinCount) {
            freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
          }
          analyser.getByteFrequencyData(freqData);
        }
        const totalW = Math.min(cw * 0.78, 860);
        const startX = (cw - totalW) * 0.5;
        const step = totalW / barCount;
        const baseY = Math.max(120, ch - 185);
        for (let i = 0; i < barCount; i++) {
          const bin = freqData ? freqData[Math.min(freqData.length - 1, i)] / 255 : 0;
          const fallbackWave =
            0.18 + 0.16 * Math.sin(elapsed * 3.8 + i * 0.35) + 0.08 * Math.cos(elapsed * 2.1 - i * 0.2);
          const amp = bin > 0.02 ? bin : reducedMotion ? 0.15 : fallbackWave;
          const barH = Math.max(4, amp * 54);
          const grad = ctx.createLinearGradient(0, baseY - barH, 0, baseY);
          grad.addColorStop(0, "rgba(46, 242, 255, 0.68)");
          grad.addColorStop(0.55, "rgba(167, 139, 250, 0.45)");
          grad.addColorStop(1, "rgba(251, 191, 36, 0.2)");
          ctx.fillStyle = grad;
          ctx.fillRect(startX + i * step + 2, baseY - barH, Math.max(3, step - 5), barH);
        }
      }

      if (!reducedMotion) {
        raf = requestAnimationFrame(render);
      }
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [stem, line?.lyrics, paused]);

  if (!stem && !line?.lyrics) return null;

  const altInfo = (line?.id && ALTITUDE_MAP[line.id]) || {
    elev: vocalActive ? "9,600M" : "4,200M",
    tag: vocalActive ? "GLASS HORIZON" : "ASCENDING",
  };
  const cues = stem?.lyrics;
  const activeCue =
    cues?.length && vocalActive && cueIndex >= 0 ? cues[cueIndex] : undefined;
  const hasCueText =
    !!activeCue &&
    (activeCue.en.trim().length > 0 || (activeCue.zh ?? "").trim().length > 0);
  const enLyric = cues?.length
    ? (activeCue?.en ?? "")
    : (line?.lyrics?.split("\n")[0] ?? "");
  const zhLyric = cues?.length
    ? (activeCue?.zh ?? "")
    : (line?.lyrics?.split("\n").slice(1).join(" ") ?? "");
  const showLyrics = cues?.length
    ? vocalActive && hasCueText
    : Boolean(line?.lyrics);
  const cueKey = cues?.length ? (activeCue?.at ?? cueIndex) : line?.id;

  return (
    <div
      className={`stem-stage-layer ${vocalActive ? "is-vocal-active" : ""}`}
      aria-hidden={!showLyrics}
    >
      <canvas ref={canvasRef} className="stem-fx-canvas" />
      {vocalActive && <div className="stem-glass-shimmer" />}
      <div
        className={`stem-altitude-hud ${altInfo.alert ? "is-alert" : vocalActive ? "is-vocal" : ""}`}
        aria-label="电梯海拔指示"
      >
        <span className="stem-alt-dot" />
        <strong>{altInfo.elev}</strong>
        <small>{altInfo.tag}</small>
      </div>
      {showLyrics && (
        <aside className="stem-lyrics-overlay" aria-label="同步歌词">
          <span className="stem-lyrics-tag">
            ♪ GLASS HORIZON · {cues?.length ? clockLabel || "SYNC" : "VOCAL SYNC"}
          </span>
          <div key={String(cueKey)} className="stem-lyric-body">
            <p className="stem-lyric-en">{enLyric}</p>
            {zhLyric && <p className="stem-lyric-zh">{zhLyric}</p>}
          </div>
        </aside>
      )}
    </div>
  );
}
