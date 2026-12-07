import { t, type ProjectLocaleOption } from "../engine";
import { fontSizeLimits } from "../engine/readingLimits";
import type { PlayerPreferences } from "./preferences";

export function ReadingSettings({
  value,
  onChange,
  locale = "zh-CN",
  locales,
  onLocaleChange,
}: {
  value: PlayerPreferences;
  onChange: (p: PlayerPreferences) => void;
  locale?: string;
  locales?: ProjectLocaleOption[];
  onLocaleChange?: (code: string) => void;
}) {
  const slider = (
    key: keyof PlayerPreferences,
    label: string,
    min: number,
    max: number,
    step: number,
  ) => (
    <label>
      {label}
      {locale.toLowerCase().startsWith("en") ? ": " : "："}
      {String(value[key])}
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={Number(value[key])}
        onChange={(e) => onChange({ ...value, [key]: Number(e.target.value) })}
      />
    </label>
  );
  return (
    <section className="reading-settings">
      {locales && locales.length > 1 && onLocaleChange && (
        <label>
          {t(locale, "settings.language")}
          <select
            aria-label={t(locale, "settings.language")}
            value={locale}
            onChange={(e) => onLocaleChange(e.target.value)}
          >
            {locales.map((loc) => (
              <option key={loc.code} value={loc.code}>
                {loc.label}
              </option>
            ))}
          </select>
        </label>
      )}
      {slider(
        "fontSize",
        t(locale, "settings.fontSize"),
        fontSizeLimits.min,
        fontSizeLimits.max,
        1,
      )}
      {slider("lineHeight", t(locale, "settings.lineHeight"), 1.4, 2.4, 0.1)}
      {slider("opacity", t(locale, "settings.opacity"), 0.75, 1, 0.05)}
      {slider(
        "characterDelay",
        t(locale, "settings.characterDelay"),
        0,
        120,
        10,
      )}
      {slider("autoDelay", t(locale, "settings.autoDelay"), 1, 10, 0.1)}
      {slider("bgmVolume", t(locale, "settings.bgmVolume"), 0, 1, 0.05)}
      {slider("voiceVolume", t(locale, "settings.voiceVolume"), 0, 1, 0.05)}
      {slider("soundVolume", t(locale, "settings.soundVolume"), 0, 1, 0.05)}
      <label>
        <input
          type="checkbox"
          checked={value.wheel}
          onChange={(e) => onChange({ ...value, wheel: e.target.checked })}
        />
        {t(locale, "settings.wheel")}
      </label>
      <label>
        <input
          type="checkbox"
          checked={value.musicLabel}
          onChange={(e) => onChange({ ...value, musicLabel: e.target.checked })}
        />
        {t(locale, "settings.musicLabel")}
      </label>
      <label>
        <input
          type="checkbox"
          checked={value.reduceMotion}
          onChange={(e) =>
            onChange({ ...value, reduceMotion: e.target.checked })
          }
        />
        {t(locale, "settings.reduceMotion")}
      </label>
      <p>{t(locale, "settings.shortcutsHint")}</p>
    </section>
  );
}
