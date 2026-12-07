import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { EngineRendererContext } from "./types";
import { resolveAsset, resolveScene } from "./media";
import { CharacterStage } from "./character";
import { evaluateCondition } from "./condition";
import { SequenceStage } from "./SequenceStage";
import { formatStoryText } from "./interpolation";
import type { ChoiceHint } from "./choiceHints";
import type { PendingChoiceFeedback } from "./runtime";
import type { ResolvedEvaluation } from "./evaluation";
import { t } from "./i18n";
export function EngineViewport({
  context,
  onAdvance,
  onChoose,
  onInput,
  children,
  visibleText,
  statusText,
  choiceHints,
  pendingFeedback,
  onDismissFeedback,
  evaluation,
  stageBackdrop,
  stageOverlay,
  onOpenFlowchart,
  onOpenGallery,
  onReturnTitle,
  locale = "zh-CN",
  sceneRuleTitle,
}: {
  context: EngineRendererContext;
  onAdvance: () => void;
  onChoose: (id: string) => void;
  onInput: (key: string, text: string) => void;
  children?: ReactNode;
  visibleText?: string;
  statusText?: string;
  choiceHints?: ChoiceHint[];
  pendingFeedback?: PendingChoiceFeedback | null;
  onDismissFeedback?: () => void;
  evaluation?: ResolvedEvaluation | null;
  stageBackdrop?: ReactNode;
  stageOverlay?: ReactNode;
  onOpenFlowchart?: () => void;
  onOpenGallery?: () => void;
  onReturnTitle?: () => void;
  locale?: string;
  sceneRuleTitle?: string;
}) {
  const { project, node, line, save, choices } = context;
  const input = line?.input;
  const questionImage =
    line?.image ||
    (!line
      ? [...(node?.lines ?? [])].reverse().find((l) => l.image)?.image
      : undefined);
  const lastLine = node?.lines?.[node.lines.length - 1];
  const activeCg = line ? line.cg : lastLine?.cg;
  const [stageError, setStageError] = useState<{
    id: string;
    message: string;
  }>();
  const terminal = project.sequences?.find(
    (s) => s.id === save.terminalSequence,
  );
  const nvl = (node?.readingMode ?? project.theme?.mode) === "nvl";
  const dialogueBox = useRef<HTMLDivElement>(null),
    currentText = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const box = dialogueBox.current,
      text = currentText.current;
    if (nvl && box && text)
      box.scrollTop +=
        text.getBoundingClientRect().top - box.getBoundingClientRect().top - 20;
  }, [nvl, node?.id, line?.id]);
  const previous =
    nvl && node
      ? node.lines.slice(0, line ? context.lineIndex : node.lines.length)
      : [];
  const pageStart = previous.reduce(
    (last, entry, i) => (entry.pageBreak ? i : last),
    0,
  );
  const paragraph = (text: string) => formatStoryText(text, save.variables);
  const insertMode = Boolean(node?.insertPerformance);
  return (
    <section
      className={`stage ${nvl ? "stage-nvl" : ""} ${node?.presentation === "dedication" && !context.save.presentation && !context.save.completed ? "dedication-stage" : ""}`}
      onClick={insertMode ? undefined : onAdvance}
    >
      {!insertMode &&
        (stageBackdrop ?? (
          <img
            key={node?.id}
            className="scene-image"
            src={
              node?.background
                ? resolveAsset(project, node.background)
                : resolveScene(project, sceneRuleTitle ?? node?.title ?? "")
            }
            alt={t(locale, "viewport.sceneAlt")}
            onError={(e) => {
              e.currentTarget.style.visibility = "hidden";
            }}
          />
        ))}
      {!insertMode && activeCg && (
        <img
          key={activeCg}
          className="scene-image scene-cg"
          src={resolveAsset(project, activeCg)}
          alt={t(locale, "viewport.sceneAlt")}
        />
      )}
      {!insertMode && !activeCg && <CharacterStage project={project} line={line} />}
      {stageOverlay}
      {questionImage && (
        <div className="question-media">
          <img
            className="question-image"
            src={resolveAsset(project, questionImage)}
            alt={t(locale, "viewport.questionImageAlt")}
          />
        </div>
      )}
      {terminal && (
        <div
          className="sequence-terminal"
          aria-label={t(locale, "viewport.terminalAria")}
        >
          <SequenceStage
            project={project}
            sequence={terminal}
            time={terminal.duration}
            playing={false}
            locale={locale}
            backdrop={
              node?.background
                ? resolveAsset(project, node.background)
                : resolveScene(project, sceneRuleTitle ?? node?.title ?? "")
            }
            line={line}
            onFailure={(message) => setStageError({ id: terminal.id, message })}
          />
        </div>
      )}
      {!insertMode && (
        <>
          <div className="scene-vignette" />
          <div className="scene-caption">
            <span>{node?.chapter || project.title}</span>
            <strong>{node?.title.replace(/^【|】$/g, "")}</strong>
          </div>
          <div className="dialogue-box" ref={dialogueBox}>
        {terminal && stageError?.id === terminal.id && (
          <p role="alert">{stageError.message}</p>
        )}
        <div className="speaker">
          {formatStoryText(
            line?.speaker || node?.speaker || t(locale, "viewport.defaultSpeaker"),
            save.variables,
          )}
        </div>
        <div className="dialogue-text">
          {nvl &&
            !line?.pageBreak &&
            previous
              .slice(pageStart)
              .filter(
                (l) =>
                  save.readLineIds.includes(l.id) &&
                  evaluateCondition(
                    l.condition,
                    save.variables,
                    save.visitedNodes,
                    save,
                  ),
              )
              .map((l) => (
                <p className="nvl-previous" key={l.id}>
                  {l.speaker && (
                    <strong>
                      {formatStoryText(l.speaker, save.variables)}
                      {locale.toLowerCase().startsWith("en") ? ": " : "： "}
                    </strong>
                  )}
                  {paragraph(l.text)}
                </p>
              ))}
          {pendingFeedback ? (
            <div
              className={`choice-feedback ${pendingFeedback.correct === true ? "correct" : pendingFeedback.correct === false ? "wrong" : ""}`}
              role="status"
              onClick={(e) => e.stopPropagation()}
            >
              <strong className="choice-feedback-badge">
                {pendingFeedback.correct === true
                  ? t(locale, "viewport.feedbackCorrect")
                  : pendingFeedback.correct === false
                    ? t(locale, "viewport.feedbackWrong")
                    : t(locale, "viewport.feedbackHint")}
              </strong>
              <p>{pendingFeedback.message}</p>
              {onDismissFeedback && (
                <button
                  type="button"
                  className="choice-feedback-action"
                  onClick={onDismissFeedback}
                >
                  {pendingFeedback.retryOnWrong
                    ? t(locale, "viewport.retryChoice")
                    : t(locale, "viewport.continueChoice")}
                </button>
              )}
            </div>
          ) : line ? (
            <>
              <span className="line-in" ref={currentText}>
                {visibleText ?? paragraph(line.text)}
              </span>
              {input && (
                <label
                  className="story-input"
                  onClick={(e) => e.stopPropagation()}
                >
                  {formatStoryText(input.label, save.variables)}
                  <input
                    aria-label={formatStoryText(input.label, save.variables)}
                    maxLength={input.maxLength}
                    value={String(save.variables[input.key] ?? "")}
                    onChange={(e) => onInput(input.key, e.target.value)}
                  />
                </label>
              )}
            </>
          ) : choiceHints?.length || choices.length ? (
            <div className="choice-list">
              {(
                choiceHints ??
                choices.map((choice) => ({ choice, allowed: true, reason: "" }))
              ).map(({ choice: c, allowed, reason }, i) => (
                <button
                  key={c.id}
                  data-choice-id={c.id}
                  disabled={!allowed}
                  onClick={(e) => {
                    e.stopPropagation();
                    onChoose(c.id);
                  }}
                >
                  <b>{String.fromCharCode(65 + i)}</b>
                  <span>{formatStoryText(c.label, save.variables)}</span>
                  {reason && <small>{reason}</small>}
                </button>
              ))}
              {!!choiceHints?.length && !choices.length && (
                <p role="status">{t(locale, "viewport.noChoices")}</p>
              )}
            </div>
          ) : evaluation ? (
            <div className="evaluation-card">
              <div className="evaluation-header">
                <span>
                  {evaluation.profileTitle ||
                    t(locale, "viewport.evalDefault")}
                </span>
                <strong>
                  {evaluation.score}
                  {evaluation.maxScore !== undefined
                    ? ` / ${evaluation.maxScore}`
                    : t(locale, "viewport.scoreUnit")}
                </strong>
              </div>
              {(evaluation.grade || evaluation.title) && (
                <div className="evaluation-tier">
                  {evaluation.grade && (
                    <span className="evaluation-grade">{evaluation.grade}</span>
                  )}
                  {evaluation.title && <strong>{evaluation.title}</strong>}
                </div>
              )}
              {evaluation.summary && <p>{evaluation.summary}</p>}
              {(evaluation.target || node?.next || node?.routes?.length) && (
                <small>{t(locale, "viewport.evalNextHint")}</small>
              )}
            </div>
          ) : (
            <span className="continue-card">
              {statusText ??
                (node?.next || node?.routes?.length
                  ? t(locale, "viewport.nodeEndDefault")
                  : t(locale, "player.statusEnding"))}
              <small>
                {node?.next || node?.routes?.length
                  ? t(locale, "viewport.continuePrompt")
                  : t(locale, "viewport.endingPrompt")}
              </small>
              {node?.ending &&
                !node?.next &&
                !node?.routes?.length &&
                (onOpenFlowchart || onOpenGallery || onReturnTitle) && (
                  <div
                    className="ending-actions"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {onOpenFlowchart && (
                      <button type="button" onClick={onOpenFlowchart}>
                        {t(locale, "viewport.openFlowchart")}
                      </button>
                    )}
                    {onOpenGallery && (
                      <button type="button" onClick={onOpenGallery}>
                        {t(locale, "viewport.openGallery")}
                      </button>
                    )}
                    {onReturnTitle && (
                      <button type="button" onClick={onReturnTitle}>
                        {t(locale, "viewport.returnTitle")}
                      </button>
                    )}
                  </div>
                )}
            </span>
          )}
        </div>
      </div>
        </>
      )}
      {children}
    </section>
  );
}
