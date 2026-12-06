import { useEffect, useRef } from "react";
import type { StoryLine, StoryNode } from "../engine/types";

export interface StemAudioPlayerProps {
  node: StoryNode | undefined;
  line: StoryLine | undefined;
  volume: number;
  resolveSrc: (src: string) => string;
}

export function StemAudioPlayer({
  node,
  line,
  volume,
  resolveSrc,
}: StemAudioPlayerProps) {
  const stem = node?.stemAudio;
  const ctxRef = useRef<AudioContext | null>(null);
  const instGainRef = useRef<GainNode | null>(null);
  const vocalGainRef = useRef<GainNode | null>(null);
  const vocalTargetRef = useRef<number>(line?.stemVocalGain ?? 0);
  const volumeRef = useRef<number>(volume);

  vocalTargetRef.current = line?.stemVocalGain ?? 0;
  volumeRef.current = volume;

  // Start / stop dual-stem sample-accurate Web Audio playback
  useEffect(() => {
    if (!stem) return;
    let cancelled = false;
    let instSrc: AudioBufferSourceNode | null = null;
    let vocalSrc: AudioBufferSourceNode | null = null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    const instGain = ctx.createGain();
    const vocalGain = ctx.createGain();
    instGain.gain.value = volumeRef.current;
    vocalGain.gain.value = vocalTargetRef.current * volumeRef.current;
    instGain.connect(ctx.destination);
    vocalGain.connect(ctx.destination);
    instGainRef.current = instGain;
    vocalGainRef.current = vocalGain;

    (async () => {
      try {
        const [instResp, vocalResp] = await Promise.all([
          fetch(resolveSrc(stem.inst)),
          fetch(resolveSrc(stem.vocal)),
        ]);
        const [instBuf, vocalBuf] = await Promise.all([
          instResp.arrayBuffer().then((b) => ctx.decodeAudioData(b)),
          vocalResp.arrayBuffer().then((b) => ctx.decodeAudioData(b)),
        ]);
        if (cancelled) return;
        if (ctx.state === "suspended") {
          await ctx.resume().catch(() => {});
        }
        instSrc = ctx.createBufferSource();
        vocalSrc = ctx.createBufferSource();
        instSrc.buffer = instBuf;
        vocalSrc.buffer = vocalBuf;
        instSrc.loop = true;
        vocalSrc.loop = true;
        instSrc.connect(instGain);
        vocalSrc.connect(vocalGain);

        const startAt = ctx.currentTime + 0.04;
        instSrc.start(startAt);
        vocalSrc.start(startAt);
      } catch {
        // Ignore decode/network errors gracefully in headless or offline contexts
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
      ctxRef.current = null;
      void ctx.close().catch(() => {});
    };
  }, [stem?.inst, stem?.vocal, resolveSrc]);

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

  const vocalActive = (line?.stemVocalGain ?? 0) > 0;

  if (!stem && !line?.lyrics) return null;

  return (
    <div
      className={`stem-stage-layer ${vocalActive ? "is-vocal-active" : ""}`}
      aria-hidden={!line?.lyrics}
    >
      {vocalActive && <div className="stem-glass-shimmer" />}
      {line?.lyrics && (
        <aside className="stem-lyrics-overlay" aria-label="同步歌词">
          <span className="stem-lyrics-tag">♪ GLASS HORIZON · VOCAL SYNC</span>
          <p>{line.lyrics}</p>
        </aside>
      )}
    </div>
  );
}
