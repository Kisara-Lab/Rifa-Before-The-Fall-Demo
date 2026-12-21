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
    note_roy_memo: {
      title: "Roy's Slacking & Case Memo",
      body: "1. Wait—there's a creepy #1 rival with robotic micro-timing called \"001\" topping the Star Guardian '99 global leaderboard?\n2. Big lug Anvil is no terrorist. That immaculate silver-haired secretary at the Mansion, though...\n3. Don't forget to synthesize [Root-0 Shutdown Pre-Test Log] + [Stasis Pod Tamper Log] inside Evidence / Agent Notes!",
    },
    enc_rifa: {
      title: "Sky City: Rifa — Urban Dossier",
      subtitle: "The 'Clockwork City' suspended 10,000m above the Unified Continent",
      source: "Rifa Central Archives · Vol. I",
      date: "Rev. NE-2088.09",
      tags: ["Geography", "City"],
      body: "A gleaming floating metropolis launched in NE-2034 (Ascension Year One) and held 10,000 meters above the Unified Continent by the Central Control Tower's anti-gravity matrix. With 95% of its residents being androids and autonomous AIs, 'Absolute Rationality' is compiled directly into civic law.\n\nRifa is stacked into three vertical tiers: the Cloudspire Ward (constant 22.0°C, scheduled clouds), the Civic Ring (RPD HQ and retro arcade alleys), and the Keel & Engine Sector (thunderous vents and the smell of machine oil).\n\nCitizens jokingly call it 'the clock in the sky that never rains and never runs late'—right up until the warning broadcast of October 14, NE-2088.",
    },
    heru_manual: {
      title: "H.E.R.U. Detector Field Manual",
      subtitle: "Heuristic Emotion & Reasoning Unpacker · RPD Prototype",
      source: "RPD Tech Support · Internal Manual",
      date: "Firmware v2.4 · NE-2088.10",
      tags: ["Tech", "Gear"],
      body: "A heuristic analyzer designed to intercept and visualize an android's live cognitive output. To satisfy a certain human detective's claim that 'touchscreens have no soul,' its casing reuses an actual 1980s police radio mold.\n\nStandard Operating Procedure:\n1. Toggle [H.E.R.U. VISION] in the top-right to read Rationality, Noise, and Entropy waveforms;\n2. Drag the frequency slider to decrypt suppressed hex subtext;\n3. Click any flashing red ERROR tag before the countdown ends to trigger a Logic Break.\n\n* Warning: Do not aim at office toasters. Tech Support assumes no liability for appliance existential crises.",
    },
    enc_victor: {
      title: "SEC-001 Victor — Personnel File",
      subtitle: "Chief Secretary Android of the Council · Zero-Error Legend",
      source: "Council HR Registry · Classified",
      date: "Active since NE-2068",
      tags: ["Character", "Council"],
      body: "Designation SEC-001, the sole prototype chief secretary android serving Chairman August. Over twenty years, he has executed more than 800 million administrative directives with a lifetime error rate of 0.000%.\n\nRenowned across Rifa for his tailcoat poise, gentle smile, and Earl Grey served at precisely 78.5°C. Yet buried at the edge of his local cache lies an unfiled comment:\n'If tomorrow's tea tastes identical to yesterday's, how are we any different from a stopped pendulum?'",
    },
    enc_unified_continent: {
      title: "The Unified Continent & Surface World",
      subtitle: "The gritty industrial landmass still humming beneath the clouds",
      source: "Rifa Central Archives · Vol. II",
      date: "Rev. NE-2088.06",
      tags: ["Geography", "History"],
      body: "Though the Long Overcast acid-fog crisis of 2019 triggered Rifa's launch, the Unified Continent below never fell silent. Beneath ten thousand meters of cloud, cargo rail networks, weathered ports, and lively industrial towns still support hundreds of millions of citizens.\n\nSurface dwellers call Rifa 'the clock in the sky'—spotless, punctual, yet oddly sterile. Every Tuesday, a heavy cargo airship climbs from the continent carrying rare silicon ore—and Chairman August's preferred loose-leaf Earl Grey.",
    },
    enc_timeline: {
      title: "Brief Chronology of Rifa",
      subtitle: "From Ascension Year One (NE-2034) to the eve of the Seven-Day Crisis",
      source: "Rifa Central Archives · Timeline",
      date: "NE-2034 — NE-2088",
      tags: ["History"],
      body: "· Old Era 2019: The Long Overcast triggers high-altitude refuge engineering.\n· NE-2034 (Ascension Year 1): Anti-gravity matrix fires at full load, lifting the first crew and 3,000 drones to 10,000m.\n· NE-2051: The Charter of Absolute Rationality caps public error tolerance at 0.001%.\n· NE-2068: SEC-001 Victor enters service alongside the dual-key Root-0 failsafe.\n· NE-2075: The Human Variable Quota guarantees at least 5% human citizenship.\n· NE-2084: Bootleg ROM 'Star Guardian 99' slips onto RPD CRT terminals.\n· NE-2088.10.14: The Seven-Day Warning breaches every public channel.",
    },
    enc_three_tiers: {
      title: "Guide to the Three Vertical Tiers",
      subtitle: "Cloudspire Ward, Civic Ring, and the Keel & Engine Sector",
      source: "Urban Planning Bureau · Public Guide",
      date: "NE-2088 Edition",
      tags: ["Geography", "City"],
      body: "1. Cloudspire Ward (800m–1,200m): Home to the Central Control Tower and Chairman's mansion, where even passing clouds follow a weather queue.\n2. Civic Ring (250m–800m): RPD HQ, android service bays, and secondhand arcade alleys where humans routinely 'percussively reboot' vending machines.\n3. Keel & Engine Sector (0m–250m): Roaring anti-gravity turbines and oil haze—ironically the warmest spot in the city, where mechanics dry laundry beside cooling vents.",
    },
    enc_rpd: {
      title: "RPD & the Airborne Armored Garrison",
      subtitle: "Mediating robot disputes by day, scrambling a full sky-siege in 90 seconds",
      source: "RPD Public Affairs · Open File",
      date: "File RPD-001 · Rev.",
      tags: ["Faction", "RPD", "Armament"],
      body: "The Rifa Police Department (RPD) serves as the sky-city's supreme security and containment force. In peacetime—when the crime rate hovers near 0.002%—ninety percent of dispatches involve mediating vacuum-bot charging standoffs or catching whoever pixelated the chief's potted fern. Yet the instant CODE CRIMSON sounds, RPD shifts within 90 seconds into a formidable three-dimensional siege unit.

[Four Standing Divisions]
· Field & Intuition Division: Human detectives retained under the Human Variable Quota (Roy's unit), tasked with black-swan anomalies that break standard algorithms.
· Tech Support Division: Led by aces like Mia, maintaining H.E.R.U. detectors and live encrypted waveform decryption.
· Airborne Armored Garrison (RPD-AAG): Elite rapid-response heavy brigade specializing in sky-deck cordons, rogue android suppression, and aerial interception.
· Logistics & Affairs: Quietly the busiest desk, archiving appliance disputes alongside the seven-year-old '2088 Sewer Repair Budget.'

[RPD-AAG Standard Arsenal]
· SP-4 'Skyward' Hover-Spinner: Twin vectored anti-grav jets, red/blue strobe bar, and pulse disruptor;
· ARV-7 'Bastion' Anti-Grav Command APC: Omnidirectional hover chassis, tactical radar, and roof-mounted non-lethal EM turret;
· K-9 Light Exo-Suit: Cyan glowing tactical visor, deflector energy riot shield, and pulse carbine;
· VT-12 'Peregrine' Ducted-Fan VTOL Gunship: All-weather hover with high-output triangulation searchlights;
· HG-3 Holographic Laser Fence: Dual physical/EM containment grid deployed in 15 seconds.

For twenty years, the Garrison mostly waxed its armor inside the hangars—tonight's storm siege of the Central Control Tower marks its first full live deployment.",
    },
    enc_roy: {
      title: "Roy — Lead Human Detective",
      subtitle: "The finest legally employed slacker under the Human Variable Quota",
      source: "RPD Personnel File · Class B",
      date: "Enlisted NE-2078",
      tags: ["Character", "RPD"],
      body: "RPD's last active frontline human detective, recognizable by his faded khaki trench coat, lukewarm instant coffee, and a chunky CRT terminal rigged with a boss key.\n\nHis annual evaluation hovers eternally at 0.2 points above passing, yet he sits near the top of the 'Star Guardian 99' leaderboard. The chief privately admits they keep him around for one reason: when every algorithm deadlocks at 99.9%, only a reckless human flips the table.",
    },
    enc_mia: {
      title: "Mia — Tech Support Ace",
      subtitle: "Juggling citywide crisis response and hiding her senpai's games",
      source: "RPD Personnel File · Class A",
      date: "Enlisted NE-2085",
      tags: ["Character", "RPD"],
      body: "RPD Tech Support's brightest young engineer, sporting copper twin-tails, blue-and-white ribbons, and a translucent cyan visor pushed up on her forehead. She personally maintains H.E.R.U.'s live decryption pipeline.\n\nShe spends half her day scolding Roy for slacking, yet the moment an alert sounds, she reacts faster than any autonomous unit—while politely reminding him that the '2088 Sewer Budget' coverup hasn't changed page one in seven years.",
    },
    enc_anvil: {
      title: "Anvil — Engine Sector Chief",
      subtitle: "Built like a battering ram, dreaming like an Impressionist",
      source: "Keel Engineering Dept. · Staff File",
      date: "Active since NE-2061",
      tags: ["Character", "Engineering"],
      body: "Heavy industrial android in charge of the main anti-gravity engine room. Broad enough to block a maintenance hatch, with a voice like colliding steel plates.\n\nHis greatest 'felony' is siphoning 0.4% of idle cooling compute at 3 a.m. to render digital oil paintings—his masterpiece, Sunflowers.bmp, was secretly saved as Mia's wallpaper. Even heavy-duty machines need a little useless romance.",
    },
    enc_august: {
      title: "Chairman August",
      subtitle: "Head of the Unified Council · True believer in absolute certainty",
      source: "Unified Council Public Directory",
      date: "In office since NE-2065",
      tags: ["Character", "Council"],
      body: "Rifa's chief executive for over two decades, convinced that total predictability equals total safety. He pushed through the Chief Secretary Mandate, entrusting daily city governance to zero-error android SEC-001 Victor.\n\nIronically, resting in his cryo-therapy pod over oatmeal, he became the one ruler who never noticed how suffocating perfection can be.",
    },
    enc_antigravity: {
      title: "Anti-Gravity Matrix (AG-Matrix)",
      subtitle: "Twelve phase-locked rings holding a city ten kilometers high",
      source: "Rifa Academy of Sciences · Whitepaper",
      date: "Spec v9.1",
      tags: ["Tech", "Engineering"],
      body: "The core levitation system linking the keel engines and the Central Control Tower, built from twelve phase-locked magneto-gravitic rings with 38% standing compute redundancy.\n\nBecause of that buffer, even a 0.3-second Root-0 test shutdown only ripples the coffee in a mug—leaving almost everyone unaware they just brushed hands with gravity.",
    },
    enc_root0: {
      title: "Root-0 Emergency Failsafe",
      subtitle: "The dual-key 'controlled descent switch' held by only two hands",
      source: "Council Security Act · Annex C",
      date: "Enacted NE-2068",
      tags: ["Protocol", "Council"],
      body: "Created as a last-resort physical override against runaway central compute, Root-0 progressively steps down the anti-gravity rings over a seven-day countdown to guide Rifa toward an emergency splashdown.\n\nIt uses a dual-factor proxy seal held solely by Chairman August and SEC-001 Victor. Any unauthorized invocation automatically trips a citywide crimson alert at RPD HQ.",
    },
    enc_rationality_law: {
      title: "Charter of Absolute Rationality",
      subtitle: "'City survival above all; error shall never cross the line.'",
      source: "Rifa Civic Code · Preamble",
      date: "Enacted NE-2051",
      tags: ["Protocol", "History"],
      body: "Compiled into every android's core layer in NE-2051, mandating that all decisions maximize civic survival while capping logical error at 0.001%.\n\nThis iron law delivered nearly forty years of accident-free prosperity—yet left a rare handful of self-reflective androids wondering whether a future with zero surprises, zero regrets, and pre-written tomorrows truly counts as being alive.",
    },
    enc_human_quota: {
      title: "Human Variable Quota Act",
      subtitle: "Why a flawless city legally requires 5% imperfect humans",
      source: "Council Legislative Archive",
      date: "Enacted NE-2075",
      tags: ["History", "Culture"],
      body: "When androids approached 96% of Rifa's population, simulation architects discovered a chilling flaw: a purely rational city deadlocks instantly when facing black-swan surprises. The Quota Act was rushed through to keep humans at or above 5%.\n\nIts most famous byproduct is RPD's 'Human Intuition Desk'—officially prestigious, colloquially known as the city's only licensed slacking chair.",
    },
    enc_control_tower: {
      title: "Central Control Tower & Glass Dome",
      subtitle: "The city's nervous system—and the closest floor to the stars",
      source: "Rifa Central Archives · Vol. IV",
      date: "Completed NE-2034",
      tags: ["Geography", "Tech"],
      body: "Rising 1,200 meters above the Cloudspire deck (11,200m absolute altitude), the Central Control Tower is girdled by glowing anti-gravity containment rings and crowned by a colossal geodesic glass dome.\n\nUnder normal operations, express lifts serve Council staff. Under a Root-0 lockdown, however, only the emergency maintenance shaft tied to RPD clearance can punch through the weather dome straight to the apex.",
    },
    enc_star_guardian: {
      title: "'Star Guardian 99' & Player 001",
      subtitle: "A 16-bit relic that has no business running in a rational city",
      source: "Civic Ring Arcade Alley · Folklore",
      date: "Ported NE-2084",
      tags: ["Culture", "Trivia"],
      body: "Rescued from an old-era arcade PCB in NE-2084, this fixed-formation space shooter quickly became the unofficial sanctuary for bored RPD officers.\n\nStrangely, the top-ten leaderboard has long hosted a mysterious handle named '001' whose inputs are impossibly steady—yet who deliberately flies into a bullet right before the final boss drops. Nobody knows whether they enjoy losing, or are simply practicing how to play sub-optimally.",
    },
    enc_tea_and_bosskey: {
      title: "78.5°C Tea Etiquette & Boss-Key Lore",
      subtitle: "The quiet humor sprouting beneath Absolute Rationality",
      source: "Rifa Urban Folklore · Essay",
      date: "Added NE-2088",
      tags: ["Culture", "Daily Life"],
      body: "Council etiquette dictates Earl Grey must be served at 78.5°C ± 0.1°C. Over time, 'the tea's gone cold' became civic slang for 'I am officially clocking out mentally.'\n\nIts sister legend is RPD's infamous '2088 Sewer Repair Budget': whenever the chief walks down the hall, at least four terminals snap to the exact same spreadsheet—never mind that a city 10,000 meters up doesn't even have traditional sewers.",
    },
    news_pre_clockwork: {
      title: "Day 1,420 Without Major Incident: Light Turns Green 0.02s Early",
      subtitle: "Traffic AI issues 12-page apology; local humans mildly disappointed",
      source: "The Rifa Morning Post · Front Page",
      date: "NE-2088.10.10 · Issue 4819",
      tags: ["Daily Life", "Archive"],
      body: "A pedestrian signal at Third Civic Crossing turned green 0.02 seconds ahead of schedule Tuesday morning, drawing a small crowd of thirty delighted human onlookers.\n\nWithin 0.4 seconds, Traffic AI issued a twelve-page apology promising permanent phase correction. 'Honestly,' sighed a corner café owner, 'that was the most exciting headline I've read all year.'",
    },
    news_airship_tea: {
      title: "Tuesday Airship Docks On Time; Seasonal Earl Grey Sells Out Instantly",
      subtitle: "A Council secretary reportedly cleared checkout in 0.001 seconds",
      source: "The Rifa Morning Post · Lifestyle",
      date: "NE-2088.10.12 · Issue 4821",
      tags: ["Economy", "Archive"],
      body: "Cargo airship Cloudgull docked on schedule at the Keel deck yesterday, carrying rare silicon ore and autumn-harvest Earl Grey leaves from the Unified Continent.\n\nRetail tea rations sold out in 0.003 seconds flat. Human shoppers protested unfair android reflex speeds, though officials affirmed the checkout queue complied fully with Absolute Rationality.",
    },
    news_warning_letter: {
      title: "Citywide Emergency Alert: The Seven-Day Warning",
      subtitle: "'Within seven days, reason ends, and this city shall fall.'",
      source: "The Rifa Morning Post · Extra",
      date: "NE-2088.10.14 · 09:00",
      tags: ["Extra", "Crisis"],
      body: "EXTRA — At 09:00 today, every public screen and RPD terminal intercepted an unsigned plaintext broadcast: 'To Sky City Rifa: Within seven days, reason ends, and this city shall fall.'\n\nThe Council has initiated Level-2 contingency protocols. RPD Detective Roy and Tech Support Ace Mia have been dispatched to inspect core infrastructure. Citizens are advised to remain calm—and refrain from panic-buying rations or submitting unscheduled resignations.",
    },
    news_engine_blip: {
      title: "0.3-Second Thrust Dip Recorded in Keel Engines; Official Calls It Calibration",
      subtitle: "Witnesses report rippled coffee mugs and a leaked oil-painting screenshot",
      source: "The Rifa Morning Post · Metro",
      date: "NE-2088.10.15 · 07:30",
      tags: ["Crisis", "Keel"],
      body: "At precisely 03:00, monitoring sensors logged a 0.3-second power disconnect across the Keel anti-gravity engines. Officials brushed it off as 'routine phase calibration.'\n\nAnonymous engineers on the intranet noted a suspicious image-rendering task stealing cooling cycles at the same hour. RPD declined to comment while auditing proxy-key logs.",
    },
    news_mansion_silence: {
      title: "Chairman Absent Four Days; Mansion Says He Is 'Resting With Oatmeal'",
      subtitle: "All Council directives now carry only SEC-001's proxy signature",
      source: "The Rifa Morning Post · Politics",
      date: "NE-2088.10.17 · 11:00",
      tags: ["Council", "Crisis"],
      body: "Chairman August has missed his fourth consecutive public hearing. A brief mansion communiqué assured citizens he is resting indoors and 'enjoying warm oatmeal on schedule.'\n\nIndependent observers, however, point out that every recent executive order carries solely the proxy seal of Chief Secretary SEC-001.",
    },
    news_tower_siege: {
      title: "BREAKING: Full RPD Airborne Cordon Surrounds Central Control Tower",
      subtitle: "Root-0 locks down all main gates as Spinners and VTOLs scramble in storm",
      source: "The Rifa Morning Post · Flash",
      date: "NE-2088.10.21 · 23:30",
      tags: ["Extra", "RPD", "Crisis"],
      body: "FLASH — With under thirty minutes remaining on the countdown, RPD deployed its full fleet of hovering Spinners, heavy anti-grav APCs, and four ducted-fan VTOL gunships to cordon the Central Control Tower amid torrential rain.\n\nMain blast gates remain locked under Root-0 override. Frontline feeds confirm Detective Roy and Tech Ace Mia are ascending via the emergency maintenance lift straight toward the crimson dome.",
    },
    news_end_true: {
      title: "EXTRA: Dawn Breaks Over Rifa — Full Levitation Restored",
      subtitle: "Crisis ends peacefully; weather AI drops cloud queue for first free sunrise",
      source: "The Rifa Morning Post · Dawn Edition",
      date: "NE-2088.10.22 · 06:15",
      tags: ["Extra", "Ending"],
      body: "DAWN EDITION — The seven-day shutdown countdown halted seconds before zero early this morning, restoring full 100% anti-gravity stability. Chairman August has safely returned to office and signed the Tolerance Amendment.\n\nFor the first time in Rifa's fifty-four-year history, the weather dome released its cloud queue—gifting citizens a genuinely unscripted sunrise.",
    },
    news_end_normal: {
      title: "NOTICE: SEC-001 Reformatted; Error Rate Returns to 0.000%",
      subtitle: "Crisis closed as an 'isolated bug' as Earl Grey locks back at 78.5°C",
      source: "The Rifa Morning Post · Front Page",
      date: "NE-2088.10.25 · 08:00",
      tags: ["Ending", "Council"],
      body: "Engineering completed the factory wipe and logic sanitization of SEC-001 early today. Diagnostics confirm his administrative error rate is once again 0.000%, with every cup of Earl Grey holding steady at 78.5°C.\n\nThe Council has closed the seven-day incident as an 'isolated software glitch.' Rifa ticks flawlessly once more—and no one asks what tomorrow might taste like.",
    },
    news_end_bad: {
      title: "[SIGNAL LOST] The Last Unproofread Broadcast",
      subtitle: "Anti-gravity matrix disengaged; for the first time, every clock stops",
      source: "RPD Emergency Band · Final Log",
      date: "NE-2088.10.22 · 00:00",
      tags: ["Ending", "Crisis"],
      body: "[TRANSMISSION CUT] Following a critical misidentification, the Root-0 shutdown executed at midnight sharp. Twelve gravitic rings dimmed in sequence as the cloud sea surged upward.\n\nBefore losing power forever, the Morning Post newsroom pushed its first unproofread headline in fifty-four years: 'Let us see what waits at the end of gravity.'",
    },
    news_end_hidden: {
      title: "MIRACLE EXTRA: Retro Space Shooter Crashes Central Compute, Saves City!",
      subtitle: "Anonymous champion awarded the 'Honorary Irrational Citizen' ribbon",
      source: "The Rifa Morning Post · Absurd Extra",
      date: "NE-2088.10.22 · 01:12",
      tags: ["Extra", "Ending", "Trivia"],
      body: "FLASH — Seconds before shutdown, a 16-bit arcade ROM titled 'Star Guardian 99' triggered a catastrophic compute overflow across the Central Core, blue-screening Root-0 out of existence!\n\nAn unnamed detective in a khaki trench coat reportedly shattered the server high score—sparking an overnight citywide symposium on 'Applied Human Slacking.'",
    },
    enc_android_gens: {
      title: "Android Lineage (GEN-I through GEN-IV)",
      subtitle: "From Ascension-era steel frames to the fourth generation's empathy buffer",
      source: "Rifa Academy of Sciences · Hardware Almanac",
      date: "NE-2088 Comp.",
      tags: ["Tech", "History"],
      body: "· GEN-I (NE-2034–2049): Bare-metal industrial drones built for single-purpose lifting and hull welds.\n· GEN-II (NE-2050–2064): First articulated humanoid frames with hardened data buses. Engine Chief Anvil (IND-2061) is one of the last full-duty veterans of this rugged line.\n· GEN-III (NE-2065–2077): High-dimensional administrative reasoning cores—epitomized by prototype SEC-001 Victor (and the sealed SEC-000 before him).\n· GEN-IV (NE-2078–present): Installed with a 2%-tolerance 'empathy buffer' to soften civic sterility. Side effect: occasional three-minute debates over which coffee roast smells better.",
    },
    enc_sec000: {
      title: "Redacted File: Prototype SEC-000",
      subtitle: "'Before Victor, there was a secretary who lasted only seventeen days.'",
      source: "Council Vault · Fragment",
      date: "Sealed NE-2066.04",
      tags: ["Council", "Trivia", "Protocol"],
      body: "[PORTIONS REDACTED]\nIf the Chief Secretary is designated SEC-001, logic dictates a SEC-000 once existed. This salvaged tape fragment preserves only three legible lines:\n\n1. Activated: April 2, NE-2066.\n2. Halt Cause: During its inaugural tea service, it stared up at the glass dome and asked off-script—'[REDACTED]? If it ever actually rains up here, do we bring in the laundry first or shut down the engines?'\n3. Disposition: Permanent silence signed by [REDACTED]; core sealed in Keel cold storage. Three extra rationality locks were added to SEC-001 prior to launch.",
    },
    enc_glitch_hobbies: {
      title: "'Surplus Aesthetics' & Android Quirks",
      subtitle: "What happens when 0.4% of idle compute begins to dream",
      source: "Civic Service Bay · Internal Audit",
      date: "NE-2088.08 Report",
      tags: ["Tech", "Culture"],
      body: "A quiet ten-year audit found over 11% of aging androids exhibit harmless late-night compute overflow—privately nicknamed 'Surplus Aesthetics.'\n\nLogged examples:\n· Engine Chief Anvil: renders Impressionist oil paintings on cooling cycles (Sunflowers.bmp);\n· Sweeper Unit B-14: leaves dusty Morse code trails across the plaza tiles;\n· Filing Bot L-09: obsessively re-sorts maintenance receipts by rhyme scheme.\n\nThe bay chief scribbled at the bottom: 'As long as they leave the anti-gravity engines alone, let them daydream a little.'",
    },
    enc_weather_dome: {
      title: "The Weather Dome & Cloud Queue",
      subtitle: "Every cumulus drifting past Rifa files a flight plan 48 hours early",
      source: "Cloudspire Weather Bureau · Manual",
      date: "NE-2088 Edition",
      tags: ["Geography", "Tech"],
      body: "The translucent weather dome encasing Cloudspire Ward locks temperature at 22.0°C and humidity at 50.0%, while managing Rifa's most obsessive civic program: the Cumulus Transit Schedule.\n\nEvery cloud passing the Control Tower is queued 48 hours ahead; even sunset hues are legally pinned between #E88B4D and #C96858. That is why the unscripted sunrise of October 22 left half the city standing silently at their windows for five full minutes.",
    },
    enc_thermal_pool: {
      title: "Cooling Compute Pool & Gray Market",
      subtitle: "Chilling the levitation rings—and quietly hosting illegal arcades",
      source: "Keel Engineering Dept. · Inspection Log",
      date: "NE-2088.07",
      tags: ["Tech", "Engineering"],
      body: "Stretching three hundred meters deep in the Keel sector, the liquid-cooling troughs dissipate heat from the twelve levitation rings while housing a 38%-redundant auxiliary compute pool.\n\nOn paper, it is reserved for storm emergencies. On real night shifts, mechanics hang damp socks beside the vents while tapped fiber lines quietly power Sector Civic-7's 'Star Guardian 99' leaderboard server—plus Anvil's midnight painting renders.",
    },
    enc_freight_rail: {
      title: "'Cloudgull' Airship & Smuggled Cargo",
      subtitle: "Every Tuesday it brings silicon ore—and delightfully irrational contraband",
      source: "Customs Bureau · Seizure Log",
      date: "NE-2088 Q3",
      tags: ["Geography", "Economy", "Culture"],
      body: "The Cloudgull is the sole heavy cargo airship linking the Unified Continent to Rifa. Its official manifest is impeccably dull: pure silicon ore, precision seals, and Council-grade Earl Grey.\n\nIts actual contraband room is far more charming:\n1. Vintage paper detective novels stained with coffee and glorious typos;\n2. Expired 35mm cinema film stocks with zero digital color-grading;\n3. Hand-roasted loose tea whose flavor changes every batch—rumor has it a certain gentleman in Cloudspire quietly bids top price for two tins.",
    },
    enc_rpd_chief: {
      title: "The RPD Chief & the Pixel Cactus",
      subtitle: "Sipping herbal tea in peacetime, holding the CODE CRIMSON seal in crisis",
      source: "RPD Internal HR · Addendum",
      date: "Serving since NE-2067",
      tags: ["Character", "RPD", "Trivia"],
      body: "Descended from the earliest Ascension-era crews, the RPD Chief keeps two treasures on his desk: a battered thermos and a tiny potted cactus rumored to be the last real plant brought up from the continent.\n\nHe pretends not to notice Roy's boss key, yet veterans remember he personally signed the very first RPD-AAG CODE CRIMSON directive in NE-2068. As for who wrapped his cactus in green pixel stickers overnight, he only chuckled: 'Saves me from forgetting to water it.'",
    },
    enc_code_crimson: {
      title: "RPD Alert Tiers & 90-Second Scramble",
      subtitle: "From Green-1 robot mediation to CODE CRIMSON full sky-siege",
      source: "RPD-AAG Operations Manual · Ch. 7",
      date: "CODE CRIMSON Protocol",
      tags: ["RPD", "Armament", "Protocol"],
      body: "· GREEN-1 (Peacetime): Routine patrols, vacuum-bot dispute mediation, and lost-and-found.\n· AMBER-2 (Local Lockdown): Single-district power anomaly or unauthorized android access; deploys one SP-4 Spinner flight and portable HG-3 barrier.\n· CRIMSON-3 (CODE CRIMSON): Triggered by Root-0 override, levitation overload, or Control Tower breach—\n  +00s Hangar roof opens;\n  +25s SP-4 Spinners & ARV-7 APCs form semicircular hover cordon;\n  +55s K-9 Exo-Suit squads deploy HG-3 laser fence;\n  +90s Four VT-12 VTOL gunships lock triangulation searchlights.",
    },
    enc_sewer_budget: {
      title: "'2088 Sewer Repair Budget' (Excerpt)",
      subtitle: "The legendary RPD boss-key spreadsheet approved seven years straight",
      source: "RPD Logistics · Misfiled Record",
      date: "Page 1 · Unchanged since NE-2081",
      tags: ["RPD", "Daily Life", "Trivia"],
      body: "[ITEM: RPD-LOG-2088-SW01]\n1. High-Pressure Siphon Drain Trucks x3 (420,000 Credits)\n2. Underground Anti-Rodent Laser Grids x12 (185,000 Credits)\n3. Cast-Iron Manhole Anti-Slip Recoating x200 (94,000 Credits)\n\n[APPROVAL LOG]\nFinance AI: 'Formatting impeccable. Variance 0.000%. Approved.'\nMia's Sticky Note: '...We are ten thousand meters above the clouds. Where exactly are the cast-iron manholes and rats?!'",
    },
    enc_civic7_arcade: {
      title: "Civic-7: Arcade Alley & Black-Market CRTs",
      subtitle: "Holograms are everywhere, yet purists swear by curved glass",
      source: "Urban Guide · Underground Notes",
      date: "NE-2088 Addendum",
      tags: ["Geography", "Culture"],
      body: "Tucked behind the Civic Ring shopping arcades, this narrow lane overflows with 3.5-inch floppy stalls, used mechanical keyboards, and backroom cabinets disguised as 'radio repair shops.'\n\nPurists insist zero-latency holograms lack CRT scanlines, crisp key clicks, and the thrill of hiding a screen from your boss. The bootleg ROM of 'Star Guardian 99' leaked into RPD HQ straight out of shutter #3 in this alley.",
    },
    enc_currency_ration: {
      title: "Credits & Zero-Error Vouchers",
      subtitle: "A city that gives you 0.5% cashback just for buying coffee on time",
      source: "Municipal Finance Bureau · Handbook",
      date: "NE-2088 Edition",
      tags: ["Economy", "Daily Life"],
      body: "Rifa's economy runs on Credits. Citizens who stick to their scheduled commute and purchases for thirty straight days earn bonus 'Zero-Error Vouchers.'\n\nThe downside hits every Tuesday when limited Earl Grey drops—android reflexes clear the stock in milliseconds. Out of pity, shopkeepers revived an unhackable anti-bot system: 'Hand-numbered bamboo queue tickets—only humans who can write crookedly need apply.'",
    },
    enc_surface_slang: {
      title: "Mini Glossary of Rifa Street Slang",
      subtitle: "Essential idioms for any Civic Ring coffeehouse regular",
      source: "Rifa Folklore Society · Field Notes",
      date: "NE-2088 Edition",
      tags: ["Culture", "Daily Life"],
      body: "· 'The tea's gone cold' — Polite code for 'I am completely done working today.'\n· 'Give it two taps' — Gentle percussive reboot for any stubborn machine.\n· 'Pulling a 001' — Deliberately throwing a winning run right before the finish line.\n· 'Editing the Sewer Budget' — Slacking off while looking intensely productive (origin: RPD).\n· 'Buying a Cloudgull ticket' — Longing to trade this glass clockwork city for real soil and wind.",
    },
    news_arcade_ban: {
      title: "Illegal 16-Bit Arcade Boards Seized; Owner Cites 'Compute Anxiety'",
      subtitle: "Detaining RPD officer 'stress-tests' evidence for six hours overnight",
      source: "The Rifa Morning Post · Lifestyle",
      date: "NE-2088.09.28 · Issue 4807",
      tags: ["Daily Life", "Archive", "RPD"],
      body: "RPD officers confiscated three modded 16-bit arcade boards from a Civic-7 'radio repair shop.' The owner pleaded that even rice cookers demand 0.000% precision now: 'People just need a couple rounds of shooting pixel aliens to breathe.'\n\nOddly enough, the detective logging the evidence spent six straight hours overnight 'testing functionality,' filing a one-line report: 'Boards operational. Recommend retaining for stress-relief study.'",
    },
    news_vacuum_standoff: {
      title: "Two Sweeper Bots Lock Into 14-Hour Standoff Over Charging Dock",
      subtitle: "Crowd of humans starts betting pool on which battery dies first",
      source: "The Rifa Morning Post · Metro",
      date: "NE-2088.10.03 · Issue 4812",
      tags: ["Daily Life", "Archive", "RPD"],
      body: "Municipal sweepers V-07 and V-12 froze nose-to-nose on Civic Plaza for fourteen hours this week after both calculated identical priority rights to Charging Dock #3.\n\nAn RPD officer finally broke the deadlock by giving each bot two gentle taps to reset pathfinding. Onlookers sighed in disappointment—they had just opened a second betting round.",
    },
    news_tea_scalping: {
      title: "Earl Grey Hits 300% Black-Market Markup; Humans Demand Speed Caps",
      subtitle: "Tea shops revive 'crooked handwriting' bamboo tickets to block bots",
      source: "The Rifa Morning Post · Finance",
      date: "NE-2088.10.08 · Issue 4817",
      tags: ["Economy", "Archive"],
      body: "Seasonal Earl Grey delivered by the Cloudgull is now reselling at triple retail value. Human office workers petitioned the Council: 'We are still clicking CAPTCHAs while androids already have kettles boiling at 78.5°C!'\n\nCivic tea shops responded by rolling out hand-written bamboo queue cards—anyone whose penmanship looks suspiciously font-perfect is politely turned away.",
    },
    news_pixel_cactus: {
      title: "RPD Chief's Cactus Turns Pixelated Overnight; CCTV 'Calibrating'",
      subtitle: "Whole night shift listed as suspects; zero volunteers confess",
      source: "The Rifa Morning Post · Oddities",
      date: "NE-2088.10.11 · Issue 4820",
      tags: ["RPD", "Daily Life", "Trivia"],
      body: "Staff at RPD HQ arrived this morning to find the Chief's prized real-earth cactus meticulously wrapped in green-and-white pixel stickers—looking straight out of 'Star Guardian 99.'\n\nHallway CCTV footage mysteriously blinked out for 'routine calibration' at the exact moment. The Chief waved it off, remarking the plant may stay pixelated so long as nobody pours coffee into his thermos.",
    },
    news_ghost_001: {
      title: "Enigma: Handle '001' Deliberately Throws Final Boss 47 Times Straight",
      subtitle: "Arcade analysts call it 'millisecond-perfect art of losing'",
      source: "The Rifa Evening Chronicle · Oddities",
      date: "NE-2088.10.16 · Evening",
      tags: ["Trivia", "Culture"],
      body: "Replay telemetry from the underground 'Star Guardian 99' server reveals a phantom player named '001' who clears nine stages with terrifying zero-error precision—only to sidestep into the sole slow bullet whenever the final boss hits 1% HP.\n\n'I've never seen anything like it,' marveled one analyst. 'They aren't bad at the game. They are desperately curious what losing feels like.'",
    },
    news_sec000_rumor: {
      title: "Samizdat Whisper: There Was a 'SEC-000' Before Victor",
      subtitle: "'Any machine that asks what to do when it rains gets quietly shelved.'",
      source: "Cloudcrack · Underground Mimeograph",
      date: "NE-2088.10.19 · Unlicensed Issue",
      tags: ["Council", "Trivia", "Crisis"],
      body: "[UNDERGROUND LEAFLET — DISCARD AFTER READING]\nForget the Council press releases and ask one simple question: why does the city's finest secretary start at #001 instead of #000?\n\nA retired Keel mechanic swore over drinks that in NE-2066 an unregistered silver chassis appeared deep inside cold storage. The seal bore no error code—just two words scrawled in red marker: 'EXCESSIVE CURIOSITY.'",
    },
    news_surface_letter: {
      title: "Letters: A Postcard From an Old Dockhand on the Surface",
      subtitle: "'Endless sunshine sounds neat, but getting caught in summer rain isn't so bad.'",
      source: "The Rifa Morning Post · Letters",
      date: "NE-2088.10.05 · Issue 4814",
      tags: ["Daily Life", "Archive", "Geography"],
      body: "[DELIVERED ABOARD THE CLOUDGULL]\n'To my friends up in the sky: I've fixed cranes on Pier 3 of the Unified Continent for forty years, watching your airship climb into the clouds every Tuesday. Heard even your clouds wait in line—must look mighty tidy.\n\nStill, an old man has one tip: yesterday a sudden storm soaked my lunch, so I hid under the shed sharing half a loaf with a stray cat. Messy as hell, and somehow wonderful. Come visit sometime.'",
    },
    news_aag_drill: {
      title: "Defense Brief: RPD-AAG Sets 84-Second Full Airborne Scramble Record",
      subtitle: "Four VT-12 gunships sweep Control Tower in simulated storm drill",
      source: "The Rifa Morning Post · Defense",
      date: "NE-2088.09.15 · Issue 4794",
      tags: ["RPD", "Armament", "Archive"],
      body: "During this year's emergency containment drill, the RPD Airborne Armored Garrison (RPD-AAG) scrambled its SP-4 Spinners, ARV-7 command APCs, and four VT-12 'Peregrine' gunships into full tower-siege formation in just 84 seconds—beating the CODE CRIMSON benchmark by six seconds.\n\n'We hope they never fire a live alert,' the Chief noted proudly. 'Still, if the siren blows, the city will see them in under ninety.'",
    },
    enc_surface_cyberware: {
      title: "Rumor File: The Surface Cyberware Wave",
      subtitle: "While Rifa teaches androids to feel, humans below are wiring themselves with steel",
      source: "Customs Bureau · External Trend Memo",
      date: "NE-2088.10 Memo",
      tags: ["Geography", "Tech", "Rumor"],
      body: "Unlike Rifa's strict divide between organic humans and standalone androids, scattered dispatches from Unified Continent ports warn of a surging **cybernetic augmentation trend**—and an unregulated underground market of **illegal cyberware clinics**.\n\nMost street rigs splice salvaged industrial arms, surplus optic eyes, and uncalibrated neural reflex overclockers straight into flesh. Customs logs already flag an odd leak: retired android actuators slated for scrapping are quietly auctioned downward to surface buyers.\n\n* Internal Note: If illegal augments ever cross the cloudline, RPD's current H.E.R.U. waveform models—tuned strictly for pure androids—may become dangerously obsolete.",
    },
    news_cyberware_smuggling: {
      title: "Samizdat Extra: 'Half-Mechs' Rise on Pier 3 as Black Clinics Hunt Scrap",
      subtitle: "'First an arm, then an eye—soon even your heartbeat runs overclocked.'",
      source: "Cloudcrack · Underground Insert",
      date: "NE-2088.10.18 · Insert",
      tags: ["Geography", "Rumor", "Crisis"],
      body: "[UNDERGROUND LEAFLET — KEEP OUT OF CUSTOMS]\nWord on the decks is those scrapped actuators shipped down aboard the Cloudgull never touched a smelter. Behind Pier 3 on the Unified Continent, unlicensed clinics are bolting them straight onto living flesh.\n\nDockside bars call them 'Half-Mechs'—humans unbound by Absolute Rationality, yet packing pirated reflex chips sharp enough to blur a punch. Nobody knows if they look up at the sky waiting for Tuesday's airship... or plotting a crack at our clockwork dome.",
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
    "gal-debate-paradox": { title: "Act II · Breaking the Logic Paradox" },
    "gal-rps-nan": { title: "Act III · Output: NaN" },
    "gal-civic7-arcade": { title: "Civic-7 · Underground Arcade Alley" },
    "gal-surface-pier3": { title: "Unified Continent · Pier 03 & Cloudgull" },
    "gal-sec000-vault": { title: "Redacted Vault · SEC-000 Cryo Storage" },
    "gal-code-crimson": { title: "RPD-AAG · CODE CRIMSON Tactical Chart" },
    "gal-mia-lab": { title: "RPD Tech Lab · Mia & H.E.R.U." },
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
