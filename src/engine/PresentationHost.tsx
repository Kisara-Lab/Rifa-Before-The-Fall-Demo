import { useEffect, useRef, useState } from "react";
import type { StoryProject, PresentationState } from "./types";
import { ReleasePresentation } from "./ReleasePresentation";
import { defaultPresentationDuration, resolveAsset } from "./media";
import { SequenceClock, sequenceSchema } from "./sequence";
import { t } from "./i18n";

/** Special visual renderers share the same finite clock as ordinary sequences. */
export function PresentationHost({
  project,
  presentation,
  onFinish,
  onProgress,
  volume = 1,
  paused: externalPause = false,
  locale = "zh-CN",
}: {
  project: StoryProject;
  presentation: PresentationState;
  onFinish: () => void;
  onProgress?: (time: number) => void;
  volume?: number;
  paused?: boolean;
  locale?: string;
}) {
  const media =
    presentation.id === "opening"
      ? project.media.opening
      : project.media.ending;
  const duration = defaultPresentationDuration(
    project.media,
    presentation.id,
  );
  const [time, setTime] = useState(
    Math.min(presentation.position || 0, duration),
  );
  const [blocked, setBlocked] = useState(false),
    [paused, setPaused] = useState(false),
    [retry, setRetry] = useState(0);
  const audio = useRef<HTMLAudioElement>(null),
    clock = useRef<SequenceClock>(),
    finished = useRef(false);
  const callbacks = useRef({ onFinish, onProgress });
  callbacks.current = { onFinish, onProgress };
  const finish = () => {
    if (!finished.current) {
      finished.current = true;
      callbacks.current.onFinish();
    }
  };
  useEffect(() => {
    const initial = Math.min(presentation.position || 0, duration);
    clock.current = new SequenceClock(
      sequenceSchema.parse({
        id: presentation.id,
        name: presentation.id,
        duration,
        tracks: [],
      }),
      { time: initial, waiting: null, finished: initial === duration },
    );
    finished.current = false;
    setTime(initial);
    if (initial === duration) finish();
  }, [presentation.id, presentation.nodeId, duration]);
  const stopped = externalPause || paused || blocked;
  useEffect(() => {
    const element = audio.current;
    if (!element || !media?.audio) return;
    let alive = true;
    element.volume = Math.max(0, Math.min(1, volume));
    const align = () => {
      const target = clock.current?.cursor.time ?? 0;
      if (
        Number.isFinite(element.duration) &&
        target > 0.05 &&
        Math.abs(element.currentTime - target) > 0.25
      )
        element.currentTime = Math.min(target, element.duration);
    };
    const fail = () => {
      if (alive) setBlocked(true);
    };
    const handleEnded = () => {
      if (!alive || !clock.current || finished.current) return;
      clock.current.cursor.time = duration;
      clock.current.cursor.finished = true;
      setTime(duration);
      callbacks.current.onProgress?.(duration);
      finish();
    };
    element.addEventListener("loadedmetadata", align);
    element.addEventListener("error", fail);
    element.addEventListener("ended", handleEnded);
    if (stopped) element.pause();
    else {
      align();
      void element.play().catch(fail);
    }
    return () => {
      alive = false;
      element.pause();
      element.removeEventListener("loadedmetadata", align);
      element.removeEventListener("error", fail);
      element.removeEventListener("ended", handleEnded);
    };
  }, [media?.audio, stopped, volume, retry, duration]);
  useEffect(() => {
    if (stopped) return;
    let previous = performance.now(),
      reported = time;
    const timer = setInterval(() => {
      const now = performance.now(),
        dt = Math.min(0.25, (now - previous) / 1000);
      previous = now;
      if (!clock.current || finished.current) return;
      let done = false;
      let value = clock.current.cursor.time;
      const element = audio.current;
      if (media?.audio && element) {
        if (element.ended) {
          value = duration;
          clock.current.cursor.time = duration;
          clock.current.cursor.finished = true;
          done = true;
        } else if (
          !element.paused &&
          element.readyState >= 2 &&
          Number.isFinite(element.currentTime)
        ) {
          value = Math.min(duration, Math.max(0, element.currentTime));
          clock.current.cursor.time = value;
          if (value >= duration) {
            clock.current.cursor.finished = true;
            done = true;
          }
        } else {
          return;
        }
      } else {
        done = clock.current.tick(dt);
        value = clock.current.cursor.time;
      }
      setTime(value);
      if (Math.abs(value - reported) >= 1 || done) {
        callbacks.current.onProgress?.(value);
        reported = value;
      }
      if (done) finish();
    }, 33);
    return () => clearInterval(timer);
  }, [stopped, media?.audio, presentation.id, presentation.nodeId, duration]);
  return (
    <ReleasePresentation
      project={project}
      mode={presentation.id}
      time={time}
      audioRef={audio}
      resolveAsset={(asset) => resolveAsset(project, asset)}
      locale={locale}
      onSkip={finish}
    >
      <div className="restored-presentation-controls">
        {blocked && (
          <>
            <p role="alert">{t(locale, "presentation.audioError")}</p>
            <button
              onClick={() => {
                audio.current?.load();
                setBlocked(false);
                setRetry((value) => value + 1);
              }}
            >
              {t(locale, "presentation.retryAudio")}
            </button>
          </>
        )}
        <button onClick={() => setPaused((value) => !value)}>
          {paused
            ? t(locale, "presentation.resume")
            : t(locale, "presentation.pause")}
        </button>
      </div>
    </ReleasePresentation>
  );
}
