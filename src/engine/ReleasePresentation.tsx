import type { ReactNode, RefObject, CSSProperties } from "react";
import type { StoryProject } from "./types";
import { validPublicLink } from "./links";
import { defaultPresentationDuration } from "./media";
import { t } from "./i18n";
export function ReleasePresentation({
  project,
  mode,
  time,
  pageIndex = 0,
  onSkip,
  audioRef,
  resolveAsset,
  locale = "zh-CN",
  children,
}: {
  project: StoryProject;
  mode: "dedication" | "opening" | "ending";
  time: number;
  pageIndex?: number;
  onSkip: () => void;
  audioRef?: RefObject<HTMLAudioElement>;
  resolveAsset: (asset: string) => string;
  locale?: string;
  children?: ReactNode;
}) {
  const media = project.media || {};
  if (mode === "dedication") {
    const w = media.dedication || {},
      x = w.pages || [],
      L = x[Math.min(pageIndex, Math.max(0, x.length - 1))] || [];
    return (
      <div
        className="dedication-screen"
        role="dialog"
        aria-label={t(locale, "presentation.dedicationAria")}
        onClick={onSkip}
      >
        <div className="dedication-kicker">{w.title || project.title}</div>
        <div className="dedication-group">
          {L.map((h) => (
            <div className="dedication-line" key={h}>
              {h}
            </div>
          ))}
        </div>
        <div className="dedication-index">
          {String(Math.min(pageIndex + 1, Math.max(1, x.length))).padStart(
            2,
            "0",
          )}
          {" / "}
          {String(Math.max(1, x.length)).padStart(2, "0")}
        </div>
        <div className="dedication-hint">
          {w.hint || t(locale, "presentation.clickToContinue")}
        </div>
        {children}
      </div>
    );
  }
  const fmt = (s: number) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  if (mode === "opening") {
    const w = media.opening || {},
      x = w.pages?.length
        ? w.pages
        : [
            {
              at: 0,
              text: "",
            },
          ],
      L = w.images || [],
      h =
        x
          .filter((C) => time >= C.at)
          .reduce<(typeof x)[number] | undefined>(
            (k, C) => (!k || C.at >= k.at ? C : k),
            undefined,
          ) ?? { at: 0, text: "" },
      dur = defaultPresentationDuration(media, "opening"),
      slotDur = L.length ? dur / L.length : 14,
      d = L.length ? Math.min(L.length - 1, Math.floor(time / slotDur)) : -1,
      p = w.credits;
    return (
      <div
        className="op-screen"
        role="dialog"
        aria-label={t(locale, "presentation.openingAria")}
      >
        <audio
          ref={audioRef}
          src={w.audio ? resolveAsset(w.audio) : undefined}
          preload="auto"
        />
        <div className="op-image-stack">
          {L.map((k, C) => (
            <img
              className={d === C ? "op-image active" : "op-image"}
              src={resolveAsset(k)}
              alt=""
              key={`${C}-${k}`}
            />
          ))}
        </div>
        <div className="op-wash" />
        {d === 1 && p?.artist && (
          <div className="op-credit artist-credit">
            <strong>{p.artist}</strong>
            {p.website && <small>{p.website}</small>}
          </div>
        )}
        {L.length >= 2 && d === L.length - 1 && p?.production && (
          <div className="op-credit production-credit">
            {p.production.map((k) => (
              <strong key={k}>{k}</strong>
            ))}
            {p.studio && <small>{p.studio}</small>}
            {p.studioUrl && validPublicLink(p.studioUrl) && (
              <a href={p.studioUrl} target="_blank" rel="noreferrer">
                {p.studioUrl.replace(/^https?:\/\//, "")}
              </a>
            )}
          </div>
        )}
        {children}
        <div className="op-title">{w.title || "OPENING"}</div>
        {h.text.trim().length > 0 && (
          <div className="op-lyrics" key={h.at}>
            {h.text
              .split(
                `
`,
              )
              .map((k, idx) => (
                <div key={idx}>{k}</div>
              ))}
          </div>
        )}
        <div className="op-progress">
          <span>{"OPENING"}</span>
          <div className="op-progress-track">
            <i
              style={{
                width: `${Math.min(100, (time / dur) * 100)}%`,
              }}
            />
          </div>
          <span>
            {fmt(time)} / {fmt(dur)}
          </span>
        </div>
        <button className="op-skip" onClick={onSkip}>
          {t(locale, "presentation.skipOp")}
        </button>
      </div>
    );
  }
  const c = media.ending || {},
    v = c.lines || [],
    y = v.length
      ? v
          .filter((x) => time >= x.at)
          .reduce<(typeof v)[number] | undefined>(
            (w, x) => (!w || x.at >= w.at ? x : w),
            undefined,
          )
      : void 0,
    edImages = c.images?.length ? c.images : c.image ? [c.image] : [],
    edDur = defaultPresentationDuration(media, "ending"),
    edSlot = edImages.length ? edDur / edImages.length : 14,
    edIdx = edImages.length
      ? Math.min(edImages.length - 1, Math.floor(time / edSlot))
      : -1;
  return (
    <div
      className={`ed-screen${c.creditsMode === "crawl" ? " ed-crawl-active" : ""}`}
      role="dialog"
      aria-label={t(locale, "presentation.endingAria")}
    >
      <audio
        ref={audioRef}
        src={c.audio ? resolveAsset(c.audio) : undefined}
        preload="auto"
      />
      {edImages.length > 0 && (
        <div className="ed-image-stack">
          {edImages.map((src, i) => (
            <img
              key={`${i}-${src}`}
              className={edIdx === i ? "ed-image active" : "ed-image"}
              src={resolveAsset(src)}
              alt={t(locale, "presentation.endingBackdropAlt")}
            />
          ))}
        </div>
      )}
      <div className="ed-wash" />
      <div className="ed-header">{c.title || "ENDING"}</div>
      {y && (y.en.trim().length > 0 || y.zh.trim().length > 0) && (
        <div className="ed-subtitle" key={y.at}>
          {y.en.trim().length > 0 &&
            y.en
              .split(
                `
`,
              )
              .map((w, idx) => <div key={idx}>{w}</div>)}
          {y.zh.trim().length > 0 && (
            <small>
              {y.zh
                .split(
                  `
`,
                )
                .map((w, idx) => (
                  <div key={idx}>{w}</div>
                ))}
            </small>
          )}
        </div>
      )}
      {c.credits?.length && c.creditsMode === "crawl" ? (
        <div
          className="ed-credits ed-credits-crawl"
          style={
            {
              "--ed-crawl-duration": `${Math.max(18, c.creditsDuration || 42)}s`,
            } as CSSProperties
          }
        >
          <div
            className="ed-credits-track"
            style={{
              animationPlayState: "paused",
              animationDelay: `-${time}s`,
            }}
          >
            {c.credits.map((w) => (
              <div key={w}>{w}</div>
            ))}
          </div>
        </div>
      ) : (
        <div className="ed-credits">
          {c.credits?.length
            ? c.credits[Math.floor(time / 7) % c.credits.length]
            : ""}
        </div>
      )}
      <div className="ed-progress">
        <div className="ed-progress-track">
          <i
            style={{
              width: `${Math.min(100, (time / edDur) * 100)}%`,
            }}
          />
        </div>
        <span className="ed-progress-time">
          {fmt(time)} / {fmt(edDur)}
        </span>
      </div>
      {children}
      <button className="ed-skip" onClick={onSkip}>
        {t(locale, "presentation.skipEd")}
      </button>
    </div>
  );
}
