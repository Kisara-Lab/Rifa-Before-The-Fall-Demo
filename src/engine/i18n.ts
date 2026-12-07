import { formatStoryText } from "./interpolation";
import type {
  Checkpoint,
  LocalePack,
  NodeLocaleOverlay,
  StoryProject,
} from "./types";

const zhCN = {
  "ui.label.menu": "游戏菜单",
  "ui.label.saves": "存读档",
  "ui.label.settings": "阅读与演出设置",
  "ui.label.history": "历史回看",
  "ui.label.chapters": "章节目录",
  "ui.label.notes": "旅者笔记",
  "ui.label.music": "音乐鉴赏",
  "ui.label.gallery": "画廊与结局",
  "ui.label.minigames": "小游戏",
  "ui.label.clue": "证据",
  "ui.label.encyclopedia": "百科全书",
  "ui.label.newspaper": "报刊",
  "ui.label.newGame": "开始游戏",
  "ui.label.continue": "继续游戏",
  "ui.label.load": "读取存档",
  "ui.label.about": "作品介绍",

  "title.load": "读取存档",
  "title.settings": "设置",
  "title.gallery": "素材画廊",
  "title.about": "作品介绍",
  "title.enableMusic": "开启首页音乐",
  "title.musicDefault": "首页音乐",
  "title.noteMusic": "点击进入 · 音乐循环播放",
  "title.noteDefault": "准备好后，开始你的故事。",
  "title.footerAria": "相关作品",
  "title.continueEmpty": "暂无可继续的进度，请开始游戏或读取存档。",
  "title.devPreview": "开发预览",
  "title.language": "语言",
  "title.backdropAlt": "{{title}} 标题背景",
  "splash.aria": "Magickisa AVG 引擎加载中",
  "splash.status": "正在载入叙事场景",

  "player.loadingFailed": "剧情加载失败",
  "player.actionsAria": "游戏操作",
  "player.auto": "自动",
  "player.fast": "快进",
  "player.history": "历史",
  "player.saves": "存档",
  "player.menu": "菜单",
  "player.nowPlaying": "NOW PLAYING",
  "player.tempSaveBadge": "临时周目 · 不自动保存",
  "player.saveFailedBadge": "自动保存失败",
  "player.autoSaveBadge": "进度自动保存",
  "player.tempWarning": "临时周目：当前进度不会自动保存，刷新前请导出存档。",
  "player.exportCurrentSave": "导出当前存档",
  "player.retrySave": "重试保存",
  "player.view": "查看",
  "player.dismiss": "关闭提示",
  "player.audioNotice": "点击画面开启音乐；无法播放时仍可继续游戏。",
  "player.resumeAudio": "继续音画播放",
  "player.retryVoice": "重试配音",
  "player.skipVoice": "跳过配音",
  "player.logicErrorHint": "当前出口逻辑无法计算，请从菜单导出进度或读取其他存档，并向作者反馈。",
  "player.fastStopUnread": "已到达未读文本，快进已停止",
  "player.noticeLoaded": "存档已读取",
  "player.noticeGallery": "画廊有新收录",
  "player.noticeMusic": "音乐鉴赏有新曲目",
  "player.statusInput": "等待输入",
  "player.statusReading": "阅读中",
  "player.statusChoice": "请选择下一步",
  "player.statusEnding": "本段旅程已结束。",
  "player.statusContinue": "点击或按 Space 继续",
  "player.statusBlocked": "当前没有可用出口，可查看资料、历史或返回标题。",
  "player.revealText": "点击补全文字",
  "player.prevLine": "‹ 上一句",
  "player.prevLineTitle": "上一句",
  "player.nextLine": "继续 ›",
  "player.nextLineTitle": "下一句",
  "player.notesPlaceholder": "写下你的推理……",
  "player.notesAria": "自由笔记",
  "player.newBadge": "新",
  "player.qteAria": "限时抉择倒计时",
  "player.qteLabel": "限时抉择 {{sec}}s",
  "player.close": "关闭",
  "player.closePanel": "关闭 ×",
  "player.closePanelAria": "关闭面板",
  "player.confirmTitle": "确认操作",
  "player.cancel": "取消",
  "player.confirm": "确认继续",
  "player.rollbackConfirm": "回退会截断之后的剧情历史；玩家笔记与已获得收藏保留。继续？",
  "player.restartConfirm": "重新开始将替换当前自动进度，先保留最近恢复副本。手动槽保持不变。继续？",
  "player.explainExitError": "无法检查出口：{{err}}",
  "player.loadingSave": "正在读取存档……",
  "player.prefReadError": "无法读取浏览器偏好，本次使用默认设置。",
  "player.prefSaveError": "阅读设置仅在本次生效，浏览器偏好未保存。",
  "player.newMaterialNotice": "有新的调查资料可读",

  "menu.unread": " · 未读",
  "menu.exportSave": "导出当前进度",
  "menu.fullscreen": "全屏",
  "menu.fullscreenUnsupported": "此浏览器不支持全屏，可使用浏览器菜单调整显示。",
  "menu.fullscreenFailed": "无法进入全屏，请使用浏览器菜单调整显示。",
  "menu.returnTitle": "返回标题",
  "menu.restart": "重新开始",
  "menu.releaseLock": "释放存档写权限",
  "menu.releaseConfirm": "释放后当前页面停止游玩，其他页面可以重新接管最新进度。继续？",

  "settings.language": "界面与剧本语言",
  "settings.fontSize": "正文字号",
  "settings.lineHeight": "正文行距",
  "settings.opacity": "对话框不透明度",
  "settings.characterDelay": "每字间隔（毫秒，0 为整句）",
  "settings.autoDelay": "自动阅读等待（秒）",
  "settings.bgmVolume": "背景音乐音量",
  "settings.voiceVolume": "配音音量",
  "settings.soundVolume": "音效音量",
  "settings.wheel": "启用滚轮推进／上滚查看历史",
  "settings.musicLabel": "显示当前音乐名",
  "settings.reduceMotion": "减弱动态效果（关闭闪烁与过渡动画）",
  "settings.shortcutsHint": "Space／右方向键继续，左方向键回退。逐字显示时首次继续补全文字。自动与快进会在离开页面或打开面板时停止。",
  "settings.masterVolume": "主音量",
  "settings.unmute": "恢复声音",
  "settings.mute": "静音",

  "history.search": "搜索历史",
  "history.rewindHere": "回到这里",
  "history.rewindConfirm": "回到此处会截断之后的剧情历史；玩家笔记与已获得收藏保留。继续？",
  "history.empty": "暂无匹配的历史。",
  "history.choiceSpeaker": "选择",
  "history.hotspotSpeaker": "调查",

  "chapters.flowchartView": "剧情树视图",
  "chapters.listView": "列表搜索",
  "chapters.jumpConfirm": "跳转将改变当前剧情位置并保存自动进度。继续？",
  "chapters.searchAria": "搜索章节",
  "chapters.searchPlaceholder": "搜索已读章节",

  "flowchart.summary": "已探索节点：{{explored}} / {{total}} · 已解锁结局：{{endings}} / {{totalEndings}} · 点击已探索节点可回溯跳转",
  "flowchart.defaultChapter": "主线流程",
  "flowchart.lockedTitle": "???（未探索）",
  "flowchart.current": "当前",
  "flowchart.endingTag": "结局: {{ending}}",
  "flowchart.endingLocked": "未解锁结局",
  "flowchart.branches": "分支：{{edges}}",

  "notes.freeLabel": "{{label}}（自由笔记）",
  "notes.freeAria": "旅者自由笔记",
  "notes.storyNotesTitle": "剧情笔记",

  "synthesis.title": "线索合成",
  "synthesis.hint": "选择 2 条已解锁线索进行推论合成（已选 {{picked}}/2）：",
  "synthesis.button": "合成推论",
  "synthesis.missingIngredients": "所选线索尚未全部解锁。",
  "synthesis.noRecipe": "这两条线索无法合成新的推论。",
  "synthesis.alreadyUnlocked": "该合成推论已解锁。",
  "synthesis.ok": "合成成功：{{title}}",

  "materials.search": "搜索资料",
  "materials.empty": "暂无已解锁资料，继续探索故事后再来看看。",
  "materials.read": "· 已读",
  "materials.unread": "· 未读",
  "materials.noMatch": "没有匹配资料。",
  "materials.clear": "清除搜索",
  "materials.bodyAria": "资料正文",
  "materials.selectPrompt": "选择一条资料阅读。仅打开列表不会标记已读。",

  "gallery.summary": "已收集 {{unlocked}} / {{total}} 张画面。收藏跨周目保留，不改变剧情变量。",
  "gallery.locked": "尚未解锁",
  "gallery.empty": "作者尚未设置画廊内容。",
  "gallery.imageError": "图片无法加载。",
  "gallery.retryImage": "重试画廊图片",
  "gallery.endingsTitle": "已达成结局",
  "gallery.endingsEmpty": "尚未达成结局。",
  "gallery.exportCollections": "导出收藏记录",
  "gallery.recoveryHint": "重新读取可恢复暂时的存储错误；若原数据已损坏，请先导出，再备份并重建。重建只保留本次已获得收藏。",
  "gallery.reload": "重新读取收藏记录",
  "gallery.exportRaw": "导出原收藏数据",
  "gallery.rebuild": "备份并重建收藏",
  "gallery.rebuildConfirm": "备份原收藏数据并以本次收藏重建？无法解析的旧解锁记录不能自动恢复；备份失败将停止操作。",
  "gallery.retrySave": "重试保存收藏",

  "music.summary": "已解锁 {{unlocked}} / {{total}} 首。已获得的音乐跨周目保留；关闭后继续播放剧情音乐。",
  "music.empty": "作者尚未设置音乐鉴赏内容。",

  "minigames.start": "开始游玩",
  "minigames.locked": "未解锁",
  "minigames.empty": "暂无可游玩的小游戏。",

  "saves.tempBanner": "当前使用临时内存槽位，刷新后丢失，请导出进度。",
  "saves.localBanner": "存档保存在此浏览器，不会自动上传。",
  "saves.intro": "自动进度与 12 个手动槽分别保存。读取手动槽后继续写自动槽，原手动槽不变。",
  "saves.noProgress": "当前没有可保存的游玩进度。请选择健康槽位读取、导入存档或恢复副本。",
  "saves.opFailed": "操作未完成：{{err}}原槽位与当前进度保留，可导出后重试。",
  "saves.importLabel": "导入存档",
  "saves.importError": "导入未应用：{{err}}",
  "saves.exportCurrent": "导出当前进度",
  "saves.noRecovery": "暂无恢复副本",
  "saves.recoverAutoConfirm": "恢复最近一次被覆盖的自动进度？当前自动进度也将备份。",
  "saves.recoverAutoBtn": "恢复最近自动副本",
  "saves.pendingImport": "待导入：{{summary}}",
  "saves.pendingImportHint": "请选择下方目标槽；确认后才写入。",
  "saves.cancelImport": "取消导入",
  "saves.autoSlot": "自动存档",
  "saves.manualSlot": "手动槽 {{index}}",
  "saves.corrupt": "存档损坏或版本不兼容",
  "saves.emptySlot": "空槽位",
  "saves.importConfirmAuto": "将导入存档写入自动槽{{overwrite}}？同时恢复该进度。",
  "saves.importConfirmManual": "将导入存档写入手动槽{{overwrite}}？当前游玩进度不变。",
  "saves.overwritePhrase": "并覆盖原内容",
  "saves.imported": "存档已导入",
  "saves.importHere": "导入到此槽",
  "saves.saveHere": "保存到此槽",
  "saves.manualSaved": "手动存档已保存",
  "saves.overwriteManualConfirm": "覆盖此手动槽？原内容将先保留为该槽的最近恢复副本。",
  "saves.loadBtn": "读取",
  "saves.loadConfirm": "读取此存档将替换当前自动进度，先保留最近恢复副本。继续？",
  "saves.exportBtn": "导出",
  "saves.deleteBtn": "删除",
  "saves.deleteConfirm": "删除此手动存档？原内容将先保留为该槽的最近恢复副本。",
  "saves.deleted": "手动存档已删除",
  "saves.recoveryLabel": "最近恢复副本：",
  "saves.recoveryUnreadable": "无法读取，可导出原始副本。",
  "saves.restoreBackupConfirm": "恢复此槽最近被覆盖或删除的内容？现有内容会先备份，自动槽恢复后继续游玩。",
  "saves.backupRestored": "槽位副本已恢复",
  "saves.restoreBackupBtn": "恢复此槽副本",
  "saves.exportBackupBtn": "导出此槽副本",
  "saves.summaryEnding": "结局",
  "saves.summaryNodeEnd": "场景末尾",

  "recovery.title": "存档需要处理",
  "recovery.desc": "原自动存档保持原样。可从其他正常槽位恢复，或先导出原数据。临时周目仅保留在内存，离开前请导出。",
  "recovery.openTemp": "打开临时新周目（不保存）",
  "recovery.exportDamaged": "导出原自动存档",
  "recovery.freshConfirm": "备份原自动存档并建立可保存新周目？备份失败不会覆盖原存档。",
  "recovery.freshBtn": "备份原存档并建立可保存新周目",
  "recovery.failed": "恢复未完成，原存档保留：{{err}}",

  "gate.unsupportedTitle": "当前环境无法安全保存",
  "gate.busyTitle": "游戏尚未取得存档写权限",
  "gate.unsupportedDesc": "请使用支持 Web Locks 的现代浏览器，在 HTTPS 或本机地址游玩。也可以开启临时周目，离开前导出进度。",
  "gate.busyDesc": "同一作品只允许一个页面写入进度。请关闭原游戏页面或在其菜单中释放权限，再点击接管。接管会重新读取最新存档。",
  "gate.claimBtn": "重新接管",
  "gate.tempBtn": "临时游玩（不自动保存）",

  "viewport.sceneAlt": "场景插图",
  "viewport.questionImageAlt": "题目配图",
  "viewport.terminalAria": "演出保留画面",
  "viewport.defaultSpeaker": "旁白",
  "viewport.feedbackCorrect": "回答正确",
  "viewport.feedbackWrong": "回答有误",
  "viewport.feedbackHint": "作答提示",
  "viewport.retryChoice": "重新选择",
  "viewport.continueChoice": "继续",
  "viewport.noChoices": "当前没有可用选项。可查看资料或返回菜单；下一场景若可用，仍可继续。",
  "viewport.evalDefault": "评估结果",
  "viewport.scoreUnit": " 分",
  "viewport.evalNextHint": "点击或按 Space 继续前往后续剧情",
  "viewport.nodeEndDefault": "这一节点暂告一段落。",
  "viewport.continuePrompt": "点击或按 Space 继续",
  "viewport.endingPrompt": "可查看剧情树回溯分支、欣赏画廊或返回标题。",
  "viewport.openFlowchart": "剧情树回溯其他结局",
  "viewport.openGallery": "画廊与结局",
  "viewport.returnTitle": "返回标题",

  "presentation.dedicationAria": "开场献词",
  "presentation.clickToContinue": "点击继续",
  "presentation.skipOp": "跳过 OP",
  "presentation.skipEd": "跳过 ED",
  "presentation.audioError": "演出音频加载失败或播放受阻，时间已暂停。",
  "presentation.retryAudio": "重试播放音乐",
  "presentation.pause": "暂停演出",
  "presentation.resume": "继续演出",
  "presentation.continueDedication": "继续献词",

  "insert.altitudeTelemetry": "相对塔高 {{rel}}M | 绝对海拔 {{abs}}M",
  "insert.liveSync": "LIVE SYNC",
  "insert.markersAria": "演出章节标记",
  "insert.sliderAria": "演出进度条",
  "insert.pause": "暂停演出",
  "insert.resume": "继续演出",
  "insert.skip": "跳过演出",

  "stem.hudAria": "分轨混音状态",
  "stem.lyricsAria": "同步歌词",
  "stem.vocalActive": "VOCAL MIX · 100%",
  "stem.instrumental": "INSTRUMENTAL",
  "stem.dualStemTag": "DUAL STEM SYNC",
  "stem.lyricsTag": "LYRICS",

  "heru.visionOn": "H.E.R.U. 视界 · ON",
  "heru.visionOff": "开启 H.E.R.U. 视界",
  "heru.hudAria": "H.E.R.U. 算法波形监测",
  "heru.rationality": "理性值",
  "heru.noise": "噪点",
  "heru.entropy": "熵值",
  "heru.consoleAria": "HERU 解包控制台",
  "heru.tunerLabel": "调频监听",
  "heru.resonanceTitle": "信号共振度",
  "heru.lockedStatus": "✓ 信号锁定 · 潜台词已解码",
  "heru.errorIntercept": "ERROR: {{keyword}} · 点击截断",
  "heru.presentModalAria": "选择举证线索",
  "heru.anomalyHeader": "异常截断：{{keyword}}",
  "heru.backToMonitor": "返回监听",
  "heru.presentPrompt": "从已搜集的线索中选择矛盾证据进行「举证击破」：",
  "heru.noEvidence": "当前尚未搜集到任何可用线索。",
  "heru.wrongEvidence": "并非此线索与声明矛盾，请再思考或直接从搜查证物中核对！",
  "heru.breakFlash": "底层逻辑异常已截断",
  "heru.errorBadge": "异常波动",

  "hotspot.aria": "场景交互热点",
  "hotspot.visited": "✓ 已调查",

  "choice.onceUsed": "已选择（本周目仅一次）",
  "choice.targetLocked": "目标暂不可进入",
  "choice.conditionFailed": "尚未满足选项条件",
  "choice.evalError": "暂不可用，请向作者反馈",

  "minigame.exit": "退出小游戏",
  "minigame.notFound": "未找到已注册的小游戏组件：{{id}}",
  "minigame.unspecified": "未指定",
  "minigame.invalidUrl": "小游戏地址无效或不安全：{{url}}",
  "minigame.unfilled": "未填写",
  "minigame.back": "返回",

  "shooter.target": "目标 {{score}} 分",
  "shooter.aceBuff": "王牌摸鱼王 BUFF",
  "shooter.score": "得分：{{score}}",
  "shooter.lives": "生命：{{lives}}",
  "shooter.timeLeft": "剩余：{{sec}}s",
  "shooter.win": "突破成功！",
  "shooter.end": "挑战结束",
  "shooter.finalScore": "最终得分：{{score}} 分",
  "shooter.aceUnlocked": "王牌摸鱼王 BUFF 已解锁！",
  "shooter.finish": "结算并继续",
  "shooter.hint": "使用方向键 / WASD 或鼠标/触屏拖拽移动战机（自动射击）",

  "rps.round": "第 {{round}} 回合",
  "rps.restricted": "限定卡牌猜拳",
  "rps.classic": "经典猜拳",
  "rps.score": "得分 {{score}}",
  "rps.you": "你",
  "rps.hintPrefix": "读心洞察：{{name}} 下一手大概率会出",
  "rps.roundLog": "第 {{round}} 回合：你出 {{player}} vs {{name}}出 {{opponent}} →",
  "rps.win": "胜",
  "rps.lose": "负",
  "rps.draw": "平局",
  "rps.doubleTag": "（加倍 ×2）",
  "rps.resultWin": "对决胜利！",
  "rps.resultLose": "对决落败",
  "rps.finalSummary": "最终得分：{{score}} · 剩余星数 {{playerHp}} vs {{opponentHp}}",
  "rps.finish": "结算并继续",
  "rps.doubleToggle": "本回合加倍下注（胜负扣 2 星，双倍得分）",
  "rps.cardsLeft": "余 {{count}} 张",
  "rps.rock": "石头",
  "rps.paper": "布",
  "rps.scissors": "剪刀",
  "rps.defaultOpponent": "对手",
  "rps.defaultTellRock": "「稳扎稳打，拳头才是最实在的。」",
  "rps.defaultTellPaper": "「呵，这次我打算张开手掌接住你的攻势。」",
  "rps.defaultTellScissors": "「破绽已经很明显了，一刀两断吧。」",
  "player.persistenceError": "进度未保存：{{err}}可先导出当前进度；请根据上述原因处理后重试保存。",
  "voice.loadError": "配音加载或播放失败，可以重试或跳过此配音。",
  "voice.blockedError": "浏览器暂未允许配音播放，请点击重试或跳过配音。",
  "presentation.openingAria": "开场动画",
  "presentation.endingAria": "结局动画",
  "presentation.endingBackdropAlt": "结局背景",
  "sequence.mediaBlocked": "媒体播放受阻，请重试或跳过演出。",
  "sequence.mediaError": "媒体无法加载或浏览器不支持该编码。",
  "sequence.stageAria": "演出画面",
  "sequence.backdropAlt": "场景背景",
  "sequence.backdropError": "场景背景加载失败。",
  "sequence.imageError": "图片加载失败：{{asset}}",
  "sequence.resume": "继续演出",
  "sequence.skip": "跳过演出",
  "sequence.retryMedia": "重试媒体",
  "graph.next": "继续",
  "graph.route": "条件路由",
  "graph.minigameWin": "小游戏胜利",
  "graph.minigameLose": "小游戏失败",
  "graph.heruBreak": "HERU击破({{keyword}})",
  "graph.heruWrong": "HERU举证错误",
  "graph.heruTimeout": "HERU截断超时",
  "graph.choiceTimeout": "选项超时",
  "graph.hotspot": "热点:{{label}}",
  "history.minigameSpeaker": "小游戏",
  "history.outcomeWin": "胜利",
  "history.outcomeLose": "失利",
  "history.outcomeQuit": "退出",
  "history.timeoutSpeaker": "限时抉择",
  "history.timeoutText": "超时未作答",
} as const;

export type EngineMessageKey = keyof typeof zhCN;
export type EngineMessages = Record<EngineMessageKey, string>;

const enUS: EngineMessages = {
  "ui.label.menu": "Menu",
  "ui.label.saves": "Save / Load",
  "ui.label.settings": "Settings",
  "ui.label.history": "Backlog",
  "ui.label.chapters": "Chapters",
  "ui.label.notes": "Notes",
  "ui.label.music": "Music Box",
  "ui.label.gallery": "CG Gallery",
  "ui.label.minigames": "Minigames",
  "ui.label.clue": "Evidence",
  "ui.label.encyclopedia": "Encyclopedia",
  "ui.label.newspaper": "Press",
  "ui.label.newGame": "New Game",
  "ui.label.continue": "Continue",
  "ui.label.load": "Load Save",
  "ui.label.about": "About",

  "title.load": "Load Save",
  "title.settings": "Settings",
  "title.gallery": "CG Gallery",
  "title.about": "About",
  "title.enableMusic": "Enable Title Music",
  "title.musicDefault": "Title Theme",
  "title.noteMusic": "Click to enable · Looping title theme",
  "title.noteDefault": "Ready when you are — begin your story.",
  "title.footerAria": "Related Works",
  "title.continueEmpty": "No saved progress yet. Start a new game or load a slot.",
  "title.devPreview": "Studio Preview",
  "title.language": "Language",
  "title.backdropAlt": "{{title}} title backdrop",
  "splash.aria": "Loading Magickisa AVG Engine",
  "splash.status": "Loading narrative assets",

  "player.loadingFailed": "Failed to load story data.",
  "player.actionsAria": "Game Actions",
  "player.auto": "Auto",
  "player.fast": "Skip",
  "player.history": "Log",
  "player.saves": "Save",
  "player.menu": "Menu",
  "player.nowPlaying": "NOW PLAYING",
  "player.tempSaveBadge": "Session Only · No Auto-Save",
  "player.saveFailedBadge": "Auto-Save Failed",
  "player.autoSaveBadge": "Auto-Save Ready",
  "player.tempWarning": "Temporary session: progress will not auto-save. Export before refreshing.",
  "player.exportCurrentSave": "Export Save",
  "player.retrySave": "Retry Save",
  "player.view": "View",
  "player.dismiss": "Dismiss",
  "player.audioNotice": "Click anywhere to enable music; gameplay continues even if muted.",
  "player.resumeAudio": "Resume Audio",
  "player.retryVoice": "Retry Voice",
  "player.skipVoice": "Skip Voice",
  "player.logicErrorHint": "Unable to evaluate branch exit. Export progress or load another save from Menu.",
  "player.fastStopUnread": "Reached unread text; fast-forward stopped.",
  "player.noticeLoaded": "Save loaded",
  "player.noticeGallery": "New CG unlocked in Gallery",
  "player.noticeMusic": "New track unlocked in Music Box",
  "player.statusInput": "Awaiting Input",
  "player.statusReading": "Reading",
  "player.statusChoice": "Choose an option",
  "player.statusEnding": "The journey concludes here.",
  "player.statusContinue": "Click or press Space to continue",
  "player.statusBlocked": "No exit available. Check Notes, Backlog, or return to Title.",
  "player.revealText": "Click to complete line",
  "player.prevLine": "‹ Back",
  "player.prevLineTitle": "Previous line",
  "player.nextLine": "Next ›",
  "player.nextLineTitle": "Continue",
  "player.notesPlaceholder": "Write your deductions...",
  "player.notesAria": "Freeform Notes",
  "player.newBadge": "New",
  "player.qteAria": "Timed choice countdown",
  "player.qteLabel": "Timed Choice {{sec}}s",
  "player.close": "Close",
  "player.closePanel": "Close ×",
  "player.closePanelAria": "Close panel",
  "player.confirmTitle": "Confirm Action",
  "player.cancel": "Cancel",
  "player.confirm": "Confirm",
  "player.rollbackConfirm": "Rewinding trims subsequent backlog history; your notes and unlocked collections stay. Continue?",
  "player.restartConfirm": "Restarting replaces current auto-progress (keeping a recovery backup). Manual slots remain untouched. Continue?",
  "player.explainExitError": "Cannot inspect exit: {{err}}",
  "player.loadingSave": "Loading save data...",
  "player.prefReadError": "Unable to read browser preferences; using defaults for this session.",
  "player.prefSaveError": "Settings apply to this session only; browser preferences could not be saved.",
  "player.newMaterialNotice": "New investigation entry unlocked",

  "menu.unread": " · Unread",
  "menu.exportSave": "Export Current Save",
  "menu.fullscreen": "Fullscreen",
  "menu.fullscreenUnsupported": "Fullscreen is unsupported in this browser.",
  "menu.fullscreenFailed": "Unable to enter fullscreen mode.",
  "menu.returnTitle": "Return to Title",
  "menu.restart": "Restart Game",
  "menu.releaseLock": "Release Save Lock",
  "menu.releaseConfirm": "Releasing the write lock stops gameplay on this tab so another tab can resume. Continue?",

  "settings.language": "Language",
  "settings.fontSize": "Font Size",
  "settings.lineHeight": "Line Height",
  "settings.opacity": "Dialogue Box Opacity",
  "settings.characterDelay": "Text Speed Delay (ms, 0 = instant)",
  "settings.autoDelay": "Auto-Advance Delay (s)",
  "settings.bgmVolume": "BGM Volume",
  "settings.voiceVolume": "Voice Volume",
  "settings.soundVolume": "SFX Volume",
  "settings.wheel": "Mouse wheel to advance / scroll up for backlog",
  "settings.musicLabel": "Show current track banner",
  "settings.reduceMotion": "Reduce motion (disable flashes & transitions)",
  "settings.shortcutsHint": "Press Space or Right Arrow to advance; Left Arrow to rewind. Opening menus or leaving the tab pauses Auto/Skip.",
  "settings.masterVolume": "Master Volume",
  "settings.unmute": "Unmute",
  "settings.mute": "Mute",

  "history.search": "Search Backlog",
  "history.rewindHere": "Rewind Here",
  "history.rewindConfirm": "Rewind to this line? Subsequent history is trimmed while notes & collections stay.",
  "history.empty": "No matching backlog entries.",
  "history.choiceSpeaker": "Choice",
  "history.hotspotSpeaker": "Investigate",

  "chapters.flowchartView": "Flowchart",
  "chapters.listView": "List Search",
  "chapters.jumpConfirm": "Jumping moves to this scene and updates auto-save. Continue?",
  "chapters.searchAria": "Search Chapters",
  "chapters.searchPlaceholder": "Search visited scenes",

  "flowchart.summary": "Explored: {{explored}} / {{total}} · Endings: {{endings}} / {{totalEndings}} · Click a visited node to jump",
  "flowchart.defaultChapter": "Main Story",
  "flowchart.lockedTitle": "??? (Unexplored)",
  "flowchart.current": "Current",
  "flowchart.endingTag": "Ending: {{ending}}",
  "flowchart.endingLocked": "Locked Ending",
  "flowchart.branches": "Exits: {{edges}}",

  "notes.freeLabel": "{{label}} (Freeform Notes)",
  "notes.freeAria": "Player Freeform Notes",
  "notes.storyNotesTitle": "Story Notes",

  "synthesis.title": "Evidence Synthesis",
  "synthesis.hint": "Select 2 unlocked clues to synthesize a deduction ({{picked}}/2 selected):",
  "synthesis.button": "Synthesize",
  "synthesis.missingIngredients": "Selected clues are not all unlocked yet.",
  "synthesis.noRecipe": "These two clues cannot be combined.",
  "synthesis.alreadyUnlocked": "This deduction is already unlocked.",
  "synthesis.ok": "Synthesized: {{title}}",

  "materials.search": "Search Entries",
  "materials.empty": "No unlocked entries yet. Keep investigating!",
  "materials.read": "· Read",
  "materials.unread": "· Unread",
  "materials.noMatch": "No matching entries.",
  "materials.clear": "Clear",
  "materials.bodyAria": "Entry Content",
  "materials.selectPrompt": "Select an entry to read.",

  "gallery.summary": "Collected {{unlocked}} / {{total}} CGs. Unlocks persist across playthroughs without altering variables.",
  "gallery.locked": "Locked",
  "gallery.empty": "No gallery items configured.",
  "gallery.imageError": "Failed to load image.",
  "gallery.retryImage": "Retry Image",
  "gallery.endingsTitle": "Unlocked Endings",
  "gallery.endingsEmpty": "No endings reached yet.",
  "gallery.exportCollections": "Export Collections",
  "gallery.recoveryHint": "Reloading can resolve transient storage errors; if data is corrupted, export before rebuilding.",
  "gallery.reload": "Reload Collections",
  "gallery.exportRaw": "Export Raw Data",
  "gallery.rebuild": "Backup & Rebuild",
  "gallery.rebuildConfirm": "Back up raw collection data and rebuild from this session's unlocks?",
  "gallery.retrySave": "Retry Save",

  "music.summary": "Unlocked {{unlocked}} / {{total}} tracks. Unlocks persist across playthroughs.",
  "music.empty": "No music tracks configured.",

  "minigames.start": "Play",
  "minigames.locked": "Locked",
  "minigames.empty": "No minigames configured.",

  "saves.tempBanner": "Using temporary in-memory slots; export before refreshing.",
  "saves.localBanner": "Saves are stored locally in this browser.",
  "saves.intro": "Auto-save and 12 manual slots are stored separately. Loading a manual slot resumes on auto-save without altering the manual slot.",
  "saves.noProgress": "No active progress to save. Choose a slot to load, import a file, or restore a backup.",
  "saves.opFailed": "Action failed: {{err}} Existing slots remain intact.",
  "saves.importLabel": "Import Save",
  "saves.importError": "Import rejected: {{err}}",
  "saves.exportCurrent": "Export Current",
  "saves.noRecovery": "No recovery backup available",
  "saves.recoverAutoConfirm": "Restore the last overwritten auto-save? Current progress will be backed up first.",
  "saves.recoverAutoBtn": "Restore Auto Backup",
  "saves.pendingImport": "Ready to import: {{summary}}",
  "saves.pendingImportHint": "Pick a target slot below to write.",
  "saves.cancelImport": "Cancel Import",
  "saves.autoSlot": "Auto-Save",
  "saves.manualSlot": "Manual Slot {{index}}",
  "saves.corrupt": "Corrupted or incompatible save",
  "saves.emptySlot": "Empty",
  "saves.importConfirmAuto": "Write imported save into Auto-Save{{overwrite}} and resume from it?",
  "saves.importConfirmManual": "Write imported save into Manual Slot{{overwrite}}? Current session stays intact.",
  "saves.overwritePhrase": " (overwriting existing data)",
  "saves.imported": "Save imported",
  "saves.importHere": "Import Here",
  "saves.saveHere": "Save Here",
  "saves.manualSaved": "Manual save written",
  "saves.overwriteManualConfirm": "Overwrite this manual slot? Previous data will be backed up.",
  "saves.loadBtn": "Load",
  "saves.loadConfirm": "Loading replaces current auto-progress (backing up a recovery copy). Continue?",
  "saves.exportBtn": "Export",
  "saves.deleteBtn": "Delete",
  "saves.deleteConfirm": "Delete this manual save? A recovery backup will be created first.",
  "saves.deleted": "Manual save deleted",
  "saves.recoveryLabel": "Recovery backup: ",
  "saves.recoveryUnreadable": "Unreadable; raw backup can still be exported.",
  "saves.restoreBackupConfirm": "Restore the previous backup for this slot?",
  "saves.backupRestored": "Slot backup restored",
  "saves.restoreBackupBtn": "Restore Backup",
  "saves.exportBackupBtn": "Export Backup",
  "saves.summaryEnding": "Ending",
  "saves.summaryNodeEnd": "Scene End",

  "recovery.title": "Save Recovery Required",
  "recovery.desc": "The original auto-save was left untouched. Restore from another healthy slot, export raw data, or open a temporary session.",
  "recovery.openTemp": "Open Temporary Session (No Auto-Save)",
  "recovery.exportDamaged": "Export Damaged Auto-Save",
  "recovery.freshConfirm": "Back up the incompatible auto-save and start a fresh saveable playthrough?",
  "recovery.freshBtn": "Backup Old Save & Start Fresh",
  "recovery.failed": "Recovery failed; original save intact: {{err}}",

  "gate.unsupportedTitle": "Persistent Storage Unavailable",
  "gate.busyTitle": "Save Write Lock Active Elsewhere",
  "gate.unsupportedDesc": "Please use a modern browser supporting Web Locks over HTTPS or localhost, or start a temporary session.",
  "gate.busyDesc": "Only one tab may write saves per game at a time. Close the other tab or release its lock, then claim access.",
  "gate.claimBtn": "Claim Save Lock",
  "gate.tempBtn": "Play Temporarily (No Auto-Save)",

  "viewport.sceneAlt": "Scene illustration",
  "viewport.questionImageAlt": "Prompt illustration",
  "viewport.terminalAria": "Sequence terminal frame",
  "viewport.defaultSpeaker": "Narrator",
  "viewport.feedbackCorrect": "Correct",
  "viewport.feedbackWrong": "Incorrect",
  "viewport.feedbackHint": "Notice",
  "viewport.retryChoice": "Try Again",
  "viewport.continueChoice": "Continue",
  "viewport.noChoices": "No choices available. Check Evidence/Notes or Menu.",
  "viewport.evalDefault": "Evaluation",
  "viewport.scoreUnit": " pts",
  "viewport.evalNextHint": "Click or press Space to continue",
  "viewport.nodeEndDefault": "Scene concluded.",
  "viewport.continuePrompt": "Click or press Space to continue",
  "viewport.endingPrompt": "Explore other routes in Flowchart, browse CG Gallery, or return to Title.",
  "viewport.openFlowchart": "Flowchart Branches",
  "viewport.openGallery": "CG Gallery & Endings",
  "viewport.returnTitle": "Return to Title",

  "presentation.dedicationAria": "Opening Dedication",
  "presentation.clickToContinue": "Click to continue",
  "presentation.skipOp": "Skip OP",
  "presentation.skipEd": "Skip ED",
  "presentation.audioError": "Presentation audio blocked or failed to load; timeline paused.",
  "presentation.retryAudio": "Retry Audio",
  "presentation.pause": "Pause",
  "presentation.resume": "Resume",
  "presentation.continueDedication": "Continue",

  "insert.altitudeTelemetry": "Tower Height {{rel}}M | Altitude {{abs}}M",
  "insert.liveSync": "LIVE SYNC",
  "insert.markersAria": "Performance chapter markers",
  "insert.sliderAria": "Performance timeline",
  "insert.pause": "Pause",
  "insert.resume": "Resume",
  "insert.skip": "Skip",

  "stem.hudAria": "Dual-stem mix status",
  "stem.lyricsAria": "Synced lyrics",
  "stem.vocalActive": "VOCAL MIX · 100%",
  "stem.instrumental": "INSTRUMENTAL",
  "stem.dualStemTag": "DUAL STEM SYNC",
  "stem.lyricsTag": "LYRICS",

  "heru.visionOn": "H.E.R.U. VISION · ON",
  "heru.visionOff": "ENABLE H.E.R.U.",
  "heru.hudAria": "H.E.R.U. Algorithm Telemetry",
  "heru.rationality": "Rationality",
  "heru.noise": "Noise",
  "heru.entropy": "Entropy",
  "heru.consoleAria": "H.E.R.U. Unpack Console",
  "heru.tunerLabel": "Freq Sync",
  "heru.resonanceTitle": "Signal Resonance",
  "heru.lockedStatus": "✓ SIGNAL LOCKED · SUBTEXT DECRYPTED",
  "heru.errorIntercept": "ERROR: {{keyword}} · INTERCEPT",
  "heru.presentModalAria": "Select Contradiction Evidence",
  "heru.anomalyHeader": "Anomaly Captured: {{keyword}}",
  "heru.backToMonitor": "Resume Scan",
  "heru.presentPrompt": "Present a contradicting clue from your Evidence inventory to expose the contradiction:",
  "heru.noEvidence": "No clues unlocked yet.",
  "heru.wrongEvidence": "That clue doesn't contradict this statement — try another one or check Evidence!",
  "heru.breakFlash": "Logic Anomaly Intercepted",
  "heru.errorBadge": "ANOMALY",

  "hotspot.aria": "Scene hotspots",
  "hotspot.visited": "✓ Checked",

  "choice.onceUsed": "Already selected (once per playthrough)",
  "choice.targetLocked": "Destination currently locked",
  "choice.conditionFailed": "Condition not met",
  "choice.evalError": "Unavailable (check script logic)",

  "minigame.exit": "Exit Minigame",
  "minigame.notFound": "Unregistered minigame component: {{id}}",
  "minigame.unspecified": "unspecified",
  "minigame.invalidUrl": "Invalid or unsafe minigame URL: {{url}}",
  "minigame.unfilled": "empty",
  "minigame.back": "Back",

  "shooter.target": "Target {{score}}",
  "shooter.aceBuff": "ACE SLACKER BUFF",
  "shooter.score": "Score: {{score}}",
  "shooter.lives": "Lives: {{lives}}",
  "shooter.timeLeft": "Time: {{sec}}s",
  "shooter.win": "BREACH CLEAR!",
  "shooter.end": "RUN COMPLETE",
  "shooter.finalScore": "Final Score: {{score}} pts",
  "shooter.aceUnlocked": "Ace Slacker Buff Unlocked!",
  "shooter.finish": "Continue",
  "shooter.hint": "Move with Arrow Keys / WASD or Mouse / Touch drag (Auto-Fire)",

  "rps.round": "Round {{round}}",
  "rps.restricted": "Restricted Card RPS",
  "rps.classic": "Classic RPS",
  "rps.score": "Score {{score}}",
  "rps.you": "You",
  "rps.hintPrefix": "H.E.R.U. Read: {{name}} is likely to throw",
  "rps.roundLog": "R{{round}}: You {{player}} vs {{name}} {{opponent}} →",
  "rps.win": "WIN",
  "rps.lose": "LOSE",
  "rps.draw": "DRAW",
  "rps.doubleTag": " (×2)",
  "rps.resultWin": "DUEL VICTORY!",
  "rps.resultLose": "DEFEAT",
  "rps.finalSummary": "Final Score: {{score}} · Stars {{playerHp}} vs {{opponentHp}}",
  "rps.finish": "Continue",
  "rps.doubleToggle": "Double Down this round (±2 Stars, Double Score)",
  "rps.cardsLeft": "{{count}} left",
  "rps.rock": "Rock",
  "rps.paper": "Paper",
  "rps.scissors": "Scissors",
  "rps.defaultOpponent": "Opponent",
  "rps.defaultTellRock": "\"Slow and steady — a closed fist never wavers.\"",
  "rps.defaultTellPaper": "\"I intend to meet your strike with an open palm.\"",
  "rps.defaultTellScissors": "\"An opening presents itself — time to sever the loop.\"",
  "player.persistenceError": "Progress not saved: {{err}} Export your current save as backup, resolve the issue above, then retry saving.",
  "voice.loadError": "Voice clip failed to load or play. You can retry or skip this voice line.",
  "voice.blockedError": "Browser blocked voice playback. Click Retry Voice or Skip Voice to continue.",
  "presentation.openingAria": "Opening",
  "presentation.endingAria": "Ending",
  "presentation.endingBackdropAlt": "Ending backdrop",
  "sequence.mediaBlocked": "Media playback blocked. Please retry or skip sequence.",
  "sequence.mediaError": "Media failed to load or codec is unsupported.",
  "sequence.stageAria": "Sequence stage",
  "sequence.backdropAlt": "Scene backdrop",
  "sequence.backdropError": "Scene backdrop failed to load.",
  "sequence.imageError": "Image failed to load: {{asset}}",
  "sequence.resume": "Resume Sequence",
  "sequence.skip": "Skip Sequence",
  "sequence.retryMedia": "Retry Media",
  "graph.next": "Continue",
  "graph.route": "Conditional Route",
  "graph.minigameWin": "Minigame Win",
  "graph.minigameLose": "Minigame Lose",
  "graph.heruBreak": "HERU Break ({{keyword}})",
  "graph.heruWrong": "HERU Wrong Evidence",
  "graph.heruTimeout": "HERU Timeout",
  "graph.choiceTimeout": "Choice Timeout",
  "graph.hotspot": "Hotspot: {{label}}",
  "history.minigameSpeaker": "Minigame",
  "history.outcomeWin": "Victory",
  "history.outcomeLose": "Defeat",
  "history.outcomeQuit": "Quit",
  "history.timeoutSpeaker": "Timed Choice",
  "history.timeoutText": "Timed out",
};

const registry = new Map<string, Partial<EngineMessages>>([
  ["zh-CN", zhCN],
  ["en-US", enUS],
]);

export function registerEngineMessages(
  locale: string,
  messages: Partial<EngineMessages>,
): void {
  const existing = registry.get(locale) ?? {};
  registry.set(locale, { ...existing, ...messages });
}

export function normalizeLocale(
  requested: string | undefined,
  available: readonly string[],
  fallback: string,
): string {
  if (!requested?.trim()) return fallback;
  const clean = requested.trim();
  const exact = available.find((c) => c.toLowerCase() === clean.toLowerCase());
  if (exact) return exact;
  const prefix = clean.split(/[-_]/)[0].toLowerCase();
  const byPrefix = available.find(
    (c) => c.split(/[-_]/)[0].toLowerCase() === prefix,
  );
  return byPrefix || fallback;
}

export function detectBrowserLocale(
  available: readonly string[],
  fallback: string,
): string {
  if (typeof navigator === "undefined") return fallback;
  const candidates = [
    ...(navigator.languages ?? []),
    navigator.language,
  ].filter(Boolean);
  for (const lang of candidates) {
    const clean = lang.trim();
    const exact = available.find(
      (c) => c.toLowerCase() === clean.toLowerCase(),
    );
    if (exact) return exact;
    const prefix = clean.split(/[-_]/)[0].toLowerCase();
    const byPrefix = available.find(
      (c) => c.split(/[-_]/)[0].toLowerCase() === prefix,
    );
    if (byPrefix) return byPrefix;
  }
  return fallback;
}

function lookupDict(locale: string | undefined): Partial<EngineMessages>[] {
  if (!locale?.trim()) return [zhCN];
  const clean = locale.trim();
  const list: Partial<EngineMessages>[] = [];
  for (const [k, v] of registry.entries()) {
    if (k.toLowerCase() === clean.toLowerCase()) list.push(v);
  }
  const prefix = clean.split(/[-_]/)[0].toLowerCase();
  for (const [k, v] of registry.entries()) {
    if (
      k.toLowerCase() !== clean.toLowerCase() &&
      k.split(/[-_]/)[0].toLowerCase() === prefix
    ) {
      list.push(v);
    }
  }
  list.push(zhCN);
  return list;
}

export function t(
  locale: string | undefined,
  key: EngineMessageKey,
  params?: Record<string, string | number>,
): string {
  let raw: string | undefined;
  for (const dict of lookupDict(locale)) {
    const val = dict[key];
    if (typeof val === "string") {
      raw = val;
      break;
    }
  }
  const template = raw ?? zhCN[key] ?? key;
  if (!params) return template;
  return template.replace(/\{\{(\w+)\}\}/g, (_, k) =>
    Object.hasOwn(params, k) ? String(params[k]) : "",
  );
}

function lookupByTimeOrIndex<T>(
  record: Record<string, T> | undefined,
  at: number,
  index: number,
): T | undefined {
  if (!record) return undefined;
  const exactStr = String(at);
  if (Object.hasOwn(record, exactStr)) return record[exactStr];
  const fixed1 = at.toFixed(1);
  if (Object.hasOwn(record, fixed1)) return record[fixed1];
  const idxStr = String(index);
  if (Object.hasOwn(record, idxStr)) return record[idxStr];
  return undefined;
}

function applyNodeOverlay(
  node: StoryProject["nodes"][number],
  overlay: NodeLocaleOverlay | undefined,
  localizedChars: Map<string, string>,
): void {
  if (overlay?.title !== undefined) node.title = overlay.title;
  if (overlay?.chapter !== undefined) node.chapter = overlay.chapter;
  if (overlay?.speaker !== undefined) node.speaker = overlay.speaker;

  node.lines.forEach((line) => {
    const lo = overlay?.lines?.[line.id];
    if (lo?.speaker !== undefined) line.speaker = lo.speaker;
    else if (line.characterId && localizedChars.has(line.characterId)) {
      line.speaker = localizedChars.get(line.characterId);
    }
    if (lo?.text !== undefined) line.text = lo.text;
    if (lo?.voice !== undefined) line.voice = lo.voice;
    if (lo?.lyrics !== undefined) line.lyrics = lo.lyrics;
    if (lo?.inputLabel !== undefined && line.input) {
      line.input.label = lo.inputLabel;
    }
    if (lo?.heru && line.heru) {
      if (lo.heru.subtext !== undefined) line.heru.subtext = lo.heru.subtext;
      if (lo.heru.errorKeyword !== undefined && line.heru.error) {
        line.heru.error.keyword = lo.heru.errorKeyword;
      }
    }
  });

  if (overlay?.choices && node.choices) {
    node.choices.forEach((c) => {
      const co = overlay.choices?.[c.id];
      if (!co) return;
      if (co.label !== undefined) c.label = co.label;
      if (co.feedbackMessage !== undefined && c.feedback) {
        c.feedback.message = co.feedbackMessage;
      }
    });
  }

  if (overlay?.hotspots && node.hotspots) {
    node.hotspots.forEach((h) => {
      const ho = overlay.hotspots?.[h.id];
      if (ho?.label !== undefined) h.label = ho.label;
    });
  }

  if (overlay?.routes && node.routes) {
    node.routes.forEach((r) => {
      const ro = overlay.routes?.[r.id];
      if (ro?.label !== undefined) r.label = ro.label;
    });
  }

  if (node.insertPerformance) {
    const ipOverlay = overlay?.insertPerformance;
    if (ipOverlay?.skipLabel !== undefined) {
      node.insertPerformance.skipLabel = ipOverlay.skipLabel;
    }
    if (ipOverlay?.markers && node.insertPerformance.markers) {
      node.insertPerformance.markers.forEach((m, i) => {
        const label = lookupByTimeOrIndex(ipOverlay.markers, m.at, i);
        if (label !== undefined) m.label = label;
      });
    }
    if (ipOverlay?.stageCues) {
      node.insertPerformance.stageCues.forEach((sc, i) => {
        const patch = lookupByTimeOrIndex(ipOverlay.stageCues, sc.at, i);
        if (!patch) return;
        if (patch.hudTag !== undefined) sc.hudTag = patch.hudTag;
        if (patch.hudLabel !== undefined) sc.hudLabel = patch.hudLabel;
      });
    }
    node.insertPerformance.dialogueCues.forEach((dc) => {
      const dco = ipOverlay?.dialogueCues?.[dc.id];
      if (dco?.speaker !== undefined) dc.speaker = dco.speaker;
      else if (dc.characterId && localizedChars.has(dc.characterId)) {
        dc.speaker = localizedChars.get(dc.characterId);
      }
      if (dco?.text !== undefined) dc.text = dco.text;
    });
    if (ipOverlay?.lyrics) {
      node.insertPerformance.lyrics = structuredClone(ipOverlay.lyrics);
    }
  }
}

export function applyLocalePack(
  base: StoryProject,
  locale: string,
  externalPack?: LocalePack,
): StoryProject {
  const defaultLocale = base.i18n?.defaultLocale ?? "zh-CN";
  const inlinePack = base.i18n?.packs?.[locale];
  const pack: LocalePack | undefined = externalPack
    ? {
        ...inlinePack,
        ...externalPack,
        titleScreen: { ...inlinePack?.titleScreen, ...externalPack.titleScreen },
        ui: {
          labels: { ...inlinePack?.ui?.labels, ...externalPack.ui?.labels },
          notifications: {
            ...inlinePack?.ui?.notifications,
            ...externalPack.ui?.notifications,
          },
        },
        characters: { ...inlinePack?.characters, ...externalPack.characters },
        materials: { ...inlinePack?.materials, ...externalPack.materials },
        syntheses: { ...inlinePack?.syntheses, ...externalPack.syntheses },
        gallery: { ...inlinePack?.gallery, ...externalPack.gallery },
        minigames: { ...inlinePack?.minigames, ...externalPack.minigames },
        evaluations: { ...inlinePack?.evaluations, ...externalPack.evaluations },
        media: { ...inlinePack?.media, ...externalPack.media },
        nodes: { ...inlinePack?.nodes, ...externalPack.nodes },
      }
    : inlinePack;

  if (!pack || (locale === defaultLocale && !externalPack)) {
    return base;
  }

  const next = structuredClone(base);

  if (pack.title !== undefined) next.title = pack.title;

  if (pack.titleScreen) {
    const ts = pack.titleScreen;
    if (ts.overline !== undefined) next.titleScreen.overline = ts.overline;
    if (ts.subtitle !== undefined) next.titleScreen.subtitle = ts.subtitle;
    if (ts.studio !== undefined) next.titleScreen.studio = ts.studio;
    if (ts.musicLabel !== undefined) next.titleScreen.musicLabel = ts.musicLabel;
    if (ts.footerLinks && next.titleScreen.footerLinks) {
      next.titleScreen.footerLinks.forEach((link) => {
        if (ts.footerLinks && Object.hasOwn(ts.footerLinks, link.url)) {
          link.label = ts.footerLinks[link.url];
        }
      });
    }
  }

  if (pack.ui) {
    next.ui = {
      ...next.ui,
      labels: pack.ui.labels
        ? { ...next.ui?.labels, ...pack.ui.labels }
        : next.ui?.labels,
      notifications: pack.ui.notifications
        ? { ...next.ui?.notifications, ...pack.ui.notifications }
        : next.ui?.notifications,
    };
  }

  const localizedChars = new Map<string, string>();
  if (pack.characters) {
    next.characters.forEach((c) => {
      const co = pack.characters?.[c.id];
      if (co?.name !== undefined) {
        c.name = co.name;
        localizedChars.set(c.id, co.name);
      }
    });
  }

  if (pack.materials) {
    next.materials.forEach((m) => {
      const mo = pack.materials?.[m.id];
      if (!mo) return;
      if (mo.title !== undefined) m.title = mo.title;
      if (mo.body !== undefined) m.body = mo.body;
    });
  }

  if (pack.syntheses && next.syntheses) {
    next.syntheses.forEach((s) => {
      const so = pack.syntheses?.[s.id];
      if (so?.title !== undefined) s.title = so.title;
    });
  }

  if (pack.gallery && next.gallery) {
    next.gallery.forEach((g) => {
      const go = pack.gallery?.[g.id];
      if (go?.title !== undefined) g.title = go.title;
    });
  }

  if (pack.minigames && next.minigames) {
    next.minigames.forEach((mg) => {
      const mgo = pack.minigames?.[mg.id];
      if (!mgo) return;
      if (mgo.title !== undefined) mg.title = mgo.title;
      if (mgo.description !== undefined) mg.description = mgo.description;
      if (mgo.opponentName !== undefined || mgo.tells) {
        mg.config = { ...(mg.config ?? {}) };
        if (mgo.opponentName !== undefined) {
          mg.config.opponentName = mgo.opponentName;
        }
        if (mgo.tells) {
          const baseTells =
            mg.config.tells &&
            typeof mg.config.tells === "object" &&
            !Array.isArray(mg.config.tells)
              ? (mg.config.tells as Record<string, string>)
              : {};
          mg.config.tells = {
            ...baseTells,
            ...Object.fromEntries(
              Object.entries(mgo.tells).filter(
                (entry): entry is [string, string] =>
                  typeof entry[1] === "string",
              ),
            ),
          };
        }
      }
    });
  }

  if (pack.evaluations && next.evaluations) {
    next.evaluations.forEach((ev) => {
      const evo = pack.evaluations?.[ev.id];
      if (!evo) return;
      if (evo.title !== undefined) ev.title = evo.title;
      if (evo.tiers) {
        ev.tiers.forEach((tier) => {
          const to = evo.tiers?.[tier.id];
          if (!to) return;
          if (to.grade !== undefined) tier.grade = to.grade;
          if (to.title !== undefined) tier.title = to.title;
          if (to.summary !== undefined) tier.summary = to.summary;
        });
      }
    });
  }

  if (pack.media) {
    if (pack.media.dedication && next.media.dedication) {
      const d = pack.media.dedication;
      if (d.title !== undefined) next.media.dedication.title = d.title;
      if (d.pages !== undefined) next.media.dedication.pages = structuredClone(d.pages);
      if (d.hint !== undefined) next.media.dedication.hint = d.hint;
    }
    if (pack.media.opening && next.media.opening) {
      const op = pack.media.opening;
      if (op.title !== undefined) next.media.opening.title = op.title;
      if (op.pages !== undefined) next.media.opening.pages = structuredClone(op.pages);
      if (op.credits) {
        next.media.opening.credits = {
          ...next.media.opening.credits,
          ...op.credits,
        };
      }
    }
    if (pack.media.ending && next.media.ending) {
      const ed = pack.media.ending;
      if (ed.title !== undefined) next.media.ending.title = ed.title;
      if (ed.credits !== undefined) next.media.ending.credits = [...ed.credits];
      if (ed.lines !== undefined) next.media.ending.lines = structuredClone(ed.lines);
    }
    if (pack.media.musicGallery && next.media.musicGallery) {
      next.media.musicGallery.forEach((track) => {
        const to = pack.media?.musicGallery?.[track.id];
        if (!to) return;
        if (to.title !== undefined) track.title = to.title;
        if (to.mood !== undefined) track.mood = to.mood;
      });
    }
  }

  next.nodes.forEach((n) => {
    applyNodeOverlay(n, pack.nodes?.[n.id], localizedChars);
  });

  return next;
}

export function resolveHistoryDisplay(
  entry: Checkpoint,
  base: StoryProject,
  localized: StoryProject,
  locale: string,
): { speaker: string; text: string; section: string } {
  const baseNode = base.nodes.find((n) => n.id === entry.nodeId);
  const locNode = localized.nodes.find((n) => n.id === entry.nodeId);
  const section = locNode?.title ?? entry.section ?? "";
  const packs = Object.values(base.i18n?.packs ?? {});
  const matchesEntry = (candidate: string | undefined) =>
    candidate !== undefined &&
    (formatStoryText(candidate, entry.variables) === entry.text ||
      candidate === entry.text);
  const matchesValue = (candidate: string | undefined, value: string) =>
    candidate !== undefined &&
    (formatStoryText(candidate, entry.variables) === value ||
      candidate === value);

  if (entry.lineId && locNode) {
    const locLine = locNode.lines.find((l) => l.id === entry.lineId);
    if (locLine) {
      const rawSpeaker = locLine.speaker ?? locNode.speaker ?? entry.speaker ?? "";
      return {
        speaker: formatStoryText(rawSpeaker, entry.variables),
        text: formatStoryText(locLine.text, entry.variables),
        section,
      };
    }
  }

  if (
    entry.text &&
    (entry.speaker === "选择" ||
      entry.speaker === "Choice" ||
      entry.speaker === t(locale, "history.choiceSpeaker"))
  ) {
    let choiceIdx = (baseNode?.choices ?? []).findIndex(
      (c, i) =>
        matchesEntry(c.label) ||
        matchesEntry(locNode?.choices?.[i]?.label) ||
        packs.some((p) =>
          matchesEntry(p.nodes?.[entry.nodeId]?.choices?.[c.id]?.label),
        ),
    );
    if (choiceIdx < 0) {
      choiceIdx = (locNode?.choices ?? []).findIndex((c) => matchesEntry(c.label));
    }
    if (choiceIdx >= 0 && locNode?.choices?.[choiceIdx]) {
      return {
        speaker: t(locale, "history.choiceSpeaker"),
        text: formatStoryText(locNode.choices[choiceIdx].label, entry.variables),
        section,
      };
    }
  }

  if (
    entry.text &&
    (entry.speaker === "调查" ||
      entry.speaker === "Investigate" ||
      entry.speaker === t(locale, "history.hotspotSpeaker"))
  ) {
    let spotIdx = (baseNode?.hotspots ?? []).findIndex(
      (h, i) =>
        matchesEntry(h.label) ||
        matchesEntry(locNode?.hotspots?.[i]?.label) ||
        packs.some((p) =>
          matchesEntry(p.nodes?.[entry.nodeId]?.hotspots?.[h.id]?.label),
        ),
    );
    if (spotIdx < 0) {
      spotIdx = (locNode?.hotspots ?? []).findIndex((h) => matchesEntry(h.label));
    }
    if (spotIdx >= 0 && locNode?.hotspots?.[spotIdx]) {
      return {
        speaker: t(locale, "history.hotspotSpeaker"),
        text: formatStoryText(
          locNode.hotspots[spotIdx].label,
          entry.variables,
        ),
        section,
      };
    }
  }

  if (
    entry.speaker === "小游戏" ||
    entry.speaker === "Minigame" ||
    entry.speaker === t(locale, "history.minigameSpeaker")
  ) {
    const rawText = entry.text ?? "";
    const sep = rawText.lastIndexOf(" · ");
    const recordedTitle = sep >= 0 ? rawText.slice(0, sep) : rawText;
    const rawOutcome = sep >= 0 ? rawText.slice(sep + 3) : "";

    const baseMgs = base.minigames ?? [];
    const locMgs = localized.minigames ?? [];
    let locTitle = recordedTitle;
    if (recordedTitle) {
      const mgIdx = baseMgs.findIndex(
        (m, i) =>
          matchesValue(m.title, recordedTitle) ||
          matchesValue(locMgs[i]?.title, recordedTitle) ||
          packs.some((p) => matchesValue(p.minigames?.[m.id]?.title, recordedTitle)),
      );
      if (mgIdx >= 0) {
        const mgId = baseMgs[mgIdx].id;
        locTitle =
          locMgs.find((m) => m.id === mgId)?.title ??
          locMgs[mgIdx]?.title ??
          baseMgs[mgIdx].title;
      } else {
        const locMatch = locMgs.find((m) => matchesValue(m.title, recordedTitle));
        if (locMatch) locTitle = locMatch.title;
      }
    }

    let locOutcome = rawOutcome;
    if (
      rawOutcome === "win" ||
      rawOutcome === "胜利" ||
      rawOutcome === "Victory" ||
      rawOutcome === t(locale, "history.outcomeWin")
    ) {
      locOutcome = t(locale, "history.outcomeWin");
    } else if (
      rawOutcome === "lose" ||
      rawOutcome === "失利" ||
      rawOutcome === "Defeat" ||
      rawOutcome === t(locale, "history.outcomeLose")
    ) {
      locOutcome = t(locale, "history.outcomeLose");
    } else if (
      rawOutcome === "quit" ||
      rawOutcome === "退出" ||
      rawOutcome === "Quit" ||
      rawOutcome === t(locale, "history.outcomeQuit")
    ) {
      locOutcome = t(locale, "history.outcomeQuit");
    }

    const displayTitle = formatStoryText(locTitle, entry.variables);
    return {
      speaker: t(locale, "history.minigameSpeaker"),
      text: rawOutcome ? `${displayTitle} · ${locOutcome}` : displayTitle,
      section,
    };
  }

  if (
    entry.speaker === "限时抉择" ||
    entry.speaker === "Timed Choice" ||
    entry.speaker === t(locale, "history.timeoutSpeaker")
  ) {
    const isDefaultTimeout =
      !entry.text ||
      entry.text === "超时未作答" ||
      entry.text === "Timed out" ||
      entry.text === t(locale, "history.timeoutText");
    return {
      speaker: t(locale, "history.timeoutSpeaker"),
      text: isDefaultTimeout
        ? t(locale, "history.timeoutText")
        : formatStoryText(entry.text ?? "", entry.variables),
      section,
    };
  }

  if (
    entry.text &&
    (baseNode?.insertPerformance || locNode?.insertPerformance)
  ) {
    const baseCues = baseNode?.insertPerformance?.dialogueCues ?? [];
    const locCues = locNode?.insertPerformance?.dialogueCues ?? [];
    let cueIdx = baseCues.findIndex(
      (c, i) =>
        matchesEntry(c.text) ||
        matchesEntry(locCues[i]?.text) ||
        packs.some((p) =>
          matchesEntry(
            p.nodes?.[entry.nodeId]?.insertPerformance?.dialogueCues?.[c.id]
              ?.text,
          ),
        ),
    );
    if (cueIdx < 0) {
      cueIdx = locCues.findIndex((c) => matchesEntry(c.text));
    }
    if (cueIdx >= 0 && locCues[cueIdx]) {
      const lc = locCues[cueIdx];
      return {
        speaker: formatStoryText(
          lc.speaker || locNode?.speaker || entry.speaker || "",
          entry.variables,
        ),
        text: formatStoryText(lc.text, entry.variables),
        section,
      };
    }
  }

  const rawSpeaker = entry.speaker ?? "";
  return {
    speaker: formatStoryText(rawSpeaker, entry.variables),
    text: formatStoryText(entry.text ?? "", entry.variables),
    section,
  };
}
