import { useEffect, useMemo, useRef, useState } from "react";
import { CharacterStage } from "./character";
import { formatStoryText } from "./interpolation";
import { resolveAsset } from "./media";
import { t } from "./i18n";
import type {
  InsertDialogueCue,
  InsertPerformance,
  InsertStageCue,
  InsertVocalCue,
  StemLyricCue,
  StoryLine,
  StoryNode,
  StoryProject,
  Variables,
} from "./types";

export interface ResolvedInsertStage {
  cue: InsertStageCue;
  index: number;
  relAltitude?: number;
  absAltitude?: number;
  doorProgress: number;
  burstAlpha: number;
}

export function resolveInsertStage(
  stageCues: InsertStageCue[],
  trackTime: number,
  totalDuration: number,
): ResolvedInsertStage | undefined {
  if (!stageCues.length) return undefined;
  const sorted = [...stageCues].sort((a, b) => a.at - b.at);
  let index = 0;
  for (let i = 0; i < sorted.length; i++) {
    if (trackTime >= sorted[i].at) index = i;
    else break;
  }
  const cue = sorted[index];
  const nextCue = sorted[index + 1];
  const spanEnd = nextCue ? nextCue.at : Math.max(cue.at, totalDuration);
  const span = Math.max(0, spanEnd - cue.at);
  const progress =
    span > 0 ? Math.max(0, Math.min(1, (trackTime - cue.at) / span)) : 0;

  let relAltitude: number | undefined;
  if (cue.altitudeStart !== undefined && cue.altitudeEnd !== undefined) {
    relAltitude = Math.round(
      cue.altitudeStart + (cue.altitudeEnd - cue.altitudeStart) * progress,
    );
  } else if (cue.altitudeStart !== undefined) {
    relAltitude = Math.round(cue.altitudeStart);
  }
  const absAltitude =
    relAltitude !== undefined && cue.baseAltitude !== undefined
      ? cue.baseAltitude + relAltitude
      : undefined;

  const doorProgress =
    cue.transition === "doors"
      ? 0.14 + 0.86 * Math.max(0, Math.min(1, (trackTime - cue.at) / 2.2))
      : 0;
  const burstAlpha =
    cue.transition === "cloudbreak" && trackTime >= cue.at
      ? Math.max(0, 1 - (trackTime - cue.at) / 2.2)
      : 0;

  return {
    cue,
    index,
    relAltitude,
    absAltitude,
    doorProgress,
    burstAlpha,
  };
}

export interface ResolvedInsertMix {
  vocalGain: number;
  instGain: number;
  lowpassHz: number;
  highlight: boolean;
  showLyrics: boolean;
}

const clampGain = (v: number) => Math.max(0, Math.min(1, v));
const clampFreq = (f: number) => Math.max(20, Math.min(24000, f));

export function resolveInsertMix(
  vocalCues: InsertVocalCue[] | undefined,
  trackTime: number,
): ResolvedInsertMix {
  let vocalGain = 0;
  let instGain = 1;
  let lowpassHz = 20000;
  let highlight = false;
  let showLyrics = false;

  if (!vocalCues?.length) {
    return { vocalGain, instGain, lowpassHz, highlight, showLyrics };
  }

  const sorted = [...vocalCues].sort((a, b) => a.at - b.at);
  for (const cue of sorted) {
    if (trackTime < cue.at) break;
    const targetVocal = clampGain(cue.gain);
    const targetInst = clampGain(cue.instGain ?? instGain);
    const targetLowpass = clampFreq(cue.lowpassHz ?? lowpassHz);
    const targetHighlight =
      cue.highlight !== undefined ? cue.highlight : targetVocal >= 0.75;
    const fade = cue.fadeSeconds ?? 0;

    if (fade > 0 && trackTime < cue.at + fade) {
      const frac = Math.max(0, Math.min(1, (trackTime - cue.at) / fade));
      const interpVocal = vocalGain + (targetVocal - vocalGain) * frac;
      const interpInst = instGain + (targetInst - instGain) * frac;
      const safePrevFreq = Math.max(20, lowpassHz);
      const safeTargetFreq = Math.max(20, targetLowpass);
      const interpFreq =
        safeTargetFreq === safePrevFreq
          ? safePrevFreq
          : safePrevFreq * Math.pow(safeTargetFreq / safePrevFreq, frac);
      const targetShowLyrics =
        cue.showLyrics !== undefined
          ? cue.showLyrics
          : targetVocal > 0.04 || vocalGain > 0.04;
      return {
        vocalGain: clampGain(interpVocal),
        instGain: clampGain(interpInst),
        lowpassHz: clampFreq(interpFreq),
        highlight: targetHighlight,
        showLyrics: targetShowLyrics,
      };
    }

    vocalGain = targetVocal;
    instGain = targetInst;
    lowpassHz = targetLowpass;
    highlight = targetHighlight;
    showLyrics =
      cue.showLyrics !== undefined ? cue.showLyrics : targetVocal > 0.04;
  }

  return { vocalGain, instGain, lowpassHz, highlight, showLyrics };
}

export function resolveInsertVocalGain(
  vocalCues: InsertVocalCue[] | undefined,
  trackTime: number,
): number {
  return resolveInsertMix(vocalCues, trackTime).vocalGain;
}

export function resolveInsertDialogue(
  dialogueCues: InsertDialogueCue[],
  trackTime: number,
): InsertDialogueCue | undefined {
  let matched: InsertDialogueCue | undefined;
  for (const cue of dialogueCues) {
    if (trackTime >= cue.at && trackTime < cue.until) {
      if (!matched || cue.at >= matched.at) matched = cue;
    }
  }
  return matched;
}

export function resolveInsertLyric(
  lyrics: StemLyricCue[] | undefined,
  trackTime: number,
): { cue: StemLyricCue; index: number } | undefined {
  if (!lyrics?.length) return undefined;
  let idx = -1;
  for (let i = 0; i < lyrics.length; i++) {
    if (trackTime >= lyrics[i].at) idx = i;
    else break;
  }
  if (idx < 0 || !lyrics[idx].en.trim()) return undefined;
  return { cue: lyrics[idx], index: idx };
}

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function InsertPerformanceHost({
  project,
  node,
  performance,
  variables,
  volume,
  muted,
  externalPaused,
  onPlaySe,
  onComplete,
  locale = "zh-CN",
}: {
  project: StoryProject;
  node: StoryNode;
  performance: InsertPerformance;
  variables: Variables;
  volume: number;
  muted: boolean;
  externalPaused: boolean;
  onPlaySe?: (trackId: string) => void;
  onComplete: () => void;
  locale?: string;
}) {
  const startOffset = performance.audio.startOffset ?? 0;
  const totalDuration = Math.max(startOffset + 1, performance.audio.duration);

  const [trackTime, setTrackTime] = useState(startOffset);
  const [userPaused, setUserPaused] = useState(false);
  const [buffersReady, setBuffersReady] = useState(false);

  const paused = userPaused || externalPaused;
  const trackTimeRef = useRef(startOffset);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const masterVol = muted ? 0 : Math.max(0, Math.min(1, volume));
  const masterVolRef = useRef(masterVol);
  masterVolRef.current = masterVol;

  const projectRef = useRef(project);
  projectRef.current = project;
  const performanceRef = useRef(performance);
  performanceRef.current = performance;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onPlaySeRef = useRef(onPlaySe);
  onPlaySeRef.current = onPlaySe;

  const completedRef = useRef(false);
  const firedSeRef = useRef(new Set<number>());

  const audioRef = useRef<{
    ctx: AudioContext | null;
    instBuffer: AudioBuffer | null;
    vocalBuffer: AudioBuffer | null;
    instSource: AudioBufferSourceNode | null;
    vocalSource: AudioBufferSourceNode | null;
    instGain: GainNode | null;
    vocalGain: GainNode | null;
    vocalFilter: BiquadFilterNode | null;
    masterGain: GainNode | null;
    analyser: AnalyserNode | null;
    ctxStart: number;
    trackStart: number;
    playing: boolean;
  }>({
    ctx: null,
    instBuffer: null,
    vocalBuffer: null,
    instSource: null,
    vocalSource: null,
    instGain: null,
    vocalGain: null,
    vocalFilter: null,
    masterGain: null,
    analyser: null,
    ctxStart: 0,
    trackStart: startOffset,
    playing: false,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stopSources = () => {
    const a = audioRef.current;
    try {
      a.instSource?.stop();
    } catch {
      /* ignore already stopped */
    }
    try {
      a.vocalSource?.stop();
    } catch {
      /* ignore already stopped */
    }
    a.instSource?.disconnect();
    a.vocalSource?.disconnect();
    a.instSource = null;
    a.vocalSource = null;
    a.playing = false;
  };

  const syncAudioAt = (offsetSec: number, shouldPlay: boolean) => {
    const a = audioRef.current;
    stopSources();
    if (
      !shouldPlay ||
      !a.ctx ||
      !a.instBuffer ||
      !a.vocalBuffer ||
      !a.instGain ||
      !a.vocalGain
    ) {
      return;
    }
    if (a.ctx.state === "suspended") {
      void a.ctx.resume().catch(() => {});
    }
    const inst = a.ctx.createBufferSource();
    const vocal = a.ctx.createBufferSource();
    inst.buffer = a.instBuffer;
    vocal.buffer = a.vocalBuffer;
    inst.connect(a.instGain);
    vocal.connect(a.vocalFilter ?? a.vocalGain);

    const safeOffset = Math.max(
      0,
      Math.min(
        offsetSec,
        Math.min(a.instBuffer.duration, a.vocalBuffer.duration) - 0.05,
      ),
    );
    const when = a.ctx.currentTime + 0.025;
    const mix = resolveInsertMix(performanceRef.current.vocalCues, safeOffset);
    a.vocalGain.gain.setValueAtTime(mix.vocalGain, a.ctx.currentTime);
    a.instGain.gain.setValueAtTime(mix.instGain, a.ctx.currentTime);
    if (a.vocalFilter) {
      a.vocalFilter.frequency.setValueAtTime(mix.lowpassHz, a.ctx.currentTime);
    }
    if (a.masterGain) {
      a.masterGain.gain.setValueAtTime(masterVolRef.current, a.ctx.currentTime);
    }

    inst.start(when, safeOffset);
    vocal.start(when, safeOffset);
    a.instSource = inst;
    a.vocalSource = vocal;
    a.ctxStart = when;
    a.trackStart = offsetSec;
    a.playing = true;
  };

  // Decode both audio stems when performance ID or audio tracks change
  useEffect(() => {
    let cancelled = false;
    completedRef.current = false;
    firedSeRef.current.clear();
    const initOffset = performance.audio.startOffset ?? 0;
    trackTimeRef.current = initOffset;
    setTrackTime(initOffset);
    setBuffersReady(false);

    const AudioCtx =
      typeof window !== "undefined"
        ? window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext
        : undefined;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    const instGain = ctx.createGain();
    const vocalGain = ctx.createGain();
    const vocalFilter = ctx.createBiquadFilter();
    vocalFilter.type = "lowpass";
    vocalFilter.Q.value = 0.707;
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 64;

    const initMix = resolveInsertMix(performance.vocalCues, initOffset);
    masterGain.gain.value = masterVolRef.current;
    instGain.gain.value = initMix.instGain;
    vocalGain.gain.value = initMix.vocalGain;
    vocalFilter.frequency.value = initMix.lowpassHz;

    instGain.connect(masterGain);
    vocalFilter.connect(vocalGain);
    vocalGain.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    audioRef.current = {
      ctx,
      instBuffer: null,
      vocalBuffer: null,
      instSource: null,
      vocalSource: null,
      instGain,
      vocalGain,
      vocalFilter,
      masterGain,
      analyser,
      ctxStart: 0,
      trackStart: initOffset,
      playing: false,
    };

    const instSrc = resolveAsset(projectRef.current, performance.audio.inst);
    const vocalSrc = resolveAsset(projectRef.current, performance.audio.vocal);

    Promise.all([
      fetch(instSrc).then((r) => {
        if (!r.ok) throw new Error("inst load failed");
        return r.arrayBuffer();
      }),
      fetch(vocalSrc).then((r) => {
        if (!r.ok) throw new Error("vocal load failed");
        return r.arrayBuffer();
      }),
    ])
      .then(([instArr, vocalArr]) =>
        Promise.all([
          ctx.decodeAudioData(instArr),
          ctx.decodeAudioData(vocalArr),
        ]),
      )
      .then(([instBuf, vocalBuf]) => {
        if (cancelled) return;
        audioRef.current.instBuffer = instBuf;
        audioRef.current.vocalBuffer = vocalBuf;
        setBuffersReady(true);
        if (!pausedRef.current && ctx.state === "running") {
          syncAudioAt(trackTimeRef.current, true);
        }
      })
      .catch(() => {
        /* fallback visual-only clock keeps scene playable even if audio decode fails */
      });

    const unlockOnGesture = () => {
      const a = audioRef.current;
      if (!a.ctx || cancelled) return;
      if (a.ctx.state === "suspended") {
        void a.ctx
          .resume()
          .then(() => {
            if (
              !cancelled &&
              !pausedRef.current &&
              !a.playing &&
              a.instBuffer &&
              a.vocalBuffer
            ) {
              syncAudioAt(trackTimeRef.current, true);
            }
          })
          .catch(() => {});
      }
    };
    window.addEventListener("pointerdown", unlockOnGesture, { passive: true });
    window.addEventListener("keydown", unlockOnGesture, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
      stopSources();
      void ctx.close().catch(() => {});
      audioRef.current.ctx = null;
    };
  }, [performance.id, performance.audio.inst, performance.audio.vocal]);

  // React to pause/resume transitions
  useEffect(() => {
    const a = audioRef.current;
    if (!a.ctx || !buffersReady) return;
    if (paused) {
      stopSources();
    } else if (a.ctx.state === "running") {
      syncAudioAt(trackTimeRef.current, true);
    }
  }, [paused, buffersReady]);

  // Master volume updates
  useEffect(() => {
    const a = audioRef.current;
    if (!a.ctx || !a.masterGain) return;
    a.masterGain.gain.setTargetAtTime(masterVol, a.ctx.currentTime, 0.04);
  }, [masterVol]);

  // Master RAF timeline clock + canvas animation loop
  useEffect(() => {
    let raf = 0;
    let lastNow = performanceNow();
    const bins = new Uint8Array(32);

    function performanceNow() {
      return typeof window !== "undefined" && window.performance
        ? window.performance.now()
        : Date.now();
    }

    const tick = () => {
      const now = performanceNow();
      const dt = Math.max(0, Math.min(0.1, (now - lastNow) / 1000));
      lastNow = now;

      const perf = performanceRef.current;
      const a = audioRef.current;
      const prevTime = trackTimeRef.current;
      let nextTime = prevTime;

      if (!pausedRef.current) {
        if (a.playing && a.ctx && a.ctx.state === "running") {
          if (a.ctx.currentTime >= a.ctxStart) {
            nextTime = a.trackStart + (a.ctx.currentTime - a.ctxStart);
          }
        } else {
          nextTime = prevTime + dt;
        }
      }

      const endDur = perf.audio.duration;
      if (nextTime >= endDur && !completedRef.current) {
        nextTime = endDur;
        trackTimeRef.current = nextTime;
        setTrackTime(nextTime);
        completedRef.current = true;
        stopSources();
        onCompleteRef.current();
        return;
      }

      if (nextTime !== prevTime) {
        trackTimeRef.current = nextTime;
        setTrackTime(nextTime);
      }

      // Apply dual-stem mix curve cleanly to Web Audio nodes
      const mix = resolveInsertMix(perf.vocalCues, nextTime);
      if (a.ctx) {
        if (a.vocalGain) {
          a.vocalGain.gain.setTargetAtTime(mix.vocalGain, a.ctx.currentTime, 0.05);
        }
        if (a.instGain) {
          a.instGain.gain.setTargetAtTime(mix.instGain, a.ctx.currentTime, 0.05);
        }
        if (a.vocalFilter) {
          a.vocalFilter.frequency.setTargetAtTime(
            mix.lowpassHz,
            a.ctx.currentTime,
            0.05,
          );
        }
      }

      // Fire any crossed SE cues
      if (!pausedRef.current && perf.seCues?.length) {
        for (const [idx, se] of perf.seCues.entries()) {
          if (
            !firedSeRef.current.has(idx) &&
            prevTime < se.at &&
            nextTime >= se.at &&
            nextTime - prevTime < 1.5
          ) {
            firedSeRef.current.add(idx);
            onPlaySeRef.current?.(se.trackId);
          }
        }
      }

      // Render 60fps elevator ascent FX + glass reflection canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx2d = canvas.getContext("2d");
        if (ctx2d) {
          const w = canvas.width;
          const h = canvas.height;
          ctx2d.clearRect(0, 0, w, h);

          const stage = resolveInsertStage(perf.stageCues, nextTime, endDur);
          const mood = stage?.cue.mood ?? "calm";
          const speed = stage?.cue.speed ?? 0.8;
          const motionDir = stage?.cue.motion === "descent" ? -1 : 1;
          const motionScale = stage?.cue.motion === "none" ? 0 : speed;
          const tNow = now / 1000;

          if (a.analyser && a.playing) {
            a.analyser.getByteFrequencyData(bins);
          }

          // Vertical elevator guide rails and light streaks rushing downward
          if (motionScale > 0) {
            const streakCount = mood === "starlight" ? 26 : 38;
            for (let i = 0; i < streakCount; i++) {
              const seed = (i * 137.5) % 100;
              const xFrac = ((i * 29 + 11) % 97) / 100;
              const laneX =
                xFrac < 0.35
                  ? xFrac * w
                  : xFrac > 0.65
                    ? xFrac * w
                    : xFrac * w;
              const fallRate = (260 + (i % 7) * 95) * motionScale;
              const yPos =
                (((nextTime * fallRate * motionDir + seed * 9) % (h + 160)) +
                  h +
                  160) %
                  (h + 160) -
                80;
              const len =
                mood === "starlight"
                  ? 18 + (i % 5) * 8
                  : 42 + (i % 6) * 18 * Math.min(1.6, motionScale);

              ctx2d.strokeStyle =
                mood === "alert"
                  ? i % 3 === 0
                    ? "rgba(251, 113, 133, 0.45)"
                    : "rgba(56, 189, 248, 0.35)"
                  : mood === "cloud" || mood === "cloudbreak"
                    ? "rgba(186, 230, 253, 0.34)"
                    : "rgba(216, 180, 254, 0.36)";
              ctx2d.lineWidth = mood === "starlight" ? 1.5 : 1.2;
              ctx2d.beginPath();
              ctx2d.moveTo(laneX, yPos);
              ctx2d.lineTo(laneX, yPos + len);
              ctx2d.stroke();
            }
          }

          // Stratosphere data/light particles floating in chorus & starlight
          if (
            mood === "cloudbreak" ||
            mood === "starlight" ||
            mix.highlight
          ) {
            const pCount = mood === "starlight" ? 36 : 22;
            for (let i = 0; i < pCount; i++) {
              const px = ((Math.sin(i * 4.7 + tNow * 0.25) * 0.48 + 0.5) * w);
              const py =
                ((((nextTime * (22 + (i % 5) * 11) + i * 73) % (h + 40)) +
                  h +
                  40) %
                  (h + 40)) -
                20;
              const r = 1.4 + (i % 4) * 1.1;
              ctx2d.fillStyle =
                i % 2 === 0
                  ? `rgba(253, 230, 138, ${0.22 + mix.vocalGain * 0.36})`
                  : `rgba(196, 181, 253, ${0.25 + mix.vocalGain * 0.4})`;
              ctx2d.beginPath();
              ctx2d.arc(px, py, r, 0, Math.PI * 2);
              ctx2d.fill();
            }
          }

          // Subtle diagonal glass reflection sweep
          const reflectShift = ((nextTime * 18) % (w * 1.6)) - w * 0.3;
          const grad = ctx2d.createLinearGradient(
            reflectShift,
            0,
            reflectShift + 180,
            h,
          );
          grad.addColorStop(0, "rgba(255,255,255,0)");
          grad.addColorStop(0.5, "rgba(224,242,254,0.06)");
          grad.addColorStop(1, "rgba(255,255,255,0)");
          ctx2d.fillStyle = grad;
          ctx2d.fillRect(0, 0, w, h);

          // Red emergency edge pulse during alert phase
          if (mood === "alert") {
            const pulse = 0.14 + Math.abs(Math.sin(tNow * 3.4)) * 0.18;
            const edge = ctx2d.createRadialGradient(
              w * 0.5,
              h * 0.5,
              h * 0.32,
              w * 0.5,
              h * 0.5,
              w * 0.7,
            );
            edge.addColorStop(0, "rgba(244, 63, 94, 0)");
            edge.addColorStop(1, `rgba(225, 29, 72, ${pulse})`);
            ctx2d.fillStyle = edge;
            ctx2d.fillRect(0, 0, w, h);
          }

          // Cloudbreak bloom burst
          if (stage && stage.burstAlpha > 0.01) {
            const burst = ctx2d.createRadialGradient(
              w * 0.5,
              h * 0.44,
              20,
              w * 0.5,
              h * 0.44,
              w * 0.72,
            );
            burst.addColorStop(
              0,
              `rgba(254, 249, 195, ${stage.burstAlpha * 0.55})`,
            );
            burst.addColorStop(
              0.45,
              `rgba(216, 180, 254, ${stage.burstAlpha * 0.35})`,
            );
            burst.addColorStop(1, "rgba(56, 189, 248, 0)");
            ctx2d.fillStyle = burst;
            ctx2d.fillRect(0, 0, w, h);
          }

          // Audio-reactive minimal frequency shimmer along glass sill
          const barCount = 24;
          const barW = 6;
          const gap = 8;
          const startX = (w - barCount * (barW + gap)) * 0.5;
          for (let b = 0; b < barCount; b++) {
            const binVal = a.playing
              ? bins[b % bins.length] / 255
              : mix.highlight
                ? 0.22 + 0.18 * Math.abs(Math.sin(tNow * 4 + b * 0.55))
                : 0.1 + 0.08 * Math.abs(Math.sin(tNow * 2.5 + b * 0.4));
            const barH = 4 + binVal * 26;
            ctx2d.fillStyle =
              mood === "alert"
                ? "rgba(251, 113, 133, 0.38)"
                : mix.highlight
                  ? "rgba(216, 180, 254, 0.42)"
                  : "rgba(56, 189, 248, 0.35)";
            ctx2d.fillRect(startX + b * (barW + gap), h - 94 - barH, barW, barH);
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const seekTo = (targetSec: number) => {
    const clamped = Math.max(startOffset, Math.min(totalDuration - 0.1, targetSec));
    const prev = trackTimeRef.current;
    trackTimeRef.current = clamped;
    setTrackTime(clamped);

    if (clamped < prev) {
      for (const [idx, se] of (performance.seCues ?? []).entries()) {
        if (se.at > clamped) firedSeRef.current.delete(idx);
      }
    } else {
      for (const [idx, se] of (performance.seCues ?? []).entries()) {
        if (Math.abs(clamped - se.at) < 0.25 && !firedSeRef.current.has(idx)) {
          firedSeRef.current.add(idx);
          onPlaySe?.(se.trackId);
        }
      }
    }

    const a = audioRef.current;
    if (a.ctx && buffersReady && !pausedRef.current) {
      if (a.ctx.state === "suspended") {
        void a.ctx
          .resume()
          .then(() => syncAudioAt(clamped, true))
          .catch(() => {});
      } else {
        syncAudioAt(clamped, true);
      }
    } else if (a.ctx) {
      const seekMix = resolveInsertMix(performance.vocalCues, clamped);
      if (a.vocalGain) {
        a.vocalGain.gain.setValueAtTime(seekMix.vocalGain, a.ctx.currentTime);
      }
      if (a.instGain) {
        a.instGain.gain.setValueAtTime(seekMix.instGain, a.ctx.currentTime);
      }
      if (a.vocalFilter) {
        a.vocalFilter.frequency.setValueAtTime(
          seekMix.lowpassHz,
          a.ctx.currentTime,
        );
      }
    }
  };

  const togglePause = () => {
    const nextPaused = !userPaused;
    setUserPaused(nextPaused);
    const a = audioRef.current;
    if (!nextPaused && a.ctx && buffersReady) {
      if (a.ctx.state === "suspended") {
        void a.ctx
          .resume()
          .then(() => syncAudioAt(trackTimeRef.current, true))
          .catch(() => {});
      } else {
        syncAudioAt(trackTimeRef.current, true);
      }
    }
  };

  const uniqueBackgrounds = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const cue of performance.stageCues) {
      if (cue.background && !seen.has(cue.background)) {
        seen.add(cue.background);
        list.push(cue.background);
      }
    }
    return list;
  }, [performance.stageCues]);

  const stageState = resolveInsertStage(
    performance.stageCues,
    trackTime,
    totalDuration,
  );
  const activeCue = stageState?.cue;
  const mix = resolveInsertMix(performance.vocalCues, trackTime);
  const vocalHighlight = mix.highlight;

  const songTitle = useMemo(() => {
    const found = project.media.musicGallery?.find(
      (t) =>
        t.src === performance.audio.vocal || t.src === performance.audio.inst,
    )?.title;
    return found || "INSERT SONG";
  }, [project.media.musicGallery, performance.audio.vocal, performance.audio.inst]);

  const activeDialogue = resolveInsertDialogue(
    performance.dialogueCues,
    trackTime,
  );
  const activeLyric = mix.showLyrics
    ? resolveInsertLyric(performance.lyrics, trackTime)
    : undefined;

  const syntheticLine: StoryLine | undefined = useMemo(() => {
    if (!activeDialogue) return undefined;
    return {
      id: activeDialogue.id,
      speaker: activeDialogue.speaker,
      characterId: activeDialogue.characterId,
      expression: activeDialogue.expression,
      characterLayers: activeDialogue.characterLayers,
      text: activeDialogue.text,
    };
  }, [activeDialogue]);

  const activeSpan = Math.max(0.1, totalDuration - startOffset);
  const currentElapsed = Math.max(0, Math.min(activeSpan, trackTime - startOffset));
  const progressPct = Math.max(0, Math.min(100, (currentElapsed / activeSpan) * 100));

  const seekFromClient = (clientX: number, rect: DOMRect) => {
    const ratio = Math.max(
      0,
      Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)),
    );
    seekTo(startOffset + ratio * activeSpan);
  };

  const hudTelemetry = activeCue?.hudLabel
    ? activeCue.hudLabel
    : stageState?.absAltitude !== undefined && stageState?.relAltitude !== undefined
      ? t(locale, "insert.altitudeTelemetry", {
          rel: stageState.relAltitude.toLocaleString(),
          abs: stageState.absAltitude.toLocaleString(),
        })
      : undefined;

  return (
    <div
      className={`insert-performance-host mood-${activeCue?.mood ?? "calm"}`}
      data-stage-index={stageState?.index ?? 0}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Multi-stage crossfading elevator backdrops */}
      <div className="insert-bg-stack" aria-hidden="true">
        {uniqueBackgrounds.map((bg) => {
          const isCurrent = bg === activeCue?.background;
          return (
            <img
              key={bg}
              src={resolveAsset(project, bg)}
              alt=""
              className={`insert-bg-layer ${isCurrent ? "is-active" : ""}`}
            />
          );
        })}
      </div>

      {/* 60fps canvas motion & glass refraction overlay */}
      <canvas
        ref={canvasRef}
        className="insert-fx-canvas"
        width={1280}
        height={720}
        aria-hidden="true"
      />

      {/* Arrival sliding twin elevator doors */}
      {activeCue?.transition === "doors" && (
        <div
          className="insert-doors-overlay"
          data-door-progress={(stageState?.doorProgress ?? 0).toFixed(2)}
          aria-hidden="true"
        >
          <div
            className="insert-door insert-door-left"
            style={{
              transform: `translateX(${-(stageState?.doorProgress ?? 0) * 104}%)`,
            }}
          />
          <div
            className="insert-door insert-door-right"
            style={{
              transform: `translateX(${(stageState?.doorProgress ?? 0) * 104}%)`,
            }}
          />
        </div>
      )}

      <div className="scene-vignette" aria-hidden="true" />

      {/* Top-Left scene title pill matching standard stage chrome */}
      <div className="scene-caption">
        <span>{node.chapter || project.title}</span>
        <strong>{node.title.replace(/^【|】$/g, "")}</strong>
      </div>

      {/* Top-Center live altitude & mode telemetry HUD */}
      <div
        className={`insert-hud ${
          activeCue?.mood === "alert"
            ? "is-alert"
            : vocalHighlight
              ? "is-vocal"
              : ""
        }`}
        aria-live="polite"
      >
        <span className="insert-hud-dot" aria-hidden="true" />
        <div className="insert-hud-text">
          {hudTelemetry && <strong>{hudTelemetry}</strong>}
          {activeCue?.hudTag && <small>{activeCue.hudTag}</small>}
        </div>
      </div>

      {/* Top-Right live synced LRC overlay with ambient vs climax highlight */}
      {activeLyric && (
        <aside
          className={`insert-lyrics-card ${vocalHighlight ? "is-highlight" : "is-ambient"}`}
          data-vocal-mode={vocalHighlight ? "highlight" : "ambient"}
          aria-live="polite"
        >
          <span className="insert-lyrics-tag">
            ♪ {songTitle} · {t(locale, "insert.liveSync")}
          </span>
          <div className="insert-lyric-body" key={activeLyric.index}>
            <p className="insert-lyric-en">{activeLyric.cue.en}</p>
            {activeLyric.cue.zh && (
              <p className="insert-lyric-zh">{activeLyric.cue.zh}</p>
            )}
          </div>
        </aside>
      )}

      {/* Timed character portraits */}
      <div
        className={`insert-characters-layer ${syntheticLine ? "is-visible" : ""}`}
      >
        {syntheticLine && <CharacterStage project={project} line={syntheticLine} />}
      </div>

      {/* Unified bottom dock: auto-collapsing dialogue bar + compact transport bar */}
      <div className="insert-bottom-dock" onClick={(e) => e.stopPropagation()}>
        {activeDialogue && (
          <div className="insert-dialogue-bar is-visible">
            <div className="insert-dialogue-speaker">
              {formatStoryText(
                activeDialogue.speaker ||
                  node.speaker ||
                  t(locale, "viewport.defaultSpeaker"),
                variables,
              )}
            </div>
            <p className="insert-dialogue-text">
              {formatStoryText(activeDialogue.text, variables)}
            </p>
          </div>
        )}

        <div className="insert-transport-bar">
          {performance.markers && performance.markers.length > 0 && (
            <div
              className="insert-marker-row"
              role="group"
              aria-label={t(locale, "insert.markersAria")}
            >
              {performance.markers.map((marker) => {
                const isNear = Math.abs(trackTime - marker.at) < 4;
                return (
                  <button
                    key={`${marker.at}-${marker.label}`}
                    type="button"
                    className={`insert-marker-btn ${isNear ? "is-active" : ""}`}
                    data-marker-at={marker.at}
                    onClick={() => seekTo(marker.at)}
                  >
                    {marker.label}
                  </button>
                );
              })}
            </div>
          )}
          <div className="insert-controls-row">
            <button
              type="button"
              className="insert-ctrl-btn"
              onClick={togglePause}
            >
              {userPaused
                ? t(locale, "insert.resume")
                : t(locale, "insert.pause")}
            </button>
            <span className="insert-timecode">
              {formatClock(currentElapsed)} / {formatClock(activeSpan)}
            </span>
            <div
              className="insert-scrub-wrap"
              role="slider"
              tabIndex={0}
              aria-label={t(locale, "insert.sliderAria")}
              aria-valuemin={startOffset}
              aria-valuemax={totalDuration}
              aria-valuenow={Math.round(trackTime)}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                seekFromClient(
                  e.clientX,
                  e.currentTarget.getBoundingClientRect(),
                );
              }}
              onPointerMove={(e) => {
                if (
                  e.buttons === 1 ||
                  e.currentTarget.hasPointerCapture(e.pointerId)
                ) {
                  seekFromClient(
                    e.clientX,
                    e.currentTarget.getBoundingClientRect(),
                  );
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  seekTo(trackTime - 5);
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  seekTo(trackTime + 5);
                }
              }}
            >
              <div className="insert-scrub-track">
                <div
                  className="insert-scrub-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              {(performance.markers ?? []).map((marker) => {
                const markerRatio = Math.max(
                  0,
                  Math.min(100, ((marker.at - startOffset) / activeSpan) * 100),
                );
                return (
                  <span
                    key={`dot-${marker.at}`}
                    className="insert-scrub-dot"
                    style={{ left: `${markerRatio}%` }}
                    title={marker.label}
                  />
                );
              })}
            </div>
            <button
              type="button"
              className="insert-skip-btn"
              onClick={() => onComplete()}
            >
              {performance.skipLabel || t(locale, "insert.skip")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
