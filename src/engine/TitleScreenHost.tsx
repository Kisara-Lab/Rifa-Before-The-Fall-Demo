import { featureEnabled, uiLabel } from "./uiConfig";
import { validPublicLink } from "./links";
import { t } from "./i18n";
import type { ReactNode } from "react";
import type { ProjectLocaleOption, StoryProject } from "./types";
import { resolveAsset, resolveScene } from "./media";
export function TitleScreenHost({
  project,
  audioBlocked,
  onStart,
  onContinue,
  onEnableAudio,
  children,
  canContinue = true,
  continueSummary,
  onLoad,
  onSettings,
  locale = "zh-CN",
  locales,
  onChangeLocale,
}: {
  project: StoryProject;
  audioBlocked: boolean;
  onStart: () => void;
  onContinue: () => void;
  onEnableAudio: () => void;
  children?: ReactNode;
  canContinue?: boolean;
  continueSummary?: string;
  onLoad?: () => void;
  onSettings?: () => void;
  locale?: string;
  locales?: ProjectLocaleOption[];
  onChangeLocale?: (code: string) => void;
}) {
  const ts = project.titleScreen,
    labels = project.ui?.labels || {};
  return (
    <div className="title-screen">
      <img
        src={
          ts.backdrop
            ? resolveAsset(project, ts.backdrop)
            : resolveScene(project, "")
        }
        alt={t(locale, "title.backdropAlt", { title: project.title })}
      />
      <div className="title-shade" />
      <div className="title-content">
        <div className="title-overline">{ts.overline || project.title}</div>
        <h1>{project.title}</h1>
        <p>{ts.subtitle}</p>
        {locales && locales.length > 1 && onChangeLocale && (
          <div
            className="title-locale-switch"
            role="group"
            aria-label={t(locale, "title.language")}
          >
            {locales.map((item) => (
              <button
                key={item.code}
                type="button"
                className={`title-locale-btn ${locale === item.code ? "is-active" : ""}`}
                aria-pressed={locale === item.code}
                onClick={() => onChangeLocale(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        <div className="title-menu">
          <button data-action="new-game" onClick={onStart}>
            {uiLabel(project, "newGame", undefined, locale)}
          </button>
          <button disabled={!canContinue} onClick={onContinue}>
            {uiLabel(project, "continue", undefined, locale)}
          </button>
          {onLoad && (
            <button onClick={onLoad}>
              {uiLabel(project, "load", t(locale, "title.load"), locale)}
            </button>
          )}
          {onSettings && (
            <button onClick={onSettings}>
              {labels.settings || t(locale, "title.settings")}
            </button>
          )}
          {ts.galleryUrl &&
            validPublicLink(ts.galleryUrl) &&
            featureEnabled(project, "gallery") && (
              <a href={ts.galleryUrl}>
                {labels.gallery || t(locale, "title.gallery")}
              </a>
            )}
          {ts.aboutUrl && validPublicLink(ts.aboutUrl) && (
            <a href={ts.aboutUrl}>{labels.about || t(locale, "title.about")}</a>
          )}
          {children}
        </div>
        {continueSummary && (
          <p className="continue-summary">{continueSummary}</p>
        )}
        <button
          className="audio-enable"
          disabled={!ts.music}
          onClick={onEnableAudio}
        >
          {audioBlocked
            ? t(locale, "title.enableMusic")
            : `♫ ${ts.musicLabel || t(locale, "title.musicDefault")}`}
        </button>
        <small className="title-note">
          {ts.music ? t(locale, "title.noteMusic") : t(locale, "title.noteDefault")}
        </small>
      </div>
      <footer className="title-footer">
        <nav aria-label={t(locale, "title.footerAria")}>
          {ts.footerLinks
            ?.filter((link) => validPublicLink(link.url))
            .map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
        </nav>
        <div className="title-studio">
          {ts.studio}
          {ts.studioUrl && validPublicLink(ts.studioUrl) && (
            <>
              {" "}
              ·{" "}
              <a href={ts.studioUrl} target="_blank" rel="noreferrer">
                {ts.studioUrl.replace(/^https?:\/\//, "")}
              </a>
            </>
          )}
        </div>
      </footer>
    </div>
  );
}
