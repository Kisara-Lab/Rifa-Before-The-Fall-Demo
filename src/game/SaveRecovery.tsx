import { describeError } from "../engine/errors";
import { detectBrowserLocale, registeredLocales, t } from "../engine/i18n";
import { useMemo, useState } from "react";
import type { EngineSave, StoryProject } from "../engine/types";
import { createSave, slotKey } from "../engine/save";
import { PlayerSlots, type PlayerStorage } from "./persistence";
import { PlayerDialog } from "./PlayerDialog";
import { SavePanel, downloadText } from "./SavePanel";
export function SaveRecovery({
  project,
  storage,
  error,
  onTemporary,
  onRecover,
  locale,
}: {
  project: StoryProject;
  storage: PlayerStorage;
  error: string;
  onTemporary: () => void;
  onRecover: (save: EngineSave) => void;
  locale?: string;
}) {
  const activeLocale =
    locale || detectBrowserLocale(registeredLocales(), "zh-CN");
  const slots = useMemo(
    () => new PlayerSlots(project, storage),
    [project, storage],
  );
  const [confirm, setConfirm] = useState<{
    message: string;
    action: () => void;
  }>();
  const [message, setMessage] = useState("");
  return (
    <main className="player-root recovery-error">
      <h1>{t(activeLocale, "recovery.title")}</h1>
      <p role="alert">{error}</p>
      <p>{t(activeLocale, "recovery.desc")}</p>
      <button onClick={onTemporary}>
        {t(activeLocale, "recovery.openTemp")}
      </button>
      <button
        onClick={() => {
          try {
            downloadText(
              storage.getItem(slotKey(project.id)) ?? "",
              `${project.id}-damaged-auto.json`,
            );
          } catch (e) {
            setMessage(describeError(e));
          }
        }}
      >
        {t(activeLocale, "recovery.exportDamaged")}
      </button>
      <button
        onClick={() =>
          setConfirm({
            message: t(activeLocale, "recovery.freshConfirm"),
            action: () => onRecover(createSave(project)),
          })
        }
      >
        {t(activeLocale, "recovery.freshBtn")}
      </button>
      {message && <p role="alert">{message}</p>}
      <SavePanel
        project={project}
        slots={slots}
        confirm={(message, action) => setConfirm({ message, action })}
        onLoad={onRecover}
        notify={setMessage}
        locale={activeLocale}
      />
      {confirm && (
        <PlayerDialog
          title={t(activeLocale, "player.confirmTitle")}
          onClose={() => setConfirm(undefined)}
          locale={activeLocale}
        >
          <p>{confirm.message}</p>
          <button autoFocus onClick={() => setConfirm(undefined)}>
            {t(activeLocale, "player.cancel")}
          </button>
          <button
            onClick={() => {
              const action = confirm.action;
              setConfirm(undefined);
              try {
                action();
              } catch (e) {
                setMessage(
                  t(activeLocale, "recovery.failed", {
                    err: describeError(e),
                  }),
                );
              }
            }}
          >
            {t(activeLocale, "player.confirm")}
          </button>
        </PlayerDialog>
      )}
    </main>
  );
}
