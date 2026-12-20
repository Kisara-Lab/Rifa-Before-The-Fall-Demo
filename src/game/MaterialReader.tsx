import { useEffect, useState, useRef, useMemo } from "react";
import { t } from "../engine/i18n";
import type { MaterialEntry } from "../engine/types";
export function MaterialReader({
  entries,
  read,
  selected,
  markRead,
  locale = "zh-CN",
}: {
  entries: MaterialEntry[];
  read: string[];
  selected?: string;
  markRead: (id: string) => void;
  locale?: string;
}) {
  const [query, setQuery] = useState(""),
    [activeTag, setActiveTag] = useState(""),
    [id, setId] = useState(selected ?? "");
  useEffect(() => {
    if (selected) {
      setId(selected);
      setQuery("");
      setActiveTag("");
    }
  }, [selected]);
  const allTags = useMemo(() => {
    const seen = new Set<string>();
    entries.forEach((m) => m.tags?.forEach((tag) => seen.add(tag)));
    return [...seen];
  }, [entries]);
  const entry = entries.find((m) => m.id === id);
  const body = useRef<HTMLElement>(null);
  const alreadyRead = !!entry && read.includes(entry.id);
  useEffect(() => {
    if (entry && !alreadyRead) {
      const visible = () => {
        const rect = body.current?.getBoundingClientRect();
        if (
          rect &&
          rect.bottom > 0 &&
          rect.top < innerHeight &&
          document.visibilityState === "visible"
        )
          markRead(entry.id);
      };
      const observer = new IntersectionObserver(visible);
      if (body.current) observer.observe(body.current);
      document.addEventListener("visibilitychange", visible);
      const frame = requestAnimationFrame(visible);
      return () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        document.removeEventListener("visibilitychange", visible);
      };
    }
  }, [entry?.id, alreadyRead, markRead]);
  const q = query.trim().toLowerCase();
  const matches = (m: MaterialEntry) => {
    if (activeTag && !m.tags?.includes(activeTag)) return false;
    if (!q) return true;
    const hay = [
      m.title,
      m.subtitle ?? "",
      m.source ?? "",
      m.date ?? "",
      ...(m.tags ?? []),
      m.body,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  };
  const filtered = entries.filter(matches);
  const isNewspaper = entry?.category === "newspaper";
  const allLabel =
    locale.startsWith("ja") ? "すべて" : locale.startsWith("en") ? "All" : "全部";
  return (
    <section className="material-reader">
      <div>
        <label>
          {t(locale, "materials.search")}
          <input
            aria-label={t(locale, "materials.search")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {allTags.length > 0 && (
          <div className="material-tag-filters" role="group">
            <button
              type="button"
              className={!activeTag ? "active" : ""}
              onClick={() => setActiveTag("")}
            >
              {allLabel}
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={activeTag === tag ? "active" : ""}
                onClick={() => setActiveTag(activeTag === tag ? "" : tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
        {!entries.length && <p>{t(locale, "materials.empty")}</p>}
        {filtered.map((m) => (
          <button
            key={m.id}
            aria-pressed={id === m.id}
            onClick={() => {
              setId(m.id);
              if (innerWidth <= 700)
                requestAnimationFrame(() =>
                  body.current?.scrollIntoView({ block: "nearest" }),
                );
            }}
          >
            <span className="material-list-title">
              {m.title}{" "}
              {read.includes(m.id)
                ? t(locale, "materials.read")
                : t(locale, "materials.unread")}
            </span>
            {(m.date || m.source) && (
              <small className="material-list-meta">
                {[m.date, m.source].filter(Boolean).join(" · ")}
              </small>
            )}
          </button>
        ))}
        {entries.length > 0 && !filtered.length && (
          <p>
            {t(locale, "materials.noMatch")}
            <button
              onClick={() => {
                setQuery("");
                setActiveTag("");
              }}
            >
              {t(locale, "materials.clear")}
            </button>
          </p>
        )}
      </div>
      <article
        aria-label={t(locale, "materials.bodyAria")}
        ref={body}
        className={
          entry
            ? isNewspaper
              ? "material-article material-newspaper"
              : "material-article material-archive"
            : "material-article"
        }
      >
        {entry ? (
          <>
            {(entry.source || entry.date) && (
              <header className="material-meta-bar">
                {entry.source && (
                  <span className="material-source">{entry.source}</span>
                )}
                {entry.date && (
                  <span className="material-date">{entry.date}</span>
                )}
              </header>
            )}
            <h3 className="material-headline">{entry.title}</h3>
            {entry.subtitle && (
              <p className="material-subtitle">{entry.subtitle}</p>
            )}
            {entry.tags && entry.tags.length > 0 && (
              <div className="material-tags">
                {entry.tags.map((tag) => (
                  <span key={tag} className="material-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {entry.image && (
              <img
                className="material-hero"
                src={entry.image}
                alt={entry.title}
                loading="lazy"
              />
            )}
            <p className="prewrap material-body">{entry.body}</p>
          </>
        ) : (
          <p>{t(locale, "materials.selectPrompt")}</p>
        )}
      </article>
    </section>
  );
}
