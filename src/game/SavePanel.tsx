import { describeError, errorSentence } from "../engine/errors";
import { t } from "../engine/i18n";
import { useEffect, useMemo, useRef, useState } from "react";
import type { EngineSave, StoryProject } from "../engine/types";
import { importSave } from "../engine/save";
import { PlayerSlots, manualSlots, saveSummary } from "./persistence";
export function downloadText(text: string, name: string) {
  const url = URL.createObjectURL(
    new Blob([text], { type: "application/json" }),
  );
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export type ConfirmAction = (message: string, action: () => void) => void;
export function SavePanel({
  project,
  slots,
  current,
  confirm,
  onLoad,
  notify,
  locale = "zh-CN",
}: {
  project: StoryProject;
  slots: PlayerSlots;
  current?: EngineSave;
  confirm: ConfirmAction;
  onLoad: (save: EngineSave) => void;
  notify: (text: string) => void;
  locale?: string;
}) {
  const [version, refresh] = useState(0),
    [error, setError] = useState(""),
    [incoming, setIncoming] = useState<EngineSave>();
  const importSeqRef = useRef(0);
  useEffect(() => {
    return () => {
      importSeqRef.current++;
    };
  }, []);
  const run = (action: () => void) => {
    try {
      action();
      refresh((n) => n + 1);
      setError("");
    } catch (e) {
      setError(t(locale, "saves.opFailed", { err: errorSentence(e) }));
    }
  };
  const { entries, recoveries } = useMemo(() => {
    const list = slots.list();
    return {
      entries: list,
      recoveries: new Map(
        list.map((entry) => [entry.id, slots.recoveryEntry(entry.id)]),
      ),
    };
  }, [slots, project, version]);
  return (
    <section className="save-manager" data-version={version}>
      <p>{t(locale, "saves.intro")}</p>
      {!current && <p role="status">{t(locale, "saves.noProgress")}</p>}
      {error && <p role="alert">{error}</p>}
      <div className="save-tools">
        <label className="player-file">
          {t(locale, "saves.importLabel")}
          <input
            aria-label={t(locale, "saves.importLabel")}
            type="file"
            accept=".json,application/json"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              const seq = ++importSeqRef.current;
              try {
                const parsed = importSave(
                  JSON.parse(await file.text()),
                  project,
                );
                if (seq !== importSeqRef.current) return;
                setIncoming(parsed);
                setError("");
              } catch (err) {
                if (seq !== importSeqRef.current) return;
                setError(
                  t(locale, "saves.importError", {
                    err: describeError(err),
                  }),
                );
              }
            }}
          />
        </label>
        {current && (
          <button
            onClick={() =>
              downloadText(
                JSON.stringify(current, null, 2),
                `${project.id}-current.json`,
              )
            }
          >
            {t(locale, "saves.exportCurrent")}
          </button>
        )}
        <button
          onClick={() =>
            run(() => {
              const save = slots.recovery();
              if (!save) throw new Error(t(locale, "saves.noRecovery"));
              confirm(t(locale, "saves.recoverAutoConfirm"), () =>
                run(() => onLoad(save)),
              );
            })
          }
        >
          {t(locale, "saves.recoverAutoBtn")}
        </button>
      </div>
      {incoming && (
        <div className="import-preview">
          <strong>
            {t(locale, "saves.pendingImport", {
              summary: saveSummary(project, incoming, locale),
            })}
          </strong>
          <p>{t(locale, "saves.pendingImportHint")}</p>
          <button
            onClick={() => {
              importSeqRef.current++;
              setIncoming(undefined);
            }}
          >
            {t(locale, "saves.cancelImport")}
          </button>
        </div>
      )}
      <div className="save-grid">
        {entries.map((entry) => {
          const recovery = recoveries.get(entry.id)!;
          return (
            <article key={entry.id} data-slot={entry.id}>
              <h3>
                {entry.id === "auto"
                  ? t(locale, "saves.autoSlot")
                  : t(locale, "saves.manualSlot", {
                      index: manualSlots.indexOf(entry.id) + 1,
                    })}
              </h3>
              <p>
                {entry.error
                  ? t(locale, "saves.corrupt")
                  : entry.save
                    ? saveSummary(project, entry.save, locale)
                    : t(locale, "saves.emptySlot")}
              </p>
              {entry.save && (
                <time>{new Date(entry.save.savedAt).toLocaleString(locale)}</time>
              )}
              {entry.error && <p role="alert">{entry.error}</p>}
              <div className="slot-actions">
                {incoming ? (
                  <button
                    onClick={() => {
                      const overwrite = entry.raw
                        ? t(locale, "saves.overwritePhrase")
                        : "";
                      confirm(
                        entry.id === "auto"
                          ? t(locale, "saves.importConfirmAuto", { overwrite })
                          : t(locale, "saves.importConfirmManual", { overwrite }),
                        () =>
                          run(() => {
                            if (entry.id === "auto") onLoad(incoming);
                            else slots.write(entry.id, incoming);
                            setIncoming(undefined);
                            notify(t(locale, "saves.imported"));
                          }),
                      );
                    }}
                  >
                    {t(locale, "saves.importHere")}
                  </button>
                ) : (
                  <>
                    {entry.id !== "auto" && current && (
                      <button
                        onClick={() => {
                          const save = () =>
                            run(() => {
                              slots.write(entry.id, current);
                              notify(t(locale, "saves.manualSaved"));
                            });
                          if (entry.raw)
                            confirm(
                              t(locale, "saves.overwriteManualConfirm"),
                              save,
                            );
                          else save();
                        }}
                      >
                        {t(locale, "saves.saveHere")}
                      </button>
                    )}
                    <button
                      disabled={!entry.save}
                      onClick={() =>
                        confirm(t(locale, "saves.loadConfirm"), () =>
                          run(() => onLoad(entry.save!)),
                        )
                      }
                    >
                      {t(locale, "saves.loadBtn")}
                    </button>
                  </>
                )}
                <button
                  disabled={!entry.raw}
                  onClick={() =>
                    downloadText(entry.raw!, `${project.id}-${entry.id}.json`)
                  }
                >
                  {t(locale, "saves.exportBtn")}
                </button>
                {entry.id !== "auto" && (
                  <button
                    disabled={!entry.raw}
                    onClick={() =>
                      confirm(t(locale, "saves.deleteConfirm"), () =>
                        run(() => {
                          slots.remove(entry.id);
                          notify(t(locale, "saves.deleted"));
                        }),
                      )
                    }
                  >
                    {t(locale, "saves.deleteBtn")}
                  </button>
                )}
              </div>
              {recovery.raw && (
                <div className="slot-recovery">
                  <p>
                    {t(locale, "saves.recoveryLabel")}
                    {recovery.save
                      ? `${saveSummary(project, recovery.save, locale)} · ${new Date(recovery.save.savedAt).toLocaleString(locale)}`
                      : t(locale, "saves.recoveryUnreadable")}
                  </p>
                  {recovery.error && <p role="alert">{recovery.error}</p>}
                  <button
                    disabled={!recovery.save}
                    onClick={() =>
                      confirm(t(locale, "saves.restoreBackupConfirm"), () =>
                        run(() => {
                          if (entry.id === "auto") onLoad(recovery.save!);
                          else slots.write(entry.id, recovery.save);
                          notify(t(locale, "saves.backupRestored"));
                        }),
                      )
                    }
                  >
                    {t(locale, "saves.restoreBackupBtn")}
                  </button>
                  <button
                    onClick={() =>
                      downloadText(
                        recovery.raw!,
                        `${project.id}-${entry.id}-recovery.json`,
                      )
                    }
                  >
                    {t(locale, "saves.exportBackupBtn")}
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
