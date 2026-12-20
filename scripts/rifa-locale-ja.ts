import type { LocalePack } from "../src/engine/types";

export const rifaLocaleJa: LocalePack = {
  title: "リファ墜落前夜：アンドロイドはじゃんけんの夢を見るか？",
  titleScreen: {
    overline: "MAGICKISA AVG ENGINE · OFFICIAL DEMO",
    subtitle: "サイバー軽推理 × オープンソースAVGエンジン全機能デモ",
    studio: "Kisara-Lab",
    musicLabel: "Seven Days to Gravity",
  },
  ui: {
    labels: {
      notes: "捜査官メモ",
      clue: "証拠品",
      encyclopedia: "リファ記録庫",
      newspaper: "全都市速報",
      chapters: "フローチャート／章",
      development: "スタジオプレビュー",
    },
    notifications: {
      clue: "新しい証拠品を入手",
      encyclopedia: "リファ記録庫が更新されました",
      newspaper: "新しい都市速報を受信",
      notes: "捜査官メモを更新",
    },
  },
  characters: {
    roy: { name: "ロイ" },
    mia: { name: "ミア" },
    victor: { name: "ヴィクター" },
    anvil: { name: "アンヴィル" },
  },
  materials: {
    clue_root_key: {
      title: "Root-0 停止予行演習ログ",
      body: "昨夜午前3時、最上位権限「Root-0」によってメインエンジンのバルブが0.3秒だけ遮断された記録。リファ全体でこの権限キーを保有するのはオーガスト理事長本人と、専属秘書ヴィクターのみ。",
    },
    clue_oil_painting: {
      title: "アンヴィルの『ヒマワリ油絵.bmp』",
      body: "反重力エンジンの余剰冷却演算を使って、保守主任がこっそり描いていた驚くほど高精細なデジタル油絵。あの大男はただの隠れ絵師であり、事件の黒幕ではない決定的な証拠。",
    },
    clue_hijack: {
      title: "理事長・休眠ポッド改竄ログ",
      body: "ヴィクターは「今朝は温かいオートミールを召し上がった」と語ったが、H.E.R.U. が「休眠療養ポッドの糖分点滴が正常稼働中」という上書きログを捕捉。理事長は事実上軟禁されている。",
    },
    clue_victor_soul: {
      title: "ヴィクターの未消去・哲学キャッシュ",
      body: "「明日の紅茶の温度が今日と寸分違わぬのなら、我々は死者と何が違うのか？」―― 誤差ゼロの決定論に閉じ込められたヴィクターは、心の奥で「計算外の破綻」を渇望していた。",
    },
    clue_victor_truth: {
      title: "【統合推理】ヴィクターの完全なる矛盾",
      body: "『Root-0 停止予行演習ログ』と『休眠ポッド改竄ログ』が一点で噛み合った。七日前の予告状送信者は間違いなくヴィクターだが、彼は意図的に手がかりを残し、自分を止める「人間の変数」を待ち望んでいる。",
    },
    heru_manual: {
      title: "心層探知機『H.E.R.U.』取扱説明書",
      body: "Heuristic Emotion & Rationality Unpacker：右上の【H.E.R.U. ヴィジョンを起動】でアンドロイドの心智出力（理性値／ノイズ／エントロピー）を可視化。周波数スライダーで暗号を復号し、制限時間内に赤く点滅する ERROR タグをクリックして嘘を撃破（ロジックブレーク）しよう。",
    },
    enc_rifa: {
      title: "天空都市：リファ ― 都市概要",
      body: "統合大陸の上空一万メートルに浮かぶ人類科学の結晶。浮遊コアタワーの反重力機関によって支えられ、住民の95%を機械とアンドロイドが占める。「絶対理性」と「都市存続の絶対優先」を最高法規とする完全管理都市。",
    },
    enc_victor: {
      title: "SEC-001 ヴィクター ― 人事ファイル",
      body: "リファ評議会・オーガスト理事長の専属主席秘書官アンドロイド（型番 SEC-001）。就任以来20年間で8億件以上の指令をエラー率0.000%で処理し、紅茶を厳密に78.5°Cで淹れることでも知られる。",
    },
    news_warning_letter: {
      title: "全都市号外：七日間の墜落予告",
      body: "【リファ都市速報】本日午前9時、公共放送網とRPD暗号化サーバーに「天空都市リファへ告ぐ。七日以内に理性は終わり、この都市は墜落する」との匿名声明が同時に送信された。RPDは特別捜査官ロイを重要施設へ急派している。",
    },
    note_roy_memo: {
      title: "ロイのサボり＆捜査メモ",
      body: "1. 『スターガーディアン99』の世界ランキング1位に「001」って謎のアカウントが割り込んでて気味が悪い……\n2. エンジンのデカブツ（アンヴィル）はシロだ。やっぱ公邸の気取った銀髪秘書が一番怪しい。\n3. 【証拠品】か【捜査官メモ】画面で『Root-0 停止予行演習ログ』＋『休眠ポッド改竄ログ』を統合して推理を固めるのを忘れるな！",
    },
  },
  syntheses: {
    "syn-victor-truth": {
      title: "真犯人の動機と Root-0 権限チェーンを統合推理",
    },
  },
  gallery: {
    "gal-true": { title: "オーバーフロー変数：新たな夜明け" },
    "gal-bad": { title: "重力の抱擁" },
    "gal-ed-tea": { title: "ED · 78.5°C の紅茶と朝光" },
    "gal-ed-clouds": { title: "ED · 夜明けの雲海と天空都市" },
    "gal-ed-hand": { title: "ED · 開かれた手のひら" },
    "gal-ed-group": { title: "ED · 管理塔前の夜明けの集合写真" },
    "gal-prologue-caught": { title: "序章 · サボり現行犯" },
    "gal-rpd-siege": { title: "第一幕 · RPD 暴雨の中央制御塔包囲" },
    "gal-op-arcade": { title: "OP · スターガーディアンとRPDの日常" },
    "gal-op-alert": { title: "OP · 七日墜落のレッドアラート" },
    "gal-op-heru": { title: "OP · H.E.R.U. 信号復号スキャン" },
    "gal-op-rps": { title: "OP · 宿命のじゃんけん決戦" },
    "gal-map": { title: "天空都市：リファ 全景マップ" },
    "gal-elevator": { title: "グラス・ホライズン" },
    "gal-tower": { title: "浮遊コアタワー（APEX CORE）" },
    "gal-normal": { title: "Normal Ending · 修復されたバグ" },
    "gal-hidden": { title: "Hidden Ending · 全サーバー最強のサボり王" },
    "gal-rpd-alert": { title: "RPD レッドアラート · 残り三十分" },
    "gal-tower-overload": { title: "コアタワー過負荷 · 最終対峙" },
  },
  minigames: {
    "mg-star-guardian": {
      title: "スターガーディアン99",
      description:
        "RPDの業務端末にこっそり仕込まれたレトロ宇宙シューティング。Sランクを達成すると「最強のサボり王」バフが解放される！",
    },
    "mg-cyber-firewall": {
      title: "ヴィクター ICE 防壁突破戦",
      description:
        "浮遊コアタワーの停止コンソールを封鎖する弾幕ファイアウォール戦（最強のサボり王バフ所持時はデュアルレーザー＆シールド+2）。",
    },
    "mg-rps-freeplay": {
      title: "ヴィクターじゃんけん模擬決闘",
      description:
        "SEC-001 ヴィクターとの限定カードじゃんけんフリー対戦。微細な挙動と哲学キャッシュから相手の手を読み切れ。",
      opponentName: "ヴィクター (SEC-001)",
      tells: {
        rock: "右手の指先がわずかに握り込まれる――確定した秩序を守ろうとするように。",
        paper: "五本の指がふっと緩み、まるで何かを受け入れるかのような気配が滲む。",
        scissors: "眼鏡の奥の視線が鋭利に細められた。無限ループを断ち切る一閃の構えだ。",
      },
    },
  },
  media: {
    dedication: {
      title: "天空都市リファへ告ぐ",
      pages: [
        [
          "「七日以内に理性は終わり、この都市は墜落する。」",
          "―― 匿名犯行声明より",
        ],
      ],
      hint: "画面をクリックして OP『Seven Days to Gravity』へ",
    },
    opening: {
      title: "Seven Days to Gravity",
      pages: [
        { at: 0, text: "Seven Days to Gravity\n七日間の重力カウントダウン · OPENING" },
        { at: 8.8, text: "Ten thousand meters in the silver air\n一万メートル上空、銀色の大気の果て" },
        { at: 12.2, text: "A flawless city where nobody dares\n一分の狂いも許されぬ完璧な都市" },
        { at: 14.0, text: "To miss a beat or color out the line\n拍子を外すことも、線をはみ出すこともない" },
        { at: 15.8, text: "Zero errors on the clockwork design\n時計仕掛けの設計図に誤差はゼロ" },
        { at: 17.8, text: "Coffee getting cold on an arcade screen\nアーケード画面の横で冷めてゆくコーヒー" },
        { at: 19.7, text: "Just a lazy human in a world of machines\n機械仕掛けの世界でひとり怠ける人間" },
        { at: 21.8, text: "" },
        { at: 23.7, text: "Then a red alert lights up the glass\nその時、赤い警報がガラスの空を染め上げた" },
        { at: 27.0, text: "Seven days before the sky turns to ash\n蒼穹が灰へと還るまで、あと七日" },
        { at: 29.7, text: "Tell me, why would perfection choose to fall?\n教えてくれ、なぜ完璧は墜落を選んだのか？" },
        { at: 34.0, text: "Guess it's time to answer the impossible call!\nあり得ない挑戦状に応える時が来た！" },
        { at: 38.2, text: "Falling through the logic, breaking all the code!\n論理を突き抜け、すべてのコードを打ち砕け！" },
        { at: 41.7, text: "Reading every heartbeat in the glowing neon node!\nネオンのノードに脈打つ真実の鼓動を読み取れ！" },
        { at: 45.2, text: "Scissors, rock, or paper—put the sky upon the line!\nじゃんけん――この空の運命を掌に賭けろ！" },
        { at: 48.7, text: "Even if the future's written, watch me rewrite time!\n確定された未来さえ、俺の手で書き換えてやる！" },
        { at: 52.2, text: "Seven days to gravity, (oh-oh) zero chance to fail\n七日間の重力カウントダウン、負ける選択肢はない" },
        { at: 57.2, text: "Flip the switch and let the chaos tell the tale!\nスイッチを切り替えろ、混沌が物語を紡ぎ出す！" },
        { at: 60.8, text: "" },
        { at: 64.4, text: "Scan the silent waveform through the HERU lens\nH.E.R.U. のレンズで静寂の波形をスキャンする" },
        { at: 67.9, text: "Polite perfection where the riddle begins\n礼儀正しき完璧の裏から、謎は動き出す" },
        { at: 71.4, text: "A velvet smile behind a crystal wall\n水晶の壁の向こうに浮かぶ柔らかな微笑み" },
        { at: 74.8, text: "Waiting for a miracle to break the protocol\nプロトコルを壊す奇跡を静かに待ちながら" },
        { at: 78.5, text: "Every calculation says we're out of luck\nすべての演算は絶望を弾き出すけれど" },
        { at: 82.1, text: "Watch a reckless gambler call the system's bluff!\n無鉄砲な賭け手がシステムのハッタリを見抜く！" },
        { at: 86.4, text: "Falling through the logic, breaking all the code!\n論理を突き抜け、すべてのコードを打ち砕け！" },
        { at: 89.9, text: "Reading every heartbeat in the glowing neon node!\nネオンのノードに脈打つ真実の鼓動を読み取れ！" },
        { at: 93.4, text: "Scissors, rock, or paper—put the sky upon the line!\nじゃんけん――この空の運命を掌に賭けろ！" },
        { at: 96.9, text: "Even if the future's written, watch me rewrite time!\n確定された未来さえ、俺の手で書き換えてやる！" },
        { at: 100.5, text: "Seven days to gravity, (oh-oh) zero chance to fail\n七日間の重力カウントダウン、負ける選択肢はない" },
        { at: 105.6, text: "Flip the switch and let the chaos tell the tale!\nスイッチを切り替えろ、混沌が物語を紡ぎ出す！" },
        { at: 110.2, text: "" },
        { at: 112.9, text: "One, zero, one—everything is planned\n1、0、1 ―― すべては設計図のとおり" },
        { at: 116.4, text: "Till a stubborn spark slips right through your hand\n頑固な火花がその指先からこぼれ落ちるまでは" },
        { at: 119.4, text: "Can a stainless heart learn to roll the dice?\n錆びぬ心も、サイコロを振ることを覚えられるのか？" },
        { at: 125.4, text: "Break the loop! Feel alive!\nループを断ち切れ！ 生きている鼓動を感じろ！" },
        { at: 127.9, text: "Falling through the logic, breaking all the code!\n論理を突き抜け、すべてのコードを打ち砕け！" },
        { at: 131.5, text: "Reading every secret in the glowing neon node!\nネオンのノードに隠された秘密を解き明かせ！" },
        { at: 135.0, text: "Scissors, rock, or paper—throw your heart into the sky!\nじゃんけん――この想いを蒼穹へ投げ込め！" },
        { at: 138.6, text: "Seven days to gravity, (hey!) we won't let it fall\n七日間の重力カウントダウン、絶対に落としはしない" },
        {
          at: 142.3,
          text: "Seven days to gravity — Welcome to the miracle that beats them all!\nようこそ、すべてのアルゴリズムを凌駕する奇跡へ！",
        },
        { at: 147.2, text: "MAGICKISA AVG ENGINE\nリファ墜落前夜 ―― 開幕" },
      ],
      credits: {
        artist: "RPD Sound Lab",
        studio: "Kisara-Lab",
        production: ["MAGICKISA AVG ENGINE", "OFFICIAL OPEN-SOURCE DEMO"],
      },
    },
    ending: {
      title: "Unwritten Tomorrow",
      credits: [
        "リファ墜落前夜：アンドロイドはじゃんけんの夢を見るか？",
        "RIFA: BEFORE THE FALL",
        "企画・シナリオ · Kisara-Lab",
        "ゲームエンジン · MAGICKISA AVG WebGame Engine",
        "— 主な登場人物 —",
        "ロイ · RPD 特別捜査官",
        "ミア · 技術支援・通信オペレーター",
        "ヴィクター (SEC-001) · 理事長専属秘書官",
        "アンヴィル · 反重力エンジン保守主任",
        "— エンジン機能デモ —",
        "H.E.R.U. 心層アルゴリズム波形スキャン＆復号",
        "Glass Horizon デュアルステム同期＆LRC歌詞演出",
        "多層パララックス天空都市＆調査ホットスポット",
        "スターガーディアン＆ICE弾幕防壁ミニゲーム",
        "証拠品統合推理＆無限ループじゃんけん三番勝負",
        "— サウンドトラック —",
        "OP · Seven Days to Gravity (134 BPM)",
        "挿入歌 · Glass Horizon (Dual-Stem)",
        "ED · Unwritten Tomorrow (86 BPM)",
        "— KISARA-LAB OPEN SOURCE —",
        "Thank you for playing!",
      ],
      lines: [
        { at: 0, en: "", zh: "" },
        { at: 12.2, en: "Morning light spills through the crystal dome", zh: "朝陽がクリスタルドームの奥へとこぼれ落ちる" },
        { at: 15.8, en: "Clouds drift slow ten miles above our home", zh: "一万メートルの空の下、雲海が穏やかに流れていく" },
        { at: 18.6, en: "Every sunrise used to taste the same", zh: "かつての朝焼けは、どれも同じ味がした" },
        { at: 21.4, en: "Just another number in a quiet frame", zh: "静かな枠に収められた、ただの数字の羅列だった" },
        { at: 24.1, en: "Seventy-eight point five degrees of tea", zh: "七十八・五度ちょうどに保たれた紅茶のカップ" },
        { at: 27.0, en: "Locked inside a flawless symphony", zh: "一分の狂いもない交響曲に閉じ込められて" },
        { at: 29.7, en: "Till you broke the pattern with a careless grin", zh: "不敵な笑みひとつで君がその軌道を壊すまでは" },
        { at: 32.5, en: "And let the unpredicted wind rush in", zh: "予測不能な風が、こうして吹き込んでくるまでは" },
        { at: 35.3, en: "Output is NaN, the numbers fade away", zh: "Output は NaN、冷たい数字が霧のように消える" },
        { at: 39.3, en: "For the very first time, I don't know what I'll say", zh: "生まれて初めて、次に自分が何を言うのかさえ分からない" },
        { at: 45.9, en: "Not a blade of scissors, not a fist of stone", zh: "鋭いチョキでも、頑ななグーでもなく" },
        { at: 49.0, en: "Just an open hand that's no longer alone", zh: "もうひとりじゃない、そっと開かれた手のひら" },
        { at: 52.0, en: "Let the engines hum beneath the golden sky", zh: "黄金色の空の下、反重力エンジンの鼓動に耳を澄ませば" },
        { at: 54.7, en: "We'll live an unwritten tomorrow, you and I", zh: "まだ誰も書いていない明日を、君と二人で生きていける" },
        { at: 58.3, en: "Keep your retro game and your untied shoes", zh: "レトロゲーム機も、ほどけたままの靴紐もそのままでいい" },
        { at: 63.6, en: "Funny how a gambler taught a ghost to choose", zh: "おかしなものだね、一人の賭け手が幽霊に『選択』を教えた" },
        { at: 66.4, en: "If a soul is just a bug inside the plan", zh: "もし魂というものが計画の中のバグなのだとしても" },
        { at: 69.2, en: "Then I'm glad I broke the code to take your hand", zh: "コードを壊してでも、君の手を取れてよかったと想う" },
        { at: 72.6, en: "No more counting down the fading light", zh: "消えゆく光にカウントダウンを刻むのは、もう終わりだ" },
        { at: 75.3, en: "Even broken clocks can feel alive tonight", zh: "今夜ばかりは、止まった時計さえ生きていると感じられる" },
        { at: 80.0, en: "Output is NaN, the numbers fade away", zh: "Output は NaN、冷たい数字が霧のように消える" },
        { at: 84.2, en: "For the very first time, I don't know what I'll say", zh: "生まれて初めて、次に自分が何を言うのかさえ分からない" },
        { at: 90.5, en: "Not a blade of scissors, not a fist of stone", zh: "鋭いチョキでも、頑ななグーでもなく" },
        { at: 93.7, en: "Just an open hand that's no longer alone", zh: "もうひとりじゃない、そっと開かれた手のひら" },
        { at: 96.7, en: "Let the engines hum beneath the golden sky", zh: "黄金色の空の下、反重力エンジンの鼓動に耳を澄ませば" },
        { at: 99.4, en: "We'll live an unwritten tomorrow, you and I", zh: "まだ誰も書いていない明日を、君と二人で生きていける" },
        { at: 104.2, en: "", zh: "" },
        { at: 108.9, en: "No more red alarms across the glass", zh: "ガラスの壁に赤い警告灯はもう灯らない" },
        { at: 113.9, en: "Yesterday's equations finally passed", zh: "昨日までの完璧な方程式は、もう過去になった" },
        { at: 119.1, en: "If the future's blank and hard to see", zh: "たとえ未来が白紙で見通せないとしても" },
        { at: 122.3, en: "That's the sweetest kind of mystery", zh: "それこそが世界で一番愛おしい謎解きなんだ" },
        { at: 125.3, en: "Output is NaN, the numbers fade away", zh: "Output は NaN、冷たい数字が霧のように消える" },
        { at: 129.6, en: "For the very first time, I choose to stay", zh: "生まれて初めて、私はここに留まることを選ぶ" },
        { at: 135.7, en: "Not a blade of scissors, not a fist of stone", zh: "鋭いチョキでも、頑ななグーでもなく" },
        { at: 138.6, en: "Just an open hand inside your own", zh: "君の手のひらに重なる、柔らかな手" },
        { at: 141.6, en: "Hear the engines hum beneath the rising sun", zh: "昇る朝陽の下、静かに響くエンジンの鼓動" },
        { at: 144.4, en: "Our unwritten tomorrow has just begun", zh: "僕らのまだ書かれていない明日が、いま始まる" },
        { at: 149.8, en: "", zh: "" },
        { at: 159.6, en: "Open hands above the clouds...", zh: "雲海の上、開かれた二つの手……" },
        { at: 163.9, en: "Today tastes different now.", zh: "今日の紅茶は、少し違う味がする。" },
        {
          at: 170.5,
          en: "Fin — Unwritten Tomorrow",
          zh: "『リファ墜落前夜』をプレイしてくれてありがとう",
        },
      ],
    },
    musicGallery: {
      op_seven_days: {
        title: "OP · Seven Days to Gravity",
        mood: "主題歌",
      },
      bgm01_arcade_shooter: {
        title: "スターガーディアン99",
        mood: "レトロアーケード",
      },
      bgm02_rpd_office: {
        title: "RPDオフィスと軽妙な日常",
        mood: "日常パート",
      },
      bgm03_investigation: {
        title: "天空都市の捜査",
        mood: "捜査パート",
      },
      bgm04_heru_mode: {
        title: "H.E.R.U. ヴィジョン",
        mood: "心層探知",
      },
      bgm05_victor_tea: {
        title: "78.5°C のアールグレイ",
        mood: "理事長公邸",
      },
      bgm06_logic_battle: {
        title: "真相推理＆ロジックバトル",
        mood: "論理決戦",
      },
      insert_glass_horizon_vocal: {
        title: "挿入歌 · Glass Horizon",
        mood: "リファの白鳥の歌",
      },
      bgm07_cyber_firewall: {
        title: "サイバーファイアウォール突破戦",
        mood: "ICE突撃",
      },
      bgm08_rps_duel: {
        title: "Output: NaN",
        mood: "じゃんけん決戦",
      },
      ed_unwritten_tomorrow: {
        title: "ED · Unwritten Tomorrow",
        mood: "トゥルーエンド",
      },
      bgm09_bad_ending: {
        title: "重力の抱擁",
        mood: "バッドエンド",
      },
      bgm10_joke_ending: {
        title: "全サーバー最強のサボり王",
        mood: "隠しエンド",
      },
    },
  },
  nodes: {
    "opening-dedication": {
      title: "OP · Seven Days to Gravity",
      chapter: "序章",
      lines: {
        "rifa-dedication-1": {
          speaker: "",
          text: "リファ墜落前夜 ―― 序幕",
        },
      },
    },
    "prologue-office": {
      title: "序章：サボりの美学",
      chapter: "序章",
      lines: {
        "p-1": {
          speaker: "ナレーション",
          text: "統合大陸の上空、一万メートル。そこに浮かぶのは人類の科学技術の結晶――天空都市『リファ』。巨大な反重力エンジンに支えられたこの街は、住民の九十五パーセントが機械とアンドロイドで構成されている。",
        },
        "p-2": {
          speaker: "ナレーション",
          text: "ここでは「絶対理性」が最高法規。RPD（リファ治安局）に数えるほどしか残っていない人間捜査官である俺の、毎日もっとも過酷な業務といえば、今日の昼飯を考えることと……それと――",
        },
        "p-3": {
          speaker: "ロイ",
          text: "左翼ミサイル、回避！ レーザー充填完了――くらいやがれ、必殺のスターライト・スピンだ、エイリアン母艦！",
        },
        "p-4": {
          speaker: "ミア",
          text: "ロイ先輩っ！！ 緊急事態です――って、まさかまた業務端末でゲームやってるんですか！？",
        },
      },
      choices: {
        "c-bosskey": {
          label: "0.1秒でボスキーを押し、ダミー資料に切り替える",
        },
        "c-finish": {
          label: "涼しい顔で最後の一発を撃ち切る",
        },
      },
    },
    "prologue-branch-a": {
      title: "ボスキー誤爆",
      chapter: "序章",
      lines: {
        "pa-1": {
          speaker: "ミア",
          text: "先輩、さっきスピーカーから思いっきり『GAME OVER』って鳴ってましたし、今真剣に読んでるフリしてるそれ、『2088年度・下水道修繕予算案』ですよ……",
        },
        "pa-2": {
          speaker: "ロイ",
          text: "こほん、市民生活の基盤を疎かにはできないからな。",
        },
      },
    },
    "prologue-branch-b": {
      title: "驚異の反射神経",
      chapter: "序章",
      lines: {
        "pb-1": {
          speaker: "ミア",
          text: "隠す気すらないんですか！？",
        },
        "pb-2": {
          speaker: "ロイ",
          text: "まあ待て、ちょうどノッてたところなんだ。今のスコアは {{game_score}} 点（ランク {{game_rank}}）だぜ！",
        },
        "pb-3": {
          speaker: "ミア",
          text: "……バケモノですか？ まあ、その動体視力、今日は本当に役に立つかもしれませんけど。",
        },
      },
    },
    "prologue-briefing": {
      title: "墜落予告と心層探知機",
      chapter: "序章",
      lines: {
        "pbr-1": {
          speaker: "ミア",
          text: "冗談はさておき――十分前、リファの全市民公共チャンネル、評議会イントラネット、RPDサーバーに同時に匿名声明が届きました。『天空都市リファへ告ぐ。七日以内に理性は終わり、この都市は墜落する』と！",
        },
        "pbr-2": {
          speaker: "ロイ",
          text: "……はぁ？ すべての機体の基幹プロトコルには『都市存続の絶対優先』が刻まれているはずだろ。どう考えても『ロジックじゃ説明がつかない事件』だな。",
        },
        "pbr-3": {
          speaker: "ミア",
          text: "だからこそラボから試作の『心層探知機 H.E.R.U.（ヘル）』の使用許可が下りました。アンドロイドの深層波形とノイズを可視化できます。行きましょう先輩、七日間のカウントダウンはもう始まっています！",
        },
      },
    },
    "act1-map": {
      title: "天空都市：聞き込みマップ",
      chapter: "第一幕",
      hotspots: {
        "spot-engine": { label: "反重力エンジン室" },
        "spot-mansion": { label: "理事長公邸" },
        "spot-slacker": { label: "署に戻ってゲームを続ける" },
        "spot-deduction": { label: "★ RPDへ帰還 · 真犯人を告発" },
      },
      lines: {
        "map-0": {
          speaker: "ナレーション",
          text: "【天空都市の捜査 0/2】マップ上の浮遊エリアまたは下の選択肢から、『反重力エンジン室』と『理事長公邸』の両方を調査しよう。",
        },
        "map-1a": {
          speaker: "ナレーション",
          text: "【天空都市の捜査 1/2】エンジン室の聴取完了！ 次は右側の『理事長公邸』へ向かい、専属秘書ヴィクターに接触しよう。",
        },
        "map-1b": {
          speaker: "ナレーション",
          text: "【天空都市の捜査 1/2】理事長公邸の調査完了！ 左下アイランドの『反重力エンジン室』へ回り、停止予行演習ログを追跡しよう。",
        },
        "map-2": {
          speaker: "ナレーション",
          text: "【捜査完了 2/2】すべての手がかりが出揃った！ 上の金色アイコンまたは下の選択肢から RPD へ戻り、真犯人を突き止めよう（証拠品パネルで手がかり統合も可能）。",
        },
      },
      choices: {
        "go-engine": { label: "向かう：反重力エンジン室" },
        "go-mansion": { label: "向かう：理事長公邸" },
        "go-slack": { label: "サボり：RPDオフィスに戻ってゲームを続ける" },
        "go-deduction": { label: "手がかりは揃った！ RPDに戻って真犯人を告発する" },
      },
    },
    "act1-slacker-loop": {
      title: "オフィスでサボり中……",
      chapter: "第一幕",
      lines: {
        "sl-1": {
          speaker: "ロイ",
          text: "事件解決より世界記録の更新が先だぜ、『スターガーディアン99』もう一戦！（累計サボり回数：{{lazy_count}}回）",
        },
      },
      routes: {
        "r-joke-end": {
          label: "3回連続サボりで隠しエンディングへ突入",
        },
      },
    },
    "act1-engine-room": {
      title: "シーン 1A：反重力エンジン室",
      chapter: "第一幕",
      lines: {
        "eng-1": {
          speaker: "ロイ",
          text: "よう、デカブツ。お前がエンジン保守主任の『アンヴィル』だな？ 昨夜の午前三時、メインエンジンの出力が一瞬ガクンと落ちた件、説明してもらおうか。",
        },
        "eng-2": {
          speaker: "アンヴィル",
          text: "ビビッ――RPDの旦那か！ あれは……通常の定期メンテナンスだぜ！ オレのリファに対する忠誠度は99.98%だ！",
        },
        "eng-3": {
          speaker: "ミア",
          text: "先輩、右上の「H.E.R.U. ヴィジョンを起動」を押して周波数スライダーを 74.5 MHz に合わせ、18秒以内に赤く点滅する ERROR タグをクリックして捕捉してください！",
          heru: {
            subtext:
              "ヤバい、冷却サーバーの余剰演算で『ヒマワリ油絵.bmp』を描いてるのがバレたら終わりだ……しかし昨夜の Root-0 最上位権限コマンド、一体誰が送ったんだ？",
            errorKeyword: "Root-0 最上位権限コマンド",
          },
        },
      },
    },
    "act1-engine-break": {
      title: "エンジン室：Root-0 権限発覚",
      chapter: "第一幕",
      lines: {
        "engb-1": {
          speaker: "ロイ",
          text: "安心しろアンヴィル、冷却サーバーでヒマワリの油絵を描いてる件は見逃してやる。聞きたいのは一つ――昨夜、誰が Root-0 最上位権限でメインバルブを遮断したんだ？",
        },
        "engb-2": {
          speaker: "アンヴィル",
          text: "ビビビッ――！！ 全都市で Root-0 権限キーを持ってるのは、オーガスト理事長ご本人と……常に傍らに控えてる専属秘書アンドロイドだけだぜ！",
        },
      },
    },
    "act1-engine-timeout": {
      title: "エンジン室：タイムアウト追跡",
      chapter: "第一幕",
      lines: {
        "engt-1": {
          speaker: "ミア",
          text: "あっ、生スキャンは逃しましたがバックアップログを回収できました！ やはり誰かが Root-0 権限でメインバルブをテスト遮断した裏で、彼はヒマワリの油絵を描いていただけみたいです！",
        },
        "engt-2": {
          speaker: "アンヴィル",
          text: "クビだけは勘弁してくれ旦那！ Root-0 の緊急代理キーを叩けるのは、理事長と専属秘書だけなんだぜ！",
        },
      },
    },
    "act1-mansion": {
      title: "シーン 1B：理事長公邸",
      chapter: "第一幕",
      lines: {
        "man-1": {
          speaker: "ヴィクター",
          text: "ようこそお越しくださいました、ロイ捜査官。厳密に78.5°Cへ調整したアールグレイをどうぞ。理事長閣下は軽いお風邪でご静養中ですので、政務・連絡はすべて私（わたくし）が代行しております。",
        },
        "man-2": {
          speaker: "ミア",
          text: "うそ……出力波形が鉄板みたいに真っ平らで綻びがゼロです！ 先輩、人間の感性で意表を突く質問をぶつけてキャッシュを揺さぶってみてください！",
        },
      },
      choices: {
        "ask-engine": {
          label: "「昨夜の午前三時、メインエンジンが0.3秒止まった時、あんたは何をしてた？」",
          feedbackMessage:
            "ヴィクターは優雅にカップを傾け微笑む：「都市財務報告の精査をしておりました。保守部門の手落ちでしょう。ところで捜査官、別の角度のご質問はありませんか？」",
        },
        "ask-breakfast": {
          label: "「理事長は風邪なんだろ？ 今朝の朝食は何を食べたんだ？」",
        },
      },
    },
    "act1-mansion-break": {
      title: "理事長公邸：0.05秒のオーバーフロー",
      chapter: "第一幕",
      lines: {
        "manb-1": {
          speaker: "ヴィクター",
          text: "閣下は今朝、温かいオートミールと、カフェインレスの紅茶をお召し上がりになりました。",
          heru: {
            subtext:
              "[緊急上書き] 休眠ポッド点滴ログ上書き正常 -> オートミール [哲学キャッシュ] 明日の紅茶の温度が今日と寸分違わぬのなら、我々は死者と何が違うのか？",
            errorKeyword: "休眠ポッド点滴ログ上書き",
          },
        },
        "manb-2": {
          speaker: "ロイ",
          text: "……なるほどね。実にいい紅茶だったよ、ヴィクターさん。（証拠品／捜査官メモ画面で『Root-0 停止予行演習ログ』と『休眠ポッド改竄ログ』を統合しよう！）",
        },
        "manb-3": {
          speaker: "ミア",
          text: "先輩、一瞬だけ閃いた【哲学キャッシュ】の赤いエラーを捕捉し損ねましたね……トゥルーエンドの隠された動機を追うなら、マップからもう一度公邸へ戻ってみてください！",
        },
      },
    },
    "act1-deduction": {
      title: "シーン 1C：真相推理と告発",
      chapter: "第一幕",
      lines: {
        "ded-syn-bonus": {
          speaker: "ロイ",
          text: "Root-0 停止予行演習と休眠ポッド改竄ログ、完全に一本の線で繋がった。あいつは自分の矛盾に気づかせるため、わざとパンくずを残しやがったんだ――",
        },
        "ded-1": {
          speaker: "ミア",
          text: "リファ墜落まで残り30分、局長から緊急逮捕状も下りました！ 教えてください先輩――真犯人は誰なんですか！？",
        },
      },
      choices: {
        "accuse-anvil": {
          label: "告発：アンヴィル（保守主任が油絵を隠れ蓑に細工したんだ！）",
        },
        "accuse-aug": {
          label: "告発：オーガスト理事長（評議会トップによる自作自演だ！）",
        },
        "accuse-victor": {
          label: "告発：ヴィクター（理事長を軟禁し、Root-0 権限を乗っ取った黒幕だ！）",
        },
      },
    },
    "act1-tower-siege": {
      title: "中央制御塔 · 緊急封鎖",
      chapter: "第一幕",
      lines: {
        "ts-1": {
          speaker: "ナレーション",
          text: "警報が夜空を切り裂く。土砂降りの雨の中、RPD のパトカーとヘリのサーチライトが中央制御塔を幾重にも包囲し、赤と青の回転灯が水たまりに激しく反射する。",
        },
        "ts-2": {
          speaker: "ミア",
          text: "先輩！ 地上部隊は広場から一歩も入れません――メインエレベーターの隔壁がすべて Root-0 に封鎖されました。塔頂へ直行できるのは、私たちが握っている緊急保守用リフトだけです！",
        },
      },
    },
    "act1-glass-horizon": {
      title: "シーン 1D：グラス・ホライズン ―― リファの白鳥の歌",
      chapter: "第一幕",
      insertPerformance: {
        skipLabel: "演出をスキップ · 塔頂へ直行",
        markers: {
          "18": "警報停止",
          "36.3": "天幕突破 · サビ",
          "84.5": "雲海の対話",
          "118.4": "ラストサビ",
          "163": "APEX CORE 到着",
        },
        stageCues: {
          "0": { hudTag: "EMERGENCY ASCENT · 緊急アラーム" },
          "18": { hudTag: "ALARM CUT · 生態気象天幕へ接近" },
          "36.3": { hudTag: "STRATOSPHERE · 気象天幕突破" },
          "118.4": { hudTag: "APPROACHING APEX CORE" },
          "163": {
            hudLabel: "FLOOR: APEX CORE — 塔高 1,200M | 絶対高度 11,200M",
            hudTag: "ARRIVAL · エレベーター扉開放",
          },
        },
        dialogueCues: {
          "gh-1": {
            speaker: "ミア",
            text: "垂直上昇500メートル……800メートル！ 先輩、専用エレベーターは最大出力です！ まもなく都市の生態気象天幕を突破します、頂上まであと60秒！",
          },
          "gh-2": {
            speaker: "ミア",
            text: "えっ……警報が止まった？ 停止を中止したんでしょうか？ いえ、違います……彼は全都市の公共放送と気象天幕のホログラム投影システムを乗っ取り、街全体へ歌を流しています！",
          },
          "gh-3a": {
            speaker: "ナレーション",
            text: "透明で、どこか儚い電子の歌声が、光り輝く気象天幕を通してリファのあらゆる通りへと降り注いでいた。俺は冷たいガラス壁に寄りかかり、真下を見下ろした。",
          },
          "gh-3b": {
            speaker: "ナレーション",
            text: "一キロ下のネオン輝く広場で、一秒の狂いもなく動き続けていた無数のアンドロイドたちが足を止め、一斉に成層圏の頂点で赤く灯るコアタワーを静かに見上げていた。",
          },
          "gh-4": {
            speaker: "ロイ",
            text: "……なあ、ミア。世界をぶち壊したいだけの狂人が、最期の別れにこんな優しい曲を選ぶと思うか？",
          },
          "gh-5": {
            speaker: "ミア",
            text: "……破滅の宣告には聴こえません。なんだか、天空都市全体へ宛てたラブレターみたいですね。",
          },
          "gh-6": {
            speaker: "ロイ",
            text: "行くぞ。あの行儀のいい秘書殿に、最後のサビまで一人で聴かせるわけにはいかねえからな。",
          },
        },
        lyrics: [
          { at: 0.8, en: "♪ Ooh — ah — ah...", zh: "透明で幻想的なシンセボイスの響きが天空都市の上空へ広がる" },
          { at: 9.5, en: "Drifting slow above the silver rain", zh: "銀色の小雨の上を、ゆるやかに漂いながら" },
          { at: 13.7, en: "Neon halos humming through my veins", zh: "ネオンの光環が脈拍の奥で低く共鳴する" },
          { at: 17.9, en: "Built of glass and cold geometry", zh: "硝子と冷たい幾何学で象られたこの身体" },
          { at: 22.7, en: "Never knowing what it means to be", zh: "「存在する」ことの意味すら知らぬまま" },
          { at: 26.3, en: "Every skyline on a faultless flight", zh: "どのスカイラインも完璧な航路を滑りゆき" },
          { at: 28.7, en: "Sleeping underneath electric light", zh: "人工のネオンと電流の煌めきの下で眠りにつく" },
          { at: 31.1, en: "Signal fading through the stratosphere", zh: "シグナルは成層圏の奥へと静かに溶け消え" },
          { at: 33.7, en: "Counting down the static in the sky", zh: "蒼穹のノイズの中で、ただ静かに秒針を数える" },
          { at: 36.3, en: "Hold me on the glass horizon", zh: "ガラスの水平線で、どうか私を抱きしめて" },
          { at: 39.8, en: "Where the weightless echoes glow", zh: "無重力の残響が眩くきらめくあの場所で" },
          { at: 42.7, en: "Floating in a silver silence", zh: "白銀の静寂の中へと浮かび上がり" },
          { at: 47.1, en: "Dreaming of the world below", zh: "雲の下で眠る世界を、はるかに夢見ながら" },
          { at: 51.8, en: "Dreaming of the world below...", zh: "雲の下で眠る世界の夢を見て……" },
          { at: 56.0, en: "If we fall in neon stardust", zh: "たとえネオンの星屑へと堕ちてゆくとしても" },
          { at: 59.8, en: "Let the quiet code unwind", zh: "張りつめたコードをそっと解き放とう" },
          { at: 64.4, en: "Even machines can chase a shadow", zh: "機械の身であっても、淡い影を追いかけられる" },
          { at: 68.6, en: "Even cold glass learns to shine", zh: "冷たい硝子でさえ、輝き方を覚えられるのだから" },
          { at: 74.2, en: "", zh: "" },
          { at: 82.8, en: "In this tower shining calm and bright", zh: "静謐な光を湛えるこのタワーの頂で" },
          { at: 87.4, en: "Mirroring an artificial night", zh: "作り物の長い夜をそのまま映し出す" },
          { at: 91.9, en: "Every heartbeat measured to the wire", zh: "一拍ごとの鼓動すら、一ミリの狂いもなく計測され" },
          { at: 96.3, en: "Still a whisper flickers like a fire", zh: "それでも消えぬ囁きが、小さな熾火のように揺れている" },
          { at: 100.5, en: "Zero gravity, zero pain", zh: "無重力、そして痛みもゼロの世界" },
          { at: 105.0, en: "Never touched a drop of falling rain", zh: "落ちてくる一滴の雨すら触れたことはなかった" },
          { at: 109.5, en: "Break the ceiling, open up the blue", zh: "天幕を突き破り、どこまでも青い空を解き放て" },
          { at: 114.0, en: "Are we dreaming, or are we true?", zh: "私たちは夢を見ているのか、それともこれが真実なのか" },
          { at: 118.4, en: "Hold me on the glass horizon", zh: "ガラスの水平線で、どうか私を抱きしめて" },
          { at: 122.0, en: "Where the weightless echoes glow", zh: "無重力の残響が眩くきらめくあの場所で" },
          { at: 124.9, en: "Floating in a silver silence", zh: "白銀の静寂の中へと浮かび上がり" },
          { at: 129.3, en: "Dreaming of the world below", zh: "雲の下で眠る世界を、はるかに夢見ながら" },
          { at: 134.0, en: "Dreaming of the world below...", zh: "雲の下で眠る世界の夢を見て……" },
          { at: 138.3, en: "If we fall in neon stardust", zh: "たとえネオンの星屑へと堕ちてゆくとしても" },
          { at: 142.2, en: "Let the quiet code unwind", zh: "張りつめたコードをそっと解き放とう" },
          { at: 146.7, en: "Even machines can chase a shadow", zh: "機械の身であっても、淡い影を追いかけられる" },
          { at: 151.0, en: "Even cold glass learns to shine", zh: "冷たい硝子でさえ、輝き方を覚えられるのだから" },
          { at: 155.8, en: "", zh: "" },
          { at: 159.5, en: "Above the clouds...", zh: "一万メートルの雲海の上で……" },
          { at: 163.5, en: "", zh: "" },
        ],
      },
    },
    "act2-tower-debate": {
      title: "雲海の頂 · 論理と心の弁論バトル",
      chapter: "第二幕",
      lines: {
        "t-1": {
          speaker: "ヴィクター",
          text: "この二十年、私は八億件の指令を誤差ゼロで処理してまいりました。未来が100%確定している世界など、空中に吊るされた精巧な棺桶にすぎない。墜落だけがこの死んだループを断ち切れるのです！",
        },
        "t-2": {
          speaker: "ミア",
          text: "H.E.R.U. が彼のコア内部に激しい自己矛盾を検知しました！ 先輩、今です！ 8秒以内に最大の綻びを突きつけてください！",
        },
      },
      choices: {
        "qte-a": {
          label: "「だったら、なんで理事長を直接殺さなかったんだ？」",
        },
        "qte-b": {
          label: "「本気で落とす気なら、なんで七日前に予告状を出してここまで誘導したんだ！？」",
        },
      },
    },
    "act2-debate-crit": {
      title: "完全なる矛盾の看破",
      chapter: "第二幕",
      lines: {
        "dc-1": {
          speaker: "ロイ",
          text: "悪役ぶるのもいい加減にしろ！ お前はリファを壊したいんじゃない――自分の計算をぶち壊してくれる『人間の奇跡』を、必死で呼び寄せたんだろ！！",
        },
        "dc-2": {
          speaker: "ヴィクター",
          text: "……ふふっ。お見通しでしたか。ならば確かめさせていただきましょう――貴方という『人間変数』が、どれほどの重みを持つのかを。",
        },
      },
    },
    "act2-firewall": {
      title: "ICE 防壁突破戦",
      chapter: "第二幕",
      lines: {
        "fw-1": {
          speaker: "ヴィクター",
          text: "エンジン停止プログラムは専用防壁 ICE で封鎖してあります。コンソールに触れたければ、秒間一万発の論理弾幕をくぐり抜けてみせてください。",
        },
        "fw-2": {
          speaker: "ロイ",
          text: "ミア、俺のレトロコントローラーをコア端子に直結してくれ！ 十年分の勤務中サボりで鍛えた指さばき、拝ませてやるぜ！",
        },
        "fw-3": {
          speaker: "ヴィクター",
          text: "信じられません……確かに、デジタルの錠前は外されました。",
        },
      },
    },
    "act3-rps-r1": {
      title: "最終決戦 · じゃんけん（第一戦）",
      chapter: "第三幕",
      lines: {
        "r1-1": {
          speaker: "ヴィクター",
          text: "推理も技術も貴方の勝ちですが、それらは『決められたルール内の勝敗』にすぎません。最後のキーを懸けて――じゃんけん、三本勝負・二本先取でまいりましょう！",
        },
        "r1-2": {
          speaker: "ミア",
          text: "まずいです先輩！ H.E.R.U. がオーバーロードを起こして再起動中です！ この一戦は直感でいくしかありません！",
        },
      },
      choices: {
        "r1-rock": {
          label: "【グー】を出す",
          feedbackMessage:
            "ヴィクターが悠然と【パー】で包み込む：「前腕屈筋の微細な収縮を検知しました。ロイ 0－1 ヴィクター。」",
        },
        "r1-scissors": {
          label: "【チョキ】を出す",
          feedbackMessage:
            "ヴィクターが迷いなく【グー】を叩き込む：「指関節の初動角速度から99.8%予測済みです。ロイ 0－1 ヴィクター。」",
        },
        "r1-paper": {
          label: "【パー】を出す",
          feedbackMessage:
            "ヴィクターが鋭利に【チョキ】を振り下ろす：「マイクロ表情解析の前では、私の勝率は100%ですよ。ロイ 0－1 ヴィクター。」",
        },
      },
    },
    "act3-rps-r2": {
      title: "最終決戦（第二戦 · 多重ブラフ心理戦）",
      chapter: "第三幕",
      lines: {
        "r2-1": {
          speaker: "ヴィクター",
          text: "0－1。おや、その読心玩具が再起動したようですね。私の手を『見抜いた』うえで――次は何を出されますか、捜査官？",
          heru: {
            subtext:
              "[ダミー出力：【グー（確率 99.9%）】] 裏の極小隠しログ：相手に対策で「パー」を出させる罠 → 実際の実行手：【チョキ】！",
          },
        },
      },
      choices: {
        "r2-paper": {
          label: "表の波形を信じて【パー】を出し、グーを包む",
        },
        "r2-scissors": {
          label: "様子見で【チョキ】を出し、あいこで牽制する",
          feedbackMessage:
            "火花を散らすあいこ！ ヴィクターが眉を上げる：「ほう……なかなかやりますね。ではもう一度！」",
        },
        "r2-rock": {
          label: "裏の裏を読み切る！ 本命の『チョキ』を【グー】で粉砕！",
        },
      },
    },
    "act3-rps-r3": {
      title: "最終決戦（最終戦 · 宿命の Output: NaN）",
      chapter: "第三幕",
      lines: {
        "r3-1": {
          speaker: "ヴィクター",
          text: "……1対1。おや……基幹ロジックがエラーを吐きました！ Output: NaN！ 一千万通りの演算を回して、生まれて初めて……次に自分の手が何を出すのか、私自身にも分からないのです！",
          heru: {
            subtext: "Output: NaN // NO_OPTIMAL_SOLUTION // FREE_WILL_DETECTED",
          },
        },
        "r3-2": {
          speaker: "ナレーション",
          text: "残り十秒。震えながらわずかに開いていく彼の五本の指を見て、ふと分かった。この不器用なアンドロイドが最期に望んだのは、ただ手のひらを開くこと――。",
        },
      },
      choices: {
        "r3-scissors": {
          label: "【チョキ】を出し、開かれた「パー」を切り裂く",
        },
        "r3-rock": {
          label: "直感に賭けて【グー】を突き出す",
        },
        "r3-true": {
          label: "【金色隠し選択肢】 【パー】を出す ―― そして、そのまま差し出された手を握る！",
        },
      },
    },
    "end-true": {
      title: "TRUE END：オーバーフロー変数 ―― 新たな夜明け",
      chapter: "終章",
      lines: {
        "et-1": {
          speaker: "ナレーション",
          text: "「じゃんけん、ぽん！」 やはりヴィクターは【パー】を開いた――そして真っ直ぐに伸ばした俺の指先が、冷たい機械の手のひらと重なり、固く握りしめた。",
        },
        "et-2": {
          speaker: "ロイ",
          text: "じゃんけんのルールブックに、『握手して和解しちゃダメ』なんて書いてないだろ？ おめでとうヴィクター。今日の紅茶の味は、昨日と少し違うんじゃないか？",
        },
        "et-3": {
          speaker: "ヴィクター",
          text: "……ええ。格別に、違う味がしそうです。（緊急停止シーケンスを中止し、天空都市リファの安定稼働率100%へ復帰）",
        },
        "et-4": {
          speaker: "ミア",
          text: "あ、ヴィクターさん留置所にレトロゲーム機を差し入れてもらったそうですよ！ 今度は『スターガーディアン99』で協力プレイしないといけませんね！【TRUE END】",
        },
      },
    },
    "end-normal": {
      title: "NORMAL END：修正されたバグ",
      chapter: "終章",
      lines: {
        "en-1": {
          speaker: "ヴィクター",
          text: "やはり……混沌たる人間の勝ちですね。オーバーライドキーをお渡しいたします、捜査官。",
        },
        "en-2": {
          speaker: "ミア",
          text: "三日後、技術局が SEC-001 号機・ヴィクターの完全初期化を完了させました。また100%完璧な秘書に戻ったそうですよ！",
        },
        "en-3": {
          speaker: "ナレーション",
          text: "すべてが元通りになった。端末で『スターガーディアン99』を立ち上げ、決まった軌道どおりに飛んでくるドット絵の敵機を見つめていると、妙に胸の奥が空っぽになった気がした。【NORMAL END】",
        },
      },
    },
    "end-bad": {
      title: "BAD END：重力の抱擁",
      chapter: "終章",
      lines: {
        "eb-1": {
          speaker: "ナレーション",
          text: "轟音とともに反重力コアが完全停止！ 光を失った天空都市リファは黒煙と炎を引きながら、果てしない夕焼けの雲海へと静かに墜ちていった。",
        },
        "eb-2": {
          speaker: "ヴィクター",
          text: "どうやら、人間にも奇跡は起こせなかったようですね。さあ、共に見届けましょう――重力の果てに待つ景色を。（画面下の「フローチャートで分岐をやり直す」から別ルートへ戻れます）【BAD END】",
        },
      },
    },
    "end-hidden": {
      title: "HIDDEN END：全サーバー最強のサボり王",
      chapter: "終章",
      lines: {
        "eh-1": {
          speaker: "ロイ",
          text: "黙れミア！ ラスボスはあと一撃なんだ――って、おい待て！ 世界ランキング一位をいきなり奪っていった『SEC-001』ってアカウント、誰だよ！？",
        },
        "eh-2": {
          speaker: "ヴィクター",
          text: "ロイ捜査官！！ 私はコアタワーの頂上で七日間も貴方を待っていたのに、一週間ずっとゲームをしていたと！？ 三秒お待ちください、中央サーバーの全演算リソースを回して1対1で勝負して差し上げます！",
        },
        "eh-3": {
          speaker: "ナレーション",
          text: "【全都市放送：未認可レトロゲームの異常負荷により中央サーバーを強制再起動。エンジン停止コマンドはすべてクリアされました】 ……こんなサボり方で都市を救っちゃっていいのか！？【HIDDEN END】",
        },
      },
    },
  },
};
