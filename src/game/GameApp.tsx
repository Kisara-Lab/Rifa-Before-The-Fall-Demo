import { describeError } from "../engine/errors";
import {
  applyLocalePack,
  detectBrowserLocale,
  normalizeLocale,
  registeredLocales,
  resolveHistoryDisplay,
  t,
} from "../engine/i18n";
import {
  menuLabels,
  uiLabel,
  featureEnabled,
  notificationKey,
} from "../engine/uiConfig";
import { usePlayerNotices } from "./usePlayerNotices";
import { choiceHints } from "../engine/choiceHints";
import { formatStoryText } from "../engine/interpolation";
import { PlayerGate } from "./PlayerGate";
import { useVoice } from "./useVoice";
import { SequencePlayer } from "../engine/SequenceStage";
import { GalleryPanel } from "./GalleryPanel";
import {
  mapProjectResources,
  deploymentResource,
} from "../engine/projectResources";
import { SaveRecovery } from "./SaveRecovery";
import { PlayerDialog } from "./PlayerDialog";
import { MinigameHost } from "./MinigameHost";
import { HeruOverlay } from "./HeruOverlay";
import { ParallaxStage } from "./ParallaxStage";
import { HotspotLayer } from "./HotspotLayer";
import { PlayerFlowchart } from "./PlayerFlowchart";
import { StemAudioPlayer } from "./StemAudioPlayer";
import { InsertPerformanceHost } from "../engine/InsertPerformanceHost";
import type {
  LocalePack,
  MinigameDefinition,
  ProjectLocaleOption,
} from "../engine/types";
import {
  PlayerSlots,
  memoryStorage,
  saveSummary,
  type PlayerStorage,
} from "./persistence";
import {
  defaultPreferences,
  readPreferences,
  preferenceKey,
  graphemes,
  type PlayerPreferences,
} from "./preferences";
import { ReadingSettings } from "./ReadingSettings";
import { SavePanel, downloadText } from "./SavePanel";
import { MaterialReader } from "./MaterialReader";
import { explainNext } from "../engine/investigation";
import "./player.css";
import {
  useCallback,
  useMemo,
  type CSSProperties,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { EngineStore } from "../engine/store";
import { slotKey } from "../engine/save";
import { hasPlayerProgress } from "../engine/recovery.js";
import { assertProject, localePackSchema } from "../engine/schema";
import { selectContext, selectUnlockedMaterials } from "../engine/selectors";
import { resolveAsset } from "../engine/media";
import { resolvePlayback, playbackVolume } from "../engine/playback.js";
import { GalleryAudio } from "../engine/GalleryAudio";
import { materialCategory } from "../engine/resource.js";
import { EngineViewport } from "../engine/EngineViewport";
import { TitleScreenHost } from "../engine/TitleScreenHost";
import { EngineSplash } from "../engine/EngineSplash";
import { ReleasePresentation } from "../engine/ReleasePresentation";
import { PresentationHost } from "../engine/PresentationHost";
import type { StoryProject, Value, Condition } from "../engine/types";
import { evaluateCondition } from "../engine/condition";

declare global {
  interface Window {
    __MAGICKISA_ENGINE__?: EngineStore;
    __MAGICKISA_DEBUG__?: {
      snapshot: () => unknown;
      setVariable: (k: string, v: Value) => void;
      jump: (id: string) => void;
      project: StoryProject;
      getVariables: () => Record<string, Value>;
      testCondition: (condition: Condition) => boolean;
    };
  }
}
function resolveStoredProjectLocale(project: StoryProject): string {
  const codes = project.i18n?.locales.map((l) => l.code) ?? ["zh-CN"];
  const fallback = detectBrowserLocale(
    codes,
    project.i18n?.defaultLocale ?? "zh-CN",
  );
  try {
    const saved = readPreferences(window.localStorage, project.id).locale;
    return normalizeLocale(saved, codes, fallback);
  } catch {
    return fallback;
  }
}

export function GameApp() {
  const [project, setProject] = useState<StoryProject | null>(null),
    [error, setError] = useState(""),
    [fresh, setFresh] = useState(false);
  useEffect(() => {
    const c = new AbortController();
    const initialLocale = detectBrowserLocale(registeredLocales(), "zh-CN");
    fetch(`${import.meta.env.BASE_URL}content/engine-story.json`, {
      signal: c.signal,
    })
      .then((r) => {
        if (!r.ok) throw new Error(t(initialLocale, "player.loadingFailed"));
        return r.json();
      })
      .then((p) =>
        setProject(
          mapProjectResources(assertProject(p), (value) =>
            deploymentResource(value, import.meta.env.BASE_URL),
          ),
        ),
      )
      .catch((e) => {
        if (e.name !== "AbortError") setError(describeError(e));
      });
    return () => c.abort();
  }, []);
  const gateLocale = project ? resolveStoredProjectLocale(project) : undefined;
  return error ? (
    <div className="loading" role="alert">
      {error}
    </div>
  ) : project ? (
    <PlayerGate id={project.id} locale={gateLocale}>
      {(storage, release, temporary) => (
        <LoadSession
          project={project}
          fresh={fresh || temporary}
          storage={storage}
          onRelease={release}
          onFresh={() => setFresh(true)}
        />
      )}
    </PlayerGate>
  ) : (
    <div className="loading">Loading MAGICKISA...</div>
  );
}
function LoadSession({
  project,
  fresh,
  onFresh,
  storage,
  onRelease,
}: {
  project: StoryProject;
  fresh: boolean;
  onFresh: () => void;
  storage: PlayerStorage;
  onRelease: () => void;
}) {
  const fallbackLocale = resolveStoredProjectLocale(project);
  const sessionStorage = useMemo(
    () => (fresh ? memoryStorage() : storage),
    [fresh, storage],
  );
  const [result, setResult] = useState<{ store?: EngineStore; error?: string }>(
    {},
  );
  useEffect(() => {
    try {
      const store = new EngineStore(
        project,
        fresh ? { persist: false } : { storage: sessionStorage },
      );
      setResult({ store });
      return () => store.destroy();
    } catch (e) {
      setResult({ error: describeError(e) });
    }
  }, [project, fresh, sessionStorage]);
  return result.error ? (
    <SaveRecovery
      project={project}
      storage={storage}
      error={result.error}
      onTemporary={onFresh}
      locale={fallbackLocale}
      onRecover={(save) => {
        new PlayerSlots(project, storage).write("auto", save);
        setResult({ store: new EngineStore(project, { storage }) });
      }}
    />
  ) : result.store ? (
    <GameSession
      store={result.store}
      baseProject={project}
      storage={sessionStorage}
      onRelease={onRelease}
    />
  ) : (
    <div className="loading">{t(fallbackLocale, "player.loadingSave")}</div>
  );
}
export function GameSession({
  store,
  embedded = false,
  storage,
  onRelease,
  baseProject,
  mapResource,
}: {
  store: EngineStore;
  embedded?: boolean;
  storage?: PlayerStorage;
  onRelease?: () => void;
  baseProject?: StoryProject;
  mapResource?: (value: string) => string;
}) {
  const save = useSyncExternalStore(store.subscribe, store.getSnapshot);
  const baseRef = useRef({ store, raw: baseProject ?? store.project });
  if (baseProject) {
    baseRef.current = { store, raw: baseProject };
  } else if (baseRef.current.store !== store) {
    baseRef.current = { store, raw: store.project };
  }
  const rawProject = baseRef.current.raw;
  const availableLocales = useMemo<ProjectLocaleOption[]>(
    () =>
      rawProject.i18n?.locales?.length
        ? rawProject.i18n.locales
        : [{ code: "zh-CN", label: "简体中文", shortLabel: "中" }],
    [rawProject],
  );
  const defaultLocale =
    rawProject.i18n?.defaultLocale ?? availableLocales[0].code;
  const localeCodes = useMemo(
    () => availableLocales.map((l) => l.code),
    [availableLocales],
  );
  const [externalPacks, setExternalPacks] = useState<
    Record<string, LocalePack>
  >({});
  const resolveDeploymentSrc = useCallback(
    (s: string) =>
      (mapResource
        ? mapResource(s)
        : deploymentResource(s, import.meta.env.BASE_URL)) || s,
    [mapResource],
  );
  const [splash, setSplash] = useState(false);
  const ready = useCallback(() => setSplash(false), []);
  const [started, setStarted] = useState(embedded),
    [panel, setPanel] = useState<string | null>(null),
    [auto, setAuto] = useState(false),
    [fast, setFast] = useState(false),
    [error, setError] = useState(""),
    [blocked, setBlocked] = useState(false),
    [search, setSearch] = useState("");
  const slotStorage = useMemo(
    () =>
      embedded || store.temporary
        ? memoryStorage()
        : (storage ?? memoryStorage()),
    [storage, embedded, store.temporary],
  );
  const slots = useMemo(
    () => new PlayerSlots(rawProject, slotStorage),
    [rawProject, slotStorage],
  );
  useEffect(() => {
    if (embedded || store.temporary)
      slotStorage.setItem(slotKey(rawProject.id), JSON.stringify(save));
  }, [embedded, store.temporary, slotStorage, rawProject.id, save]);
  const initialPreferences = useMemo(() => {
    try {
      return {
        value: readPreferences(
          slotStorage,
          rawProject.id,
          store.save.audio,
          rawProject.theme
            ? {
                fontSize: rawProject.theme.fontSize,
                opacity: rawProject.theme.panelOpacity,
              }
            : undefined,
        ),
        error: "",
      };
    } catch {
      return {
        value: defaultPreferences,
        error: t(
          detectBrowserLocale(localeCodes, defaultLocale),
          "player.prefReadError",
        ),
      };
    }
  }, [slotStorage, rawProject.id]);
  const [preferences, setPreferences] = useState<PlayerPreferences>(
    initialPreferences.value,
  );
  const [preferenceError, setPreferenceError] = useState(
    initialPreferences.error,
  );
  const activeLocale = useMemo(
    () =>
      preferences.locale
        ? normalizeLocale(preferences.locale, localeCodes, defaultLocale)
        : detectBrowserLocale(localeCodes, defaultLocale),
    [preferences.locale, localeCodes, defaultLocale],
  );
  useEffect(() => {
    const option = availableLocales.find((l) => l.code === activeLocale);
    if (!option?.src || externalPacks[activeLocale]) {
      return;
    }
    const controller = new AbortController();
    fetch(option.src, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((raw) => {
        const parsed = localePackSchema.parse(raw);
        if (parsed.nodes) {
          for (const nodeOverlay of Object.values(parsed.nodes)) {
            if (!nodeOverlay.lines) continue;
            for (const lineOverlay of Object.values(nodeOverlay.lines)) {
              if (lineOverlay.voice) {
                lineOverlay.voice = resolveDeploymentSrc(lineOverlay.voice);
              }
            }
          }
        }
        setExternalPacks((prev) => ({ ...prev, [activeLocale]: parsed }));
      })
      .catch(() => {});
    return () => controller.abort();
  }, [activeLocale, availableLocales, externalPacks, resolveDeploymentSrc]);
  const project = useMemo(
    () =>
      applyLocalePack(rawProject, activeLocale, externalPacks[activeLocale]),
    [rawProject, activeLocale, externalPacks],
  );
  if (store.project !== project) {
    store.syncLocalizedProject(project, false);
  }
  useEffect(() => {
    document.title = project.title;
    document.documentElement.lang = activeLocale;
  }, [project.title, activeLocale]);
  const [played, setPlayed] = useState(embedded);
  const hadStoredProgress = useMemo(
    () => !store.temporary && !!slots.read("auto").save,
    [store, slots],
  );
  const resumable = played || (hadStoredProgress && hasPlayerProgress(save));
  useEffect(() => {
    const audio = initialPreferences.value;
    store.setAudio(audio.volume, audio.muted, false);
  }, [store, initialPreferences]);
  const [selectedMaterial, setSelectedMaterial] = useState<string>();
  const [chapterView, setChapterView] = useState<"flowchart" | "list">("flowchart");
  const [synthPick, setSynthPick] = useState<string[]>([]);
  const [synthResult, setSynthResult] = useState<{
    code: "missing_ingredients" | "no_recipe" | "already_unlocked" | "ok";
    resultMaterialId?: string;
  } | null>(null);
  const [choiceTimeLeft, setChoiceTimeLeft] = useState<number>(0);
  useEffect(() => {
    if (panel === "music" && selectedMaterial) {
      const item = document.querySelector<HTMLElement>(
        `[data-music-id="${CSS.escape(selectedMaterial)}"]`,
      );
      item?.focus();
      item?.scrollIntoView({ block: "nearest" });
    }
  }, [panel, selectedMaterial]);
  const [confirmation, setConfirmation] = useState<{
    message: string;
    action: () => void;
  }>();
  const confirm = (message: string, action: () => void) =>
    setConfirmation({ message, action });
  const historyScroll = useRef(0);
  const [historySearch, setHistorySearch] = useState("");
  const [activeMenuMinigame, setActiveMenuMinigame] =
    useState<MinigameDefinition | null>(null);
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setReduced(q.matches);
    q.addEventListener("change", f);
    return () => q.removeEventListener("change", f);
  }, []);
  const updatePreferences = useCallback(
    (next: PlayerPreferences) => {
      setPreferences(next);
      try {
        slotStorage.setItem(preferenceKey(rawProject.id), JSON.stringify(next));
        setPreferenceError("");
      } catch {
        setPreferenceError(t(activeLocale, "player.prefSaveError"));
      }
    },
    [slotStorage, rawProject.id, activeLocale],
  );
  const handleLocaleChange = useCallback(
    (code: string) => {
      const nextCode = normalizeLocale(code, localeCodes, defaultLocale);
      updatePreferences({ ...preferences, locale: nextCode });
    },
    [localeCodes, defaultLocale, preferences, updatePreferences],
  );
  const cycleLocale = useCallback(() => {
    if (availableLocales.length < 2) return;
    const idx = availableLocales.findIndex((l) => l.code === activeLocale);
    const next = availableLocales[(idx + 1) % availableLocales.length];
    handleLocaleChange(next.code);
  }, [availableLocales, activeLocale, handleLocaleChange]);
  const previousMaterials = useRef(save.unlockedMaterials);
  useEffect(() => {
    const added = save.unlockedMaterials.filter(
      (id) => !previousMaterials.current.includes(id),
    );
    previousMaterials.current = save.unlockedMaterials;
    if (!added.length) return;
    const category = project.materials.find(
      (m) => m.id === added.at(-1),
    )?.category;
    const targetPanel =
      materialCategory(category || "clue") === "note"
        ? "notes"
        : materialCategory(category || "clue");
    if (!featureEnabled(project, targetPanel)) return;
    setNotice(
      project.ui?.notifications?.[notificationKey(category || "")] ||
        t(activeLocale, "player.newMaterialNotice"),
      {
        panel: targetPanel,
        id: added.at(-1),
      },
    );
  }, [save.unlockedMaterials.join("|"), project, activeLocale]);
  const node = store.runtime.node,
    line = store.runtime.line,
    choices = store.runtime.choices;
  const baseNode = useMemo(
    () => rawProject.nodes.find((n) => n.id === save.nodeId),
    [rawProject.nodes, save.nodeId],
  );
  useEffect(() => {
    const limit = node?.choiceTimeLimit;
    if (!started || !limit || !choices.length) {
      setChoiceTimeLeft(0);
      return;
    }
    setChoiceTimeLeft(limit);
  }, [started, node?.id, node?.choiceTimeLimit, choices.length > 0]);
  const choiceTimerPaused = Boolean(
    store.runtime.pendingMinigame ||
      activeMenuMinigame ||
      panel ||
      confirmation ||
      save.presentation ||
      save.sequence,
  );
  useEffect(() => {
    const limit = node?.choiceTimeLimit;
    if (!started || !limit || !choices.length || choiceTimerPaused) {
      return;
    }
    const id = window.setInterval(() => {
      setChoiceTimeLeft((prev) => {
        if (prev <= 0) return 0;
        const next = Math.max(0, +(prev - 0.1).toFixed(1));
        if (next === 0) {
          queueMicrotask(() => store.timeoutChoice());
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [
    started,
    node?.id,
    node?.choiceTimeLimit,
    choices.length > 0,
    choiceTimerPaused,
    store,
  ]);
  const invoke = (action: () => unknown) => {
    try {
      action();
      setError("");
    } catch (e) {
      setError(describeError(e));
    }
  };
  const text = formatStoryText(line?.text ?? "", save.variables);
  const segments = useMemo(
    () => graphemes(text, activeLocale),
    [text, activeLocale],
  );
  const revealKey = `${save.nodeId}:${line?.id}:${text}`;
  const [pageActive, setPageActive] = useState(true);
  const {
    notice,
    target: noticeTarget,
    notify: setNotice,
  } = usePlayerNotices(
    !!panel ||
      !!confirmation ||
      !pageActive ||
      !!save.presentation ||
      !!save.sequence ||
      node?.presentation === "dedication" ||
      splash,
  );
  const collectionProgress = store.collections.snapshot;
  const previousCollections = useRef(collectionProgress);
  const projectRef = useRef(project);
  projectRef.current = project;
  const activeLocaleRef = useRef(activeLocale);
  activeLocaleRef.current = activeLocale;
  useEffect(() => {
    for (const kind of ["gallery", "music"] as const) {
      const added = collectionProgress[kind].filter(
        (id) => !previousCollections.current[kind].includes(id),
      );
      if (added.length && featureEnabled(projectRef.current, kind))
        setNotice(
          kind === "gallery"
            ? t(activeLocaleRef.current, "player.noticeGallery")
            : t(activeLocaleRef.current, "player.noticeMusic"),
          {
            panel: kind,
            id: added.at(-1),
          },
        );
    }
    previousCollections.current = collectionProgress;
  }, [
    collectionProgress.gallery.join("|"),
    collectionProgress.music.join("|"),
    setNotice,
  ]);
  useEffect(() => {
    const pause = () => setPageActive(false);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", pause);
    return () => {
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", pause);
    };
  }, []);
  const effectiveFast =
    fast && (!line || save.readLineIds.includes(line.id));
  const voice = useVoice(
    line?.voice ? resolveAsset(project, line.voice) : undefined,
    `${save.nodeId}:${line?.id}`,
    save.audio.muted ? 0 : save.audio.volume * preferences.voiceVolume,
    !!panel ||
      !!confirmation ||
      !started ||
      splash ||
      !!save.presentation ||
      !!save.sequence ||
      !pageActive,
    effectiveFast,
    activeLocale,
  );
  const [reveal, setReveal] = useState({ key: "", count: 0 });
  const typed = !reduced && preferences.characterDelay > 0 && !effectiveFast;
  const count = typed
    ? reveal.key === revealKey
      ? reveal.count
      : 0
    : segments.length;
  const revealing = count < segments.length;
  useEffect(() => {
    if (!typed || !line) return;
    setReveal({ key: revealKey, count: 0 });
    const timer = setInterval(
      () =>
        setReveal((old) => {
          const count = Math.min(
            segments.length,
            old.key === revealKey ? old.count + 1 : 1,
          );
          if (count >= segments.length) clearInterval(timer);
          return { key: revealKey, count };
        }),
      preferences.characterDelay,
    );
    return () => clearInterval(timer);
  }, [revealKey, typed, preferences.characterDelay]);
  const next = useMemo(() => {
    try {
      return node ? explainNext(project, node, save) : undefined;
    } catch (error) {
      return {
        allowed: false,
        error: t(activeLocale, "player.explainExitError", {
          err: describeError(error),
        }),
      };
    }
  }, [project, node, save, activeLocale]);
  const logicError = store.runtime.availabilityError
    ? store.runtime.availabilityErrorDetail
      ? t(activeLocale, "player.explainExitError", {
          err: store.runtime.availabilityErrorDetail,
        })
      : store.runtime.availabilityError
    : next && "error" in next
      ? next.error
      : "";
  const activeInsert =
    started &&
    !save.presentation &&
    !save.sequence &&
    !store.runtime.pendingMinigame &&
    !activeMenuMinigame &&
    node?.insertPerformance
      ? node.insertPerformance
      : undefined;
  const canAdvance =
    !!line || (!logicError && (!save.completed || !!next?.allowed));
  const statusText = line?.input
    ? t(activeLocale, "player.statusInput")
    : line
      ? t(activeLocale, "player.statusReading")
      : choices.length
        ? t(activeLocale, "player.statusChoice")
        : node?.ending
          ? t(activeLocale, "player.statusEnding")
          : next?.allowed
            ? t(activeLocale, "player.statusContinue")
            : t(activeLocale, "player.statusBlocked");
  const advance = () => {
    if (
      panel ||
      confirmation ||
      !started ||
      splash ||
      save.presentation ||
      activeInsert
    )
      return;
    if (revealing) {
      setReveal({ key: revealKey, count: segments.length });
      return;
    }
    if (canAdvance)
      invoke(() => {
        store.advance();
        if (
          store.runtime.node?.presentation === "dedication" &&
          store.runtime.done
        )
          store.advance();
      });
  };
  const stopPlayback = () => {
    setAuto(false);
    setFast(false);
  };
  useEffect(() => {
    const stop = () => stopPlayback();
    window.addEventListener("blur", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", stop);
    };
  }, []);
  useEffect(() => {
    window.__MAGICKISA_ENGINE__ = store;
    if (import.meta.env.DEV)
      window.__MAGICKISA_DEBUG__ = {
        project: projectRef.current,
        getVariables: () => structuredClone(store.save.variables),
        testCondition: (condition) =>
          evaluateCondition(
            condition,
            store.save.variables,
            store.save.visitedNodes,
            store.save,
          ),
        snapshot: () => structuredClone(store.save),
        setVariable: (k, v) => store.setVariable(k, v),
        jump: (id) => store.jump(id),
      };
    return () => {
      delete window.__MAGICKISA_ENGINE__;
      delete window.__MAGICKISA_DEBUG__;
    };
  }, [store]);
  useEffect(() => {
    if (import.meta.env.DEV && window.__MAGICKISA_DEBUG__) {
      window.__MAGICKISA_DEBUG__.project = project;
    }
  }, [project]);
  const pointerNavigation = useRef(false);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.code === "Tab") pointerNavigation.current = false;
      if (
        e.repeat ||
        e.isComposing ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.shiftKey ||
        (e.target as HTMLElement).closest(
          "input,textarea,select,[contenteditable=true]",
        )
      )
        return;
      // Preserve native button activation, but allow story arrows after focus return.
      if (
        (e.target as HTMLElement).closest("button,[role=button],a") &&
        (e.code === "Enter" ||
          (e.code === "Space" && !pointerNavigation.current))
      )
        return;
      if (e.code === "Escape") {
        if (confirmation) return;
        setPanel(null);
        return;
      }
      if (
        panel ||
        confirmation ||
        save.presentation ||
        save.sequence ||
        activeInsert ||
        store.runtime.pendingMinigame ||
        activeMenuMinigame ||
        !started ||
        splash
      )
        return;
      if (e.code === "Space" || e.code === "ArrowRight") {
        e.preventDefault();
        advance();
      }
      if (e.code === "ArrowLeft") {
        e.preventDefault();
        confirm(t(activeLocale, "player.rollbackConfirm"), () =>
          invoke(() => store.rollback()),
        );
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });
  useEffect(() => {
    if (!auto && !fast) return;
    if (
      panel ||
      confirmation ||
      !started ||
      splash ||
      save.presentation ||
      save.sequence ||
      activeInsert ||
      choices.length ||
      line?.input ||
      !canAdvance
    ) {
      stopPlayback();
      return;
    }
    if (fast && line && !save.readLineIds.includes(line.id)) {
      setFast(false);
      setNotice(t(activeLocale, "player.fastStopUnread"));
      return;
    }
    if (revealing || voice.pending) return;
    const timer = setTimeout(
      () => invoke(() => store.advance()),
      fast ? 180 : preferences.autoDelay * 1000,
    );
    return () => clearTimeout(timer);
  }, [
    auto,
    fast,
    panel,
    confirmation,
    started,
    splash,
    save,
    choices.length,
    line?.input,
    revealing,
    preferences.autoDelay,
    canAdvance,
    voice.pending,
    activeInsert,
    activeLocale,
  ]);
  const playback = resolvePlayback(
    rawProject,
    baseNode?.title || "",
    save.audio.currentTrackId,
  );
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const galleryAudioGroup = useRef(new Set<HTMLAudioElement>()).current;
  const bgm = !started
    ? project.titleScreen.music
    : save.presentation || save.sequence || node?.stemAudio || node?.insertPerformance
      ? undefined
      : playback.src;
  useEffect(() => {
    const src = bgm;
    if (!src) return;
    const audio = new Audio(src);
    musicRef.current = audio;
    audio.loop = true;
    audio.volume = playbackVolume(
      save.audio,
      started ? playback.volume : 1,
      0.65 * preferences.bgmVolume * (voice.playing ? 0.35 : 1),
    );
    return () => {
      audio.pause();
      if (musicRef.current === audio) musicRef.current = null;
      audio.removeAttribute("src");
      audio.load();
    };
  }, [bgm]);
  useEffect(() => {
    const audio = musicRef.current;
    if (!audio) return;
    if (panel === "music" || !pageActive) {
      audio.pause();
      setBlocked(false);
      return;
    }
    let active = true;
    const enable = () => {
      void audio
        .play()
        .then(() => {
          if (active) setBlocked(false);
        })
        .catch(() => {
          if (active) setBlocked(true);
        });
    };
    enable();
    window.addEventListener("pointerdown", enable, { once: true });
    return () => {
      active = false;
      window.removeEventListener("pointerdown", enable);
    };
  }, [bgm, panel === "music", pageActive]);
  useEffect(() => {
    if (musicRef.current)
      musicRef.current.volume = playbackVolume(
        save.audio,
        started ? playback.volume : 1,
        0.65 * preferences.bgmVolume * (voice.playing ? 0.35 : 1),
      );
  }, [
    save.audio.muted,
    save.audio.volume,
    playback.volume,
    started,
    bgm,
    preferences.bgmVolume,
    voice.playing,
  ]);
  const materials = selectUnlockedMaterials(project, save);
  const unread = (category: string) =>
    materials.some(
      (m) =>
        materialCategory(m.category) ===
          (category === "notes" ? "note" : category) &&
        !save.readMaterials.includes(m.id),
    );
  const musicTitle =
    project.media.musicGallery?.find(
      (t) =>
        t.src === bgm ||
        (started &&
          !save.presentation &&
          !save.sequence &&
          ((node?.stemAudio && t.src === node.stemAudio.vocal) ||
            (node?.insertPerformance &&
              t.src === node.insertPerformance.audio.vocal))),
    )?.title ||
    bgm
      ?.split("/")
      .at(-1)
      ?.replace(/\.(mp3|ogg|wav|m4a)$/i, "");
  const playSe = useCallback(
    (trackId: string) => {
      if (save.audio.muted) return;
      const track = project.audio.find((a) => a.id === trackId);
      if (!track) return;
      const audio = new Audio(track.src);
      audio.volume = Math.max(
        0,
        Math.min(
          1,
          save.audio.volume * preferences.soundVolume * (track.volume ?? 1),
        ),
      );
      void audio.play().catch(() => {});
    },
    [project.audio, save.audio.muted, save.audio.volume, preferences.soundVolume],
  );
  const playSeRef = useRef(playSe);
  playSeRef.current = playSe;
  useEffect(() => {
    if (!started || splash || save.presentation || !line?.se) return;
    playSeRef.current(line.se);
  }, [started, splash, save.presentation, save.nodeId, line?.id, line?.se]);
  // Keep gesture state across dialogue updates; re-rendering must not reset it.
  const wheelGesture = useRef({
    lastEvent: -Infinity,
    direction: 0,
    total: 0,
    handled: false,
  });
  useEffect(() => {
    if (!started || !preferences.wheel) return;
    const handle = (e: WheelEvent) => {
      if (
        panel ||
        confirmation ||
        splash ||
        !pageActive ||
        save.presentation ||
        save.sequence ||
        activeInsert ||
        store.runtime.pendingMinigame ||
        activeMenuMinigame ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.shiftKey ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        !e.deltaY ||
        (e.target as HTMLElement).closest(
          "input,textarea,select,button,a,[contenteditable],.choice-list",
        )
      )
        return;
      const gesture = wheelGesture.current;
      const now = performance.now();
      if (
        now - gesture.lastEvent > 250 ||
        gesture.direction !== Math.sign(e.deltaY)
      ) {
        gesture.total = 0;
        gesture.handled = false;
      }
      gesture.lastEvent = now;
      gesture.direction = Math.sign(e.deltaY);
      const box = (e.target as HTMLElement).closest<HTMLElement>(
        ".dialogue-box",
      );
      if (
        box &&
        box.scrollHeight > box.clientHeight + 1 &&
        (e.deltaY < 0
          ? box.scrollTop > 1
          : box.scrollTop + box.clientHeight < box.scrollHeight - 1)
      ) {
        gesture.handled = true; // Do not turn native text scrolling momentum into a story action.
        return;
      }
      if (e.deltaY < 0 && !featureEnabled(project, "history")) return;
      e.preventDefault();
      if (gesture.handled) return;
      gesture.total +=
        e.deltaY *
        (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (Math.abs(gesture.total) < 20) return;
      gesture.handled = true;
      stopPlayback();
      if (e.deltaY > 0) advance();
      else if (e.deltaY < 0) open("history");
    };
    const stage = document.querySelector(".stage");
    stage?.addEventListener("wheel", handle as EventListener, {
      passive: false,
    });
    return () => stage?.removeEventListener("wheel", handle as EventListener);
  });
  const open = (id: string) => {
    stopPlayback();
    setPanel(id);
    setSelectedMaterial(undefined);
  };
  const markRead = useCallback(
    (id: string) => {
      try {
        store.markRead(id);
      } catch (e) {
        setError(describeError(e));
      }
    },
    [store],
  );
  const load = (input: unknown) => {
    const saved = slots.write("auto", input);
    store.restore(saved);
    store.setAudio(preferences.volume, preferences.muted, false);
    setPlayed(true);
    stopPlayback();
    setPanel(null);
    setStarted(true);
    setNotice(t(activeLocale, "player.noticeLoaded"));
  };
  const restart = () => {
    const action = () =>
      invoke(() => {
        const fresh = new EngineStore(rawProject, { persist: false });
        fresh.runtime.save.readLineIds = [...store.save.readLineIds];
        fresh.setAudio(preferences.volume, preferences.muted, false);
        // Prepare and persist before replacing live progress; quota errors leave it intact.
        const saved = slots.write("auto", fresh.save);
        store.restore(saved);
        setPlayed(true);
        stopPlayback();
        setPanel(null);
        setSplash(true);
        setStarted(true);
      });
    if (resumable)
      confirm(t(activeLocale, "player.restartConfirm"), action);
    else action();
  };
  function exportSave() {
    downloadText(JSON.stringify(save, null, 2), `${rawProject.id}-save.json`);
  }
  const css = {
    "--work-text": project.theme?.textColor,
    "--work-accent": project.theme?.accentColor,
    "--work-panel-rgb": project.theme
      ? [1, 3, 5]
          .map((i) => parseInt(project.theme!.panelColor.slice(i, i + 2), 16))
          .join(" ")
      : undefined,
    "--work-width": project.theme
      ? `${project.theme.dialogueWidth}%`
      : undefined,
    fontFamily: project.theme?.fontFamily,
    "--player-font": `${preferences.fontSize}px`,
    "--player-leading": preferences.lineHeight,
    "--player-opacity": preferences.opacity,
  } as CSSProperties;
  const names = Object.fromEntries(
    Object.keys(menuLabels).map((key) => [
      key,
      uiLabel(project, key, undefined, activeLocale),
    ]),
  );
  const showMaterials = (category: string) => (
    <MaterialReader
      key={category}
      entries={materials.filter(
        (m) => materialCategory(m.category) === category,
      )}
      read={save.readMaterials}
      selected={selectedMaterial}
      markRead={markRead}
      locale={activeLocale}
    />
  );
  const synthFeedback = synthResult
    ? synthResult.code === "ok"
      ? t(activeLocale, "synthesis.ok", {
          title:
            project.materials.find((m) => m.id === synthResult.resultMaterialId)
              ?.title ?? "",
        })
      : synthResult.code === "missing_ingredients"
        ? t(activeLocale, "synthesis.missingIngredients")
        : synthResult.code === "already_unlocked"
          ? t(activeLocale, "synthesis.alreadyUnlocked")
          : t(activeLocale, "synthesis.noRecipe")
    : "";
  const clueSynthesisSection = (project.syntheses?.length ?? 0) > 0 && (
    <section className="clue-synthesis-box">
      <h3>{t(activeLocale, "synthesis.title")}</h3>
      <p className="clue-synthesis-hint">
        {t(activeLocale, "synthesis.hint", { picked: synthPick.length })}
      </p>
      <div className="clue-synthesis-grid">
        {project.materials
          .filter((m) => save.unlockedMaterials.includes(m.id))
          .map((m) => {
            const selected = synthPick.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                className={`clue-pick-btn ${selected ? "is-selected" : ""}`}
                onClick={() => {
                  setSynthResult(null);
                  setSynthPick((prev) =>
                    prev.includes(m.id)
                      ? prev.filter((x) => x !== m.id)
                      : prev.length >= 2
                        ? [prev[1], m.id]
                        : [...prev, m.id],
                  );
                }}
              >
                {m.title}
              </button>
            );
          })}
      </div>
      <div className="clue-synthesis-actions">
        <button
          type="button"
          className="primary"
          disabled={synthPick.length !== 2}
          onClick={() => {
            if (synthPick.length !== 2) return;
            const res = store.synthesizeClues(synthPick[0], synthPick[1]);
            setSynthResult({
              code: res.code,
              resultMaterialId: res.resultMaterialId,
            });
            if (res.ok) setSynthPick([]);
          }}
        >
          {t(activeLocale, "synthesis.button")}
        </button>
        {synthFeedback && (
          <span className="clue-synthesis-msg" role="status">
            {synthFeedback}
          </span>
        )}
      </div>
    </section>
  );
  const overlays = (
    <>
      {preferenceError && (
        <p className="player-status" role="alert">
          {preferenceError}
        </p>
      )}
      {panel && (
        <PlayerDialog
          title={names[panel] || panel}
          onClose={() => setPanel(null)}
          locale={activeLocale}
        >
          {panel === "menu" ? (
            <nav className="player-menu">
              {[
                "saves",
                "history",
                "chapters",
                "clue",
                "encyclopedia",
                "newspaper",
                "notes",
                "music",
                "gallery",
                ...(project.minigames?.length ? ["minigames"] : []),
                "settings",
              ]
                .filter((id) => featureEnabled(project, id))
                .map((id) => (
                  <button key={id} onClick={() => open(id)}>
                    {names[id]}
                    {["clue", "encyclopedia", "newspaper", "notes"].includes(
                      id,
                    ) && unread(id)
                      ? t(activeLocale, "menu.unread")
                      : ""}
                  </button>
                ))}
              <button onClick={exportSave}>
                {t(activeLocale, "menu.exportSave")}
              </button>
              <button
                onClick={() => {
                  if (
                    !document.fullscreenEnabled &&
                    !document.fullscreenElement
                  ) {
                    setError(t(activeLocale, "menu.fullscreenUnsupported"));
                    return;
                  }
                  void (
                    document.fullscreenElement
                      ? document.exitFullscreen()
                      : document.documentElement.requestFullscreen()
                  ).catch(() =>
                    setError(t(activeLocale, "menu.fullscreenFailed")),
                  );
                }}
              >
                {t(activeLocale, "menu.fullscreen")}
              </button>
              <button
                onClick={() => {
                  setStarted(false);
                  setPanel(null);
                  stopPlayback();
                }}
              >
                {t(activeLocale, "menu.returnTitle")}
              </button>
              <button onClick={restart}>{t(activeLocale, "menu.restart")}</button>
              {onRelease && (
                <button
                  onClick={() =>
                    confirm(t(activeLocale, "menu.releaseConfirm"), onRelease)
                  }
                >
                  {t(activeLocale, "menu.releaseLock")}
                </button>
              )}
            </nav>
          ) : panel === "gallery" ? (
            <GalleryPanel
              store={store}
              confirm={confirm}
              selectedId={selectedMaterial}
              locale={activeLocale}
            />
          ) : panel === "settings" ? (
            <>
              <ReadingSettings
                value={preferences}
                onChange={updatePreferences}
                locale={activeLocale}
                locales={availableLocales}
                onLocaleChange={handleLocaleChange}
              />
              <label>
                {t(activeLocale, "settings.masterVolume")}
                <input
                  aria-label={t(activeLocale, "settings.masterVolume")}
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={save.audio.volume}
                  onChange={(e) =>
                    invoke(() => {
                      const volume = Number(e.target.value);
                      updatePreferences({
                        ...preferences,
                        volume,
                        muted: save.audio.muted,
                      });
                      store.setAudio(
                        volume,
                        save.audio.muted,
                        started || resumable,
                      );
                    })
                  }
                />
              </label>
              <button
                onClick={() =>
                  invoke(() => {
                    const muted = !save.audio.muted;
                    updatePreferences({
                      ...preferences,
                      volume: save.audio.volume,
                      muted,
                    });
                    store.setAudio(
                      save.audio.volume,
                      muted,
                      started || resumable,
                    );
                  })
                }
              >
                {save.audio.muted
                  ? t(activeLocale, "settings.unmute")
                  : t(activeLocale, "settings.mute")}
              </button>
            </>
          ) : panel === "saves" ? (
            <>
              <p>
                {embedded || store.temporary
                  ? t(activeLocale, "saves.tempBanner")
                  : t(activeLocale, "saves.localBanner")}
              </p>
              <SavePanel
                project={project}
                slots={slots}
                current={save}
                confirm={confirm}
                onLoad={load}
                notify={setNotice}
                locale={activeLocale}
              />
            </>
          ) : panel === "history" ? (
            <>
              <label>
                {t(activeLocale, "history.search")}
                <input
                  aria-label={t(activeLocale, "history.search")}
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                />
              </label>
              <div
                className="player-history"
                ref={(el) => {
                  if (el) el.scrollTop = historyScroll.current;
                }}
                onScroll={(e) => {
                  historyScroll.current = e.currentTarget.scrollTop;
                }}
              >
                {(() => {
                  const hq = historySearch.trim().toLowerCase();
                  const formatted = save.history
                    .filter((h) => h.text)
                    .map((h) => ({
                      entry: h,
                      ...resolveHistoryDisplay(
                        h,
                        rawProject,
                        project,
                        activeLocale,
                        externalPacks,
                      ),
                    }))
                    .filter(
                      (item) =>
                        !hq ||
                        `${item.speaker} ${item.text} ${item.section}`
                          .toLowerCase()
                          .includes(hq),
                    );
                  return (
                    <>
                      {formatted.map(({ entry: h, speaker, text, section }) => (
                        <article key={h.id}>
                          <strong>{speaker}</strong>
                          <small>{section}</small>
                          <p>{text}</p>
                          <button
                            onClick={() =>
                              confirm(
                                t(activeLocale, "history.rewindConfirm"),
                                () => {
                                  invoke(() =>
                                    store.rollback(
                                      save.history.findIndex(
                                        (x) => x.id === h.id,
                                      ),
                                    ),
                                  );
                                  setPanel(null);
                                },
                              )
                            }
                          >
                            {t(activeLocale, "history.rewindHere")}
                          </button>
                        </article>
                      ))}
                      {!formatted.length && (
                        <p>{t(activeLocale, "history.empty")}</p>
                      )}
                    </>
                  );
                })()}
              </div>
            </>
          ) : panel === "chapters" ? (
            <>
              <div className="chapter-view-tabs">
                <button
                  type="button"
                  className={chapterView === "flowchart" ? "primary" : ""}
                  onClick={() => setChapterView("flowchart")}
                >
                  {t(activeLocale, "chapters.flowchartView")}
                </button>
                <button
                  type="button"
                  className={chapterView === "list" ? "primary" : ""}
                  onClick={() => setChapterView("list")}
                >
                  {t(activeLocale, "chapters.listView")}
                </button>
              </div>
              {chapterView === "flowchart" ? (
                <PlayerFlowchart
                  project={project}
                  save={save}
                  locale={activeLocale}
                  onJump={(targetId) =>
                    confirm(t(activeLocale, "chapters.jumpConfirm"), () => {
                      invoke(() => store.jump(targetId));
                      setPanel(null);
                    })
                  }
                />
              ) : (
                <>
                  <input
                    aria-label={t(activeLocale, "chapters.searchAria")}
                    placeholder={t(activeLocale, "chapters.searchPlaceholder")}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <div className="chapter-grid">
                    {project.nodes
                      .filter(
                        (n) =>
                          n.playable !== false &&
                          save.visitedNodes.includes(n.id) &&
                          (!search.trim() ||
                            n.title
                              .toLowerCase()
                              .includes(search.trim().toLowerCase())),
                      )
                      .map((n) => (
                        <button
                          key={n.id}
                          onClick={() =>
                            confirm(
                              t(activeLocale, "chapters.jumpConfirm"),
                              () => {
                                invoke(() => store.jump(n.id));
                                setPanel(null);
                              },
                            )
                          }
                        >
                          {n.title}
                        </button>
                      ))}
                  </div>
                </>
              )}
            </>
          ) : panel === "notes" ? (
            <>
              <label>
                {t(activeLocale, "notes.freeLabel", {
                  label: uiLabel(project, "notes", undefined, activeLocale),
                })}
                <textarea
                  aria-label={t(activeLocale, "notes.freeAria")}
                  value={save.playerNotes}
                  onChange={(e) =>
                    invoke(() => store.setPlayerNotes(e.target.value))
                  }
                />
              </label>
              {clueSynthesisSection}
              <h3>{t(activeLocale, "notes.storyNotesTitle")}</h3>
              {save.notes.map((n, i) => (
                <p key={i}>{n}</p>
              ))}
              {showMaterials("note")}
            </>
          ) : panel === "clue" ? (
            <>
              {clueSynthesisSection}
              {showMaterials("clue")}
            </>
          ) : panel === "music" ? (
            <div className="material-list">
              <p>
                {t(activeLocale, "music.summary", {
                  unlocked: (project.media.musicGallery || []).filter((t) =>
                    collectionProgress.music.includes(t.id),
                  ).length,
                  total: (project.media.musicGallery || []).length,
                })}
              </p>
              {!project.media.musicGallery?.length && (
                <p>{t(activeLocale, "music.empty")}</p>
              )}
              {(project.media.musicGallery || []).map((tItem) => (
                <article
                  key={tItem.id}
                  data-music-id={tItem.id}
                  tabIndex={-1}
                >
                  <h3>
                    {collectionProgress.music.includes(tItem.id)
                      ? tItem.title
                      : t(activeLocale, "gallery.locked")}
                  </h3>
                  {collectionProgress.music.includes(tItem.id) && (
                    <GalleryAudio
                      group={galleryAudioGroup}
                      src={tItem.src}
                      audio={save.audio}
                      volume={
                        project.audio.find((a) => a.src === tItem.src)?.volume
                      }
                    />
                  )}
                </article>
              ))}
            </div>
          ) : panel === "minigames" ? (
            <div className="minigame-list">
              {(project.minigames ?? []).map((m) => {
                const unlocked = evaluateCondition(
                  m.unlock,
                  save.variables,
                  save.visitedNodes,
                  save,
                );
                return (
                  <article className="minigame-item" key={m.id}>
                    <div>
                      <strong>{m.title}</strong>
                      {m.description && <p>{m.description}</p>}
                    </div>
                    <button
                      type="button"
                      disabled={!unlocked}
                      onClick={() => {
                        setActiveMenuMinigame(m);
                        setPanel(null);
                      }}
                    >
                      {unlocked
                        ? t(activeLocale, "minigames.start")
                        : t(activeLocale, "minigames.locked")}
                    </button>
                  </article>
                );
              })}
              {!project.minigames?.length && (
                <p>{t(activeLocale, "minigames.empty")}</p>
              )}
            </div>
          ) : (
            showMaterials(panel)
          )}
        </PlayerDialog>
      )}
      {((store.runtime.pendingMinigame && !save.sequence) ||
        activeMenuMinigame) && (
        <MinigameHost
          definition={
            store.runtime.pendingMinigame?.definition ?? activeMenuMinigame!
          }
          config={store.runtime.pendingMinigame?.trigger.config}
          variables={save.variables}
          locale={activeLocale}
          onProgress={(patch) =>
            invoke(() =>
              store.updateMinigameProgress(
                patch,
                store.runtime.pendingMinigame ? undefined : activeMenuMinigame!,
              ),
            )
          }
          onFinish={(result) =>
            invoke(() => {
              if (store.runtime.pendingMinigame) {
                store.completeMinigame(result);
              } else if (activeMenuMinigame) {
                store.completeMinigame(result, activeMenuMinigame);
                setActiveMenuMinigame(null);
              }
            })
          }
          onCancel={() => {
            if (store.runtime.pendingMinigame) {
              invoke(() => store.completeMinigame({ outcome: "quit" }));
            } else {
              setActiveMenuMinigame(null);
            }
          }}
        />
      )}
      {confirmation && (
        <PlayerDialog
          title={t(activeLocale, "player.confirmTitle")}
          onClose={() => setConfirmation(undefined)}
          locale={activeLocale}
        >
          <p>{confirmation.message}</p>
          <button autoFocus onClick={() => setConfirmation(undefined)}>
            {t(activeLocale, "player.cancel")}
          </button>
          <button
            onClick={() => {
              const action = confirmation.action;
              setConfirmation(undefined);
              action();
            }}
          >
            {t(activeLocale, "player.confirm")}
          </button>
        </PlayerDialog>
      )}
    </>
  );
  if (!started)
    return (
      <div
        className={
          preferences.reduceMotion ? "player-root reduce-motion" : "player-root"
        }
        style={css}
      >
        <TitleScreenHost
          project={project}
          audioBlocked={blocked}
          onStart={restart}
          onContinue={() => setStarted(true)}
          canContinue={resumable}
          continueSummary={
            resumable
              ? `${saveSummary(project, save, activeLocale)} · ${new Date(save.savedAt).toLocaleString(activeLocale)}`
              : t(activeLocale, "title.continueEmpty")
          }
          onLoad={() => open("saves")}
          onSettings={() => open("settings")}
          onEnableAudio={() => window.dispatchEvent(new Event("pointerdown"))}
          locale={activeLocale}
          locales={availableLocales}
          onChangeLocale={handleLocaleChange}
        >
          {import.meta.env.DEV && (
            <a href="/engine.html">
              {uiLabel(
                project,
                "development",
                t(activeLocale, "title.devPreview"),
                activeLocale,
              )}
            </a>
          )}
        </TitleScreenHost>
        {overlays}
        {error && (
          <p role="alert" className="player-status">
            {error}
          </p>
        )}
      </div>
    );
  return (
    <div
      className={
        preferences.reduceMotion
          ? "app player-root reduce-motion"
          : "app player-root"
      }
      style={css}
      onPointerDownCapture={() => {
        pointerNavigation.current = true;
      }}
    >
      {(store.temporary || store.persistenceError) && !embedded && (
        <div className="recovery-error" role="alert">
          <p>
            {store.persistenceError
              ? store.persistenceErrorDetail
                ? t(activeLocale, "player.persistenceError", {
                    err: store.persistenceErrorDetail,
                  })
                : store.persistenceError
              : t(activeLocale, "player.tempWarning")}
          </p>
          <button onClick={exportSave}>
            {t(activeLocale, "player.exportCurrentSave")}
          </button>
          {!store.temporary && (
            <button onClick={() => invoke(() => store.retrySave())}>
              {t(activeLocale, "player.retrySave")}
            </button>
          )}
        </div>
      )}
      {notice &&
        pageActive &&
        !panel &&
        !confirmation &&
        !splash &&
        !save.presentation &&
        !save.sequence &&
        node?.presentation !== "dedication" && (
          <div className="unlock-notice" role="status">
            {notice}
            <button
              onClick={() => {
                if (noticeTarget) {
                  open(noticeTarget.panel);
                  setSelectedMaterial(noticeTarget.id);
                }
                setNotice("");
              }}
            >
              {noticeTarget
                ? t(activeLocale, "player.view")
                : t(activeLocale, "player.dismiss")}
            </button>
          </div>
        )}
      {splash && (
        <EngineSplash project={project} onReady={ready} locale={activeLocale} />
      )}
      {!splash &&
        !save.presentation &&
        node?.presentation === "dedication" &&
        !store.runtime.done && (
          <ReleasePresentation
            project={project}
            mode="dedication"
            time={0}
            pageIndex={save.lineIndex}
            resolveAsset={(asset) => resolveAsset(project, asset)}
            locale={activeLocale}
            onSkip={() =>
              invoke(() => {
                store.advance();
                if (store.runtime.done) store.advance();
              })
            }
          >
            <button
              className="dedication-next"
              onClick={(e) => {
                e.stopPropagation();
                invoke(() => {
                  store.advance();
                  if (store.runtime.done) store.advance();
                });
              }}
            >
              {t(activeLocale, "presentation.continueDedication")}
            </button>
          </ReleasePresentation>
        )}

      {save.presentation && (
        <PresentationHost
          key={`${save.presentation.id}:${save.presentation.nodeId}`}
          project={project}
          presentation={save.presentation}
          paused={!!panel || !!confirmation || !pageActive}
          onProgress={(time) => store.setPresentationPosition(time)}
          volume={
            save.audio.muted ? 0 : save.audio.volume * preferences.bgmVolume
          }
          locale={activeLocale}
          onFinish={() =>
            invoke(() => {
              const kind = save.presentation?.id;
              store.finishPresentation();
              if (
                kind === "opening" &&
                store.runtime.done &&
                store.runtime.node?.next
              ) {
                store.advance();
              }
            })
          }
        />
      )}
      <header className="topbar player-topbar">
        <div className="brand">{project.title}</div>
        <nav
          aria-label={t(activeLocale, "player.actionsAria")}
          className="player-actions"
        >
          <button
            aria-pressed={auto}
            onClick={() => {
              setAuto(!auto);
              setFast(false);
            }}
          >
            {t(activeLocale, "player.auto")}
            {auto ? " ●" : ""}
          </button>
          <button
            aria-pressed={fast}
            onClick={() => {
              setFast(!fast);
              setAuto(false);
            }}
          >
            {t(activeLocale, "player.fast")}
          </button>
          {featureEnabled(project, "history") && (
            <button onClick={() => open("history")}>
              {uiLabel(
                project,
                "history",
                t(activeLocale, "player.history"),
                activeLocale,
              )}
            </button>
          )}
          <button onClick={() => open("saves")}>
            {uiLabel(project, "saves", undefined, activeLocale)}
          </button>
          {availableLocales.length > 1 && (
            <button
              type="button"
              className="locale-toggle-btn"
              aria-label={t(activeLocale, "title.language")}
              title={t(activeLocale, "title.language")}
              onClick={cycleLocale}
            >
              {availableLocales.length <= 3
                ? availableLocales.map((loc, idx) => (
                    <span key={loc.code}>
                      {idx > 0 && <span className="locale-sep">/</span>}
                      <span
                        className={
                          loc.code === activeLocale ? "is-active" : ""
                        }
                      >
                        {loc.shortLabel || loc.code}
                      </span>
                    </span>
                  ))
                : availableLocales.find((l) => l.code === activeLocale)
                    ?.shortLabel || activeLocale}
            </button>
          )}
          <button onClick={() => open("menu")}>
            {uiLabel(
              project,
              "menu",
              t(activeLocale, "player.menu"),
              activeLocale,
            )}
          </button>
        </nav>
      </header>
      {(error || logicError) && (
        <div className="runtime-error" role="alert">
          {error || logicError}
          {error ? (
            <button onClick={() => setError("")}>
              {t(activeLocale, "player.close")}
            </button>
          ) : (
            <p>{t(activeLocale, "player.logicErrorHint")}</p>
          )}
        </div>
      )}
      {blocked && (
        <small className="audio-notice">
          {t(activeLocale, "player.audioNotice")}
        </small>
      )}
      {!pageActive && (
        <div className="player-status">
          <button onClick={() => setPageActive(true)}>
            {t(activeLocale, "player.resumeAudio")}
          </button>
        </div>
      )}
      {voice.error && (
        <div role="alert" className="player-status">
          {voice.error}
          <button onClick={voice.retry}>
            {t(activeLocale, "player.retryVoice")}
          </button>
          <button onClick={voice.skip}>
            {t(activeLocale, "player.skipVoice")}
          </button>
        </div>
      )}
      <div className="progressbar player-location">
        <span>{node?.chapter}</span>
        <span>{node?.title}</span>
        {preferences.musicLabel &&
          musicTitle &&
          !save.presentation &&
          !splash &&
          node?.presentation !== "dedication" && (
            <span className="music-now-playing" title={musicTitle}>
              <small>{t(activeLocale, "player.nowPlaying")}</small>
              {musicTitle}
            </span>
          )}
        <span role="status" className="save-status-badge">
          {store.temporary
            ? t(activeLocale, "player.tempSaveBadge")
            : store.persistenceError
              ? t(activeLocale, "player.saveFailedBadge")
              : t(activeLocale, "player.autoSaveBadge")}
        </span>
      </div>
      <main className="avg-shell">
        {save.sequence && (
          <SequencePlayer
            store={store}
            paused={splash || !!panel || !!confirmation || !pageActive}
            volume={
            save.audio.muted ? 0 : save.audio.volume * preferences.bgmVolume
          }
            bgm={preferences.bgmVolume}
            sound={preferences.soundVolume}
            voice={preferences.voiceVolume}
            onSave={() => open("saves")}
            locale={activeLocale}
            sceneRuleTitle={baseNode?.title}
          />
        )}
        {!save.sequence && (
          <>
            <EngineViewport
              choiceHints={
                project.ui?.enabled?.choiceHints === true &&
                store.runtime.done &&
                !save.presentation &&
                !save.sequence &&
                node
                  ? choiceHints(node, save, choices, activeLocale)
                  : undefined
              }
              context={selectContext(project, save, choices)}
              visibleText={segments.slice(0, count).join("")}
              statusText={statusText}
              locale={activeLocale}
              sceneRuleTitle={baseNode?.title}
              onAdvance={advance}
              onChoose={(id) => invoke(() => store.choose(id))}
              pendingFeedback={store.runtime.pendingFeedback}
              onDismissFeedback={() => invoke(() => store.dismissFeedback())}
              evaluation={store.runtime.currentEvaluation}
              onInput={(key, text) =>
                invoke(() => store.setVariable(key, text))
              }
              onOpenFlowchart={() => {
                setChapterView("flowchart");
                open("chapters");
              }}
              onOpenGallery={() => open("gallery")}
              onReturnTitle={() => {
                setStarted(false);
                setPanel(null);
                stopPlayback();
              }}
              stageBackdrop={
                node?.parallax?.length ? (
                  <ParallaxStage
                    layers={node.parallax}
                    resolveSrc={resolveDeploymentSrc}
                    reduceMotion={preferences.reduceMotion}
                  />
                ) : undefined
              }
              stageOverlay={
                started &&
                !save.presentation &&
                !save.sequence &&
                !store.runtime.pendingMinigame &&
                !activeMenuMinigame &&
                !node?.presentation ? (
                  <>
                    {activeInsert && node ? (
                      <InsertPerformanceHost
                        key={node.id}
                        project={project}
                        node={node}
                        performance={activeInsert}
                        variables={save.variables}
                        volume={save.audio.volume * preferences.bgmVolume}
                        muted={save.audio.muted}
                        externalPaused={
                          splash || !!panel || !!confirmation || !pageActive
                        }
                        locale={activeLocale}
                        onPlaySe={playSe}
                        onComplete={() =>
                          invoke(() => store.completeInsertPerformance())
                        }
                      />
                    ) : (
                      <>
                        <StemAudioPlayer
                          node={node}
                          line={line}
                          volume={
                            save.audio.muted
                              ? 0
                              : save.audio.volume * preferences.bgmVolume
                          }
                          paused={
                            splash || !!panel || !!confirmation || !pageActive
                          }
                          resolveSrc={resolveDeploymentSrc}
                          locale={activeLocale}
                        />
                        <HeruOverlay
                          node={node}
                          line={line}
                          materials={project.materials}
                          unlockedMaterials={save.unlockedMaterials}
                          paused={
                            revealing ||
                            !!panel ||
                            !!confirmation ||
                            !pageActive
                          }
                          locale={activeLocale}
                          onPlaySe={playSe}
                          onAction={(action, errorConfig) =>
                            invoke(() =>
                              store.resolveHeruAction(action, errorConfig),
                            )
                          }
                        />
                        {node && (
                          <HotspotLayer
                            nodeId={node.id}
                            hotspots={node.hotspots}
                            save={save}
                            locale={activeLocale}
                            onTrigger={(id) =>
                              invoke(() => store.triggerHotspot(id))
                            }
                          />
                        )}
                      </>
                    )}
                    {choices.length > 0 &&
                      node?.choiceTimeLimit &&
                      choiceTimeLeft > 0 && (
                        <div
                          className="qte-timer-bar"
                          role="timer"
                          aria-label={t(activeLocale, "player.qteAria")}
                        >
                          <span>
                            {t(activeLocale, "player.qteLabel", {
                              sec: choiceTimeLeft.toFixed(1),
                            })}
                          </span>
                          <div className="qte-timer-track">
                            <div
                              className="qte-timer-fill"
                              style={{
                                width: `${Math.max(
                                  0,
                                  Math.min(
                                    100,
                                    (choiceTimeLeft / node.choiceTimeLimit) *
                                      100,
                                  ),
                                )}%`,
                              }}
                            />
                          </div>
                        </div>
                      )}
                  </>
                ) : undefined
              }
            />
            <footer className="stage-footer">
              <button
                title={t(activeLocale, "player.prevLineTitle")}
                disabled={!save.history.length || !!save.presentation}
                onClick={() =>
                  confirm(t(activeLocale, "player.rollbackConfirm"), () =>
                    invoke(() => store.rollback()),
                  )
                }
              >
                {t(activeLocale, "player.prevLine")}
              </button>
              <span role="status">
                {revealing ? t(activeLocale, "player.revealText") : statusText}
              </span>
              <button
                title={t(activeLocale, "player.nextLineTitle")}
                disabled={
                  !!save.presentation ||
                  (!canAdvance && !revealing) ||
                  !!choices.length
                }
                onClick={advance}
              >
                {t(activeLocale, "player.nextLine")}
              </button>
            </footer>
            <section className="notebook-strip">
              <span>{uiLabel(project, "notes", undefined, activeLocale)}</span>
              <input
                aria-label={t(activeLocale, "player.notesAria")}
                value={save.playerNotes}
                placeholder={t(activeLocale, "player.notesPlaceholder")}
                onChange={(e) =>
                  invoke(() => store.setPlayerNotes(e.target.value))
                }
              />
              {featureEnabled(project, "clue") && (
                <button
                  type="button"
                  className="notebook-clue-btn"
                  onClick={() => open("clue")}
                >
                  {uiLabel(project, "clue", undefined, activeLocale)}
                  {unread("clue") ? ` · ${t(activeLocale, "player.newBadge")}` : ""}
                </button>
              )}
            </section>
          </>
        )}
      </main>
      {overlays}
    </div>
  );
}
