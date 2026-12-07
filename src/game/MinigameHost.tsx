import { useEffect, useRef } from "react";
import { t } from "../engine";
import type {
  MinigameDefinition,
  MinigameResult,
  Value,
  Variables,
} from "../engine/types";
import {
  minigameRegistry,
  MINIGAME_INIT_MESSAGE,
  MINIGAME_PROGRESS_MESSAGE,
  MINIGAME_FINISH_MESSAGE,
} from "../engine/minigame";
import { validPublicLink } from "../engine/links";
import "../engine/minigames/SpaceShooterMinigame";
import "../engine/minigames/RpsDuelMinigame";

export function MinigameHost({
  definition,
  config = {},
  variables,
  onProgress,
  onFinish,
  onCancel,
  locale = "zh-CN",
}: {
  definition: MinigameDefinition;
  config?: Record<string, Value>;
  variables: Variables;
  onProgress?: (patch: { score?: number; variables?: Variables }) => void;
  onFinish: (result: MinigameResult) => void;
  onCancel: () => void;
  locale?: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const mergedConfig = { ...definition.config, ...config };

  useEffect(() => {
    if (definition.mode !== "iframe") return;
    const listener = (e: MessageEvent) => {
      if (e.source !== iframeRef.current?.contentWindow) return;
      const data = e.data;
      if (!data || typeof data !== "object") return;
      if (data.type === MINIGAME_PROGRESS_MESSAGE) {
        onProgress?.({
          score: typeof data.score === "number" ? data.score : undefined,
          variables:
            data.variables && typeof data.variables === "object"
              ? (data.variables as Variables)
              : undefined,
        });
      }
      if (data.type === MINIGAME_FINISH_MESSAGE) {
        const outcome =
          data.outcome === "win" ||
          data.outcome === "lose" ||
          data.outcome === "quit"
            ? data.outcome
            : "win";
        onFinish({
          outcome,
          score: typeof data.score === "number" ? data.score : undefined,
          variables:
            data.variables && typeof data.variables === "object"
              ? (data.variables as Variables)
              : undefined,
        });
      }
    };
    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, [definition.mode, onFinish, onProgress]);

  const Component =
    definition.mode === "registered" && definition.componentId
      ? minigameRegistry.get(definition.componentId)
      : undefined;

  return (
    <div className="minigame-host" role="dialog" aria-label={definition.title}>
      <header className="minigame-host-header">
        <strong>{definition.title}</strong>
        <button type="button" onClick={onCancel}>
          {t(locale, "minigame.exit")}
        </button>
      </header>
      <div className="minigame-host-body">
        {definition.mode === "registered" ? (
          Component ? (
            <Component
              definition={definition}
              config={mergedConfig}
              variables={variables}
              onProgress={onProgress}
              onFinish={onFinish}
              onCancel={onCancel}
              locale={locale}
            />
          ) : (
            <div className="minigame-error" role="alert">
              <p>
                {t(locale, "minigame.notFound", {
                  id: definition.componentId || t(locale, "minigame.unspecified"),
                })}
              </p>
              <button type="button" onClick={onCancel}>
                {t(locale, "minigame.back")}
              </button>
            </div>
          )
        ) : definition.src && validPublicLink(definition.src) ? (
          <iframe
            ref={iframeRef}
            title={definition.title}
            src={definition.src}
            sandbox="allow-scripts allow-same-origin"
            className="minigame-iframe"
            onLoad={() => {
              iframeRef.current?.contentWindow?.postMessage(
                {
                  type: MINIGAME_INIT_MESSAGE,
                  id: definition.id,
                  config: mergedConfig,
                  variables,
                },
                "*",
              );
            }}
          />
        ) : (
          <div className="minigame-error" role="alert">
            <p>
              {t(locale, "minigame.invalidUrl", {
                url: definition.src || t(locale, "minigame.unfilled"),
              })}
            </p>
            <button type="button" onClick={onCancel}>
              {t(locale, "minigame.back")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
