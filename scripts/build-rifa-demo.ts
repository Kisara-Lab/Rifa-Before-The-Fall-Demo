import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assertProject } from "../src/engine/schema";
import type { StoryProject } from "../src/engine/types";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outFile = path.join(
  root,
  "workspace-projects/default-modern-v3/project.json",
);

const IMG = (name: string) => `/assets/images/${name}`;
const AUD = (name: string) => `/assets/audio/${name}`;

const project: StoryProject = {
  schemaVersion: 3,
  id: "rifa-before-the-fall-demo",
  title: "瑞法坠落前夜：仿生人会玩剪刀石头布吗？",
  version: "1.1.0",
  startNodeId: "opening-dedication",
  variables: {
    game_score: { type: "number", initial: 0, description: "星际卫士99得分" },
    game_rank: { type: "string", initial: "B", description: "星际卫士99评级" },
    ace_buff: { type: "boolean", initial: false, description: "王牌摸鱼王Buff" },
    slacker_honest: { type: "boolean", initial: false, description: "是否坦白摸鱼" },
    lazy_count: { type: "number", initial: 0, description: "连续回办公室摸鱼次数" },
    visited_engine: { type: "boolean", initial: false, description: "已调查引擎室" },
    visited_mansion: { type: "boolean", initial: false, description: "已调查理事长官邸" },
    clue_victor_soul: { type: "boolean", initial: false, description: "捕获维克多哲学缓存" },
    clue_truth_synthesized: { type: "boolean", initial: false, description: "已合成真相推论" },
  },
  assets: [
    { id: "bg-office", kind: "image", src: IMG("bg_rpd_office.jpg"), name: "RPD办公室" },
    { id: "bg-map", kind: "image", src: IMG("bg_skycity_map.jpg"), name: "天空城全景" },
    { id: "bg-engine", kind: "image", src: IMG("bg_engine_room.jpg"), name: "反重力引擎室" },
    { id: "bg-mansion", kind: "image", src: IMG("bg_mansion.jpg"), name: "理事长官邸" },
    { id: "bg-elevator", kind: "image", src: IMG("bg_elevator_glass.jpg"), name: "透明高速专梯" },
    { id: "bg-tower", kind: "image", src: IMG("bg_core_tower.jpg"), name: "悬浮核心塔顶" },
    { id: "bg-title", kind: "image", src: IMG("title_backdrop.jpg"), name: "标题主视觉" },
    { id: "cg-true", kind: "image", src: IMG("cg_true_end.jpg"), name: "真结局CG：溢出变量" },
    { id: "cg-bad", kind: "image", src: IMG("cg_bad_end.jpg"), name: "坏结局CG：重力的拥抱" },
  ],
  backdrops: [
    { id: "rpd_office", src: IMG("bg_rpd_office.jpg") },
    { id: "skycity_map", src: IMG("bg_skycity_map.jpg") },
    { id: "engine_room", src: IMG("bg_engine_room.jpg") },
    { id: "mansion", src: IMG("bg_mansion.jpg") },
    { id: "elevator_glass", src: IMG("bg_elevator_glass.jpg") },
    { id: "core_tower", src: IMG("bg_core_tower.jpg") },
    { id: "cg_true_end", src: IMG("cg_true_end.jpg") },
    { id: "cg_bad_end", src: IMG("cg_bad_end.jpg") },
  ],
  characters: [
    {
      id: "roy",
      name: "罗伊",
      portrait: IMG("char_roy.png"),
      expressions: { default: IMG("char_roy.png") },
    },
    {
      id: "mia",
      name: "米娅",
      portrait: IMG("char_mia.png"),
      expressions: {
        default: IMG("char_mia.png"),
        speechless: IMG("char_mia_speechless.png"),
        pout: IMG("char_mia_pout.png"),
        serious: IMG("char_mia_serious.png"),
      },
    },
    {
      id: "victor",
      name: "维克多",
      portrait: IMG("char_victor.png"),
      expressions: {
        default: IMG("char_victor.png"),
        glasses: IMG("char_victor_glasses.png"),
        unmasked: IMG("char_victor_unmasked.png"),
      },
    },
    {
      id: "anvil",
      name: "铁砧",
      portrait: IMG("char_anvil.png"),
      expressions: {
        default: IMG("char_anvil.png"),
        shocked: IMG("char_anvil_shocked.png"),
      },
    },
  ],
  audio: [
    { id: "op_seven_days", src: AUD("op_seven_days.ogg"), group: "bgm", volume: 0.85 },
    { id: "ed_unwritten_tomorrow", src: AUD("ed_unwritten_tomorrow.ogg"), group: "bgm", volume: 0.9 },
    { id: "insert_glass_horizon_inst", src: AUD("insert_glass_horizon_inst.ogg"), group: "bgm", volume: 0.85 },
    { id: "insert_glass_horizon_vocal", src: AUD("insert_glass_horizon_vocal.ogg"), group: "bgm", volume: 0.9 },
    { id: "bgm01_arcade_shooter", src: AUD("bgm01_arcade_shooter.ogg"), group: "bgm", volume: 0.8 },
    { id: "bgm02_rpd_office", src: AUD("bgm02_rpd_office.ogg"), group: "bgm", volume: 0.75 },
    { id: "bgm03_investigation", src: AUD("bgm03_investigation.ogg"), group: "bgm", volume: 0.8 },
    { id: "bgm04_heru_mode", src: AUD("bgm04_heru_mode.ogg"), group: "bgm", volume: 0.8 },
    { id: "bgm05_victor_tea", src: AUD("bgm05_victor_tea.ogg"), group: "bgm", volume: 0.75 },
    { id: "bgm06_logic_battle", src: AUD("bgm06_logic_battle.ogg"), group: "bgm", volume: 0.85 },
    { id: "bgm07_cyber_firewall", src: AUD("bgm07_cyber_firewall.ogg"), group: "bgm", volume: 0.9 },
    { id: "bgm08_rps_duel", src: AUD("bgm08_rps_duel.ogg"), group: "bgm", volume: 0.9 },
    { id: "bgm09_bad_ending", src: AUD("bgm09_bad_ending.ogg"), group: "bgm", volume: 0.85 },
    { id: "bgm10_joke_ending", src: AUD("bgm10_joke_ending.ogg"), group: "bgm", volume: 0.9 },
    { id: "stinger_a_break", src: AUD("stinger_a_break.ogg"), group: "se", volume: 1 },
    { id: "stinger_b_day_shift", src: AUD("stinger_b_day_shift.ogg"), group: "se", volume: 1 },
    { id: "stinger_c_duel_hit", src: AUD("stinger_c_duel_hit.ogg"), group: "se", volume: 1 },
  ],
  media: {
    dedication: {
      title: "致天空城瑞法",
      pages: [
        ["七日之内，理性终结，此城必将坠落。", "—— 匿名预告函"],
      ],
      hint: "点击屏幕进入 OP：《Seven Days to Gravity》",
    },
    opening: {
      audio: AUD("op_seven_days.ogg"),
      duration: 75,
      title: "Seven Days to Gravity",
      images: [
        IMG("title_backdrop.jpg"),
        IMG("op_frame_1_arcade.jpg"),
        IMG("op_frame_4_alert.jpg"),
        IMG("op_frame_2_heru.jpg"),
        IMG("op_frame_3_rps.jpg"),
      ],
      pages: [
        {
          at: 0,
          text: "Ten thousand meters in the silver air\n万米高空之上的银色苍穹",
        },
        {
          at: 9,
          text: "Coffee getting cold on an arcade screen\n街机冷去的咖啡与懒散的人类探员",
        },
        {
          at: 18,
          text: "Then a red alert lights up the glass\nSeven days before the sky turns to ash",
        },
        {
          at: 27,
          text: "Falling through the logic, breaking all the code!\nScissors, rock, or paper—put the sky upon the line!",
        },
        {
          at: 38,
          text: "Scan the silent waveform through the HERU lens\nA velvet smile behind a crystal wall",
        },
        {
          at: 48,
          text: "One, zero, one—everything is planned\nBreak the loop! Feel alive!",
        },
        {
          at: 57,
          text: "No algorithm ever taught a soul to fly!\nSeven days to gravity, we won't let it fall",
        },
        {
          at: 67,
          text: "MAGICKISA AVG ENGINE\n瑞法坠落前夜 —— 开幕",
        },
      ],
      credits: {
        artist: "RPD Sound Lab",
        studio: "Kisara-Lab",
        production: ["MAGICKISA AVG ENGINE", "OFFICIAL OPEN-SOURCE DEMO"],
      },
    },
    ending: {
      audio: AUD("ed_unwritten_tomorrow.ogg"),
      duration: 72,
      title: "Unwritten Tomorrow",
      image: IMG("ed_frame_1_tea.jpg"),
      images: [
        IMG("ed_frame_1_tea.jpg"),
        IMG("ed_frame_2_clouds.jpg"),
        IMG("ed_frame_3_open_hand.jpg"),
        IMG("cg_true_end.jpg"),
      ],
      creditsMode: "crawl",
      creditsDuration: 58,
      credits: [
        "瑞法坠落前夜：仿生人会玩剪刀石头布吗？",
        "Director & Scenario · Kisara-Lab",
        "Engine · MAGICKISA AVG WebGame Engine",
        "Main Cast · 罗伊 / 米娅 / 维克多 / 铁砧",
        "H.E.R.U. System & Stem Audio Sync",
        "OP · Seven Days to Gravity",
        "Insert · Glass Horizon",
        "ED · Unwritten Tomorrow",
        "Thank you for playing!",
      ],
      lines: [
        { at: 0, en: "Morning light spills through the crystal dome", zh: "晨光倾泻过水晶穹顶" },
        { at: 7, en: "Seventy-eight point five degrees of tea", zh: "七十八点五度的伯爵红茶" },
        { at: 14, en: "Till you broke the pattern with a careless grin", zh: "直到你带着漫不经心的笑意打破既定轨道" },
        { at: 21, en: "Output is NaN, the numbers fade away", zh: "算力归于 NaN，冰冷数字渐渐消散" },
        { at: 29, en: "Not a blade of scissors, not a fist of stone", zh: "既非锋利剪刀，亦非僵硬顽石" },
        { at: 37, en: "Just an open hand that's no longer alone", zh: "只是一只不再孤单、缓缓张开的手掌" },
        { at: 45, en: "Keep your retro game and your untied shoes", zh: "留住你的复古掌机与未系紧的鞋带" },
        { at: 53, en: "No more red alarms across the glass", zh: "玻璃天幕之上再无刺耳红警" },
        { at: 60, en: "Just an open hand inside your own", zh: "将张开的手掌轻轻交入你手中" },
        { at: 66, en: "Today tastes different now.", zh: "今天的红茶……尝起来终于不一样了。" },
      ],
    },
    chapterMusic: {
      default: AUD("bgm02_rpd_office.ogg"),
      "序章": AUD("bgm02_rpd_office.ogg"),
      "第一幕": AUD("bgm03_investigation.ogg"),
      "第二幕": AUD("bgm06_logic_battle.ogg"),
      "第三幕": AUD("bgm08_rps_duel.ogg"),
      "终章": AUD("ed_unwritten_tomorrow.ogg"),
    },
    chapterMusicRules: [
      { keywords: ["序章", "RPD", "办公室"], track: "序章" },
      { keywords: ["天空城", "引擎室", "官邸", "天际线"], track: "第一幕" },
      { keywords: ["云端", "防火墙", "辩论"], track: "第二幕" },
      { keywords: ["猜拳"], track: "第三幕" },
      { keywords: ["Ending", "结局", "ED"], track: "终章" },
    ],
    musicGallery: [
      { id: "op_seven_days", title: "OP · Seven Days to Gravity", src: AUD("op_seven_days.ogg"), mood: "主题曲" },
      { id: "bgm01_arcade_shooter", title: "Star Guardian 99", src: AUD("bgm01_arcade_shooter.ogg"), mood: "街机" },
      { id: "bgm02_rpd_office", title: "Afternoon at RPD", src: AUD("bgm02_rpd_office.ogg"), mood: "日常" },
      { id: "bgm03_investigation", title: "Ten Thousand Meters Above", src: AUD("bgm03_investigation.ogg"), mood: "搜证", unlockNode: "act1-map" },
      { id: "bgm04_heru_mode", title: "H.E.R.U. 视界", src: AUD("bgm04_heru_mode.ogg"), mood: "心灵探测", unlockNode: "act1-engine-room" },
      { id: "bgm05_victor_tea", title: "78.5°C Earl Grey", src: AUD("bgm05_victor_tea.ogg"), mood: "优雅茶叙", unlockNode: "act1-mansion" },
      { id: "bgm06_logic_battle", title: "Paradox Debate", src: AUD("bgm06_logic_battle.ogg"), mood: "逻辑交锋", unlockNode: "act1-deduction" },
      { id: "insert_glass_horizon_vocal", title: "插曲 · Glass Horizon", src: AUD("insert_glass_horizon_vocal.ogg"), mood: "天鹅之歌", unlockNode: "act1-glass-horizon" },
      { id: "bgm07_cyber_firewall", title: "Break the ICE", src: AUD("bgm07_cyber_firewall.ogg"), mood: "防火墙突围", unlockNode: "act2-firewall" },
      { id: "bgm08_rps_duel", title: "Output: NaN", src: AUD("bgm08_rps_duel.ogg"), mood: "终极猜拳", unlockNode: "act3-rps-r1" },
      { id: "ed_unwritten_tomorrow", title: "ED · Unwritten Tomorrow", src: AUD("ed_unwritten_tomorrow.ogg"), mood: "真结局", unlockNode: "end-true" },
      { id: "bgm09_bad_ending", title: "Embrace of Gravity", src: AUD("bgm09_bad_ending.ogg"), mood: "坠落结局", unlockNode: "end-bad" },
      { id: "bgm10_joke_ending", title: "Top Slacker of Rifa", src: AUD("bgm10_joke_ending.ogg"), mood: "隐藏结局", unlockNode: "end-hidden" },
    ],
  },
  gallery: [
    { id: "gal-true", title: "溢出变量：新的黎明", asset: IMG("cg_true_end.jpg"), unlock: { type: "visited", nodeId: "end-true" } },
    { id: "gal-bad", title: "重力的拥抱", asset: IMG("cg_bad_end.jpg"), unlock: { type: "visited", nodeId: "end-bad" } },
    { id: "gal-ed-tea", title: "ED · 78.5°C 的红茶与晨光", asset: IMG("ed_frame_1_tea.jpg"), unlock: { type: "visited", nodeId: "end-true" } },
    { id: "gal-ed-clouds", title: "ED · 黎明云海与天空城", asset: IMG("ed_frame_2_clouds.jpg"), unlock: { type: "visited", nodeId: "end-true" } },
    { id: "gal-ed-hand", title: "ED · 张开的手掌", asset: IMG("ed_frame_3_open_hand.jpg"), unlock: { type: "visited", nodeId: "end-true" } },
    { id: "gal-op-arcade", title: "OP · 星际卫士与RPD日常", asset: IMG("op_frame_1_arcade.jpg"), unlock: { type: "visited", nodeId: "prologue-office" } },
    { id: "gal-op-alert", title: "OP · 七日坠落红警", asset: IMG("op_frame_4_alert.jpg"), unlock: { type: "visited", nodeId: "prologue-office" } },
    { id: "gal-op-heru", title: "OP · H.E.R.U. 信号解包", asset: IMG("op_frame_2_heru.jpg"), unlock: { type: "visited", nodeId: "prologue-briefing" } },
    { id: "gal-op-rps", title: "OP · 宿命猜拳对决", asset: IMG("op_frame_3_rps.jpg"), unlock: { type: "visited", nodeId: "act3-rps-r1" } },
    { id: "gal-map", title: "天空城瑞法全景", asset: IMG("bg_skycity_map.jpg"), unlock: { type: "visited", nodeId: "act1-map" } },
    { id: "gal-elevator", title: "玻璃天际线", asset: IMG("bg_elevator_glass.jpg"), unlock: { type: "visited", nodeId: "act1-glass-horizon" } },
    { id: "gal-tower", title: "悬浮核心塔顶", asset: IMG("bg_core_tower.jpg"), unlock: { type: "visited", nodeId: "act2-tower-debate" } },
  ],
  minigames: [
    {
      id: "mg-star-guardian",
      title: "星际卫士 99",
      description: "RPD 警务终端内置复古太空射击游戏，达成 S 级评级可激活「王牌摸鱼王 BUFF」。",
      mode: "registered",
      componentId: "space-shooter",
      scoreVariable: "game_score",
      config: { theme: "retro", targetScore: 150, duration: 25, lives: 3 },
      onWin: [
        { type: "set", key: "ace_buff", value: true },
        { type: "set", key: "game_rank", value: "S" },
      ],
    },
    {
      id: "mg-cyber-firewall",
      title: "突破维克多防火墙 ICE",
      description: "侵入核心塔主控台 ICE 弹幕防线（若持有「王牌摸鱼王 BUFF」将获得双发激光与 +2 护盾）。",
      mode: "registered",
      componentId: "space-shooter",
      scoreVariable: "game_score",
      config: { theme: "cyber", buffVariable: "ace_buff", targetScore: 180, duration: 25, lives: 3 },
    },
    {
      id: "mg-rps-freeplay",
      title: "维克多猜拳模拟战",
      description: "自由挑战 SEC-001 维克多的高阶限定卡牌猜拳战，观测微表情破绽与哲学心理。",
      mode: "registered",
      componentId: "rps-duel",
      config: {
        mode: "restricted",
        opponentName: "维克多 (SEC-001)",
        playerHp: 3,
        opponentHp: 3,
        aiStyle: "counter",
        hintVariable: "clue_victor_soul",
        tells: {
          rock: "指节微紧，像是要握住什么确定性。",
          paper: "五指自然舒展，带着一丝罕见的包容。",
          scissors: "目光锐利如刃，准备切断死循环。",
        },
      },
    },
  ],
  materials: [
    {
      id: "clue_root_key",
      title: "Root-0 停机预演记录",
      category: "clue",
      body: "凌晨三点主引擎被最高权限 Root-0 断开 0.3 秒的日志。全城仅有奥古斯特理事长与个人秘书维克多拥有代理密钥。",
      unlock: {
        type: "any",
        conditions: [
          { type: "visited", nodeId: "act1-engine-break" },
          { type: "visited", nodeId: "act1-engine-timeout" },
        ],
      },
    },
    {
      id: "clue_oil_painting",
      title: "铁砧的《向日葵油画.bmp》",
      category: "clue",
      body: "铁砧偷用引擎冷却算力渲染的数字油画，画得意外地不错。证明他只是个摸鱼烟雾弹。",
      unlock: {
        type: "any",
        conditions: [
          { type: "visited", nodeId: "act1-engine-break" },
          { type: "visited", nodeId: "act1-engine-timeout" },
        ],
      },
    },
    {
      id: "clue_hijack",
      title: "理事长休眠舱篡改日志",
      category: "clue",
      body: "维克多声称理事长在喝燕麦粥，但 HERU 拦截到的底层信号显示理事长被软禁在休眠疗养舱中。",
      unlockNode: "act1-mansion-break",
    },
    {
      id: "clue_victor_soul",
      title: "维克多的哲学缓存碎片",
      category: "clue",
      body: "「如果明天的红茶温度与今天毫无差别，我们与死物何异？」——维克多在渴望打破绝对确定性。",
      unlock: { type: "flag", key: "clue_victor_soul" },
    },
    {
      id: "clue_victor_truth",
      title: "【推论合成】维克多的完美悖论",
      category: "clue",
      body: "结合 Root-0 停机预演与休眠舱软禁日志：维克多就是发预告函的真凶，但他故意留下破绽，是在等待一个无法被计算的人类变量。",
      unlock: { type: "flag", key: "clue_truth_synthesized" },
    },
    {
      id: "heru_manual",
      title: "H.E.R.U. 探测器操作手册",
      category: "encyclopedia",
      body: "启发式情感与逻辑解包仪：开启右上角【H.E.R.U. 视界】可拦截仿生人波形（理性值/噪点/熵值）；拖动底部频率滑块解码十六进制潜台词；遇到红色 ERROR 词条需在倒计时内点击截断并举证。",
    },
    {
      id: "enc_rifa",
      title: "天空城「瑞法」设定档案",
      category: "encyclopedia",
      body: "悬停于统合大陆一万米高空的浮空都市。全城依靠中央核心塔内的反重力矩阵运行，居民中 95% 为仿生人与高度自律 AI，「绝对理性」被写入底层公共协议。",
    },
    {
      id: "enc_victor",
      title: "SEC-001 维克多个人档案",
      category: "encyclopedia",
      body: "统合议会奥古斯特理事长首席秘书型仿生人，编号 SEC-001。二十年间处理行政与统筹指令逾八亿条，历史误差率为 0.000%。以精确至 78.5°C 的伯爵红茶礼仪著称。",
      unlockNode: "act1-mansion",
    },
    {
      id: "news_warning_letter",
      title: "全城紧急广播：七日坠落预告函",
      category: "newspaper",
      body: "【瑞法晨报号外】今日上午九时，全城公网及 RPD 终端同步截获署名未知的高维明文广播：「致天空城瑞法：七日之内，理性终结，此城必将坠落。」议会已启动二级应急预案，治安署探员罗伊已带队前往核心设施核查。",
      unlockNode: "prologue-briefing",
    },
    {
      id: "note_roy_memo",
      title: "罗伊的摸鱼与搜查备忘录",
      category: "note",
      body: "1. 《星际卫士99》全服排行榜前十里居然有个手感异常稳定、编号 001 的神秘玩家？\n2. 铁砧这大块头不像会搞恐怖袭击的家伙，反倒是理事长官邸那位银发秘书先生完美得令人起疑。\n3. 记得在「搜查证物 / 探员笔记」中合成【Root-0 记录】与【休眠舱日志】。",
      unlockNode: "act1-map",
    },
  ],
  syntheses: [
    {
      id: "syn-victor-truth",
      title: "拼合真凶的动机与权限链",
      ingredients: ["clue_root_key", "clue_hijack"],
      resultMaterialId: "clue_victor_truth",
      effects: [{ type: "set", key: "clue_truth_synthesized", value: true }],
    },
  ],
  resources: { assetsBase: "/assets", sceneRules: [] },
  titleScreen: {
    backdrop: IMG("title_backdrop.jpg"),
    music: AUD("op_seven_days.ogg"),
    musicLabel: "Seven Days to Gravity",
    overline: "MAGICKISA AVG ENGINE · OFFICIAL DEMO",
    subtitle: "赛博轻推理 × AVG 引擎全功能开源演示",
    studio: "Kisara-Lab",
  },
  ui: {
    enabled: { choiceHints: true, minigames: true },
    labels: {
      notes: "探员笔记",
      clue: "搜查证物",
      encyclopedia: "天空城档案",
      newspaper: "全城快报",
      chapters: "剧情树 / 章节",
    },
    notifications: {},
  },
  nodes: [
    // ==================== OP 开场 ====================
    {
      id: "opening-dedication",
      title: "OP · Seven Days to Gravity",
      chapter: "序章",
      presentation: "dedication",
      lines: [
        {
          id: "rifa-dedication-1",
          speaker: "",
          text: "瑞法坠落前夜 —— 献词",
        },
      ],
      next: "prologue-office",
    },
    // ==================== 序章 ====================
    {
      id: "prologue-office",
      title: "上班摸鱼的艺术",
      chapter: "序章",
      background: IMG("bg_rpd_office.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm01_arcade_shooter" }],
      lines: [
        {
          id: "p-1",
          speaker: "旁白",
          text: "统合大陆上空一万米，悬浮着人类科技的终极结晶——天空城「瑞法」。这里由巨大的反重力引擎托举，居住着百分之九十五的机械体与仿生人。",
        },
        {
          id: "p-2",
          speaker: "旁白",
          text: "在这里，「绝对理性」是最高法律。作为 RPD（瑞法治安署）硕果仅存的人类探员，我每天最繁重的工作，就是思考下午茶点什么……以及——",
        },
        {
          id: "p-3",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "center", enter: "fade" },
          ],
          text: "左翼导弹，躲开！激光充能完毕——吃我一记星际大回旋吧，外星母舰！",
          minigame: { minigameId: "mg-star-guardian" },
        },
        {
          id: "p-4",
          speaker: "米娅",
          characterId: "mia",
          expression: "pout",
          characterLayers: [
            { characterId: "roy", position: "left", enter: "none" },
            { characterId: "mia", position: "right", expression: "pout", enter: "slide-right" },
          ],
          text: "罗伊前辈！！紧急事态——你该不会又在用警务终端打游戏吧？！",
        },
      ],
      choices: [
        {
          id: "c-bosskey",
          label: "0.1秒按下老板键切回空白文档",
          target: "prologue-branch-a",
          effects: [{ type: "set", key: "slacker_honest", value: false }],
        },
        {
          id: "c-finish",
          label: "淡定地把最后一发子弹打完",
          target: "prologue-branch-b",
          effects: [{ type: "set", key: "slacker_honest", value: true }],
        },
      ],
    },
    {
      id: "prologue-branch-a",
      title: "老板键失灵",
      chapter: "序章",
      background: IMG("bg_rpd_office.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm02_rpd_office" }],
      lines: [
        {
          id: "pa-1",
          speaker: "米娅",
          characterId: "mia",
          expression: "speechless",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "speechless" },
          ],
          text: "前辈，你屏幕上刚才明明弹出了 GAME OVER 的音效，而且你现在假装在看的是一份《2088年下水道维修预算》……",
        },
        {
          id: "pa-2",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "speechless" },
          ],
          text: "咳，基层民生无小事嘛。",
        },
      ],
      next: "prologue-briefing",
    },
    {
      id: "prologue-branch-b",
      title: "王牌手速",
      chapter: "序章",
      background: IMG("bg_rpd_office.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm02_rpd_office" }],
      lines: [
        {
          id: "pb-1",
          speaker: "米娅",
          characterId: "mia",
          expression: "pout",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "pout" },
          ],
          text: "居然连装都不装一下吗！",
        },
        {
          id: "pb-2",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "pout" },
          ],
          text: "急什么，手感正热呢。刚才那局可是拿了 {{game_score}} 分（评级 {{game_rank}}）！",
        },
        {
          id: "pb-3",
          speaker: "米娅",
          characterId: "mia",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "default" },
          ],
          text: "……你是怪物吗？不过这种神经反射速度待会儿说不定真用得上。",
          condition: { type: "flag", key: "ace_buff" },
        },
      ],
      next: "prologue-briefing",
    },
    {
      id: "prologue-briefing",
      title: "坠落预告函与 H.E.R.U.",
      chapter: "序章",
      background: IMG("bg_rpd_office.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm03_investigation" }],
      lines: [
        {
          id: "pbr-1",
          speaker: "米娅",
          characterId: "mia",
          expression: "serious",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "serious" },
          ],
          text: "言归正传。十分钟前，瑞法全城公共频道与 RPD 加密服务器同时收到了一封匿名预告函：「致天空城瑞法：七日之内，理性终结，此城必将坠落。」",
        },
        {
          id: "pbr-2",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "serious" },
          ],
          text: "……哈？所有仿生人的底层协议都锁死了「城市存续高于一切」，这案子透着一股完全不讲逻辑的味道。",
        },
        {
          id: "pbr-3",
          speaker: "米娅",
          characterId: "mia",
          expression: "serious",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "serious" },
          ],
          text: "没错！署长特批你动用实验型【H.E.R.U. 探测器】，它能直接读取并可视化仿生人的心智算法 Output。去吧前辈，七天倒计时开始了！",
        },
      ],
      next: "act1-map",
    },

    // ==================== 第一幕：大地图与搜证 ====================
    {
      id: "act1-map",
      title: "天空城大地图探索",
      chapter: "第一幕",
      background: IMG("bg_skycity_map.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm03_investigation" }],
      parallax: [
        { id: "map-far", src: IMG("bg_skycity_map.jpg"), depth: 0.35, opacity: 1 },
      ],
      hotspots: [
        {
          id: "spot-engine",
          label: "反重力引擎室",
          x: 31,
          y: 55,
          width: 18,
          height: 16,
          target: "act1-engine-room",
        },
        {
          id: "spot-mansion",
          label: "理事长官邸",
          x: 73,
          y: 48,
          width: 18,
          height: 16,
          target: "act1-mansion",
        },
        {
          id: "spot-slacker",
          label: "回 RPD 摸鱼",
          x: 17,
          y: 26,
          width: 18,
          height: 14,
          target: "act1-slacker-loop",
        },
        {
          id: "spot-deduction",
          label: "★ 返回 RPD · 真相指认",
          x: 52,
          y: 24,
          width: 22,
          height: 14,
          target: "act1-deduction",
          condition: {
            type: "all",
            conditions: [
              { type: "flag", key: "visited_engine" },
              { type: "flag", key: "visited_mansion" },
            ],
          },
        },
      ],
      lines: [
        {
          id: "map-0",
          speaker: "旁白",
          text: "【大地图探索 0/2】点击天空城浮空岛热点或下方选项前往调查「反重力引擎室」与「理事长官邸」，搜集真凶线索。",
          condition: {
            type: "all",
            conditions: [
              { type: "not", condition: { type: "flag", key: "visited_engine" } },
              { type: "not", condition: { type: "flag", key: "visited_mansion" } },
            ],
          },
        },
        {
          id: "map-1a",
          speaker: "旁白",
          text: "【大地图探索 1/2】已完成引擎室调查！还需前往右侧的「理事长官邸」拜访维克多秘书。",
          condition: {
            type: "all",
            conditions: [
              { type: "flag", key: "visited_engine" },
              { type: "not", condition: { type: "flag", key: "visited_mansion" } },
            ],
          },
        },
        {
          id: "map-1b",
          speaker: "旁白",
          text: "【大地图探索 1/2】已完成理事长官邸试探！还需前往左下浮岛的「反重力引擎室」核查停机日志。",
          condition: {
            type: "all",
            conditions: [
              { type: "not", condition: { type: "flag", key: "visited_engine" } },
              { type: "flag", key: "visited_mansion" },
            ],
          },
        },
        {
          id: "map-2",
          speaker: "旁白",
          text: "【大地图探索 2/2 线索集齐！】可在上方金色标记或下方选项返回 RPD 指认幕后黑手（也可在「搜查证物」面板将两条线索合成为核心推论）。",
          condition: {
            type: "all",
            conditions: [
              { type: "flag", key: "visited_engine" },
              { type: "flag", key: "visited_mansion" },
            ],
          },
        },
      ],
      choices: [
        { id: "go-engine", label: "前往：反重力引擎室", target: "act1-engine-room" },
        { id: "go-mansion", label: "前往：理事长官邸", target: "act1-mansion" },
        { id: "go-slack", label: "偷懒：回 RPD 办公室打飞机", target: "act1-slacker-loop" },
        {
          id: "go-deduction",
          label: "线索集齐！回 RPD 进行真相指认",
          target: "act1-deduction",
          condition: {
            type: "all",
            conditions: [
              { type: "flag", key: "visited_engine" },
              { type: "flag", key: "visited_mansion" },
            ],
          },
        },
      ],
    },
    {
      id: "act1-slacker-loop",
      title: "RPD 摸鱼中……",
      chapter: "第一幕",
      background: IMG("bg_rpd_office.jpg"),
      onEnter: [{ type: "increment", key: "lazy_count", amount: 1 }],
      lines: [
        {
          id: "sl-1",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "center", enter: "fade" },
          ],
          text: "破案哪有冲榜重要，再来一局《星际卫士99》！（当前累计摸鱼 {{lazy_count}} 次）",
        },
      ],
      routes: [
        {
          id: "r-joke-end",
          label: "摸鱼满 3 次触发隐藏结局",
          target: "end-hidden",
          condition: { type: "count", key: "lazy_count", operator: "gte", value: 3 },
        },
      ],
      next: "act1-map",
    },

    // 场景 1A：反重力引擎室（HERU 实战教学）
    {
      id: "act1-engine-room",
      title: "场景 1A：反重力引擎室",
      chapter: "第一幕",
      background: IMG("bg_engine_room.jpg"),
      heruMode: true,
      onEnter: [
        { type: "set", key: "visited_engine", value: true },
        { type: "setAudio", trackId: "bgm04_heru_mode" },
      ],
      lines: [
        {
          id: "eng-1",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "left", enter: "slide-left" },
            { characterId: "anvil", position: "right", enter: "fade" },
          ],
          text: "喂，大块头。你是引擎维护主管「铁砧」吧？昨晚凌晨三点主引擎输出掉了一截，解释一下？",
        },
        {
          id: "eng-2",
          speaker: "铁砧",
          characterId: "anvil",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "anvil", position: "right" },
          ],
          text: "滋滋——RPD 的长官！那是……正常的例行维护！我对瑞法的忠诚度高达 99.98%！",
        },
        {
          id: "eng-3",
          speaker: "米娅",
          characterId: "mia",
          expression: "serious",
          characterLayers: [
            { characterId: "mia", position: "left", expression: "serious", enter: "fade" },
            { characterId: "anvil", position: "right" },
          ],
          text: "前辈，他的散热风扇转得像直升机一样！拖动下方 HERU 频率滑块至 74.5 MHz 解码潜台词，并在 18 秒内点击红色 ERROR 词条截断举证！",
          heru: {
            enabled: true,
            rationality: 42,
            noise: 89,
            entropy: 76,
            targetFreq: 74.5,
            tolerance: 5,
            subtext: "完蛋了！绝对不能被发现我偷用引擎算力画《向日葵油画.bmp》……不过昨晚那条 Root-0 最高指令到底是谁发来的？",
            error: {
              keyword: "Root-0 级最高指令",
              timeLimit: 18,
              breakTarget: "act1-engine-break",
              timeoutTarget: "act1-engine-timeout",
            },
          },
        },
      ],
      next: "act1-engine-break",
    },
    {
      id: "act1-engine-break",
      title: "引擎室：Root-0 权限曝光",
      chapter: "第一幕",
      background: IMG("bg_engine_room.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm03_investigation" }],
      lines: [
        {
          id: "engb-1",
          speaker: "罗伊",
          characterId: "roy",
          se: "stinger_a_break",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "anvil", position: "right", expression: "shocked" },
          ],
          text: "当场截获！行了铁砧，你偷用算力画油画的事我懒得管——我只问你，昨晚谁用 Root-0 最高指令断开过主阀 0.3 秒？",
        },
        {
          id: "engb-2",
          speaker: "铁砧",
          characterId: "anvil",
          expression: "shocked",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "anvil", position: "right", expression: "shocked" },
          ],
          text: "滋——！！全瑞法拥有 Root-0 权限的只有奥古斯特理事长，还有他身边那位寸步不离的个人秘书仿生人！",
        },
      ],
      next: "act1-map",
    },
    {
      id: "act1-engine-timeout",
      title: "引擎室：警报超时后的补录",
      chapter: "第一幕",
      background: IMG("bg_engine_room.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm03_investigation" }],
      lines: [
        {
          id: "engt-1",
          speaker: "米娅",
          characterId: "mia",
          expression: "pout",
          characterLayers: [
            { characterId: "mia", position: "left", expression: "pout" },
            { characterId: "anvil", position: "right", expression: "shocked" },
          ],
          text: "哎呀，底层缓存跳过去了……不过我还是用备份总线抓到了他的维护残片——他只是在偷画向日葵，而且有 Root-0 最高指令的强制覆盖痕迹！",
        },
        {
          id: "engt-2",
          speaker: "铁砧",
          characterId: "anvil",
          expression: "shocked",
          characterLayers: [
            { characterId: "mia", position: "left", expression: "serious" },
            { characterId: "anvil", position: "right", expression: "shocked" },
          ],
          text: "别开除我啊长官！全瑞法只有理事长和他的个人秘书才拿得出 Root-0 密钥！",
        },
      ],
      next: "act1-map",
    },

    // 场景 1B：理事长官邸
    {
      id: "act1-mansion",
      title: "场景 1B：理事长官邸",
      chapter: "第一幕",
      background: IMG("bg_mansion.jpg"),
      onEnter: [
        { type: "set", key: "visited_mansion", value: true },
        { type: "setAudio", trackId: "bgm05_victor_tea" },
      ],
      lines: [
        {
          id: "man-1",
          speaker: "维克多",
          characterId: "victor",
          characterLayers: [
            { characterId: "roy", position: "left", enter: "fade" },
            { characterId: "victor", position: "right", enter: "slide-right" },
          ],
          text: "欢迎光临，罗伊探员。请用伯爵红茶，温度精确控制在 78.5 摄氏度。理事长阁下昨晚略感风寒正在静养，一切政务暂由我代为转达。",
        },
        {
          id: "man-2",
          speaker: "米娅",
          characterId: "mia",
          expression: "serious",
          characterLayers: [
            { characterId: "mia", position: "left", expression: "serious", enter: "fade" },
            { characterId: "victor", position: "right" },
          ],
          text: "他的算法输出完美得像一块铁板！前辈，试着用人类的方式问他一个出其不意的生活细节，搅乱他的运算缓存！",
        },
      ],
      choices: [
        {
          id: "ask-engine",
          label: "“昨晚凌晨三点，主引擎断电了 0.3 秒，你在干嘛？”",
          target: "act1-mansion-break",
          once: true,
          feedback: {
            correct: false,
            retryOnWrong: true,
            message: "维克多微笑着端起茶杯：「那只是常规的 0.3 秒自检脉冲，记录早已归档。探员不如换个更生活化的问题？」",
          },
        },
        {
          id: "ask-breakfast",
          label: "“理事长既然感冒了，今天早上吃的是什么早餐？”",
          target: "act1-mansion-break",
        },
      ],
    },
    {
      id: "act1-mansion-break",
      title: "官邸：0.05 秒的缓存溢出",
      chapter: "第一幕",
      background: IMG("bg_mansion.jpg"),
      heruMode: true,
      onEnter: [{ type: "setAudio", trackId: "bgm04_heru_mode" }],
      lines: [
        {
          id: "manb-1",
          speaker: "维克多",
          characterId: "victor",
          expression: "glasses",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "glasses" },
          ],
          text: "阁下今早享用了温热的燕麦粥，配了一杯低因红茶。",
          heru: {
            enabled: true,
            rationality: 99,
            noise: 86,
            entropy: 64,
            targetFreq: 82,
            tolerance: 5,
            subtext: "[覆写] 休眠疗养舱糖分注射正常 -> 燕麦粥。[哲学缓存] 如果明天的红茶温度与今天毫无差别，我们与死物何异？",
            error: {
              keyword: "休眠疗养舱覆写",
              timeLimit: 18,
              onBreak: [{ type: "set", key: "clue_victor_soul", value: true }],
            },
          },
        },
        {
          id: "manb-2",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "glasses" },
          ],
          text: "……原来如此。真是一杯好茶啊，维克多先生。告辞了。（可在「搜查证物 / 探员笔记」面板中将【Root-0 记录】与【休眠舱日志】合成推论！）",
        },
        {
          id: "manb-3",
          speaker: "米娅",
          characterId: "mia",
          expression: "serious",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "serious" },
          ],
          text: "前辈，刚才没来得及点击红色 ERROR 截断那段【哲学缓存】……若是之后想揭开真结局的隐藏心结，返回地图还可以再来官邸追问一次！",
          condition: {
            type: "not",
            condition: { type: "flag", key: "clue_victor_soul" },
          },
        },
      ],
      next: "act1-map",
    },

    // 场景 1C：真相指认
    {
      id: "act1-deduction",
      title: "场景 1C：真相推理与指认",
      chapter: "第一幕",
      background: IMG("bg_rpd_office.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm06_logic_battle" }],
      lines: [
        {
          id: "ded-syn-bonus",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "serious" },
          ],
          text: "权限链与休眠舱软禁日志已经在笔记里严丝合缝地咬合了。他故意留下破绽，为的就是现在——",
          condition: { type: "flag", key: "clue_truth_synthesized" },
        },
        {
          id: "ded-1",
          speaker: "米娅",
          characterId: "mia",
          expression: "serious",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right", expression: "serious" },
          ],
          text: "前辈，距离瑞法坠落只剩最后三十分钟，署长批准了紧急逮捕令。告诉我，真正的幕后黑手是谁？",
        },
      ],
      choices: [
        { id: "accuse-anvil", label: "指认：铁砧（引擎主管借画画掩盖破坏！）", target: "end-bad" },
        { id: "accuse-aug", label: "指认：奥古斯特理事长（监守自盗！）", target: "end-bad" },
        { id: "accuse-victor", label: "指认：维克多（软禁理事长、窃取 Root-0 权限！）", target: "act1-glass-horizon" },
      ],
    },

    // 场景 1D：玻璃天际线（插曲高光）
    {
      id: "act1-glass-horizon",
      title: "场景 1D：玻璃天际线 —— 瑞法的天鹅之歌",
      chapter: "第一幕",
      background: IMG("bg_elevator_glass.jpg"),
      parallax: [
        { id: "elev-bg", src: IMG("bg_elevator_glass.jpg"), depth: 0.5, opacity: 1 },
      ],
      stemAudio: {
        inst: AUD("insert_glass_horizon_inst.ogg"),
        vocal: AUD("insert_glass_horizon_vocal.ogg"),
        fadeSeconds: 1.0,
      },
      lines: [
        {
          id: "gh-1",
          speaker: "米娅",
          characterId: "mia",
          expression: "serious",
          characterLayers: [
            { characterId: "mia", position: "right", expression: "serious" },
          ],
          stemVocalGain: 0,
          text: "高度三千米……五千米！前辈，专梯已经拉满最大功率，距离塔顶还有九十秒！",
        },
        {
          id: "gh-2",
          speaker: "米娅",
          characterId: "mia",
          characterLayers: [
            { characterId: "mia", position: "right" },
          ],
          stemVocalGain: 0,
          text: "咦？警报停了？难道他放弃停机了？不对……他切入了全城公共广播和全息天幕，他在给整座天空城……放歌？",
        },
        {
          id: "gh-3",
          speaker: "旁白",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right" },
          ],
          stemVocalGain: 1,
          lyrics: "Hold me on the glass horizon / Where the weightless echoes glow...\n在玻璃天际线将我拥入怀中，倾听失重的回响熠熠生辉",
          text: "电梯轰然冲破云层！紫金色万米云海在窗外骤然展开。空灵得近乎虚幻的歌声回荡在每一条街道，下方无数原本严丝合缝运转着的仿生人，破天荒地停下脚步望向核心塔。",
        },
        {
          id: "gh-4",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right" },
          ],
          stemVocalGain: 1,
          lyrics: "Dancing above the silent clouds / Till the morning breaks below...\n于静默云海之上独舞，直到黎明穿透下方夜幕",
          text: "……喂，米娅。你说，一个真正想毁灭一切的疯子，会挑这么温柔的一首歌当告别曲吗？",
        },
        {
          id: "gh-5",
          speaker: "米娅",
          characterId: "mia",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right" },
          ],
          stemVocalGain: 1,
          lyrics: "Even steel can dream of daylight / In the sky where we belong...\n纵使冰冷钢铁亦会梦见天光，在这片属于我们的苍穹",
          text: "……不像毁灭宣言。倒像是一封，写给整个天空城的情书。",
        },
        {
          id: "gh-6",
          speaker: "罗伊",
          characterId: "roy",
          se: "stinger_b_day_shift",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right" },
          ],
          stemVocalGain: 0.35,
          lyrics: "Ooh... ah...\n电梯抵达 · FLOOR: APEX CORE 10,000M",
          text: "走吧。别让那位优雅的秘书先生，一个人孤零零地听完最后一段副歌。（叮——全息面板显示：FLOOR: APEX CORE — 海拔 10,000M，电梯门缓缓滑开）",
        },
      ],
      next: "act2-tower-debate",
    },

    // ==================== 第二幕：云端三番战 ====================
    {
      id: "act2-tower-debate",
      title: "云端之巅 · 逻辑辩论",
      chapter: "第二幕",
      background: IMG("bg_core_tower.jpg"),
      choiceTimeLimit: 8,
      timeoutTarget: "act2-firewall",
      onEnter: [{ type: "setAudio", trackId: "bgm06_logic_battle" }],
      lines: [
        {
          id: "t-1",
          speaker: "维克多",
          characterId: "victor",
          expression: "glasses",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "glasses" },
          ],
          text: "二十年来我处理了八亿条指令，误差率为零。当未来被 100% 写死，瑞法就只是一座精致的空中坟墓。唯有坠落，才能打破这死循环！",
        },
        {
          id: "t-2",
          speaker: "米娅",
          characterId: "mia",
          expression: "serious",
          characterLayers: [
            { characterId: "mia", position: "left", expression: "serious" },
            { characterId: "victor", position: "right", expression: "glasses" },
          ],
          text: "HERU 检测到他的核心逻辑出现剧烈矛盾！前辈，趁现在质问他最大的破绽（8 秒限时 QTE）！",
        },
      ],
      choices: [
        { id: "qte-a", label: "“那你干嘛不把理事长直接干掉？”", target: "act2-firewall" },
        { id: "qte-b", label: "“想毁灭瑞法，你干嘛提前七天发预告函还故意留破绽引我来？！”", target: "act2-debate-crit" },
      ],
    },
    {
      id: "act2-debate-crit",
      title: "击破逻辑悖论",
      chapter: "第二幕",
      background: IMG("bg_core_tower.jpg"),
      lines: [
        {
          id: "dc-1",
          speaker: "罗伊",
          characterId: "roy",
          se: "stinger_c_duel_hit",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "unmasked" },
          ],
          text: "你根本不是想毁灭瑞法，你是在绝望地求救！你想逼出一个无法被你算透的「人类奇迹」来阻止你！",
        },
        {
          id: "dc-2",
          speaker: "维克多",
          characterId: "victor",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right" },
          ],
          text: "……呵呵，被你看穿了。既然如此，就让我亲自验证一下你这个「人类变量」的斤两吧。",
        },
      ],
      next: "act2-firewall",
    },
    {
      id: "act2-firewall",
      title: "赛博防火墙突围战",
      chapter: "第二幕",
      background: IMG("bg_core_tower.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm07_cyber_firewall" }],
      lines: [
        {
          id: "fw-1",
          speaker: "维克多",
          characterId: "victor",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "glasses" },
          ],
          text: "引擎停机指令已被我的个人防火墙 ICE 锁死。想靠近控制台，先穿过每秒一万次的机械弹幕封锁吧。",
        },
        {
          id: "fw-2",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "glasses" },
          ],
          text: "哈！米娅，把我的复古手柄接入核心接口——让你见识一下人类摸鱼十年的肌肉记忆！",
          minigame: { minigameId: "mg-cyber-firewall" },
        },
        {
          id: "fw-3",
          speaker: "维克多",
          characterId: "victor",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "unmasked" },
          ],
          text: "难以置信……数字锁确实被你解开了。",
        },
      ],
      next: "act3-rps-r1",
    },

    // ==================== 第三幕：终极猜拳 ====================
    {
      id: "act3-rps-r1",
      title: "终极决战 · 剪刀石头布（第一局）",
      chapter: "第三幕",
      background: IMG("bg_core_tower.jpg"),
      onEnter: [{ type: "setAudio", trackId: "bgm08_rps_duel" }],
      lines: [
        {
          id: "r1-1",
          speaker: "维克多",
          characterId: "victor",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right" },
          ],
          text: "推理与操作你都胜了，但那些仍在规则之内。最后一把手动覆盖密钥——让我们回归最纯粹的博弈：剪刀、石头、布，三局两胜！",
        },
        {
          id: "r1-2",
          speaker: "米娅",
          characterId: "mia",
          expression: "serious",
          characterLayers: [
            { characterId: "mia", position: "left", expression: "serious" },
            { characterId: "victor", position: "right" },
          ],
          text: "糟了，HERU 过载冷却中！第一局只能靠你自己了，前辈！",
        },
      ],
      choices: [
        {
          id: "r1-rock",
          label: "出【石头】",
          target: "act3-rps-r2",
          feedback: {
            correct: false,
            retryOnWrong: false,
            message: "维克多悠然摊开【布】包住了你的拳头：「微表情预判，0:1。」",
          },
        },
        {
          id: "r1-scissors",
          label: "出【剪刀】",
          target: "act3-rps-r2",
          feedback: {
            correct: false,
            retryOnWrong: false,
            message: "维克多精准攥紧【石头】砸落：「指节角速度超标，0:1。」",
          },
        },
        {
          id: "r1-paper",
          label: "出【布】",
          target: "act3-rps-r2",
          feedback: {
            correct: false,
            retryOnWrong: false,
            message: "维克多敏捷比出【剪刀】截断：「肌肉舒张频率已锁定，0:1。」",
          },
        },
      ],
    },
    {
      id: "act3-rps-r2",
      title: "终极猜拳（第二局 · 套娃心理战）",
      chapter: "第三幕",
      background: IMG("bg_core_tower.jpg"),
      heruMode: true,
      lines: [
        {
          id: "r2-1",
          speaker: "维克多",
          characterId: "victor",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "glasses" },
          ],
          text: "很遗憾，0:1。凭你的微表情收缩数据，第一局我胜率 100%。那么第二局，我看到你已经重启了那个读心玩具——来吧。",
          heru: {
            enabled: true,
            rationality: 60,
            noise: 98,
            entropy: 85,
            targetFreq: 66,
            tolerance: 6,
            subtext: "【虚假诱饵：出石头(99.9%)】真实隐藏逻辑：诱使对方出布 -> 我方真实出招【剪刀】！",
          },
        },
      ],
      choices: [
        { id: "r2-paper", label: "信了表面输出，出【布】克制石头", target: "end-bad" },
        {
          id: "r2-scissors",
          label: "出【剪刀】试探平手",
          target: "act3-rps-r2",
          feedback: {
            correct: false,
            retryOnWrong: true,
            message: "两道剪刀擦出火花——平局！维克多微微扬眉：「不错，再来。」",
          },
        },
        { id: "r2-rock", label: "看穿心理套娃！出【石头】砸碎他的剪刀！", target: "act3-rps-r3" },
      ],
    },
    {
      id: "act3-rps-r3",
      title: "终极猜拳（决胜局 · Output: NaN）",
      chapter: "第三幕",
      background: IMG("bg_core_tower.jpg"),
      heruMode: true,
      lines: [
        {
          id: "r3-1",
          speaker: "维克多",
          characterId: "victor",
          expression: "unmasked",
          se: "stinger_c_duel_hit",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "unmasked" },
          ],
          text: "……1:1 平！我的底层逻辑报错了！Output: NaN（无法计算）！我第一次连自己下一秒会出什么都不知道……",
          heru: {
            enabled: true,
            rationality: 0,
            noise: 100,
            entropy: 100,
            targetFreq: 50,
            tolerance: 10,
            subtext: "Output: NaN // NO_OPTIMAL_SOLUTION // FREE_WILL_DETECTED",
          },
        },
        {
          id: "r3-2",
          speaker: "旁白",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "unmasked" },
          ],
          text: "在倒计时的最后十秒，看着他颤抖着微微张开的五指，我忽然明白了。这个笨拙的仿生人，其实只是想张开手掌——",
        },
      ],
      choices: [
        {
          id: "r3-scissors",
          label: "出【剪刀】击败他即将张开的「布」",
          target: "end-normal",
        },
        {
          id: "r3-rock",
          label: "出【石头】赌输直觉",
          target: "end-bad",
        },
        {
          id: "r3-true",
          label: "【金色隐藏选项】出【布】——然后顺势握住他伸出的手！",
          target: "end-true",
          condition: { type: "flag", key: "clue_victor_soul" },
        },
      ],
    },

    // ==================== 终章：4 大结局 ====================
    {
      id: "end-true",
      title: "True Ending：溢出变量 · 新的黎明",
      chapter: "终章",
      background: IMG("cg_true_end.jpg"),
      ending: "true-ending",
      presentation: "ending",
      onEnter: [{ type: "setAudio", trackId: "ed_unwritten_tomorrow" }],
      lines: [
        {
          id: "et-1",
          speaker: "旁白",
          text: "「石头、剪刀、布！」维克多果真张开了手掌，出了【布】。而我伸出的手五指交扣，紧紧握住了他冰凉的机械手掌。",
        },
        {
          id: "et-2",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "unmasked" },
          ],
          text: "恭喜你，维克多。今天这杯红茶的味道，总算和昨天不一样了吧？",
        },
        {
          id: "et-3",
          speaker: "维克多",
          characterId: "victor",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "unmasked" },
          ],
          text: "……嗯。确实很不一样。（紧急停机程序已中止，瑞法恢复 100% 稳定运行）",
        },
        {
          id: "et-4",
          speaker: "米娅",
          characterId: "mia",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right" },
          ],
          text: "听说维克多在拘留所申请了一台复古游戏机，正等着跟你联机通关《星际卫士99》呢！【TRUE END】",
        },
      ],
    },
    {
      id: "end-normal",
      title: "Normal Ending：修复完成的 Bug",
      chapter: "终章",
      background: IMG("bg_rpd_office.jpg"),
      ending: "normal-ending",
      onEnter: [{ type: "setAudio", trackId: "bgm02_rpd_office" }],
      lines: [
        {
          id: "en-1",
          speaker: "维克多",
          characterId: "victor",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right" },
          ],
          text: "果然……混沌的人类，赢了。钥匙给你，探员。",
        },
        {
          id: "en-2",
          speaker: "米娅",
          characterId: "mia",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "mia", position: "right" },
          ],
          text: "三天后——技术部完成了对 SEC-001 维克多的格式化，他又变回那个 100% 完美的秘书啦！",
        },
        {
          id: "en-3",
          speaker: "旁白",
          text: "一切恢复正常。我重新打开《星际卫士99》，却觉得屏幕里按固定路线飞行的飞船，莫名有些无聊。【NORMAL END】",
        },
      ],
    },
    {
      id: "end-bad",
      title: "Bad Ending：重力的拥抱",
      chapter: "终章",
      background: IMG("cg_bad_end.jpg"),
      ending: "bad-ending",
      onEnter: [{ type: "setAudio", trackId: "bgm09_bad_ending" }],
      lines: [
        {
          id: "eb-1",
          speaker: "旁白",
          text: "轰隆——反重力核心彻底熄火。庞大的天空城瑞法拖着火光，在无边云海中缓缓向统合大陆下坠。",
        },
        {
          id: "eb-2",
          speaker: "维克多",
          characterId: "victor",
          characterLayers: [
            { characterId: "victor", position: "center" },
          ],
          text: "看来连人类也没能创造奇迹啊。就让我们一起去看看……重力尽头的风景吧。（点击下方「剧情树回溯其他结局」可一键重选！）【BAD END】",
        },
      ],
    },
    {
      id: "end-hidden",
      title: "Hidden Ending：全服第一摸鱼王",
      chapter: "终章",
      background: IMG("bg_rpd_office.jpg"),
      ending: "hidden-ending",
      onEnter: [{ type: "setAudio", trackId: "bgm10_joke_ending" }],
      lines: [
        {
          id: "eh-1",
          speaker: "罗伊",
          characterId: "roy",
          characterLayers: [
            { characterId: "roy", position: "center" },
          ],
          text: "别吵！最后一关 Boss 只剩一滴血——等等，排行榜第一怎么突然被一个叫 SEC-001 的账号抢走了？！",
        },
        {
          id: "eh-2",
          speaker: "维克多",
          characterId: "victor",
          expression: "unmasked",
          characterLayers: [
            { characterId: "roy", position: "left" },
            { characterId: "victor", position: "right", expression: "unmasked" },
          ],
          text: "罗伊探员！！我在塔顶吹了七天冷风等你，你居然打了一周飞机？！等我三秒，我把瑞法中央算力全切到游戏端跟你单挑！！",
        },
        {
          id: "eh-3",
          speaker: "旁白",
          text: "【全城广播：中央算力因未知复古游戏严重过载重启，悬浮停机指令已自动清空。】……就这么靠摸鱼把天空城拯救了？！【HIDDEN END】",
        },
      ],
    },
  ],
};

const validated = assertProject(project);
fs.writeFileSync(outFile, JSON.stringify(validated, null, 2) + "\n", "utf8");
console.log(
  `Generated ${outFile} (${validated.nodes.length} nodes, ${validated.materials.length} materials, ${validated.audio.length} audio tracks).`,
);
