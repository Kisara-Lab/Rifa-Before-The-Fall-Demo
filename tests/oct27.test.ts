import test from "node:test";
import assert from "node:assert/strict";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { blankProject } from "../scripts/blank-project";
import { resourceReferences } from "../scripts/content";
import { assertProject } from "../src/engine/schema";
import { StoryRuntime } from "../src/engine/runtime";
import { createSave } from "../src/engine/save";
import { importSave } from "../src/engine/save";
import { EngineStore } from "../src/engine/store";
import { ReleasePresentation } from "../src/engine/ReleasePresentation";
import {
  resolveStemLyric,
  resolveStemLyricIndex,
} from "../src/game/StemAudioPlayer";
import {
  resolveInsertStage,
  resolveInsertMix,
  resolveInsertVocalGain,
  resolveInsertDialogue,
  resolveInsertLyric,
} from "../src/engine/InsertPerformanceHost";
import { mapProjectResources } from "../src/engine/projectResources";
import {
  resolveImage,
  keywordMatches,
  materialCategory,
  isExternalResource,
} from "../src/engine/resource.js";
import { authorWarnings } from "../src/studio/authorWarnings";
import { registerPackagePath } from "../scripts/package-paths";
import {
  hasPlayerProgress,
  backupAndClearSlot,
} from "../src/engine/recovery.js";
test("portable package paths reject files colliding with directories in either order", () => {
  for (const names of [
    ["public/foo", "public/FOO/a"],
    ["public/FOO/a", "public/foo"],
    ["public/caf\u00e9/a", "public/cafe\u0301/a"],
  ]) {
    const paths = new Map<string, "file" | "directory">();
    registerPackagePath(paths, names[0]);
    assert.throws(() => registerPackagePath(paths, names[1]), /Unicode/);
  }
});
test("restart guards cover early progress; recovery preserves quota failures and concurrent updates", () => {
  assert.equal(
    hasPlayerProgress({
      history: [],
      playerNotes: "keep",
    }),
    true,
  );
  assert.equal(
    hasPlayerProgress({
      history: [],
      variables: {
        name: "player",
      },
    }),
    true,
  );
  assert.equal(
    hasPlayerProgress({
      history: [],
      variables: {},
    }),
    false,
  );
  let current: string | null = "old",
    fail = false;
  const storage = {
    getItem: () => current,
    setItem: () => {
      if (fail) throw new Error("quota");
      current = "newer-from-other-tab";
    },
    removeItem: () => {
      current = null;
    },
  };
  assert.throws(() => backupAndClearSlot(storage, "slot"));
  assert.equal(current, "newer-from-other-tab");
  fail = true;
  assert.throws(() => backupAndClearSlot(storage, "slot"), /quota/);
  assert.equal(current, "newer-from-other-tab");
});
test("resource IDs, literal paths and external URLs share validation/runtime resolution", () => {
  const p = assertProject(blankProject("modern"));
  p.characters = [
    {
      id: "hero",
      name: "Hero",
      portrait: "hero",
      expressions: {
        smile: "images/smile.webp",
      },
    },
  ];
  assert.ok(resourceReferences(p).includes("/assets/hero.png"));
  assert.ok(resourceReferences(p).includes("/images/smile.webp"));
  p.audio = [
    {
      id: "literal",
      src: "music/theme.mp3",
    },
  ];
  assert.ok(resourceReferences(p).includes("/music/theme.mp3"));
  assert.equal(resolveImage(p, "//cdn.example/a.png"), "//cdn.example/a.png");
  assert.ok(isExternalResource("HTTPS://example/a"));
  assert.equal(keywordMatches("anything", [""]), false);
  assert.equal(keywordMatches("Intro", ["", "Intro"]), true);
  assert.equal(materialCategory("evidence"), "clue");
  assert.equal(materialCategory("notes"), "note");
});
test("OP renderer tolerates both absent and empty subtitle arrays", () => {
  for (const opening of [
    undefined,
    {},
    {
      pages: [],
    },
  ]) {
    const p = assertProject(blankProject("modern"));
    p.media.opening = opening;
    assert.doesNotThrow(() =>
      renderToString(
        createElement(ReleasePresentation, {
          project: p,
          mode: "opening",
          time: 0,
          onSkip() {},
          resolveAsset: (s) => s,
        }),
      ),
    );
  }
});
test("OP and ED renderers hide empty instrumental break lyrics and tolerate repeated storyboard images", () => {
  const p = assertProject(blankProject("modern"));
  p.media.opening = {
    duration: 151,
    images: ["/bg1.jpg", "/bg2.jpg", "/bg1.jpg"],
    pages: [
      { at: 0, text: "Intro\n序曲" },
      { at: 21.8, text: "" },
    ],
  };
  p.media.ending = {
    duration: 177,
    images: ["/ed1.jpg", "/ed2.jpg", "/ed1.jpg"],
    lines: [
      { at: 0, en: "", zh: "" },
      { at: 12.2, en: "Morning light", zh: "晨光" },
    ],
  };
  const opIntroHtml = renderToString(
    createElement(ReleasePresentation, {
      project: p,
      mode: "opening",
      time: 5,
      onSkip() {},
      resolveAsset: (s) => s,
    }),
  );
  assert.ok(opIntroHtml.includes("op-lyrics"));
  const opBreakHtml = renderToString(
    createElement(ReleasePresentation, {
      project: p,
      mode: "opening",
      time: 22,
      onSkip() {},
      resolveAsset: (s) => s,
    }),
  );
  assert.ok(!opBreakHtml.includes("op-lyrics"));

  const edIntroHtml = renderToString(
    createElement(ReleasePresentation, {
      project: p,
      mode: "ending",
      time: 2,
      onSkip() {},
      resolveAsset: (s) => s,
    }),
  );
  assert.ok(!edIntroHtml.includes("ed-subtitle"));
  const edVerseHtml = renderToString(
    createElement(ReleasePresentation, {
      project: p,
      mode: "ending",
      time: 13,
      onSkip() {},
      resolveAsset: (s) => s,
    }),
  );
  assert.ok(edVerseHtml.includes("ed-subtitle"));
});
test("StemAudioPlayer LRC helpers resolve timed cues, blank breaks, and schema validation", () => {
  const cues = [
    { at: 6.4, en: "♪ Ooh — ah — ah...", zh: "前奏" },
    { at: 9.5, en: "Drifting slow above the silver rain", zh: "银雨浮游" },
    { at: 74.2, en: "", zh: "" },
    { at: 82.8, en: "In this tower shining calm and bright", zh: "高塔辉光" },
    { at: 159.5, en: "Above the clouds...", zh: "云海之上" },
    { at: 163.5, en: "", zh: "" },
  ];
  assert.equal(resolveStemLyricIndex(cues, 3.0), -1);
  assert.equal(resolveStemLyricIndex(cues, 6.4), 0);
  assert.equal(resolveStemLyricIndex(cues, 9.5), 1);
  assert.equal(
    resolveStemLyric(cues, 12.0)?.en,
    "Drifting slow above the silver rain",
  );
  assert.equal(resolveStemLyric(cues, 74.2), null);
  assert.equal(resolveStemLyric(cues, 80.0), null);
  assert.equal(
    resolveStemLyric(cues, 82.8)?.en,
    "In this tower shining calm and bright",
  );
  assert.equal(resolveStemLyric(cues, 160.0)?.en, "Above the clouds...");
  assert.equal(resolveStemLyric(cues, 164.0), null);

  const p = assertProject(blankProject("modern"));
  p.nodes[0].stemAudio = {
    inst: "/assets/audio/insert_glass_horizon_inst.ogg",
    vocal: "/assets/audio/insert_glass_horizon_vocal.ogg",
    fadeSeconds: 1.0,
    startOffset: 6.4,
    lyrics: cues,
  };
  assert.doesNotThrow(() => assertProject(p));
});
test("read chapter jumps do not reapply onEnter and blocked chapters reject jumps", () => {
  const p = assertProject(blankProject("modern"));
  p.nodes[0].onEnter = [
    {
      type: "increment",
      key: "count",
      amount: 1,
    },
  ];
  const r = new StoryRuntime(p, createSave(p));
  r.jump(p.startNodeId);
  assert.equal(r.save.variables.count, 1);
  assert.equal(r.save.lineIndex, 0);
  p.nodes[0].condition = {
    type: "flag",
    key: "blocked",
  };
  assert.throws(() => r.jump(p.startNodeId), /条件/);
});
test("storage quota failure stays visible across gameplay and retry can recover", () => {
  const p = assertProject(blankProject("modern"));
  let fails = true,
    written = "";
  const store = new EngineStore(p, {
    storage: {
      getItem: () => null,
      setItem: (_k, v) => {
        if (fails) throw new Error("quota");
        written = v;
      },
    },
  });
  store.advance();
  assert.match(store.persistenceError, /quota/);
  store.setVariable("test", true);
  assert.match(store.persistenceError, /quota/);
  fails = false;
  store.retrySave();
  assert.equal(store.persistenceError, "");
  assert.ok(written);
});
test("version 3 saves follow stable line IDs after reordering and reject deleted lines", () => {
  const p = assertProject(blankProject("modern"));
  p.nodes[0].lines.push({
    id: "second",
    text: "second",
  });
  const modern = createSave(p);
  p.nodes[0].lines.reverse();
  assert.equal(importSave(modern, p).lineIndex, 1);
  assert.equal(importSave(modern, p).lineId, modern.lineId);
  p.nodes[0].lines.pop();
  assert.throws(() => importSave(modern, p), /台词已不存在/);
  assert.throws(() => importSave({ ...modern, schemaVersion: 2 }, p), /版本/);
});
test("rollback retains player notes, achievements and collected/read materials", () => {
  const p = assertProject(blankProject("modern")),
    r = new StoryRuntime(p, createSave(p));
  r.advance();
  r.save.playerNotes = "keep";
  r.save.completedEndings = ["end"];
  r.save.unlockedMaterials = ["m"];
  r.save.readMaterials = ["m"];
  r.rollback(0);
  assert.equal(r.save.playerNotes, "keep");
  assert.deepEqual(r.save.completedEndings, ["end"]);
  assert.deepEqual(r.save.unlockedMaterials, ["m"]);
});
test("InsertPerformance resolvers interpolate stage altitude, vocal stem crossfade, timed dialogue, and lyrics", () => {
  const stageCues = [
    {
      at: 6.4,
      background: "/assets/images/bg1.jpg",
      transition: "crossfade" as const,
      motion: "ascent" as const,
      speed: 1.35,
      mood: "alert" as const,
      altitudeStart: 500,
      altitudeEnd: 850,
      baseAltitude: 10000,
      hudTag: "EMERGENCY ASCENT",
    },
    {
      at: 18.0,
      background: "/assets/images/bg2.jpg",
      transition: "crossfade" as const,
      motion: "ascent" as const,
      speed: 1.55,
      mood: "cloud" as const,
      altitudeStart: 850,
      altitudeEnd: 1000,
      baseAltitude: 10000,
      hudTag: "ALARM CUT",
    },
    {
      at: 36.3,
      background: "/assets/images/bg3.jpg",
      transition: "cloudbreak" as const,
      motion: "ascent" as const,
      speed: 0.85,
      mood: "cloudbreak" as const,
      altitudeStart: 1000,
      altitudeEnd: 1150,
      baseAltitude: 10000,
    },
    {
      at: 163.0,
      background: "/assets/images/bg4.jpg",
      transition: "doors" as const,
      motion: "none" as const,
      speed: 0,
      mood: "starlight" as const,
      hudLabel: "FLOOR: APEX CORE — 相对塔高 1,200M | 绝对海拔 11,200M",
    },
  ];
  const s1 = resolveInsertStage(stageCues, 6.4, 165.5)!;
  assert.equal(s1.index, 0);
  assert.equal(s1.relAltitude, 500);
  assert.equal(s1.absAltitude, 10500);
  const sMid = resolveInsertStage(stageCues, 12.2, 165.5)!;
  assert.equal(sMid.relAltitude, 675);
  assert.equal(sMid.absAltitude, 10675);
  const sBreak = resolveInsertStage(stageCues, 36.3, 165.5)!;
  assert.equal(sBreak.index, 2);
  assert.equal(sBreak.relAltitude, 1000);
  assert.equal(sBreak.absAltitude, 11000);
  assert.ok(sBreak.burstAlpha > 0.9);
  const sDoors = resolveInsertStage(stageCues, 164.1, 165.5)!;
  assert.equal(sDoors.index, 3);
  assert.equal(
    sDoors.cue.hudLabel,
    "FLOOR: APEX CORE — 相对塔高 1,200M | 绝对海拔 11,200M",
  );
  assert.ok(sDoors.doorProgress > 0.5 && sDoors.doorProgress < 0.65);

  const vocalCues = [
    { at: 6.4, gain: 0, fadeSeconds: 0.1 },
    { at: 36.3, gain: 1, fadeSeconds: 1.0 },
    { at: 161.2, gain: 0.35, fadeSeconds: 2.0 },
  ];
  assert.equal(resolveInsertVocalGain(vocalCues, 20), 0);
  assert.equal(resolveInsertVocalGain(vocalCues, 36.8), 0.5);
  assert.equal(resolveInsertVocalGain(vocalCues, 60), 1);
  assert.ok(Math.abs(resolveInsertVocalGain(vocalCues, 162.2) - 0.675) < 1e-6);
  assert.equal(resolveInsertVocalGain(vocalCues, 164), 0.35);

  const mixCues = [
    { at: 0, gain: 0.45, instGain: 0.85, highlight: false, fadeSeconds: 0 },
    { at: 36.3, gain: 1, instGain: 1, highlight: true, fadeSeconds: 1.2 },
    { at: 161.2, gain: 0.35, instGain: 0.45, highlight: false, fadeSeconds: 2.5 },
  ];
  assert.deepEqual(resolveInsertMix(mixCues, 0), {
    vocalGain: 0.45,
    instGain: 0.85,
    lowpassHz: 20000,
    highlight: false,
    showLyrics: true,
  });
  const mixMid = resolveInsertMix(mixCues, 36.9);
  assert.ok(Math.abs(mixMid.vocalGain - 0.725) < 1e-6);
  assert.ok(Math.abs(mixMid.instGain - 0.925) < 1e-6);
  assert.equal(mixMid.lowpassHz, 20000);
  assert.equal(mixMid.highlight, true);
  assert.equal(mixMid.showLyrics, true);

  assert.deepEqual(resolveInsertMix(mixCues, 40), {
    vocalGain: 1,
    instGain: 1,
    lowpassHz: 20000,
    highlight: true,
    showLyrics: true,
  });
  const mixOutro = resolveInsertMix(mixCues, 162.45);
  assert.ok(Math.abs(mixOutro.vocalGain - 0.675) < 1e-6);
  assert.ok(Math.abs(mixOutro.instGain - 0.725) < 1e-6);
  assert.equal(mixOutro.highlight, false);
  assert.equal(mixOutro.showLyrics, true);

  const sweepCues = [
    { at: 0, gain: 0.5, lowpassHz: 1800, showLyrics: false },
    { at: 2, gain: 1, lowpassHz: 20000, fadeSeconds: 1.0 },
  ];
  const sweepHidden = resolveInsertMix(sweepCues, 1);
  assert.equal(sweepHidden.lowpassHz, 1800);
  assert.equal(sweepHidden.showLyrics, false);
  const sweepMid = resolveInsertMix(sweepCues, 2.5);
  assert.ok(Math.abs(sweepMid.lowpassHz - Math.sqrt(1800 * 20000)) < 1e-3);
  assert.equal(sweepMid.showLyrics, true);

  const dialogueCues = [
    { id: "d1", at: 7.2, until: 17.2, speaker: "米娅", text: "急升中" },
    { id: "d2", at: 37.8, until: 58.2, speaker: "旁白", text: "冲破天幕" },
  ];
  assert.equal(resolveInsertDialogue(dialogueCues, 10)?.id, "d1");
  assert.equal(resolveInsertDialogue(dialogueCues, 70), undefined);
  assert.equal(resolveInsertLyric([{ at: 36.3, en: "Hold me" }], 36.5)?.cue.en, "Hold me");
});
test("InsertPerformance blocks click advance, logs dialogue history on completion, and maps resources", () => {
  const p = assertProject(blankProject("modern"));
  p.nodes.push({
    id: "next-node",
    title: "塔顶",
    lines: [{ id: "n1", text: "到达" }],
  });
  p.nodes[0].next = "next-node";
  p.nodes[0].lines = [];
  p.nodes[0].onComplete = [{ type: "set", key: "arrived", value: true }];
  p.nodes[0].insertPerformance = {
    id: "test-insert",
    audio: {
      inst: "/assets/audio/inst.ogg",
      vocal: "/assets/audio/vocal.ogg",
      startOffset: 6.4,
      duration: 165.5,
      fadeSeconds: 1.0,
    },
    stageCues: [
      { at: 6.4, background: "/assets/images/bg1.jpg", mood: "alert" },
      { at: 36.3, background: "/assets/images/bg2.jpg", mood: "cloudbreak" },
    ],
    dialogueCues: [
      { id: "q1", at: 7, until: 15, speaker: "米娅", text: "台词一" },
      { id: "q2", at: 38, until: 50, speaker: "旁白", text: "台词二" },
    ],
    lyrics: [{ at: 36.3, en: "Hold me" }],
    markers: [{ at: 36.3, label: "副歌" }],
  };
  assertProject(p);

  const mapped = mapProjectResources(structuredClone(p), (u) =>
    u.startsWith("/assets/") ? `/Rifa-Before-The-Fall-Demo${u}` : u,
  );
  assert.equal(
    mapped.nodes[0].insertPerformance?.audio.inst,
    "/Rifa-Before-The-Fall-Demo/assets/audio/inst.ogg",
  );
  assert.equal(
    mapped.nodes[0].insertPerformance?.stageCues[1].background,
    "/Rifa-Before-The-Fall-Demo/assets/images/bg2.jpg",
  );
  assert.ok(resourceReferences(p).includes("/assets/audio/inst.ogg"));
  assert.ok(resourceReferences(p).includes("/assets/images/bg2.jpg"));

  const r = new StoryRuntime(p, createSave(p));
  r.advance();
  assert.equal(r.save.nodeId, p.startNodeId);
  assert.equal(r.save.history.length, 0);

  r.completeInsertPerformance();
  assert.equal(r.save.nodeId, "next-node");
  assert.equal(r.save.variables.arrived, true);
  assert.ok(r.save.readLineIds.includes("q1"));
  assert.ok(r.save.readLineIds.includes("q2"));
  assert.ok(r.save.history.some((h) => h.text === "台词一"));
  assert.ok(r.save.history.some((h) => h.text === "台词二"));
});

