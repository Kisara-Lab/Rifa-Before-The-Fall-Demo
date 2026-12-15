import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { blankProject } from "../scripts/blank-project";
import {
  applyLocalePack,
  detectBrowserLocale,
  normalizeLocale,
  registerEngineMessages,
  registeredLocales,
  resolveHistoryDisplay,
  t,
  type EngineMessageKey,
} from "../src/engine/i18n";
import { mapProjectResources } from "../src/engine/projectResources";
import { contentLayout } from "../src/engine/contentLayout.js";
import { assertProject, validateProject } from "../src/engine/schema";
import { EngineStore } from "../src/engine/store";
import { analyzeGraph } from "../src/engine/graph";
import { uiLabel } from "../src/engine/uiConfig";
import type { StoryProject } from "../src/engine/types";

const CJK_RE = /[\u4e00-\u9fff]/;

test("normalizeLocale & detectBrowserLocale match exact, prefix, and fallback cleanly", () => {
  const available = ["zh-CN", "en-US", "ja-JP"] as const;
  assert.equal(normalizeLocale("en-US", available, "zh-CN"), "en-US");
  assert.equal(normalizeLocale("en-GB", available, "zh-CN"), "en-US");
  assert.equal(normalizeLocale("EN_au", available, "zh-CN"), "en-US");
  assert.equal(normalizeLocale("ja", available, "zh-CN"), "ja-JP");
  assert.equal(normalizeLocale("ja-JP", available, "zh-CN"), "ja-JP");
  assert.equal(normalizeLocale("ja_JP", available, "zh-CN"), "ja-JP");
  assert.equal(normalizeLocale("fr-FR", available, "zh-CN"), "zh-CN");
  assert.equal(normalizeLocale(undefined, available, "zh-CN"), "zh-CN");

  const prevNavigator = globalThis.navigator;
  try {
    Object.defineProperty(globalThis, "navigator", {
      value: { languages: ["en-CA", "zh-TW"], language: "en-CA" },
      configurable: true,
    });
    assert.equal(detectBrowserLocale(available, "zh-CN"), "en-US");

    Object.defineProperty(globalThis, "navigator", {
      value: { languages: ["ja"], language: "ja" },
      configurable: true,
    });
    assert.equal(detectBrowserLocale(available, "zh-CN"), "ja-JP");

    Object.defineProperty(globalThis, "navigator", {
      value: { languages: ["fr-FR"], language: "fr-FR" },
      configurable: true,
    });
    assert.equal(detectBrowserLocale(available, "zh-CN"), "zh-CN");
  } finally {
    Object.defineProperty(globalThis, "navigator", {
      value: prevNavigator,
      configurable: true,
    });
  }
});

test("t() interpolates parameters, supports built-in ja-JP & custom locales, and falls back to zh-CN", () => {
  assert.equal(
    t("en-US", "insert.altitudeTelemetry", { rel: "1,000", abs: "11,000" }),
    "Tower Height 1,000M | Altitude 11,000M",
  );
  assert.equal(
    t("ja-JP", "insert.altitudeTelemetry", { rel: "1,000", abs: "11,000" }),
    "塔高 1,000M | 絶対高度 11,000M",
  );
  assert.equal(t("ja-JP", "player.auto"), "オート");
  assert.equal(t("ja-JP", "player.fast"), "スキップ");
  registerEngineMessages("fr-FR", {
    "player.auto": "Auto (FR)",
  });
  assert.equal(t("fr-FR", "player.auto"), "Auto (FR)");
  assert.equal(t("fr-FR", "player.fast"), "快进");
});

test("schema validateProject rejects duplicate i18n locale codes and missing defaultLocale", () => {
  const base = assertProject(blankProject("modern"));
  const dupIssues = validateProject({
    ...base,
    i18n: {
      defaultLocale: "zh-CN",
      locales: [
        { code: "zh-CN", label: "简体中文" },
        { code: "zh-CN", label: "中文" },
      ],
    },
  });
  assert.ok(dupIssues.some((i) => i.path === "i18n.locales.1.code"));

  const missingDefaultIssues = validateProject({
    ...base,
    i18n: {
      defaultLocale: "en-US",
      locales: [{ code: "zh-CN", label: "简体中文" }],
    },
  });
  assert.ok(missingDefaultIssues.some((i) => i.path === "i18n.defaultLocale"));
});

test("mapProjectResources maps external locale pack src and inline pack voice assets", () => {
  const base = assertProject(blankProject("modern"));
  const withI18n: StoryProject = {
    ...base,
    i18n: {
      defaultLocale: "zh-CN",
      locales: [
        { code: "zh-CN", label: "简体中文" },
        { code: "en-US", label: "English", src: "content/i18n/en-US.json" },
      ],
      packs: {
        "en-US": {
          nodes: {
            [base.startNodeId]: {
              lines: {
                [base.nodes[0].lines[0].id]: {
                  text: "Hello!",
                  voice: "assets/audio/en_intro.ogg",
                },
              },
            },
          },
        },
      },
    },
  };
  const mapped = mapProjectResources(
    withI18n,
    (v) => `/Demo/${v.replace(/^\/+/, "")}`,
  );
  assert.equal(mapped.i18n?.locales[1].src, "/Demo/content/i18n/en-US.json");
  assert.equal(
    mapped.i18n?.packs?.["en-US"]?.nodes?.[base.startNodeId]?.lines?.[
      base.nodes[0].lines[0].id
    ]?.voice,
    "/Demo/assets/audio/en_intro.ogg",
  );
});

test("applyLocalePack preserves base immutability & contentLayout, and resolveHistoryDisplay live re-projects history", () => {
  const base = assertProject(blankProject("modern"));
  const n0 = base.nodes[0];
  const l0 = n0.lines[0];
  n0.speaker = "罗伊";
  l0.characterId = "roy";
  base.characters = [{ id: "roy", name: "罗伊" }];
  n0.hotspots = [{ id: "hs-1", label: "反重力引擎室", x: 10, y: 10, width: 10, height: 10 }];
  n0.choices = [
    {
      id: "ch-1",
      label: "前往引擎室",
      target: n0.id,
      feedback: { message: "反馈文案" },
    },
  ];
  const custom: StoryProject = {
    ...base,
    i18n: {
      defaultLocale: "zh-CN",
      locales: [
        { code: "zh-CN", label: "简体中文" },
        { code: "en-US", label: "English" },
      ],
      packs: {
        "en-US": {
          title: "Localized Game",
          characters: { roy: { name: "Roy" } },
          nodes: {
            [n0.id]: {
              title: "Opening Scene",
              chapter: "Prologue",
              lines: {
                [l0.id]: { text: "Score {{score}} ready." },
              },
              choices: {
                "ch-1": { label: "Go to Engine Room", feedbackMessage: "EN Feedback" },
              },
              hotspots: {
                "hs-1": { label: "Anti-Gravity Engine Room" },
              },
            },
          },
        },
      },
    },
  };

  const en = applyLocalePack(custom, "en-US");
  assert.notEqual(en, custom);
  assert.equal(custom.title, base.title);
  assert.equal(en.title, "Localized Game");
  assert.equal(contentLayout(custom), contentLayout(en));
  assert.equal(en.nodes[0].lines[0].speaker, "Roy");
  assert.equal(en.nodes[0].choices?.[0].feedback?.message, "EN Feedback");

  // Live store sync refreshes pendingFeedback message
  const store = new EngineStore(custom, { persist: false });
  store.runtime.pendingFeedback = {
    choiceId: "ch-1",
    message: "反馈文案",
    retryOnWrong: true,
  };
  store.syncLocalizedProject(en, false);
  assert.equal(store.runtime.pendingFeedback?.message, "EN Feedback");
  store.destroy();

  // History re-projection (line, choice, hotspot)
  const cpBase = {
    nodeId: n0.id,
    lineId: l0.id,
    phase: "line" as const,
    lineIndex: 0,
    variables: { score: 150 },
    visitedNodes: [n0.id],
    unlockedMaterials: [],
    readMaterials: [],
    notes: [],
    playerNotes: "",
    usedChoices: [],
    entered: true,
    completed: false,
    completedEndings: [],
    seenPresentations: [],
    presentation: null,
    audio: { volume: 1, muted: false },
    id: "cp-1",
    createdAt: new Date().toISOString(),
  };

  const lineDisp = resolveHistoryDisplay(
    { ...cpBase, speaker: "罗伊", text: l0.text, section: n0.title },
    custom,
    en,
    "en-US",
  );
  assert.equal(lineDisp.speaker, "Roy");
  assert.equal(lineDisp.text, "Score 150 ready.");
  assert.equal(lineDisp.section, "Opening Scene");

  const choiceDisp = resolveHistoryDisplay(
    { ...cpBase, lineId: null, speaker: "选择", text: "前往引擎室" },
    custom,
    en,
    "en-US",
  );
  assert.equal(choiceDisp.speaker, "Choice");
  assert.equal(choiceDisp.text, "Go to Engine Room");

  const hotspotDisp = resolveHistoryDisplay(
    { ...cpBase, lineId: null, speaker: "调查", text: "反重力引擎室" },
    custom,
    en,
    "en-US",
  );
  assert.equal(hotspotDisp.speaker, "Investigate");
  assert.equal(hotspotDisp.text, "Anti-Gravity Engine Room");
});

test("Rifa demo EN-US localization has 100% ID coverage, layout parity, and EN-only clean lyrics", () => {
  const projectPath = path.resolve(
    "workspace-projects/default-modern-v3/project.json",
  );
  const raw = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const base = assertProject(raw);
  const en = applyLocalePack(base, "en-US");

  assert.equal(contentLayout(base), contentLayout(en));
  assert.ok(!CJK_RE.test(en.title), `Unexpected CJK in title: ${en.title}`);
  assert.ok(!CJK_RE.test(en.titleScreen.subtitle ?? ""));
  for (const [k, v] of Object.entries(en.ui?.labels ?? {})) {
    assert.ok(!CJK_RE.test(v), `Unexpected CJK in ui.labels.${k}: ${v}`);
  }
  for (const [k, v] of Object.entries(en.ui?.notifications ?? {})) {
    assert.ok(!CJK_RE.test(v), `Unexpected CJK in ui.notifications.${k}: ${v}`);
  }
  for (const c of en.characters) {
    assert.ok(!CJK_RE.test(c.name), `Unexpected CJK in character ${c.id}: ${c.name}`);
  }
  for (const m of en.materials) {
    assert.ok(!CJK_RE.test(m.title), `Unexpected CJK in material title ${m.id}`);
    assert.ok(!CJK_RE.test(m.body), `Unexpected CJK in material body ${m.id}`);
  }
  for (const s of en.syntheses ?? []) {
    assert.ok(!CJK_RE.test(s.title), `Unexpected CJK in synthesis ${s.id}`);
  }
  for (const g of en.gallery ?? []) {
    assert.ok(
      Object.hasOwn(base.i18n?.packs?.["en-US"]?.gallery ?? {}, g.id),
      `Missing EN-US gallery translation for ${g.id}`,
    );
    assert.ok(!CJK_RE.test(g.title), `Unexpected CJK in gallery ${g.id}`);
  }
  for (const mg of en.minigames ?? []) {
    assert.ok(!CJK_RE.test(mg.title), `Unexpected CJK in minigame title ${mg.id}`);
    assert.ok(!CJK_RE.test(mg.description ?? ""), `Unexpected CJK in minigame desc ${mg.id}`);
    assert.ok(!CJK_RE.test(JSON.stringify(mg.config ?? {})), `Unexpected CJK in minigame config ${mg.id}`);
  }
  for (const track of en.media.musicGallery ?? []) {
    assert.ok(!CJK_RE.test(track.title), `Unexpected CJK in music ${track.id}`);
    assert.ok(!CJK_RE.test(track.mood ?? ""), `Unexpected CJK in music mood ${track.id}`);
  }
  for (const page of en.media.opening?.pages ?? []) {
    assert.ok(!CJK_RE.test(page.text), `Unexpected CJK in OP page: ${page.text}`);
  }
  for (const line of en.media.ending?.lines ?? []) {
    assert.ok(!CJK_RE.test(line.en), `Unexpected CJK in ED en: ${line.en}`);
    assert.equal(line.zh, "", `Expected empty zh line on EN ED cue at ${line.at}`);
  }
  for (const credit of en.media.ending?.credits ?? []) {
    assert.ok(!CJK_RE.test(credit), `Unexpected CJK in ED credit: ${credit}`);
  }
  for (const n of en.nodes) {
    assert.ok(!CJK_RE.test(n.title), `Unexpected CJK in node title ${n.id}: ${n.title}`);
    assert.ok(!CJK_RE.test(n.chapter ?? ""), `Unexpected CJK in chapter ${n.id}: ${n.chapter}`);
    for (const l of n.lines) {
      assert.ok(!CJK_RE.test(l.speaker ?? ""), `CJK in line speaker ${n.id}.${l.id}`);
      assert.ok(!CJK_RE.test(l.text), `CJK in line text ${n.id}.${l.id}: ${l.text}`);
      assert.ok(!CJK_RE.test(l.heru?.subtext ?? ""), `CJK in heru subtext ${n.id}.${l.id}`);
      assert.ok(!CJK_RE.test(l.heru?.error?.keyword ?? ""), `CJK in heru error ${n.id}.${l.id}`);
    }
    for (const ch of n.choices ?? []) {
      assert.ok(!CJK_RE.test(ch.label), `CJK in choice ${n.id}.${ch.id}`);
      assert.ok(!CJK_RE.test(ch.feedback?.message ?? ""), `CJK in choice feedback ${n.id}.${ch.id}`);
    }
    for (const hs of n.hotspots ?? []) {
      assert.ok(!CJK_RE.test(hs.label), `CJK in hotspot ${n.id}.${hs.id}`);
    }
    for (const rt of n.routes ?? []) {
      assert.ok(!CJK_RE.test(rt.label ?? ""), `CJK in route ${n.id}.${rt.id}`);
    }
    if (n.insertPerformance) {
      const ip = n.insertPerformance;
      assert.ok(!CJK_RE.test(ip.skipLabel ?? ""), "CJK in skipLabel");
      for (const m of ip.markers ?? []) {
        assert.ok(!CJK_RE.test(m.label), `CJK in marker ${m.label}`);
      }
      for (const sc of ip.stageCues) {
        assert.ok(!CJK_RE.test(sc.hudTag ?? ""), `CJK in stageCue hudTag ${sc.at}`);
        assert.ok(!CJK_RE.test(sc.hudLabel ?? ""), `CJK in stageCue hudLabel ${sc.at}`);
      }
      for (const dc of ip.dialogueCues) {
        assert.ok(!CJK_RE.test(dc.speaker ?? ""), `CJK in dialogueCue speaker ${dc.id}`);
        assert.ok(!CJK_RE.test(dc.text), `CJK in dialogueCue text ${dc.id}`);
      }
      for (const lyr of ip.lyrics ?? []) {
        assert.ok(!CJK_RE.test(lyr.en), `CJK in insert lyric en ${lyr.at}`);
        assert.equal(lyr.zh ?? "", "", `Expected empty zh in EN insert lyric at ${lyr.at}`);
      }
    }
  }
});

test("uiLabel preserves explicit fallback precedence over built-in interfaceLabels", () => {
  const projectPath = path.resolve(
    "workspace-projects/default-modern-v3/project.json",
  );
  const raw = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const base = assertProject(raw);
  const en = applyLocalePack(base, "en-US");

  const bare = { ...blankProject("modern"), ui: undefined };
  assert.equal(uiLabel(bare, "menu", t("zh-CN", "player.menu"), "zh-CN"), "菜单");
  assert.equal(uiLabel(bare, "menu", undefined, "zh-CN"), "游戏菜单");
  assert.equal(uiLabel(bare, "history", t("en-US", "player.history"), "en-US"), "Log");
  assert.equal(uiLabel(bare, "history", undefined, "en-US"), "Backlog");

  assert.equal(uiLabel(en, "history", t("en-US", "player.history"), "en-US"), "Log");
  assert.equal(uiLabel(en, "history", undefined, "en-US"), "Backlog");
  assert.equal(uiLabel(en, "saves", undefined, "en-US"), "Save / Load");
  assert.equal(uiLabel(base, "saves", undefined, "zh-CN"), "存读档");
  assert.equal(uiLabel(en, "notes", "Short", "en-US"), "Agent Notes");
});

test("analyzeGraph localizes edge labels for en-US while keeping zh-CN defaults", () => {
  const projectPath = path.resolve(
    "workspace-projects/default-modern-v3/project.json",
  );
  const raw = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const base = assertProject(raw);
  const en = applyLocalePack(base, "en-US");

  const zhEdges = analyzeGraph(base).edges;
  assert.ok(zhEdges.some((e) => e.kind === "next" && e.label === "继续"));

  const enEdges = analyzeGraph(en, "en-US").edges;
  assert.ok(enEdges.some((e) => e.kind === "next" && e.label === "Continue"));
  for (const edge of enEdges) {
    assert.ok(!CJK_RE.test(edge.label), `Unexpected CJK in EN graph edge ${edge.key}: ${edge.label}`);
  }

  const synth: StoryProject = {
    ...blankProject("modern"),
    startNodeId: "a",
    nodes: [
      {
        id: "a",
        title: "A",
        lines: [
          {
            id: "l1",
            text: "hi",
            heru: {
              rationality: 50,
              tolerance: 10,
              subtext: "s",
              error: {
                keyword: "BUG",
                breakTarget: "b",
                wrongTarget: "b",
                timeoutTarget: "b",
              },
            },
          },
        ],
        next: "b",
        routes: [{ id: "r1", target: "b" }],
        minigame: { minigameId: "mg1", winTarget: "b", loseTarget: "b" },
        timeoutTarget: "b",
        hotspots: [{ id: "h1", label: "Desk", x: 0, y: 0, width: 10, height: 10, target: "b" }],
      },
      { id: "b", title: "B", lines: [{ id: "l2", text: "end" }], ending: "end1" },
    ],
  };

  const zhLabels = analyzeGraph(synth).edges.map((e) => e.label);
  assert.deepEqual(zhLabels, [
    "继续",
    "条件路由",
    "小游戏胜利",
    "小游戏失败",
    "HERU击破(BUG)",
    "HERU举证错误",
    "HERU截断超时",
    "选项超时",
    "热点:Desk",
  ]);

  const enLabels = analyzeGraph(synth, "en-US").edges.map((e) => e.label);
  assert.deepEqual(enLabels, [
    "Continue",
    "Conditional Route",
    "Minigame Win",
    "Minigame Lose",
    "HERU Break (BUG)",
    "HERU Wrong Evidence",
    "HERU Timeout",
    "Choice Timeout",
    "Hotspot: Desk",
  ]);
});

test("resolveHistoryDisplay supports bidirectional EN <-> ZH lookup plus minigame and timeout checkpoints", () => {
  const projectPath = path.resolve(
    "workspace-projects/default-modern-v3/project.json",
  );
  const raw = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const base = assertProject(raw);
  const en = applyLocalePack(base, "en-US");

  const cpStub = {
    id: "cp-1",
    createdAt: "2026-01-01T00:00:00Z",
    nodeId: "",
    lineId: null as string | null,
    phase: "line" as const,
    lineIndex: 0,
    speaker: "",
    text: "",
    section: "",
    variables: {},
    visitedNodes: [] as string[],
    unlockedMaterials: [] as string[],
    readMaterials: [] as string[],
    notes: [],
    playerNotes: "",
    usedChoices: [] as string[],
    entered: true,
    completed: false,
    completedEndings: [] as string[],
    seenPresentations: [] as string[],
    presentation: null,
    audio: { volume: 1, muted: false },
  };

  const choiceNodeZh = base.nodes.find((n) => (n.choices?.length ?? 0) > 0)!;
  const choiceNodeEn = en.nodes.find((n) => n.id === choiceNodeZh.id)!;
  const chZh = choiceNodeZh.choices![0];
  const chEn = choiceNodeEn.choices![0];

  const choiceEnToZh = resolveHistoryDisplay(
    { ...cpStub, nodeId: choiceNodeZh.id, speaker: "Choice", text: chEn.label },
    base,
    base,
    "zh-CN",
  );
  assert.equal(choiceEnToZh.speaker, "选择");
  assert.equal(choiceEnToZh.text, chZh.label);
  assert.equal(choiceEnToZh.section, choiceNodeZh.title);

  const choiceZhToEn = resolveHistoryDisplay(
    { ...cpStub, nodeId: choiceNodeZh.id, speaker: "选择", text: chZh.label },
    base,
    en,
    "en-US",
  );
  assert.equal(choiceZhToEn.speaker, "Choice");
  assert.equal(choiceZhToEn.text, chEn.label);

  const spotNodeZh = base.nodes.find((n) => (n.hotspots?.length ?? 0) > 0)!;
  const spotNodeEn = en.nodes.find((n) => n.id === spotNodeZh.id)!;
  const hsZh = spotNodeZh.hotspots![0];
  const hsEn = spotNodeEn.hotspots![0];

  const spotEnToZh = resolveHistoryDisplay(
    { ...cpStub, nodeId: spotNodeZh.id, speaker: "Investigate", text: hsEn.label },
    base,
    base,
    "zh-CN",
  );
  assert.equal(spotEnToZh.speaker, "调查");
  assert.equal(spotEnToZh.text, hsZh.label);

  const mgZh = base.minigames![0];
  const mgEn = en.minigames![0];
  const mgEnToZh = resolveHistoryDisplay(
    { ...cpStub, nodeId: base.startNodeId, speaker: "小游戏", text: `${mgEn.title} · win` },
    base,
    base,
    "zh-CN",
  );
  assert.equal(mgEnToZh.speaker, "小游戏");
  assert.equal(mgEnToZh.text, `${mgZh.title} · 胜利`);

  const mgZhToEn = resolveHistoryDisplay(
    { ...cpStub, nodeId: base.startNodeId, speaker: "小游戏", text: `${mgZh.title} · lose` },
    base,
    en,
    "en-US",
  );
  assert.equal(mgZhToEn.speaker, "Minigame");
  assert.equal(mgZhToEn.text, `${mgEn.title} · Defeat`);

  const timeoutZhToEn = resolveHistoryDisplay(
    { ...cpStub, nodeId: choiceNodeZh.id, speaker: "限时抉择", text: "超时未作答" },
    base,
    en,
    "en-US",
  );
  assert.equal(timeoutZhToEn.speaker, "Timed Choice");
  assert.equal(timeoutZhToEn.text, "Timed out");

  const timeoutEnToZh = resolveHistoryDisplay(
    { ...cpStub, nodeId: choiceNodeZh.id, speaker: "Timed Choice", text: "Timed out" },
    base,
    base,
    "zh-CN",
  );
  assert.equal(timeoutEnToZh.speaker, "限时抉择");
  assert.equal(timeoutEnToZh.text, "超时未作答");

  const insertNodeZh = base.nodes.find((n) => (n.insertPerformance?.dialogueCues?.length ?? 0) > 0)!;
  const insertNodeEn = en.nodes.find((n) => n.id === insertNodeZh.id)!;
  const cueZh = insertNodeZh.insertPerformance!.dialogueCues[0];
  const cueEn = insertNodeEn.insertPerformance!.dialogueCues[0];
  const cueEnToZh = resolveHistoryDisplay(
    {
      ...cpStub,
      nodeId: insertNodeZh.id,
      speaker: cueEn.speaker ?? insertNodeEn.speaker ?? "",
      text: cueEn.text,
    },
    base,
    base,
    "zh-CN",
  );
  assert.equal(cueEnToZh.text, cueZh.text);
});

const SIMPLIFIED_ZH_RE = /[这们吗请进档跳过选设单瑞罗娅砧维旁调频噪熵胜败黑]/;
const ZH_PROPER_NOUNS = ["瑞法", "罗伊", "米娅", "铁砧", "维克多", "旁白", "奥古斯特"];

function assertNoZhLeak(text: string, where: string) {
  assert.ok(!SIMPLIFIED_ZH_RE.test(text), `Simplified Chinese char leaked in JA ${where}: ${text}`);
  for (const noun of ZH_PROPER_NOUNS) {
    assert.ok(!text.includes(noun), `ZH proper noun "${noun}" leaked in JA ${where}: ${text}`);
  }
}

test("Rifa demo JA-JP localization has 100% ID coverage, layout parity, Japanese graph edges, and zero Chinese leakage", () => {
  const projectPath = path.resolve(
    "workspace-projects/default-modern-v3/project.json",
  );
  const raw = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const base = assertProject(raw);
  const ja = applyLocalePack(base, "ja-JP");

  assert.equal(contentLayout(base), contentLayout(ja));
  assert.equal(base.i18n?.locales.length, 3);
  assert.equal(base.i18n?.locales[2].code, "ja-JP");

  assertNoZhLeak(ja.title, "title");
  assert.notEqual(ja.title, base.title);
  assertNoZhLeak(ja.titleScreen.subtitle ?? "", "titleScreen.subtitle");

  for (const [k, v] of Object.entries(ja.ui?.labels ?? {})) {
    assertNoZhLeak(v, `ui.labels.${k}`);
  }
  for (const [k, v] of Object.entries(ja.ui?.notifications ?? {})) {
    assertNoZhLeak(v, `ui.notifications.${k}`);
  }
  for (const c of ja.characters) {
    assertNoZhLeak(c.name, `character.${c.id}`);
    assert.notEqual(c.name, base.characters.find((bc) => bc.id === c.id)?.name);
  }
  for (const m of ja.materials) {
    assertNoZhLeak(m.title, `material.title.${m.id}`);
    assertNoZhLeak(m.body, `material.body.${m.id}`);
    assert.notEqual(m.body, base.materials.find((bm) => bm.id === m.id)?.body);
  }
  for (const s of ja.syntheses ?? []) {
    assertNoZhLeak(s.title, `synthesis.${s.id}`);
  }
  for (const g of ja.gallery ?? []) {
    assert.ok(
      Object.hasOwn(base.i18n?.packs?.["ja-JP"]?.gallery ?? {}, g.id),
      `Missing JA-JP gallery translation for ${g.id}`,
    );
    assertNoZhLeak(g.title, `gallery.${g.id}`);
    assert.notEqual(
      g.title,
      base.gallery?.find((bg) => bg.id === g.id)?.title,
      `Expected translated JA-JP title for gallery ${g.id}`,
    );
  }
  for (const mg of ja.minigames ?? []) {
    assertNoZhLeak(mg.title, `minigame.title.${mg.id}`);
    assertNoZhLeak(mg.description ?? "", `minigame.desc.${mg.id}`);
    assertNoZhLeak(JSON.stringify(mg.config ?? {}), `minigame.config.${mg.id}`);
  }
  for (const track of ja.media.musicGallery ?? []) {
    assertNoZhLeak(track.title, `music.title.${track.id}`);
    assertNoZhLeak(track.mood ?? "", `music.mood.${track.id}`);
  }
  for (const page of ja.media.opening?.pages ?? []) {
    assertNoZhLeak(page.text, `opening.page.${page.at}`);
  }
  for (const credit of ja.media.ending?.credits ?? []) {
    assertNoZhLeak(credit, "ending.credit");
  }
  for (const line of ja.media.ending?.lines ?? []) {
    assertNoZhLeak(line.en, `ending.en.${line.at}`);
    assertNoZhLeak(line.zh ?? "", `ending.ja.${line.at}`);
  }

  for (const n of ja.nodes) {
    const bn = base.nodes.find((x) => x.id === n.id)!;
    assertNoZhLeak(n.title, `node.title.${n.id}`);
    assertNoZhLeak(n.chapter ?? "", `node.chapter.${n.id}`);
    for (const l of n.lines) {
      assertNoZhLeak(l.speaker ?? "", `line.speaker.${n.id}.${l.id}`);
      assertNoZhLeak(l.text, `line.text.${n.id}.${l.id}`);
      assertNoZhLeak(l.heru?.subtext ?? "", `line.heru.subtext.${n.id}.${l.id}`);
      assertNoZhLeak(l.heru?.error?.keyword ?? "", `line.heru.keyword.${n.id}.${l.id}`);
      const bl = bn.lines.find((x) => x.id === l.id)!;
      assert.notEqual(l.text, bl.text, `Untranslated JA line text at ${n.id}.${l.id}`);
    }
    for (const ch of n.choices ?? []) {
      assertNoZhLeak(ch.label, `choice.${n.id}.${ch.id}`);
      assertNoZhLeak(ch.feedback?.message ?? "", `choice.feedback.${n.id}.${ch.id}`);
    }
    for (const hs of n.hotspots ?? []) {
      assertNoZhLeak(hs.label, `hotspot.${n.id}.${hs.id}`);
    }
    for (const rt of n.routes ?? []) {
      assertNoZhLeak(rt.label ?? "", `route.${n.id}.${rt.id}`);
    }
    if (n.insertPerformance) {
      const ip = n.insertPerformance;
      assertNoZhLeak(ip.skipLabel ?? "", "insert.skipLabel");
      for (const m of ip.markers ?? []) {
        assertNoZhLeak(m.label, `insert.marker.${m.at}`);
      }
      for (const sc of ip.stageCues) {
        assertNoZhLeak(sc.hudTag ?? "", `insert.stageCue.hudTag.${sc.at}`);
        assertNoZhLeak(sc.hudLabel ?? "", `insert.stageCue.hudLabel.${sc.at}`);
      }
      for (const dc of ip.dialogueCues) {
        assertNoZhLeak(dc.speaker ?? "", `insert.dialogueCue.speaker.${dc.id}`);
        assertNoZhLeak(dc.text, `insert.dialogueCue.text.${dc.id}`);
      }
      for (const lyr of ip.lyrics ?? []) {
        assertNoZhLeak(lyr.en, `insert.lyric.en.${lyr.at}`);
        assertNoZhLeak(lyr.zh ?? "", `insert.lyric.ja.${lyr.at}`);
      }
    }
  }

  const jaEdges = analyzeGraph(ja, "ja-JP").edges;
  assert.ok(jaEdges.some((e) => e.kind === "next" && e.label === "次へ"));
  for (const edge of jaEdges) {
    assertNoZhLeak(edge.label, `graph.edge.${edge.key}`);
  }
});

test("resolveHistoryDisplay supports 3-way ZH <-> EN <-> JA re-projection for choices, hotspots, minigames, timeouts, and insert cues", () => {
  const projectPath = path.resolve(
    "workspace-projects/default-modern-v3/project.json",
  );
  const raw = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const base = assertProject(raw);
  const en = applyLocalePack(base, "en-US");
  const ja = applyLocalePack(base, "ja-JP");

  const cpStub = {
    id: "cp-3way",
    createdAt: "2026-01-01T00:00:00Z",
    nodeId: "",
    lineId: null as string | null,
    phase: "line" as const,
    lineIndex: 0,
    speaker: "",
    text: "",
    section: "",
    variables: {},
    visitedNodes: [] as string[],
    unlockedMaterials: [] as string[],
    readMaterials: [] as string[],
    notes: [],
    playerNotes: "",
    usedChoices: [] as string[],
    entered: true,
    completed: false,
    completedEndings: [] as string[],
    seenPresentations: [] as string[],
    presentation: null,
    audio: { volume: 1, muted: false },
  };

  const choiceNodeZh = base.nodes.find((n) => (n.choices?.length ?? 0) > 0)!;
  const choiceNodeEn = en.nodes.find((n) => n.id === choiceNodeZh.id)!;
  const choiceNodeJa = ja.nodes.find((n) => n.id === choiceNodeZh.id)!;

  // JA -> EN -> ZH
  const jaChoice = choiceNodeJa.choices![0];
  const cpFromJa = {
    ...cpStub,
    nodeId: choiceNodeZh.id,
    speaker: t("ja-JP", "history.choiceSpeaker"),
    text: jaChoice.label,
  };
  const chJaToEn = resolveHistoryDisplay(cpFromJa, base, en, "en-US");
  assert.equal(chJaToEn.speaker, "Choice");
  assert.equal(chJaToEn.text, choiceNodeEn.choices![0].label);

  const chJaToZh = resolveHistoryDisplay(cpFromJa, base, base, "zh-CN");
  assert.equal(chJaToZh.speaker, "选择");
  assert.equal(chJaToZh.text, choiceNodeZh.choices![0].label);

  // EN -> JA
  const chEnToJa = resolveHistoryDisplay(
    {
      ...cpStub,
      nodeId: choiceNodeZh.id,
      speaker: "Choice",
      text: choiceNodeEn.choices![0].label,
    },
    base,
    ja,
    "ja-JP",
  );
  assert.equal(chEnToJa.speaker, "選択");
  assert.equal(chEnToJa.text, jaChoice.label);

  // Hotspot JA -> EN
  const spotNodeZh = base.nodes.find((n) => (n.hotspots?.length ?? 0) > 0)!;
  const spotNodeEn = en.nodes.find((n) => n.id === spotNodeZh.id)!;
  const spotNodeJa = ja.nodes.find((n) => n.id === spotNodeZh.id)!;
  const spJaToEn = resolveHistoryDisplay(
    {
      ...cpStub,
      nodeId: spotNodeZh.id,
      speaker: t("ja-JP", "history.hotspotSpeaker"),
      text: spotNodeJa.hotspots![0].label,
    },
    base,
    en,
    "en-US",
  );
  assert.equal(spJaToEn.speaker, "Investigate");
  assert.equal(spJaToEn.text, spotNodeEn.hotspots![0].label);

  // Minigame JA -> EN -> ZH
  const mgJa = ja.minigames![0];
  const mgEn = en.minigames![0];
  const mgZh = base.minigames![0];
  const mgJaToEn = resolveHistoryDisplay(
    { ...cpStub, nodeId: base.startNodeId, speaker: "ミニゲーム", text: `${mgJa.title} · 勝利` },
    base,
    en,
    "en-US",
  );
  assert.equal(mgJaToEn.speaker, "Minigame");
  assert.equal(mgJaToEn.text, `${mgEn.title} · Victory`);

  const mgJaToZh = resolveHistoryDisplay(
    { ...cpStub, nodeId: base.startNodeId, speaker: "ミニゲーム", text: `${mgJa.title} · 敗北` },
    base,
    base,
    "zh-CN",
  );
  assert.equal(mgJaToZh.speaker, "小游戏");
  assert.equal(mgJaToZh.text, `${mgZh.title} · 失利`);

  // Timeout JA -> EN & EN -> JA
  const toJaToEn = resolveHistoryDisplay(
    { ...cpStub, nodeId: choiceNodeZh.id, speaker: "制限時間選択", text: "時間切れ" },
    base,
    en,
    "en-US",
  );
  assert.equal(toJaToEn.speaker, "Timed Choice");
  assert.equal(toJaToEn.text, "Timed out");

  const toEnToJa = resolveHistoryDisplay(
    { ...cpStub, nodeId: choiceNodeZh.id, speaker: "Timed Choice", text: "Timed out" },
    base,
    ja,
    "ja-JP",
  );
  assert.equal(toEnToJa.speaker, "制限時間選択");
  assert.equal(toEnToJa.text, "時間切れ");

  // InsertPerformance cue JA -> EN
  const insNodeZh = base.nodes.find((n) => (n.insertPerformance?.dialogueCues?.length ?? 0) > 0)!;
  const insNodeEn = en.nodes.find((n) => n.id === insNodeZh.id)!;
  const insNodeJa = ja.nodes.find((n) => n.id === insNodeZh.id)!;
  const cueJa = insNodeJa.insertPerformance!.dialogueCues[0];
  const cueEn = insNodeEn.insertPerformance!.dialogueCues[0];
  const cueJaToEn = resolveHistoryDisplay(
    {
      ...cpStub,
      nodeId: insNodeZh.id,
      speaker: cueJa.speaker ?? insNodeJa.speaker ?? "",
      text: cueJa.text,
    },
    base,
    en,
    "en-US",
  );
  assert.equal(cueJaToEn.speaker, cueEn.speaker);
  assert.equal(cueJaToEn.text, cueEn.text);
});

test("registeredLocales lists built-in locales and every EngineMessageKey has non-empty placeholder-matched translations", () => {
  const locales = registeredLocales();
  assert.ok(locales.includes("zh-CN"));
  assert.ok(locales.includes("en-US"));
  assert.ok(locales.includes("ja-JP"));

  assert.equal(t("zh-CN", "flowchart.endingUnlocked"), "已达成结局");
  assert.equal(t("en-US", "flowchart.endingUnlocked"), "Ending Cleared");
  assert.equal(t("ja-JP", "flowchart.endingUnlocked"), "回収済みエンディング");

  const src = fs.readFileSync(path.resolve("src/engine/i18n.ts"), "utf8");
  const zhBlock = src.match(/const zhCN = \{([\s\S]*?)\n\} as const;/);
  assert.ok(zhBlock, "zhCN dictionary block should exist in src/engine/i18n.ts");
  const keys = Array.from(
    zhBlock[1].matchAll(/^\s*"([a-zA-Z0-9_.]+)":/gm),
    (m) => m[1] as EngineMessageKey,
  );
  assert.ok(keys.length >= 356, `expected >= 356 keys, got ${keys.length}`);

  const extractPlaceholders = (text: string) =>
    [...(text.match(/\{\{[a-zA-Z0-9_]+\}\}/g) ?? [])].sort();

  for (const key of keys) {
    const zh = t("zh-CN", key);
    const en = t("en-US", key);
    const ja = t("ja-JP", key);
    assert.ok(zh.trim().length > 0, `zh-CN empty for ${key}`);
    assert.ok(en.trim().length > 0, `en-US empty for ${key}`);
    assert.ok(ja.trim().length > 0, `ja-JP empty for ${key}`);

    const zhVars = extractPlaceholders(zh);
    const enVars = extractPlaceholders(en);
    const jaVars = extractPlaceholders(ja);
    assert.deepEqual(enVars, zhVars, `en-US placeholder mismatch for ${key}`);
    assert.deepEqual(jaVars, zhVars, `ja-JP placeholder mismatch for ${key}`);
  }
});
