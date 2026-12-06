import { evaluateCondition } from "../engine/condition";
import type { SaveState, SceneHotspot } from "../engine/types";

export interface HotspotLayerProps {
  nodeId: string;
  hotspots: SceneHotspot[] | undefined;
  save: SaveState;
  onTrigger: (hotspotId: string) => void;
}

export function HotspotLayer({
  nodeId,
  hotspots,
  save,
  onTrigger,
}: HotspotLayerProps) {
  if (!hotspots?.length) return null;

  const visible = hotspots.filter((h) => {
    const usedKey = `__hotspot_${nodeId}_${h.id}`;
    if (h.once && save.variables[usedKey]) return false;
    if (
      h.condition &&
      !evaluateCondition(h.condition, save.variables, save.visitedNodes, save)
    )
      return false;
    return true;
  });

  if (!visible.length) return null;

  return (
    <div className="hotspot-layer" role="region" aria-label="场景交互热点">
      {visible.map((h) => {
        const visited = Boolean(h.target && save.visitedNodes.includes(h.target));
        const isPriority = Boolean(h.condition);
        return (
          <button
            key={h.id}
            type="button"
            className={`hotspot-btn${visited ? " is-visited" : ""}${isPriority ? " is-priority" : ""}`}
            style={{
              left: `${h.x}%`,
              top: `${h.y}%`,
            }}
            onClick={(e) => {
              e.stopPropagation();
              onTrigger(h.id);
            }}
          >
            <span className="hotspot-pin" aria-hidden="true">
              <i className="hotspot-ping" />
            </span>
            <span className="hotspot-label">{h.label}</span>
            {visited && !isPriority && (
              <span className="hotspot-visited">✓ 已调查</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
