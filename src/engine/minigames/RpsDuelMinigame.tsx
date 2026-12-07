import { useMemo, useState } from "react";
import { t } from "../i18n";
import { minigameRegistry, type MinigameComponentProps } from "../minigame";
import {
  RPS_EMOJI,
  RPS_HANDS,
  createRpsState,
  parseRpsConfig,
  pickOpponentHand,
  resolveRpsRound,
  rpsHandLabel,
  type RpsHand,
} from "./rpsLogic";

export function RpsDuelMinigame({
  definition,
  config,
  variables,
  onProgress,
  onFinish,
  locale = "zh-CN",
}: MinigameComponentProps) {
  const parsed = useMemo(
    () => parseRpsConfig(config, locale),
    [config, locale],
  );
  const [state, setState] = useState(() => createRpsState(parsed));
  const [doubleDown, setDoubleDown] = useState(false);
  const [nextOpponentHand, setNextOpponentHand] = useState<RpsHand>(() =>
    pickOpponentHand(createRpsState(parsed), parsed),
  );

  const hasHint = !!(parsed.hintVariable && variables[parsed.hintVariable]);
  const lastLog = state.history.at(-1);

  const play = (hand: RpsHand) => {
    if (state.finishedOutcome) return;
    const next = resolveRpsRound(
      state,
      hand,
      nextOpponentHand,
      doubleDown,
      parsed,
    );
    setState(next);
    setDoubleDown(false);
    onProgress?.({ score: next.score });
    if (!next.finishedOutcome) {
      setNextOpponentHand(pickOpponentHand(next, parsed));
    }
  };

  return (
    <div className="minigame-rps">
      <div className="rps-hud">
        <div>
          <strong>{parsed.opponentName}</strong>
          <span className="rps-stars">
            {"★".repeat(state.opponentHp)}
            {"☆".repeat(Math.max(0, parsed.opponentHp - state.opponentHp))}
          </span>
        </div>
        <div className="rps-center-meta">
          <span>
            {definition.title} ·{" "}
            {t(locale, "rps.round", {
              round: state.round + (state.finishedOutcome ? 0 : 1),
            })}
          </span>
          <strong>
            {parsed.mode === "restricted"
              ? t(locale, "rps.restricted")
              : t(locale, "rps.classic")}{" "}
            · {t(locale, "rps.score", { score: state.score })}
          </strong>
        </div>
        <div>
          <strong>{t(locale, "rps.you")}</strong>
          <span className="rps-stars">
            {"★".repeat(state.playerHp)}
            {"☆".repeat(Math.max(0, parsed.playerHp - state.playerHp))}
          </span>
        </div>
      </div>

      {!state.finishedOutcome && (
        <div className="rps-tell">
          <p>{parsed.tells[nextOpponentHand]}</p>
          {hasHint && (
            <p className="rps-hint" role="status">
              {t(locale, "rps.hintPrefix", {
                name: parsed.opponentName,
              })}{" "}
              <strong>
                {RPS_EMOJI[nextOpponentHand]}{" "}
                {rpsHandLabel(nextOpponentHand, locale)}
              </strong>
            </p>
          )}
        </div>
      )}

      {lastLog && (
        <div className={`rps-last-round ${lastLog.result}`} role="status">
          {t(locale, "rps.roundLog", {
            round: lastLog.round,
            player: `${RPS_EMOJI[lastLog.player]} ${rpsHandLabel(lastLog.player, locale)}`,
            name: parsed.opponentName,
            opponent: `${RPS_EMOJI[lastLog.opponent]} ${rpsHandLabel(lastLog.opponent, locale)}`,
          })}{" "}
          <strong>
            {lastLog.result === "win"
              ? `${t(locale, "rps.win")}${lastLog.doubleDown ? t(locale, "rps.doubleTag") : ""}`
              : lastLog.result === "lose"
                ? `${t(locale, "rps.lose")}${lastLog.doubleDown ? t(locale, "rps.doubleTag") : ""}`
                : t(locale, "rps.draw")}
          </strong>
        </div>
      )}

      {state.finishedOutcome ? (
        <div className="rps-result">
          <strong>
            {state.finishedOutcome === "win"
              ? t(locale, "rps.resultWin")
              : t(locale, "rps.resultLose")}
          </strong>
          <p>
            {t(locale, "rps.finalSummary", {
              score: state.score,
              playerHp: state.playerHp,
              opponentHp: state.opponentHp,
            })}
          </p>
          <button
            type="button"
            className="rps-finish-btn"
            onClick={() =>
              onFinish({
                outcome: state.finishedOutcome!,
                score: state.score,
              })
            }
          >
            {t(locale, "rps.finish")}
          </button>
        </div>
      ) : (
        <>
          {parsed.allowDoubleDown && (
            <label className="rps-double-toggle">
              <input
                type="checkbox"
                checked={doubleDown}
                onChange={(e) => setDoubleDown(e.target.checked)}
              />
              {t(locale, "rps.doubleToggle")}
            </label>
          )}
          <div className="rps-hands">
            {RPS_HANDS.map((hand) => {
              const count = state.playerCards[hand];
              const disabled =
                parsed.mode === "restricted" && count <= 0;
              return (
                <button
                  key={hand}
                  type="button"
                  className="rps-hand-btn"
                  disabled={disabled}
                  onClick={() => play(hand)}
                >
                  <span className="rps-emoji">{RPS_EMOJI[hand]}</span>
                  <span>{rpsHandLabel(hand, locale)}</span>
                  {parsed.mode === "restricted" && (
                    <small>{t(locale, "rps.cardsLeft", { count })}</small>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

minigameRegistry.set("rps-duel", RpsDuelMinigame);
