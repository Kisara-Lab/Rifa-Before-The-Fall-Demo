import { describeError } from "../engine/errors";
import { t } from "../engine/i18n";
import { useState, useEffect } from "react";
import type { EngineStore } from "../engine/store";
import { resolveAsset } from "../engine/media";
import { downloadText, type ConfirmAction } from "./SavePanel";
export function GalleryPanel({
  store,
  confirm,
  selectedId,
  locale = "zh-CN",
}: {
  store: EngineStore;
  confirm: ConfirmAction;
  selectedId?: string;
  locale?: string;
}) {
  const [selected, setSelected] = useState(selectedId ?? "");
  useEffect(() => {
    if (selectedId) setSelected(selectedId);
  }, [selectedId]);
  const [imageError, setImageError] = useState(false),
    [retry, setRetry] = useState(0);
  const [recoveryError, setRecoveryError] = useState("");
  const run = (action: () => void) => {
    try {
      action();
      setRecoveryError("");
      setRetry((n) => n + 1);
    } catch (error) {
      setRecoveryError(describeError(error));
    }
  };
  const progress = store.collections.snapshot;
  const entries = store.project.gallery ?? [];
  const entry = entries.find(
    (g) => g.id === selected && progress.gallery.includes(g.id),
  );
  return (
    <section>
      <p>
        {t(locale, "gallery.summary", {
          unlocked: entries.filter((g) => progress.gallery.includes(g.id))
            .length,
          total: entries.length,
        })}
      </p>
      {store.collections.error && <p role="alert">{store.collections.error}</p>}
      {recoveryError && <p role="alert">{recoveryError}</p>}
      <div className="player-menu">
        {entries.map((g) => (
          <button
            key={g.id}
            disabled={!progress.gallery.includes(g.id)}
            onClick={() => {
              setSelected(g.id);
              setImageError(false);
            }}
          >
            {progress.gallery.includes(g.id)
              ? g.title
              : t(locale, "gallery.locked")}
          </button>
        ))}
      </div>
      {!entries.length && <p>{t(locale, "gallery.empty")}</p>}
      {entry && (
        <figure>
          <img
            key={`${entry.id}:${retry}`}
            onError={() => setImageError(true)}
            style={{
              maxWidth: "100%",
              maxHeight: "60dvh",
              objectFit: "contain",
            }}
            src={resolveAsset(store.project, entry.asset)}
            alt={entry.title}
          />
          <figcaption>{entry.title}</figcaption>
          {imageError && (
            <p role="alert">
              {t(locale, "gallery.imageError")}
              <button
                onClick={() => {
                  setImageError(false);
                  setRetry((n) => n + 1);
                }}
              >
                {t(locale, "gallery.retryImage")}
              </button>
            </p>
          )}
        </figure>
      )}
      <h3>{t(locale, "gallery.endingsTitle")}</h3>
      {progress.endings.length ? (
        <ul>
          {progress.endings.map((id) => (
            <li key={id}>
              {store.project.nodes.find((n) => n.ending === id)?.title ?? id}
            </li>
          ))}
        </ul>
      ) : (
        <p>{t(locale, "gallery.endingsEmpty")}</p>
      )}
      <button
        onClick={() => {
          const url = URL.createObjectURL(
            new Blob([JSON.stringify(progress, null, 2)], {
              type: "application/json",
            }),
          );
          const a = document.createElement("a");
          a.href = url;
          a.download = "magickisa-collections.json";
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }}
      >
        {t(locale, "gallery.exportCollections")}
      </button>
      {store.collections.needsRecovery ? (
        <div>
          <p>{t(locale, "gallery.recoveryHint")}</p>
          <button onClick={() => run(() => store.collections.reload())}>
            {t(locale, "gallery.reload")}
          </button>
          <button
            onClick={() =>
              run(() =>
                downloadText(
                  store.collections.raw() ?? "",
                  "magickisa-collections-original.json",
                ),
              )
            }
          >
            {t(locale, "gallery.exportRaw")}
          </button>
          <button
            onClick={() =>
              confirm(t(locale, "gallery.rebuildConfirm"), () =>
                run(() => store.collections.rebuild()),
              )
            }
          >
            {t(locale, "gallery.rebuild")}
          </button>
        </div>
      ) : (
        store.collections.error && (
          <button onClick={() => store.retrySave()}>
            {t(locale, "gallery.retrySave")}
          </button>
        )
      )}
    </section>
  );
}
