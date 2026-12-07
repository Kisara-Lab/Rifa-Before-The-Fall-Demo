import { useEffect, useRef, type ReactNode } from "react";
import { t } from "../engine";
export function PlayerDialog({
  title,
  onClose,
  children,
  locale = "zh-CN",
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  locale?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    ref.current?.showModal();
    return () => {
      ref.current?.close();
      if (previous?.isConnected) previous.focus();
      else
        document
          .querySelector<HTMLElement>(
            ".player-actions button:last-child, [data-action=new-game]",
          )
          ?.focus();
    };
  }, []);
  return (
    <dialog
      className="player-dialog"
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close.current();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close.current();
      }}
    >
      <header>
        <h2>{title}</h2>
        <button
          aria-label={t(locale, "player.closePanelAria")}
          title={t(locale, "player.closePanelAria")}
          onClick={onClose}
        >
          {t(locale, "player.closePanel")}
        </button>
      </header>
      <div className="player-dialog-content">{children}</div>
    </dialog>
  );
}
