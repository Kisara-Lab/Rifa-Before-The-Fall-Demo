import { useEffect, useState, useRef } from "react";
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
    [id, setId] = useState(selected ?? "");
  useEffect(() => {
    if (selected) {
      setId(selected);
      setQuery("");
    }
  }, [selected]);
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
  const matches = (m: MaterialEntry) =>
    !q || `${m.title} ${m.body}`.toLowerCase().includes(q);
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
        {!entries.length && <p>{t(locale, "materials.empty")}</p>}
        {entries.filter(matches).map((m) => (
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
            {m.title}{" "}
            {read.includes(m.id)
              ? t(locale, "materials.read")
              : t(locale, "materials.unread")}
          </button>
        ))}
        {entries.length > 0 && !entries.some(matches) && (
          <p>
            {t(locale, "materials.noMatch")}
            <button onClick={() => setQuery("")}>
              {t(locale, "materials.clear")}
            </button>
          </p>
        )}
      </div>
      <article aria-label={t(locale, "materials.bodyAria")} ref={body}>
        {entry ? (
          <>
            <h3>{entry.title}</h3>
            <p className="prewrap">{entry.body}</p>
          </>
        ) : (
          <p>{t(locale, "materials.selectPrompt")}</p>
        )}
      </article>
    </section>
  );
}
