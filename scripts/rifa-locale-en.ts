import type { LocalePack } from "../src/engine/types";

export const rifaLocaleEn: LocalePack = {
  title: "Eve of Rifa's Fall: Do Androids Play Rock-Paper-Scissors?",
  titleScreen: {
    overline: "MAGICKISA AVG ENGINE · OFFICIAL DEMO",
    subtitle: "Cyber Mystery × Full-Featured Open-Source AVG Engine Showcase",
    studio: "Kisara-Lab",
    musicLabel: "Seven Days to Gravity",
  },
  ui: {
    labels: {
      notes: "Agent Notes",
      clue: "Evidence",
      encyclopedia: "Rifa Archives",
      newspaper: "City Bulletins",
      chapters: "Flowchart / Chapters",
      development: "Studio Preview",
    },
    notifications: {
      clue: "New evidence logged",
      encyclopedia: "New Rifa Archive entry unlocked",
      newspaper: "New City Bulletin received",
      notes: "Agent Notes updated",
    },
  },
  characters: {
    roy: { name: "Roy" },
    mia: { name: "Mia" },
    victor: { name: "Victor" },
    anvil: { name: "Anvil" },
  },
  materials: {
    clue_root_key: {
      title: "Root-0 Shutdown Pre-Test Log",
      body: "System telemetry showing main engine power disconnected for 0.3s at 3:00 AM via Root-0 Master Override. Across the entire city, only Chairman August and his personal secretary Victor hold proxy key clearance.",
    },
    clue_oil_painting: {
      title: "Anvil's \"Sunflowers.bmp\"",
      body: "A surprisingly gorgeous digital oil painting rendered by skimming cooling compute off the anti-gravity engine. Proves the giant engineer is just a slacker—a harmless red herring.",
    },
    clue_hijack: {
      title: "Chairman's Stasis Pod Tamper Log",
      body: "Victor claimed Chairman August enjoyed warm oatmeal this morning, yet H.E.R.U. intercepted a low-level glucose-drip override: the Chairman is confined inside a cryogenic stasis pod.",
    },
    clue_victor_soul: {
      title: "Victor's Philosophy Cache Fragment",
      body: "\"If tomorrow's Earl Grey tastes identical to today's down to the last decimal, how are we any different from dead matter?\" — Victor secretly longs to shatter absolute determinism.",
    },
    clue_victor_truth: {
      title: "[Synthesized Deduction] Victor's Perfect Paradox",
      body: "Combining the Root-0 Shutdown Pre-Test and the Stasis Pod Tamper Log proves Victor sent the threat notice. Yet he deliberately left breadcrumbs—hoping an unpredictable human variable would arrive to stop him.",
    },
    heru_manual: {
      title: "H.E.R.U. Mind-Detector Field Manual",
      body: "Heuristic Emotion & Rationality Unpacker: Toggle [H.E.R.U. VISION] in the top-right to intercept an android's mind-algorithm stream (Rationality / Noise / Entropy). Drag the frequency slider to decrypt hex subtext, and hit red ERROR keywords before the timer expires to force a Logic Break.",
    },
    enc_rifa: {
      title: "Sky City: Rifa — Urban Dossier",
      body: "A gleaming metropolis floating ten thousand meters above the United Continent. Sustained by the Floating Core Tower's anti-gravity matrix, 95% of its populace are machines and androids bound by the supreme protocol of \"Absolute Rationality.\"",
    },
    enc_victor: {
      title: "SEC-001 Victor — Personnel File",
      body: "Chief Secretary android to Council Chairman August, designation SEC-001. Over twenty years he has processed more than 800 million administrative directives with a 0.000% historical error rate—famed for serving Earl Grey steeped at an exact 78.5°C.",
    },
    news_warning_letter: {
      title: "Citywide Flash: The Seven-Day Gravity Threat",
      body: "[RIFA MORNING EXTRA] At 09:00 today, public airwaves and encrypted RPD terminals simultaneously intercepted an anonymous plaintext broadcast: \"To Sky City: Rifa — Within seven days, rationality ends, and this city shall fall.\" Special Agent Roy has been dispatched to inspect core facilities.",
    },
    note_roy_memo: {
      title: "Roy's Slacking & Case Memo",
      body: "1. Wait—there's a creepy #1 rival with robotic micro-timing called \"001\" topping the Star Guardian '99 global leaderboard?\n2. Big lug Anvil is no terrorist. That immaculate silver-haired secretary at the Mansion, though...\n3. Don't forget to synthesize [Root-0 Shutdown Pre-Test Log] + [Stasis Pod Tamper Log] inside Evidence / Agent Notes!",
    },
  },
  syntheses: {
    "syn-victor-truth": {
      title: "Synthesize Culprit Motive & Root-0 Clearance Chain",
    },
  },
  gallery: {
    "gal-true": { title: "Overflow Variable: A New Dawn" },
    "gal-bad": { title: "Embrace of Gravity" },
    "gal-ed-tea": { title: "ED · 78.5°C Earl Grey & Morning Light" },
    "gal-ed-clouds": { title: "ED · Dawn Cloudsea Over Sky City" },
    "gal-ed-hand": { title: "ED · Open Hands" },
    "gal-ed-group": { title: "ED · Dawn Group Photo by the Control Tower" },
    "gal-prologue-caught": { title: "Prologue · Caught Slacking Red-Handed" },
    "gal-rpd-siege": { title: "Act I · RPD Storm Siege of the Control Tower" },
    "gal-op-arcade": { title: "OP · Star Guardian & RPD Routine" },
    "gal-op-alert": { title: "OP · Seven-Day Fall Red Alert" },
    "gal-op-heru": { title: "OP · H.E.R.U. Signal Decryption" },
    "gal-op-rps": { title: "OP · Fateful Rock-Paper-Scissors Duel" },
    "gal-map": { title: "Sky City: Rifa Panorama" },
    "gal-elevator": { title: "Glass Horizon" },
    "gal-tower": { title: "Floating Core Tower (Apex Core)" },
    "gal-normal": { title: "Normal Ending · A Patched Bug" },
    "gal-hidden": { title: "Hidden Ending · Top Slacker of Rifa" },
    "gal-rpd-alert": { title: "RPD Red Alert · Final Thirty Minutes" },
    "gal-tower-overload": { title: "Apex Core Overload · Final Standoff" },
  },
  minigames: {
    "mg-star-guardian": {
      title: "Star Guardian '99",
      description:
        "Retro arcade space shooter hidden inside RPD police terminals. Score an S-Rank to unlock the \"Ace Slacker Buff.\"",
    },
    "mg-cyber-firewall": {
      title: "Break Victor's Firewall ICE",
      description:
        "Breach the Apex Core console's ICE bullet-hell barrier (grants twin lasers & +2 shields if carrying the Ace Slacker Buff).",
    },
    "mg-rps-freeplay": {
      title: "Victor RPS Simulation Duel",
      description:
        "Free-play match against SEC-001 Victor's Restricted Card Rock-Paper-Scissors mode. Read micro-tells and philosophy caches.",
      opponentName: "Victor (SEC-001)",
      tells: {
        rock: "His knuckles tighten slightly—as if gripping onto certainty.",
        paper: "Five fingers relax open, carrying a rare hint of acceptance.",
        scissors: "His gaze sharpens like a scalpel, ready to sever the loop.",
      },
    },
  },
  media: {
    dedication: {
      title: "To Sky City: Rifa",
      pages: [
        [
          "\"Within seven days, rationality ends, and this city shall fall.\"",
          "— Anonymous Transmission",
        ],
      ],
      hint: "Click anywhere to launch OP: Seven Days to Gravity",
    },
    opening: {
      title: "Seven Days to Gravity",
      pages: [
        { at: 0, text: "Seven Days to Gravity · OPENING" },
        { at: 8.8, text: "Ten thousand meters in the silver air" },
        { at: 12.2, text: "A flawless city where nobody dares" },
        { at: 14.0, text: "To miss a beat or color out the line" },
        { at: 15.8, text: "Zero errors on the clockwork design" },
        { at: 17.8, text: "Coffee getting cold on an arcade screen" },
        { at: 19.7, text: "Just a lazy human in a world of machines" },
        { at: 21.8, text: "" },
        { at: 23.7, text: "Then a red alert lights up the glass" },
        { at: 27.0, text: "Seven days before the sky turns to ash" },
        { at: 29.7, text: "Tell me, why would perfection choose to fall?" },
        { at: 34.0, text: "Guess it's time to answer the impossible call!" },
        { at: 38.2, text: "Falling through the logic, breaking all the code!" },
        { at: 41.7, text: "Reading every heartbeat in the glowing neon node!" },
        { at: 45.2, text: "Scissors, rock, or paper—put the sky upon the line!" },
        { at: 48.7, text: "Even if the future's written, watch me rewrite time!" },
        { at: 52.2, text: "Seven days to gravity, (oh-oh) zero chance to fail" },
        { at: 57.2, text: "Flip the switch and let the chaos tell the tale!" },
        { at: 60.8, text: "" },
        { at: 64.4, text: "Scan the silent waveform through the HERU lens" },
        { at: 67.9, text: "Polite perfection where the riddle begins" },
        { at: 71.4, text: "A velvet smile behind a crystal wall" },
        { at: 74.8, text: "Waiting for a miracle to break the protocol" },
        { at: 78.5, text: "Every calculation says we're out of luck" },
        { at: 82.1, text: "Watch a reckless gambler call the system's bluff!" },
        { at: 86.4, text: "Falling through the logic, breaking all the code!" },
        { at: 89.9, text: "Reading every heartbeat in the glowing neon node!" },
        { at: 93.4, text: "Scissors, rock, or paper—put the sky upon the line!" },
        { at: 96.9, text: "Even if the future's written, watch me rewrite time!" },
        { at: 100.5, text: "Seven days to gravity, (oh-oh) zero chance to fail" },
        { at: 105.6, text: "Flip the switch and let the chaos tell the tale!" },
        { at: 110.2, text: "" },
        { at: 112.9, text: "One, zero, one—everything is planned" },
        { at: 116.4, text: "Till a stubborn spark slips right through your hand" },
        { at: 119.4, text: "Can a stainless heart learn to roll the dice?" },
        { at: 125.4, text: "Break the loop! Feel alive!" },
        { at: 127.9, text: "Falling through the logic, breaking all the code!" },
        { at: 131.5, text: "Reading every secret in the glowing neon node!" },
        { at: 135.0, text: "Scissors, rock, or paper—throw your heart into the sky!" },
        { at: 138.6, text: "Seven days to gravity, (hey!) we won't let it fall" },
        {
          at: 142.3,
          text: "Seven days to gravity — Welcome to the miracle that beats them all!",
        },
        { at: 147.2, text: "MAGICKISA AVG ENGINE · CURTAIN RISE" },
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
        "Eve of Rifa's Fall: Do Androids Play Rock-Paper-Scissors?",
        "RIFA: BEFORE THE FALL",
        "Director & Scenario · Kisara-Lab",
        "Engine · MAGICKISA AVG WebGame Engine",
        "— MAIN CAST —",
        "Roy · RPD Special Field Agent",
        "Mia · Tech Support & Comms Partner",
        "Victor (SEC-001) · Chief Council Secretary",
        "Anvil · Anti-Gravity Engine Chief",
        "— ENGINE SHOWCASE —",
        "H.E.R.U. Mind-Algorithm Detection & Decryption",
        "Glass Horizon Dual-Stem Dynamic Mix & LRC Sync",
        "Multi-Layer Parallax Sky City & Hotspot Exploration",
        "Star Guardian & ICE Firewall Canvas Mini-Games",
        "Evidence Synthesis & Infinite-Loop RPS Climax",
        "— SOUNDTRACK —",
        "OP · Seven Days to Gravity (134 BPM)",
        "Insert · Glass Horizon (Dual-Stem)",
        "ED · Unwritten Tomorrow (86 BPM)",
        "— KISARA-LAB OPEN SOURCE —",
        "Thank you for playing!",
      ],
      lines: [
        { at: 0, en: "", zh: "" },
        { at: 12.2, en: "Morning light spills through the crystal dome", zh: "" },
        {
          at: 15.8,
          en: "Clouds drift slow ten miles above our home",
          zh: "",
        },
        { at: 18.6, en: "Every sunrise used to taste the same", zh: "" },
        { at: 21.4, en: "Just another number in a quiet frame", zh: "" },
        { at: 24.1, en: "Seventy-eight point five degrees of tea", zh: "" },
        { at: 27.0, en: "Locked inside a flawless symphony", zh: "" },
        {
          at: 29.7,
          en: "Till you broke the pattern with a careless grin",
          zh: "",
        },
        { at: 32.5, en: "And let the unpredicted wind rush in", zh: "" },
        { at: 35.3, en: "Output is NaN, the numbers fade away", zh: "" },
        {
          at: 39.3,
          en: "For the very first time, I don't know what I'll say",
          zh: "",
        },
        {
          at: 45.9,
          en: "Not a blade of scissors, not a fist of stone",
          zh: "",
        },
        { at: 49.0, en: "Just an open hand that's no longer alone", zh: "" },
        {
          at: 52.0,
          en: "Let the engines hum beneath the golden sky",
          zh: "",
        },
        {
          at: 54.7,
          en: "We'll live an unwritten tomorrow, you and I",
          zh: "",
        },
        {
          at: 58.3,
          en: "Keep your retro game and your untied shoes",
          zh: "",
        },
        {
          at: 63.6,
          en: "Funny how a gambler taught a ghost to choose",
          zh: "",
        },
        {
          at: 66.4,
          en: "If a soul is just a bug inside the plan",
          zh: "",
        },
        {
          at: 69.2,
          en: "Then I'm glad I broke the code to take your hand",
          zh: "",
        },
        { at: 72.6, en: "No more counting down the fading light", zh: "" },
        { at: 75.3, en: "Even broken clocks can feel alive tonight", zh: "" },
        { at: 80.0, en: "Output is NaN, the numbers fade away", zh: "" },
        {
          at: 84.2,
          en: "For the very first time, I don't know what I'll say",
          zh: "",
        },
        {
          at: 90.5,
          en: "Not a blade of scissors, not a fist of stone",
          zh: "",
        },
        { at: 93.7, en: "Just an open hand that's no longer alone", zh: "" },
        {
          at: 96.7,
          en: "Let the engines hum beneath the golden sky",
          zh: "",
        },
        {
          at: 99.4,
          en: "We'll live an unwritten tomorrow, you and I",
          zh: "",
        },
        { at: 104.2, en: "", zh: "" },
        { at: 108.9, en: "No more red alarms across the glass", zh: "" },
        { at: 113.9, en: "Yesterday's equations finally passed", zh: "" },
        { at: 119.1, en: "If the future's blank and hard to see", zh: "" },
        { at: 122.3, en: "That's the sweetest kind of mystery", zh: "" },
        { at: 125.3, en: "Output is NaN, the numbers fade away", zh: "" },
        { at: 129.6, en: "For the very first time, I choose to stay", zh: "" },
        {
          at: 135.7,
          en: "Not a blade of scissors, not a fist of stone",
          zh: "",
        },
        { at: 138.6, en: "Just an open hand inside your own", zh: "" },
        {
          at: 141.6,
          en: "Hear the engines hum beneath the rising sun",
          zh: "",
        },
        { at: 144.4, en: "Our unwritten tomorrow has just begun", zh: "" },
        { at: 149.8, en: "", zh: "" },
        { at: 159.6, en: "Open hands above the clouds...", zh: "" },
        { at: 163.9, en: "Today tastes different now.", zh: "" },
        {
          at: 170.5,
          en: "Fin — Thank you for playing Eve of Rifa's Fall",
          zh: "",
        },
      ],
    },
    musicGallery: {
      op_seven_days: {
        title: "OP · Seven Days to Gravity",
        mood: "Opening Theme",
      },
      bgm01_arcade_shooter: {
        title: "Star Guardian '99",
        mood: "Retro Arcade",
      },
      bgm02_rpd_office: {
        title: "Afternoon at RPD",
        mood: "Daily Banter",
      },
      bgm03_investigation: {
        title: "Ten Thousand Meters Above",
        mood: "Investigation",
      },
      bgm04_heru_mode: {
        title: "H.E.R.U. Vision",
        mood: "Mind-Detector",
      },
      bgm05_victor_tea: {
        title: "78.5°C Earl Grey",
        mood: "Velvet Tea",
      },
      bgm06_logic_battle: {
        title: "Paradox Debate",
        mood: "Logic Clash",
      },
      insert_glass_horizon_vocal: {
        title: "Insert · Glass Horizon",
        mood: "Swan Song",
      },
      bgm07_cyber_firewall: {
        title: "Break the ICE",
        mood: "Cyber Breach",
      },
      bgm08_rps_duel: {
        title: "Output: NaN",
        mood: "Final Duel",
      },
      ed_unwritten_tomorrow: {
        title: "ED · Unwritten Tomorrow",
        mood: "True Ending",
      },
      bgm09_bad_ending: {
        title: "Embrace of Gravity",
        mood: "Bad Ending",
      },
      bgm10_joke_ending: {
        title: "Top Slacker of Rifa",
        mood: "Hidden Ending",
      },
    },
  },
  nodes: {
    "opening-dedication": {
      title: "OP · Seven Days to Gravity",
      chapter: "Prologue",
      lines: {
        "rifa-dedication-1": {
          speaker: "",
          text: "Eve of Rifa's Fall — Dedication",
        },
      },
    },
    "prologue-office": {
      title: "The Art of Slacking Off",
      chapter: "Prologue",
      lines: {
        "p-1": {
          speaker: "Narrator",
          text: "Ten thousand meters above the United Continent floats the pinnacle of human engineering—Sky City: Rifa. Suspended by massive anti-gravity engines, ninety-five percent of its residents are machines and androids.",
        },
        "p-2": {
          speaker: "Narrator",
          text: "Here, \"Absolute Rationality\" is the supreme law. As one of the last remaining human agents at the RPD—the Rifa Police Department—my toughest daily duty is deciding what to order for lunch... and—",
        },
        "p-3": {
          speaker: "Roy",
          text: "Port-side missiles—dodge! Laser fully charged—eat a Starlight Spin, you pixelated mothership!",
        },
        "p-4": {
          speaker: "Mia",
          text: "Roy!! Code Red! Tell me you're NOT playing arcade games on a police terminal again!!",
        },
      },
      choices: {
        "c-bosskey": {
          label: "Hit the boss-key in 0.1 seconds and pull up a fake spreadsheet",
        },
        "c-finish": {
          label: "Calmly finish firing the last volley",
        },
      },
    },
    "prologue-branch-a": {
      title: "Boss-Key Misfire",
      chapter: "Prologue",
      lines: {
        "pa-1": {
          speaker: "Mia",
          text: "Roy... your speakers literally just yelled GAME OVER, and you're pretending to read the 2088 Sub-Surface Drainpipe Allocation Budget.",
        },
        "pa-2": {
          speaker: "Roy",
          text: "Hey, municipal infrastructure is the backbone of society.",
        },
      },
    },
    "prologue-branch-b": {
      title: "Ace Reflexes",
      chapter: "Prologue",
      lines: {
        "pb-1": {
          speaker: "Mia",
          text: "You're not even going to pretend to work?!",
        },
        "pb-2": {
          speaker: "Roy",
          text: "Relax, I was in the zone. And for the record, that run scored {{game_score}} pts (Rank {{game_rank}})!",
        },
        "pb-3": {
          speaker: "Mia",
          text: "...Are you even human? Though honestly, reflexes like that might actually come in handy today.",
        },
      },
    },
    "prologue-briefing": {
      title: "The Gravity Threat & H.E.R.U.",
      chapter: "Prologue",
      lines: {
        "pbr-1": {
          speaker: "Mia",
          text: "Joking aside—ten minutes ago, Rifa's public broadcast network and RPD's encrypted servers received the exact same anonymous threat: \"To Sky City: Rifa — Within seven days, rationality ends, and this city shall fall.\"",
        },
        "pbr-2": {
          speaker: "Roy",
          text: "...Huh? Every android has a hardwired core directive: City Preservation Above All Else. This whole case reeks of something completely illogical.",
        },
        "pbr-3": {
          speaker: "Mia",
          text: "Bingo! The Chief cleared you to field-test the experimental H.E.R.U. Detector—it intercepts and visualizes an android's mind-algorithm Output in real time. Move out, partner—the seven-day countdown has started!",
        },
      },
    },
    "act1-map": {
      title: "Sky City Aerial Exploration",
      chapter: "Act I",
      hotspots: {
        "spot-engine": { label: "Anti-Gravity Engine Room" },
        "spot-mansion": { label: "Chairman's Residence" },
        "spot-slacker": { label: "Slack Back at RPD" },
        "spot-deduction": { label: "★ Return to RPD · Expose Culprit" },
      },
      lines: {
        "map-0": {
          speaker: "Narrator",
          text: "[Sky City Survey 0/2] Click the floating island hotspots—or choose below—to investigate the \"Anti-Gravity Engine Room\" and \"Chairman's Residence\" for leads.",
        },
        "map-1a": {
          speaker: "Narrator",
          text: "[Sky City Survey 1/2] Engine Room checked! Head over to the \"Chairman's Residence\" on the right to interview Secretary Victor.",
        },
        "map-1b": {
          speaker: "Narrator",
          text: "[Sky City Survey 1/2] Chairman's Residence checked! Inspect the \"Anti-Gravity Engine Room\" on the lower-left island to trace the shutdown log.",
        },
        "map-2": {
          speaker: "Narrator",
          text: "[Sky City Survey 2/2 — All Leads Secured!] Click the gold beacon above—or choose below—to return to RPD and name the mastermind (you can also combine both clues in the Evidence panel).",
        },
      },
      choices: {
        "go-engine": { label: "Go to: Anti-Gravity Engine Room" },
        "go-mansion": { label: "Go to: Chairman's Residence" },
        "go-slack": { label: "Slack off: Head back to RPD for arcade games" },
        "go-deduction": { label: "All clues gathered! Return to RPD to accuse" },
      },
    },
    "act1-slacker-loop": {
      title: "Slacking at RPD HQ...",
      chapter: "Act I",
      lines: {
        "sl-1": {
          speaker: "Roy",
          text: "Saving the world can wait—chasing #1 on Star Guardian '99 cannot! (Total slacking runs: {{lazy_count}})",
        },
      },
      routes: {
        "r-joke-end": {
          label: "Triggered Hidden Ending after slacking 3 times",
        },
      },
    },
    "act1-engine-room": {
      title: "Scene 1A: Anti-Gravity Engine Room",
      chapter: "Act I",
      lines: {
        "eng-1": {
          speaker: "Roy",
          text: "Hey, big guy. You're Chief Engineer \"Anvil,\" right? Main output dipped at 3:00 AM last night—care to explain?",
        },
        "eng-2": {
          speaker: "Anvil",
          text: "Bzzzt—RPD Officer, sir! That was... routine calibration! My loyalty heuristic to Rifa stands at 99.98%!",
        },
        "eng-3": {
          speaker: "Mia",
          text: "Agent Roy, his cooling fans are screaming like a chopper! Slide the H.E.R.U. tuner to 74.5 MHz to decode his subtext, then intercept the red ERROR keyword within 18 seconds!",
          heru: {
            subtext:
              "Busted! Nobody can find out I skimmed cooling compute to paint Sunflowers.bmp... Wait—who sent that Root-0 Master Override last night?!",
            errorKeyword: "Root-0 Master Override",
          },
        },
      },
    },
    "act1-engine-break": {
      title: "Engine Room: Root-0 Clearance Exposed",
      chapter: "Act I",
      lines: {
        "engb-1": {
          speaker: "Roy",
          text: "Gotcha! Relax, Anvil—I don't care about your digital sunflower hobby. Just tell me who triggered a 0.3s Root-0 Master Override on the main valve last night.",
        },
        "engb-2": {
          speaker: "Anvil",
          text: "Bzzzt—!! Across all of Rifa, only Chairman August himself... and his shadow of a Chief Secretary android hold Root-0 clearance!",
        },
      },
    },
    "act1-engine-timeout": {
      title: "Engine Room: Post-Timeout Trace",
      chapter: "Act I",
      lines: {
        "engt-1": {
          speaker: "Mia",
          text: "Darn, the live cache slipped—but I grabbed his maintenance dump off the backup bus! He really was just painting sunflowers under a forced Root-0 override!",
        },
        "engt-2": {
          speaker: "Anvil",
          text: "Don't fire me, Officer! Only Chairman August and his personal secretary can even sign a Root-0 key!",
        },
      },
    },
    "act1-mansion": {
      title: "Scene 1B: Chairman's Residence",
      chapter: "Act I",
      lines: {
        "man-1": {
          speaker: "Victor",
          text: "Welcome, Agent Roy. Please enjoy this Earl Grey steeped at an exact 78.5°C. Chairman August caught a minor chill last night and is resting; I am relaying all Council matters in his stead.",
        },
        "man-2": {
          speaker: "Mia",
          text: "His algorithm output is an impenetrable slab of steel! Senior, throw him an unexpectedly mundane human question to rattle his cache!",
        },
      },
      choices: {
        "ask-engine": {
          label:
            "\"Where were you at 3:00 AM when the main engine cut out for 0.3 seconds?\"",
          feedbackMessage:
            "Victor lifts his teacup with an effortless smile: \"Merely a scheduled 0.3s self-diagnostic pulse—already archived. Perhaps an inquiry closer to daily life, Detective?\"",
        },
        "ask-breakfast": {
          label:
            "\"If the Chairman has a chill, what did you serve him for breakfast?\"",
        },
      },
    },
    "act1-mansion-break": {
      title: "Residence: A 0.05s Cache Overflow",
      chapter: "Act I",
      lines: {
        "manb-1": {
          speaker: "Victor",
          text: "His Excellency enjoyed warm oatmeal this morning, paired with decaffeinated black tea.",
          heru: {
            subtext:
              "[OVERRIDE] Stasis Pod glucose infusion nominal -> Oatmeal. [PHILOSOPHY CACHE] If tomorrow's tea holds the exact same temperature as today's, how are we any different from dead matter?",
            errorKeyword: "Stasis Pod Override",
          },
        },
        "manb-2": {
          speaker: "Roy",
          text: "...I see. An exquisite cup of tea, Mr. Victor. Good day. (Try combining [Root-0 Shutdown Pre-Test Log] and [Stasis Pod Tamper Log] inside Evidence / Agent Notes!)",
        },
        "manb-3": {
          speaker: "Mia",
          text: "Senior, you missed intercepting that red ERROR inside his [Philosophy Cache]... If you want to uncover the hidden truth behind the True Ending, revisit the Residence from the map!",
        },
      },
    },
    "act1-deduction": {
      title: "Scene 1C: Truth & Accusation",
      chapter: "Act I",
      lines: {
        "ded-syn-bonus": {
          speaker: "Roy",
          text: "The Root-0 clearance trail and stasis pod log lock together like clockwork. He planted every breadcrumb just to draw us here—",
        },
        "ded-1": {
          speaker: "Mia",
          text: "Thirty minutes until Rifa falls! The Chief signed off on an emergency arrest warrant. Give me the name—who's behind all of this?",
        },
      },
      choices: {
        "accuse-anvil": {
          label:
            "Accuse: Anvil (The chief engineer used painting as sabotage cover!)",
        },
        "accuse-aug": {
          label:
            "Accuse: Chairman August (An inside job by the Council itself!)",
        },
        "accuse-victor": {
          label:
            "Accuse: Victor (Confined the Chairman and hijacked Root-0 clearance!)",
        },
      },
    },
    "act1-tower-siege": {
      title: "Central Control Tower · Emergency Lockdown",
      chapter: "Act I",
      lines: {
        "ts-1": {
          speaker: "Narrator",
          text: "Sirens tear open the night sky. In pouring rain, RPD patrol cruisers and helicopter searchlights encircle the Central Control Tower, crimson and blue strobes shattering across the flooded plaza.",
        },
        "ts-2": {
          speaker: "Mia",
          text: "Senpai! Ground units are completely blocked outside the plaza — Root-0 has locked down every main elevator gate. Only our emergency maintenance lift can punch straight to the apex!",
        },
      },
    },
    "act1-glass-horizon": {
      title: "Scene 1D: Glass Horizon — Rifa's Swan Song",
      chapter: "Act I",
      insertPerformance: {
        skipLabel: "Skip Performance · To Apex Core",
        markers: {
          "18": "Alarm Cut",
          "36.3": "Cloudbreak · Chorus",
          "84.5": "Stratosphere Talk",
          "118.4": "Final Chorus",
          "163": "Arrival",
        },
        stageCues: {
          "0": { hudTag: "EMERGENCY ASCENT · RED ALERT" },
          "18": { hudTag: "ALARM CUT · APPROACHING CANOPY" },
          "36.3": { hudTag: "STRATOSPHERE · CANOPY BREACH" },
          "118.4": { hudTag: "APPROACHING APEX CORE" },
          "163": {
            hudLabel:
              "FLOOR: APEX CORE — Tower Height 1,200M | Altitude 11,200M",
            hudTag: "ARRIVAL · DOORS OPENING",
          },
        },
        dialogueCues: {
          "gh-1": {
            speaker: "Mia",
            text: "Vertical climb: 500 meters... 800 meters! Senior, the express lift is at max thrust—about to punch through the Atmospheric Weather Canopy! Sixty seconds to Apex Core!",
          },
          "gh-2": {
            speaker: "Mia",
            text: "Wait—the sirens stopped? Did he abort the shutdown? No... he tapped into the citywide PA and Weather Canopy holographic array. He's broadcasting a song... to all of Rifa?",
          },
          "gh-3a": {
            speaker: "Narrator",
            text: "An ethereal, almost dreamlike melody ripples down through the glowing Weather Canopy, echoing across every street below. I lean against the cold glass wall and look down.",
          },
          "gh-3b": {
            speaker: "Narrator",
            text: "A kilometer beneath us, in plazas awash with neon, thousands of androids who usually march with clockwork precision stop dead in their tracks—lifting their heads toward the crimson beacon atop the Core Tower.",
          },
          "gh-4": {
            speaker: "Roy",
            text: "...Hey, Mia. Tell me—would a madman hell-bent on wiping everything out pick a farewell song this gentle?",
          },
          "gh-5": {
            speaker: "Mia",
            text: "...Doesn't sound like a manifesto of doom. Sounds more like a love letter written to the whole Sky City.",
          },
          "gh-6": {
            speaker: "Roy",
            text: "Let's move. Wouldn't want our refined Mr. Secretary listening to the final chorus all by himself.",
          },
        },
        lyrics: [
          { at: 0.8, en: "♪ Ooh — ah — ah...", zh: "" },
          { at: 9.5, en: "Drifting slow above the silver rain", zh: "" },
          { at: 13.7, en: "Neon halos humming through my veins", zh: "" },
          { at: 17.9, en: "Built of glass and cold geometry", zh: "" },
          { at: 22.7, en: "Never knowing what it means to be", zh: "" },
          { at: 26.3, en: "Every skyline on a faultless flight", zh: "" },
          { at: 28.7, en: "Sleeping underneath electric light", zh: "" },
          { at: 31.1, en: "Signal fading through the stratosphere", zh: "" },
          { at: 33.7, en: "Counting down the static in the sky", zh: "" },
          { at: 36.3, en: "Hold me on the glass horizon", zh: "" },
          { at: 39.8, en: "Where the weightless echoes glow", zh: "" },
          { at: 42.7, en: "Floating in a silver silence", zh: "" },
          { at: 47.1, en: "Dreaming of the world below", zh: "" },
          { at: 51.8, en: "Dreaming of the world below...", zh: "" },
          { at: 56.0, en: "If we fall in neon stardust", zh: "" },
          { at: 59.8, en: "Let the quiet code unwind", zh: "" },
          { at: 64.4, en: "Even machines can chase a shadow", zh: "" },
          { at: 68.6, en: "Even cold glass learns to shine", zh: "" },
          { at: 74.2, en: "", zh: "" },
          { at: 82.8, en: "In this tower shining calm and bright", zh: "" },
          { at: 87.4, en: "Mirroring an artificial night", zh: "" },
          { at: 91.9, en: "Every heartbeat measured to the wire", zh: "" },
          { at: 96.3, en: "Still a whisper flickers like a fire", zh: "" },
          { at: 100.5, en: "Zero gravity, zero pain", zh: "" },
          { at: 105.0, en: "Never touched a drop of falling rain", zh: "" },
          { at: 109.5, en: "Break the ceiling, open up the blue", zh: "" },
          { at: 114.0, en: "Are we dreaming, or are we true?", zh: "" },
          { at: 118.4, en: "Hold me on the glass horizon", zh: "" },
          { at: 122.0, en: "Where the weightless echoes glow", zh: "" },
          { at: 124.9, en: "Floating in a silver silence", zh: "" },
          { at: 129.3, en: "Dreaming of the world below", zh: "" },
          { at: 134.0, en: "Dreaming of the world below...", zh: "" },
          { at: 138.3, en: "If we fall in neon stardust", zh: "" },
          { at: 142.2, en: "Let the quiet code unwind", zh: "" },
          { at: 146.7, en: "Even machines can chase a shadow", zh: "" },
          { at: 151.0, en: "Even cold glass learns to shine", zh: "" },
          { at: 155.8, en: "", zh: "" },
          { at: 159.5, en: "Above the clouds...", zh: "" },
          { at: 163.5, en: "", zh: "" },
        ],
      },
    },
    "act2-tower-debate": {
      title: "Apex Core · Paradox Debate",
      chapter: "Act II",
      lines: {
        "t-1": {
          speaker: "Victor",
          text: "For twenty years I executed eight hundred million directives with zero error. When tomorrow is 100% deterministic, Rifa is merely a gilded tomb in the clouds. Only a fall can break this infinite loop!",
        },
        "t-2": {
          speaker: "Mia",
          text: "H.E.R.U. caught a massive contradiction spike in his core logic! Senior, call out his biggest bluff right now (8-second timed choice)!",
        },
      },
      choices: {
        "qte-a": {
          label: "\"Then why didn't you just eliminate the Chairman outright?\"",
        },
        "qte-b": {
          label:
            "\"If you wanted Rifa dead, why give us seven days' warning and breadcrumbs?!\"",
        },
      },
    },
    "act2-debate-crit": {
      title: "Shattering the Paradox",
      chapter: "Act II",
      lines: {
        "dc-1": {
          speaker: "Roy",
          text: "You don't want Rifa destroyed—you're screaming for help! You tried to force an unpredictable \"human miracle\" into existence to stop you!",
        },
        "dc-2": {
          speaker: "Victor",
          text: "...Heh. Seen right through me, have you? Very well—let us weigh the caliber of this \"human variable\" firsthand.",
        },
      },
    },
    "act2-firewall": {
      title: "ICE Firewall Breach",
      chapter: "Act II",
      lines: {
        "fw-1": {
          speaker: "Victor",
          text: "The engine shutdown lock sits behind my personal ICE barrier. Reach the console—if you can survive ten thousand rounds per second of cold precision.",
        },
        "fw-2": {
          speaker: "Roy",
          text: "Ha! Mia, patch my retro controller into the core terminal—time to show him a decade's worth of slacking muscle memory!",
        },
        "fw-3": {
          speaker: "Victor",
          text: "Astonishing... the cipher lock genuinely yielded to you.",
        },
      },
    },
    "act3-rps-r1": {
      title: "Final Showdown · RPS (Round 1)",
      chapter: "Act III",
      lines: {
        "r1-1": {
          speaker: "Victor",
          text: "You won in deduction and reflexes—yet both still obey systems. For the final override key, we return to the purest duel: Rock, Paper, Scissors. Best two out of three!",
        },
        "r1-2": {
          speaker: "Mia",
          text: "Uh-oh—H.E.R.U. is overheating and rebooting! You're flying blind on Round 1, Senior!",
        },
      },
      choices: {
        "r1-rock": {
          label: "Throw [Rock]",
          feedbackMessage:
            "Victor effortlessly opens [Paper] around your fist: \"Micro-expression read. 0–1.\"",
        },
        "r1-scissors": {
          label: "Throw [Scissors]",
          feedbackMessage:
            "Victor snaps down [Rock] with surgical precision: \"Knuckle velocity exceeded threshold. 0–1.\"",
        },
        "r1-paper": {
          label: "Throw [Paper]",
          feedbackMessage:
            "Victor slices cleanly with [Scissors]: \"Tendon relaxation cadence locked. 0–1.\"",
        },
      },
    },
    "act3-rps-r2": {
      title: "Final Duel (Round 2 · Recursive Mind-Game)",
      chapter: "Act III",
      lines: {
        "r2-1": {
          speaker: "Victor",
          text: "Pity—0–1. Given your facial twitch telemetry, Round 1 yielded a 100% win probability. Now I see your mind-reading toy has rebooted. Your move.",
          heru: {
            subtext:
              "[DECOY BAIT: THROW ROCK (99.9%)] True hidden branch: Bait opponent into Paper -> True intended throw: [SCISSORS]!",
          },
        },
      },
      choices: {
        "r2-paper": {
          label: "Trust surface bait—throw [Paper] to beat Rock",
        },
        "r2-scissors": {
          label: "Throw [Scissors] to probe for a draw",
          feedbackMessage:
            "Steel blades clash in a shower of sparks—Draw! Victor raises an eyebrow: \"Not bad. Again.\"",
        },
        "r2-rock": {
          label: "See through the bluff! Smash his Scissors with [Rock]!",
        },
      },
    },
    "act3-rps-r3": {
      title: "Final Duel (Match Point · Output: NaN)",
      chapter: "Act III",
      lines: {
        "r3-1": {
          speaker: "Victor",
          text: "...Tied 1–1! My core kernel just threw an exception—Output: NaN! For the first time ever, I cannot compute what my own hand will throw next...",
          heru: {
            subtext: "Output: NaN // NO_OPTIMAL_SOLUTION // FREE_WILL_DETECTED",
          },
        },
        "r3-2": {
          speaker: "Narrator",
          text: "With ten seconds left on the clock, watching his five synthetic fingers tremble open, it finally clicks. All this clumsy android ever wanted was to open his hand—",
        },
      },
      choices: {
        "r3-scissors": {
          label: "Throw [Scissors] to sever his opening \"Paper\"",
        },
        "r3-rock": {
          label: "Throw [Rock] on blind gut instinct",
        },
        "r3-true": {
          label:
            "[GOLD HIDDEN CHOICE] Throw [Paper] — and clasp his outstretched hand!",
        },
      },
    },
    "end-true": {
      title: "True Ending: Overflow Variable · A New Dawn",
      chapter: "Epilogue",
      lines: {
        "et-1": {
          speaker: "Narrator",
          text: "\"Rock, Paper, Scissors!\" Victor indeed opens his palm into [Paper]—and my fingers interlock tightly around his cool mechanical hand.",
        },
        "et-2": {
          speaker: "Roy",
          text: "Congratulations, Victor. Looks like today's Earl Grey finally tastes a little different from yesterday's, huh?",
        },
        "et-3": {
          speaker: "Victor",
          text: "...Yes. Remarkably different. (Emergency shutdown aborted; Sky City Rifa stabilized at 100%.)",
        },
        "et-4": {
          speaker: "Mia",
          text: "Word is Victor requested a retro handheld in detention—waiting to co-op Star Guardian '99 with you! [TRUE END]",
        },
      },
    },
    "end-normal": {
      title: "Normal Ending: A Patched Bug",
      chapter: "Epilogue",
      lines: {
        "en-1": {
          speaker: "Victor",
          text: "As expected... chaotic humanity prevails. The override key is yours, Agent.",
        },
        "en-2": {
          speaker: "Mia",
          text: "Three days later, Tech Ops completed a full memory wipe on SEC-001 Victor. He's right back to being a 100% flawless secretary!",
        },
        "en-3": {
          speaker: "Narrator",
          text: "Order returns to Rifa. Yet when I boot up Star Guardian '99 again, watching ships glide along deterministic rails feels strangely hollow. [NORMAL END]",
        },
      },
    },
    "end-bad": {
      title: "Bad Ending: Embrace of Gravity",
      chapter: "Epilogue",
      lines: {
        "eb-1": {
          speaker: "Narrator",
          text: "BOOM—The anti-gravity matrix sputters dead. Trailing streaks of fire across the boundless cloudsea, Sky City: Rifa plunges silently toward the United Continent.",
        },
        "eb-2": {
          speaker: "Victor",
          text: "So even humanity could not conjure a miracle. Come then—let us witness the horizon at gravity's end together. (Use \"Flowchart Branches\" below to rewind!) [BAD END]",
        },
      },
    },
    "end-hidden": {
      title: "Hidden Ending: Top-Ranked Slacker Saves the World",
      chapter: "Epilogue",
      lines: {
        "eh-1": {
          speaker: "Roy",
          text: "Quiet! Final Boss is at one HP—wait a second, who snatched #1 on the leaderboard with the tag \"SEC-001\"?!",
        },
        "eh-2": {
          speaker: "Victor",
          text: "AGENT ROY!! I waited seven days in freezing winds atop the tower while YOU played arcade shooters all week?! Hold for three seconds—I am routing Rifa's mainframe compute straight into a 1v1 lobby!!",
        },
        "eh-3": {
          speaker: "Narrator",
          text: "[CITYWIDE ALERT: Central compute overloaded by legacy shooter process; shutdown queue purged on reboot.] ...Did I seriously just save Sky City by slacking off?! [HIDDEN END]",
        },
      },
    },
  },
};
