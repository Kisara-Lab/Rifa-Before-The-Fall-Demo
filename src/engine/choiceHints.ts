import type { EngineSave, StoryChoice, StoryNode } from "./types";
import { applyEffects } from "./effects";
import { evaluateCondition } from "./condition";
import { t } from "./i18n";
export interface ChoiceHint {
  choice: StoryChoice;
  allowed: boolean;
  reason: string;
}
/** Availability remains owned by the runtime; hints never enable an option. */
export function choiceHints(
  node: StoryNode,
  save: EngineSave,
  available: StoryChoice[],
  locale = "zh-CN",
): ChoiceHint[] {
  const ids = new Set(available.map((c) => c.id));
  return (node.choices ?? []).map((choice) => {
    const allowed = ids.has(choice.id);
    let reason = "";
    if (!allowed) {
      if (choice.once && save.usedChoices.includes(choice.id))
        reason = t(locale, "choice.onceUsed");
      else {
        try {
          const basis = save.completed
            ? save
            : applyEffects(save, node.onComplete);
          reason = evaluateCondition(
            choice.condition,
            basis.variables,
            basis.visitedNodes,
            basis,
          )
            ? t(locale, "choice.targetLocked")
            : t(locale, "choice.conditionFailed");
        } catch {
          reason = t(locale, "choice.evalError");
        }
      }
    }
    return { choice, allowed, reason };
  });
}
