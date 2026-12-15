import { describeError } from "../engine/errors";
import { defaultPresentationDuration, resolveAsset } from "../engine/media";
import {
  mapProjectResources,
  deploymentResource,
} from "../engine/projectResources";
import { requireModernProfile, requireModernProject } from "../engine/support";
import { explainBranches, explainNext } from "../engine/investigation";
import React, { useEffect, useRef, useState } from "react";
import { RouteRecorder } from "../engine/routeRecorder";
import { createConditionDiagnostics } from "../engine/logicDiagnostics";
import { createRoot } from "react-dom/client";
const send = (data) => parent.postMessage(data, location.origin);
// Preview sessions never write the player's real saves, notes, or audio settings.
const memory = new Map();
Object.defineProperty(window, "localStorage", {
  value: {
    getItem: (k) => memory.get(k) ?? null,
    setItem: (k, v) => memory.set(k, String(v)),
    removeItem: (k) => memory.delete(k),
    clear: () => memory.clear(),
    key: (i) => [...memory.keys()][i] ?? null,
    get length() {
      return memory.size;
    },
  },
});
let project,
  recorder,
  profile,
  root,
  store,
  generation = 0;
const workspaceId = new URLSearchParams(location.search).get("workspaceId");
const fileUrl = (ref) =>
  !ref || ref.startsWith("/__studio/media/")
    ? ref
    : deploymentResource(
        ref,
        `/__studio/media/${profile}${workspaceId ? "/@" + workspaceId : ""}/`,
      );
function previewProject(input) {
  return mapProjectResources(input, fileUrl);
}
function Director({ Component, data }) {
  const [time, setTime] = useState(data.time || 0),
    [playing, setPlaying] = useState(false),
    audio = useRef(null),
    requestedTime = useRef(data.time || 0);
  const mediaConfig =
    data.mode === "ending" ? project.media?.ending : project.media?.opening;
  const hasAudio =
    (data.mode === "opening" || data.mode === "ending") &&
    Boolean(mediaConfig?.audio);
  useEffect(() => {
    const listener = (e) => {
      if (e.origin !== location.origin || e.source !== parent) return;
      if (e.data.type === "studio:time") {
        requestedTime.current = e.data.time;
        setTime(e.data.time);
        if (audio.current && audio.current.readyState)
          audio.current.currentTime = e.data.time;
      }
      if (e.data.type === "studio:play") {
        if (e.data.play) {
          if (hasAudio) {
            const p = audio.current?.play();
            if (p && typeof p.then === "function") {
              p.then(() => {
                setPlaying(true);
                send({ type: "studio:playing", playing: true });
              }).catch((err) => {
                setPlaying(false);
                send({ type: "studio:playing", playing: false });
                send({
                  type:
                    err.name === "NotAllowedError"
                      ? "studio:notice"
                      : "studio:error",
                  error:
                    err.name === "NotAllowedError"
                      ? "预览音频被浏览器阻止，请在预览画面中点击后重试播放。"
                      : `音频无法播放：${describeError(err)}`,
                });
              });
            } else {
              setPlaying(false);
              send({ type: "studio:playing", playing: false });
            }
          } else if (data.mode === "opening" || data.mode === "ending") {
            setPlaying(true);
            send({ type: "studio:playing", playing: true });
          } else {
            setPlaying(false);
            send({ type: "studio:playing", playing: false });
          }
        } else {
          audio.current?.pause();
          setPlaying(false);
          send({ type: "studio:playing", playing: false });
        }
      }
    };
    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, [hasAudio, data.mode]);
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const update = () => {
      requestedTime.current = a.currentTime;
      setTime(a.currentTime);
      send({
        type: "studio:time",
        time: a.currentTime,
      });
    };
    const onPlay = () => {
      setPlaying(true);
      send({ type: "studio:playing", playing: true });
    };
    const onPause = () => {
      setPlaying(false);
      send({ type: "studio:playing", playing: false });
    };
    a.addEventListener("timeupdate", update);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    const ended = () => {
      setPlaying(false);
      send({ type: "studio:playing", playing: false });
      send({
        type: "studio:skip",
      });
    };
    a.addEventListener("ended", ended);
    return () => {
      a.removeEventListener("timeupdate", update);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("ended", ended);
    };
  }, [hasAudio]);
  useEffect(() => {
    if (
      !playing ||
      hasAudio ||
      (data.mode !== "opening" && data.mode !== "ending")
    )
      return;
    const duration = defaultPresentationDuration(project.media, data.mode);
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.max(0, (now - last) / 1000);
      last = now;
      const next = Math.min(duration, requestedTime.current + dt);
      requestedTime.current = next;
      setTime(next);
      send({ type: "studio:time", time: next });
      if (next >= duration) {
        window.clearInterval(timer);
        setPlaying(false);
        send({ type: "studio:playing", playing: false });
        send({ type: "studio:skip" });
      }
    }, 33);
    return () => window.clearInterval(timer);
  }, [playing, hasAudio, data.mode]);
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const loaded = () => {
      a.currentTime = requestedTime.current;
    };
    a.addEventListener("loadedmetadata", loaded);
    return () => a.removeEventListener("loadedmetadata", loaded);
  }, []);
  return (
    <Component
      project={project}
      mode={data.mode}
      time={time}
      pageIndex={data.pageIndex || 0}
      audioRef={audio}
      resolveAsset={(s) => fileUrl(resolveAsset(project, s))}
      onSkip={() => {
        audio.current?.pause();
        setPlaying(false);
        send({ type: "studio:playing", playing: false });
        send({
          type: "studio:skip",
        });
      }}
    />
  );
}
window.addEventListener("message", async (e) => {
  if (e.origin !== location.origin || e.source !== parent) return;
  try {
    const d = e.data;
    if (d.type === "studio:load") {
      const current = ++generation;
      requireModernProfile(d.profile);
      requireModernProject(d.project);
      profile = "modern";
      project = previewProject(d.project);
      memory.clear();
      recorder?.cancel();
      recorder = null;
      send({ type: "studio:recording", active: false });
      store?.destroy();
      store = null;
      root?.unmount();
      window.__MAGICKISA_ENGINE__ = null;
      document.getElementById("root").innerHTML = "";
      root = createRoot(document.getElementById("root"));
      await import("../styles.css");
      if (d.mode !== "scene") {
        const Component = (await import("../engine/ReleasePresentation"))
          .ReleasePresentation;
        if (current !== generation) return;
        root.render(<Director Component={Component} data={d} />);
        return;
      }
      {
        await import("../restored.css");
        const { EngineStore } = await import("../engine/store");
        const { GameSession } = await import("../game/GameApp");
        if (current !== generation) return;
        const diagnostics = createConditionDiagnostics(project);
        store = new EngineStore(project, {
          persist: false,
          slotId: "studio-preview",
          initialSave: d.testState,
          observeCondition: diagnostics.observeCondition,
          onSkipLine: diagnostics.onSkipLine,
        });
        if (!d.testState)
          store.jump(d.nodeId || project.startNodeId, d.line || 0);
        store.subscribe(() =>
          send({
            type: "studio:state",
            save: store.getSnapshot(),
          }),
        );
        root.render(<GameSession store={store} embedded mapResource={fileUrl} />);
        send({
          type: "studio:state",
          save: store.getSnapshot(),
        });
        const explain = () => {
          send({
            type: "studio:diagnostics",
            diagnostics: diagnostics.snapshot(),
          });
          send({
            type: "studio:explanation",
            nodeId: store.runtime.node.id,
            completed: store.getSnapshot().completed,
            explanations: explainBranches(
              project,
              store.runtime.node,
              store.getSnapshot(),
            ),
            next: explainNext(project, store.runtime.node, store.getSnapshot()),
          });
        };
        store.subscribe(explain);
        explain();
      }
    }
    if (d.type === "studio:variable") {
      if (store) store.setVariable(d.key, d.value);
    }
    if (d.type === "studio:record" && store) {
      if (d.start) {
        recorder?.cancel();
        recorder = new RouteRecorder(store);
        send({ type: "studio:recording", active: true });
      } else if (recorder) {
        const stopped = recorder;
        recorder = null;
        send({ type: "studio:recording", active: false });
        send({
          type: "studio:recorded",
          test: stopped.stop(d.name || "预览录制路线"),
        });
      }
    }
    if (d.type === "studio:explain" && store?.runtime.node)
      send({
        type: "studio:explanation",
        nodeId: store.runtime.node.id,
        completed: store.getSnapshot().completed,
        explanations: explainBranches(
          project,
          store.runtime.node,
          store.getSnapshot(),
        ),
        next: explainNext(project, store.runtime.node, store.getSnapshot()),
      });
  } catch (error) {
    send({
      type: e.data.type === "studio:record" ? "studio:notice" : "studio:error",
      error:
        e.data.type === "studio:record"
          ? `路线录制：${describeError(error)}`
          : describeError(error),
    });
  }
});
send({ type: "studio:ready" });
