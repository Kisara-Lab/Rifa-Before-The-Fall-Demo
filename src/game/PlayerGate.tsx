import { useEffect, useRef, useState, type ReactNode } from "react";
import { detectBrowserLocale, registeredLocales, t } from "../engine";
import {
  guardedStorage,
  memoryStorage,
  type PlayerStorage,
} from "./persistence";
export function PlayerGate({
  id,
  locale,
  children,
}: {
  id: string;
  locale?: string;
  children: (
    storage: PlayerStorage,
    release: () => void,
    temporary: boolean,
  ) => ReactNode;
}) {
  const activeLocale =
    locale || detectBrowserLocale(registeredLocales(), "zh-CN");
  const [attempt, setAttempt] = useState(0),
    [status, setStatus] = useState("waiting"),
    [temporary, setTemporary] = useState(false);
  const allowed = useRef(false),
    release = useRef<() => void>(() => {});
  const [storage, setStorage] = useState<PlayerStorage>();
  useEffect(() => {
    if (temporary) {
      setStorage(memoryStorage());
      setStatus("ready");
      return;
    }
    let alive = true;
    if (!navigator.locks) {
      setStatus("unsupported");
      return;
    }
    setStatus("waiting");
    void navigator.locks
      .request(
        `magickisa:player:${id}`,
        { mode: "exclusive", ifAvailable: true },
        async (lock) => {
          if (!alive) return;
          if (!lock) {
            setStatus("busy");
            return;
          }
          try {
            const guarded = guardedStorage(
              window.localStorage,
              () => allowed.current,
            );
            allowed.current = true;
            setStorage(guarded);
            setStatus("ready");
            await new Promise<void>((resolve) => {
              release.current = resolve;
            });
          } catch {
            if (alive) setStatus("unsupported");
          } finally {
            allowed.current = false;
          }
        },
      )
      .catch(() => {
        if (alive) setStatus("unsupported");
      });
    return () => {
      alive = false;
      allowed.current = false;
      release.current();
    };
  }, [id, attempt, temporary]);
  const giveUp = () => {
    allowed.current = false;
    release.current();
    setStorage(undefined);
    setStatus("released");
  };
  if (status === "ready" && storage)
    return <>{children(storage, giveUp, temporary)}</>;
  return (
    <main className="player-gate">
      <h1>
        {status === "unsupported"
          ? t(activeLocale, "gate.unsupportedTitle")
          : t(activeLocale, "gate.busyTitle")}
      </h1>
      <p>
        {status === "unsupported"
          ? t(activeLocale, "gate.unsupportedDesc")
          : t(activeLocale, "gate.busyDesc")}
      </p>
      <button onClick={() => setAttempt((n) => n + 1)}>
        {t(activeLocale, "gate.claimBtn")}
      </button>
      <button onClick={() => setTemporary(true)}>
        {t(activeLocale, "gate.tempBtn")}
      </button>
    </main>
  );
}
