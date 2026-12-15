import { useMemo } from "react";
import { t } from "../engine/i18n";
import { analyzeGraph } from "../engine/graph";
import type { SaveState, StoryProject } from "../engine/types";

export interface PlayerFlowchartProps {
  project: StoryProject;
  save: SaveState;
  onJump: (nodeId: string) => void;
  locale?: string;
}

export function PlayerFlowchart({
  project,
  save,
  onJump,
  locale = "zh-CN",
}: PlayerFlowchartProps) {
  const visited = useMemo(
    () => new Set(save.visitedNodes),
    [save.visitedNodes],
  );
  const endings = useMemo(
    () => new Set(save.completedEndings),
    [save.completedEndings],
  );
  const graph = useMemo(() => analyzeGraph(project, locale), [project, locale]);

  const chapters = useMemo(() => {
    const map = new Map<string, typeof project.nodes>();
    for (const n of project.nodes) {
      if (n.presentation === "dedication" || n.playable === false) continue;
      const ch = n.chapter?.trim() || t(locale, "flowchart.defaultChapter");
      const list = map.get(ch) ?? [];
      list.push(n);
      map.set(ch, list);
    }
    return [...map.entries()];
  }, [project.nodes, locale]);

  const exploredCount = project.nodes.filter(
    (n) =>
      n.presentation !== "dedication" &&
      n.playable !== false &&
      visited.has(n.id),
  ).length;
  const totalCount = project.nodes.filter(
    (n) => n.presentation !== "dedication" && n.playable !== false,
  ).length;
  const totalEndings = project.nodes.filter((n) => n.ending).length;

  return (
    <div className="player-flowchart">
      <p className="player-flowchart-summary">
        {t(locale, "flowchart.summary", {
          explored: exploredCount,
          total: totalCount,
          endings: endings.size,
          totalEndings,
        })}
      </p>
      {chapters.map(([chapterName, nodes]) => (
        <section key={chapterName} className="player-flowchart-chapter">
          <h4>{chapterName}</h4>
          <div className="player-flowchart-nodes">
            {nodes.map((n) => {
              const isVisited = visited.has(n.id);
              const isCurrent = save.nodeId === n.id;
              const outgoing = graph.outgoing.get(n.id) ?? [];
              const endingUnlocked = n.ending && endings.has(n.ending);
              return (
                <button
                  key={n.id}
                  type="button"
                  disabled={!isVisited || n.playable === false}
                  className={`player-flow-node ${isVisited ? "is-visited" : "is-locked"} ${isCurrent ? "is-current" : ""} ${n.ending ? "is-ending" : ""}`}
                  onClick={() => {
                    if (n.playable !== false) onJump(n.id);
                  }}
                >
                  <div className="player-flow-node-head">
                    <strong>
                      {isVisited ? n.title : t(locale, "flowchart.lockedTitle")}
                    </strong>
                    {isCurrent && (
                      <span className="player-flow-badge">
                        {t(locale, "flowchart.current")}
                      </span>
                    )}
                    {n.ending && (
                      <span className="player-flow-badge is-end">
                        {endingUnlocked
                          ? t(locale, "flowchart.endingUnlocked")
                          : t(locale, "flowchart.endingLocked")}
                      </span>
                    )}
                  </div>
                  {isVisited && outgoing.length > 0 && (
                    <small className="player-flow-edges">
                      {t(locale, "flowchart.branches", {
                        edges: outgoing
                          .map((e) => e.label || e.to)
                          .join(" / "),
                      })}
                    </small>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
