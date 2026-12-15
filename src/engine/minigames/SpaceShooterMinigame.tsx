import { useEffect, useRef, useState } from "react";
import { t } from "../i18n";
import { minigameRegistry, type MinigameComponentProps } from "../minigame";

// Pixel-art sprite matrices (each char maps to a palette color; '.' is transparent)
const PLAYER_SPRITE = [
  "....1....",
  "....1....",
  "...121...",
  "...121...",
  "..12221..",
  ".1123211.",
  "111232111",
  "1.11111.1",
  "..4...4..",
];

const ENEMY_SCOUT_SPRITE = [
  "1...1...1",
  ".1.121.1.",
  ".1122211.",
  "112232211",
  ".1111111.",
  "..1...1..",
  ".1.....1.",
];

const ENEMY_HEAVY_SPRITE = [
  "..11111..",
  ".1222221.",
  "112333211",
  "122313221",
  "112222211",
  ".1.111.1.",
  "1...1...1",
];

const BOSS_SPRITE = [
  "....1111111....",
  "..11222222211..",
  ".1223333333221.",
  "112344444443211",
  "122345555543221",
  "112333444333211",
  ".1122222222211.",
  "..1.11.1.11.1..",
  ".....1...1.....",
];

function drawPixelMatrix(
  ctx: CanvasRenderingContext2D,
  matrix: string[],
  cx: number,
  cy: number,
  px: number,
  palette: Record<string, string>,
) {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;
  const ox = Math.round(cx - (cols * px) / 2);
  const oy = Math.round(cy - (rows * px) / 2);
  for (let r = 0; r < rows; r++) {
    const row = matrix[r];
    for (let c = 0; c < cols; c++) {
      const ch = row[c];
      if (ch === ".") continue;
      const color = palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(ox + c * px, oy + r * px, px, px);
    }
  }
}

type EnemyKind = "v_scout" | "sine_wing" | "patrol_heavy";

interface Enemy {
  x: number;
  y: number;
  baseX: number;
  spawnTime: number;
  speed: number;
  r: number;
  hp: number;
  maxHp: number;
  kind: EnemyKind;
  phase: number;
  fireTimer: number;
}

interface EnemyBullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
}

interface BossState {
  active: boolean;
  x: number;
  y: number;
  targetY: number;
  hp: number;
  maxHp: number;
  fireTimer: number;
  patternStep: number;
  hitFlash: number;
}

export function SpaceShooterMinigame({
  definition,
  config,
  variables,
  onProgress,
  onFinish,
  locale = "zh-CN",
}: MinigameComponentProps) {
  const targetScore = Math.max(10, Number(config.targetScore ?? 100) || 100);
  const duration = Math.max(5, Number(config.duration ?? 30) || 30);
  const theme = config.theme === "cyber" ? "cyber" : "retro";
  const buffVar =
    typeof config.buffVariable === "string" ? config.buffVariable : "";
  const buffed = Boolean(
    buffVar && (variables?.[buffVar] === true || variables?.[buffVar] === "S"),
  );
  const initialLives =
    Math.max(1, Number(config.lives ?? 3) || 3) + (buffed ? 2 : 0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onProgressRef = useRef(onProgress);
  const onFinishRef = useRef(onFinish);
  onProgressRef.current = onProgress;
  onFinishRef.current = onFinish;

  const [hud, setHud] = useState({
    score: 0,
    lives: initialLives,
    timeLeft: duration,
    combo: 0,
  });
  const [result, setResult] = useState<{
    outcome: "win" | "lose";
    score: number;
    rank: "S" | "A" | "B";
    bossDefeated: boolean;
  } | null>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 420;
    const H = 520;
    let playerX = W / 2;
    let playerY = H - 56;
    let score = 0;
    let lives = initialLives;
    let elapsed = 0;
    let fireCooldown = 0;
    let invulnTimer = 0;
    let shakeTimer = 0;
    let combo = 0;
    let comboTimer = 0;
    let bossDefeated = false;

    const keys = new Set<string>();
    const bullets: { x: number; y: number; vx?: number }[] = [];
    const enemyBullets: EnemyBullet[] = [];
    const enemies: Enemy[] = [];
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
    }[] = [];
    const popups: { x: number; y: number; life: number; text: string; color?: string }[] = [];
    const stars = Array.from({ length: 48 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      s: 0.8 + Math.random() * 1.8,
      v: 35 + Math.random() * 65,
    }));

    // Wave schedule tailored to duration (default 25s: 0-15s fixed formations, 15s-25s Boss)
    const bossStartTime = Math.max(4, duration * 0.58);
    const waveTriggers = {
      w1a: false, // 0.3s: V-formation
      w1b: false, // 3.0s: Inverted V-formation
      w2a: false, // 5.8s: Twin sine columns
      w2b: false, // 8.8s: Twin sine columns (reverse phase)
      w3: false, // 11.6s: Heavy patrol line
      bossWarn: false,
      bossSpawn: false,
    };

    const boss: BossState = {
      active: false,
      x: W / 2,
      y: -60,
      targetY: 88,
      hp: theme === "cyber" ? 26 : 22,
      maxHp: theme === "cyber" ? 26 : 22,
      fireTimer: 1.0,
      patternStep: 0,
      hitFlash: 0,
    };

    // Subtle Web Audio oscillator synth beeps (lazy-initialized on gesture)
    let sfxCtx: AudioContext | null = null;
    const playTone = (freq: number, dur: number, vol = 0.03) => {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        if (!sfxCtx) sfxCtx = new AudioCtx();
        if (sfxCtx.state !== "running") return;
        const osc = sfxCtx.createOscillator();
        const gain = sfxCtx.createGain();
        osc.type = theme === "cyber" ? "sawtooth" : "square";
        osc.frequency.setValueAtTime(freq, sfxCtx.currentTime);
        gain.gain.setValueAtTime(vol, sfxCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, sfxCtx.currentTime + dur);
        osc.connect(gain);
        gain.connect(sfxCtx.destination);
        osc.start();
        osc.stop(sfxCtx.currentTime + dur);
      } catch {}
    };

    const resumeAudio = () => {
      try {
        if (sfxCtx && sfxCtx.state === "suspended") {
          void sfxCtx.resume().catch(() => {});
        }
      } catch {}
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(e.key)
      ) {
        e.preventDefault();
      }
      resumeAudio();
      keys.add(e.key.toLowerCase());
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase());
    };
    const onPointerMove = (e: PointerEvent) => {
      resumeAudio();
      if (e.buttons === 0 && e.pointerType === "mouse") return;
      const rect = canvas.getBoundingClientRect();
      playerX = Math.max(
        20,
        Math.min(W - 20, ((e.clientX - rect.left) / rect.width) * W),
      );
      playerY = Math.max(
        40,
        Math.min(H - 20, ((e.clientY - rect.top) / rect.height) * H),
      );
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerdown", onPointerMove);

    let last = performance.now();
    let rafId = 0;
    let hudTick = 0;

    const spawnBurst = (x: number, y: number, color: string, count = 10) => {
      for (let k = 0; k < count; k++) {
        const ang = (Math.PI * 2 * k) / count + Math.random() * 0.4;
        const spd = 65 + Math.random() * 105;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0.38,
          color,
        });
      }
    };

    const spawnVFormation = (invert = false) => {
      const offsets = [-2, -1, 0, 1, 2];
      for (const idx of offsets) {
        const x = W / 2 + idx * 54;
        const yOffset = invert ? (2 - Math.abs(idx)) * 28 : Math.abs(idx) * 28;
        enemies.push({
          x,
          baseX: x,
          y: -24 - yOffset,
          spawnTime: elapsed,
          speed: 108,
          r: 14,
          hp: 1,
          maxHp: 1,
          kind: "v_scout",
          phase: idx * 0.5,
          fireTimer: 1.1 + Math.abs(idx) * 0.35,
        });
      }
    };

    const spawnSineColumns = (phaseShift = 0) => {
      for (let i = 0; i < 4; i++) {
        for (const side of [-1, 1]) {
          const bx = W / 2 + side * 98;
          enemies.push({
            x: bx,
            baseX: bx,
            y: -28 - i * 44,
            spawnTime: elapsed,
            speed: 96,
            r: 14,
            hp: 1,
            maxHp: 1,
            kind: "sine_wing",
            phase: phaseShift + i * 0.65 + (side < 0 ? 0 : Math.PI),
            fireTimer: 1.4 + i * 0.4,
          });
        }
      }
    };

    const spawnPatrolLine = () => {
      for (let i = 0; i < 5; i++) {
        const bx = 66 + i * 72;
        enemies.push({
          x: bx,
          baseX: bx,
          y: -24 - (i % 2) * 22,
          spawnTime: elapsed,
          speed: 62,
          r: 16,
          hp: 2,
          maxHp: 2,
          kind: "patrol_heavy",
          phase: i * 0.4,
          fireTimer: 1.0 + i * 0.25,
        });
      }
    };

    const finish = (outcome: "win" | "lose") => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      cancelAnimationFrame(rafId);
      const rank: "S" | "A" | "B" =
        outcome === "win" && (score >= targetScore || bossDefeated)
          ? "S"
          : score >= Math.round(targetScore * 0.6)
            ? "A"
            : "B";
      setHud({ score, lives: Math.max(0, lives), timeLeft: 0, combo });
      onProgressRef.current?.({ score });
      setResult({ outcome, score, rank, bossDefeated });
    };

    const damagePlayer = () => {
      if (invulnTimer > 0) return;
      lives -= 1;
      combo = 0;
      comboTimer = 0;
      invulnTimer = 1.1;
      shakeTimer = 0.28;
      playTone(135, 0.16, 0.045);
      spawnBurst(playerX, playerY, "#fb7185", 12);
    };

    const step = (now: number) => {
      if (finishedRef.current) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - dt);
      if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
      if (boss.hitFlash > 0) boss.hitFlash = Math.max(0, boss.hitFlash - dt);
      if (comboTimer > 0) {
        comboTimer -= dt;
        if (comboTimer <= 0) combo = 0;
      }

      const speed = 275;
      if (keys.has("arrowleft") || keys.has("a")) playerX -= speed * dt;
      if (keys.has("arrowright") || keys.has("d")) playerX += speed * dt;
      if (keys.has("arrowup") || keys.has("w")) playerY -= speed * dt;
      if (keys.has("arrowdown") || keys.has("s")) playerY += speed * dt;
      playerX = Math.max(20, Math.min(W - 20, playerX));
      playerY = Math.max(40, Math.min(H - 20, playerY));

      fireCooldown -= dt;
      if (fireCooldown <= 0) {
        if (buffed) {
          bullets.push({ x: playerX - 9, y: playerY - 16, vx: -18 });
          bullets.push({ x: playerX + 9, y: playerY - 16, vx: 18 });
        } else {
          bullets.push({ x: playerX, y: playerY - 18, vx: 0 });
        }
        fireCooldown = 0.15;
      }

      // Deterministic fixed-route wave triggers
      if (!waveTriggers.w1a && elapsed >= 0.3) {
        waveTriggers.w1a = true;
        spawnVFormation(false);
      }
      if (!waveTriggers.w1b && elapsed >= 3.0) {
        waveTriggers.w1b = true;
        spawnVFormation(true);
      }
      if (!waveTriggers.w2a && elapsed >= 5.8) {
        waveTriggers.w2a = true;
        spawnSineColumns(0);
      }
      if (!waveTriggers.w2b && elapsed >= 8.8) {
        waveTriggers.w2b = true;
        spawnSineColumns(Math.PI);
      }
      if (!waveTriggers.w3 && elapsed >= 11.6) {
        waveTriggers.w3 = true;
        spawnPatrolLine();
      }
      if (!waveTriggers.bossWarn && elapsed >= bossStartTime - 1.4) {
        waveTriggers.bossWarn = true;
        playTone(440, 0.2, 0.035);
      }
      if (!waveTriggers.bossSpawn && elapsed >= bossStartTime) {
        waveTriggers.bossSpawn = true;
        boss.active = true;
      }

      for (const st of stars) {
        st.y += st.v * dt;
        if (st.y > H) {
          st.y = -2;
          st.x = Math.random() * W;
        }
      }

      for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= 450 * dt;
        bullets[i].x += (bullets[i].vx ?? 0) * dt;
        if (bullets[i].y < -12) bullets.splice(i, 1);
      }

      // Update enemy bullets (fixed-route & ICE danmaku)
      for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const eb = enemyBullets[i];
        eb.x += eb.vx * dt;
        eb.y += eb.vy * dt;
        const dx = eb.x - playerX;
        const dy = eb.y - playerY;
        if (dx * dx + dy * dy < 14 * 14) {
          enemyBullets.splice(i, 1);
          damagePlayer();
          continue;
        }
        if (eb.y > H + 16 || eb.y < -16 || eb.x < -16 || eb.x > W + 16) {
          enemyBullets.splice(i, 1);
        }
      }

      // Update enemies along deterministic fixed routes
      for (let i = enemies.length - 1; i >= 0; i--) {
        const en = enemies[i];
        const age = elapsed - en.spawnTime;
        if (en.kind === "sine_wing") {
          en.y += en.speed * dt;
          en.x = en.baseX + Math.sin(age * 3.1 + en.phase) * 44;
        } else if (en.kind === "patrol_heavy") {
          en.y += en.speed * dt;
          en.x = en.baseX + Math.sin(age * 2.0) * 38;
        } else {
          en.y += en.speed * dt;
        }

        // Enemy fire (cyber fires aimed/twin bolts; retro fires occasional straight slow bolts)
        en.fireTimer -= dt;
        if (en.fireTimer <= 0 && en.y > 24 && en.y < H * 0.55) {
          if (theme === "cyber") {
            const ang = Math.atan2(playerY - en.y, playerX - en.x);
            enemyBullets.push({
              x: en.x,
              y: en.y + 8,
              vx: Math.cos(ang) * 145,
              vy: Math.sin(ang) * 145,
              color: "#ff4d9d",
            });
            en.fireTimer = en.kind === "patrol_heavy" ? 1.55 : 2.1;
          } else {
            enemyBullets.push({
              x: en.x,
              y: en.y + 10,
              vx: 0,
              vy: 155,
              color: "#fb923c",
            });
            en.fireTimer = 2.4;
          }
        }

        let destroyed = false;
        for (let b = bullets.length - 1; b >= 0; b--) {
          const dx = bullets[b].x - en.x;
          const dy = bullets[b].y - en.y;
          if (dx * dx + dy * dy < (en.r + 7) * (en.r + 7)) {
            bullets.splice(b, 1);
            en.hp -= 1;
            if (en.hp <= 0) {
              enemies.splice(i, 1);
              combo += 1;
              comboTimer = 1.8;
              const mult = combo >= 8 ? 2 : combo >= 4 ? 1.5 : 1;
              const basePts = en.kind === "patrol_heavy" ? 15 : 10;
              const pts = Math.round(basePts * mult);
              score += pts;
              destroyed = true;
              playTone(theme === "cyber" ? 700 : 540, 0.05, 0.025);
              spawnBurst(
                en.x,
                en.y,
                theme === "cyber" ? "#ff4d9d" : "#f3c86e",
                9,
              );
              popups.push({
                x: en.x,
                y: en.y - 6,
                life: 0.55,
                text: mult > 1 ? `+${pts} x${mult}` : `+${pts}`,
                color: mult > 1 ? "#38bdf8" : "#fef08a",
              });
              break;
            } else {
              playTone(320, 0.03, 0.02);
            }
          }
        }
        if (destroyed) continue;

        const pdx = playerX - en.x;
        const pdy = playerY - en.y;
        if (pdx * pdx + pdy * pdy < (en.r + 12) * (en.r + 12)) {
          enemies.splice(i, 1);
          damagePlayer();
          continue;
        }
        if (en.y > H + 26) enemies.splice(i, 1);
      }

      // Boss logic
      if (boss.active) {
        if (boss.y < boss.targetY) {
          boss.y = Math.min(boss.targetY, boss.y + 95 * dt);
        } else {
          boss.x = W / 2 + Math.sin((elapsed - bossStartTime) * 1.45) * 120;
        }

        boss.fireTimer -= dt;
        if (boss.fireTimer <= 0 && boss.y >= boss.targetY - 2) {
          boss.patternStep += 1;
          if (theme === "cyber") {
            // Radial ICE danmaku ring + aimed lance
            const count = 8;
            const offset = (boss.patternStep % 2) * (Math.PI / count);
            for (let k = 0; k < count; k++) {
              const a = (Math.PI * 2 * k) / count + offset;
              enemyBullets.push({
                x: boss.x,
                y: boss.y + 12,
                vx: Math.cos(a) * 125,
                vy: Math.sin(a) * 125,
                color: k % 2 === 0 ? "#2ef2ff" : "#ff4d9d",
              });
            }
            boss.fireTimer = 1.25;
          } else {
            // Retro Boss 3-way fan spread
            for (const angDeg of [-26, 0, 26]) {
              const rad = ((90 + angDeg) * Math.PI) / 180;
              enemyBullets.push({
                x: boss.x,
                y: boss.y + 20,
                vx: Math.cos(rad) * 150,
                vy: Math.sin(rad) * 150,
                color: "#fb7185",
              });
            }
            boss.fireTimer = 1.1;
          }
        }

        // Player bullets hitting Boss
        for (let b = bullets.length - 1; b >= 0; b--) {
          const dx = bullets[b].x - boss.x;
          const dy = bullets[b].y - boss.y;
          if (Math.abs(dx) < 34 && Math.abs(dy) < 22) {
            bullets.splice(b, 1);
            boss.hp -= 1;
            boss.hitFlash = 0.08;
            score += 5;
            playTone(460, 0.03, 0.02);
            if (boss.hp <= 0) {
              boss.active = false;
              bossDefeated = true;
              const bonus = theme === "cyber" ? 150 : 120;
              score += bonus;
              shakeTimer = 0.35;
              playTone(880, 0.22, 0.045);
              spawnBurst(boss.x, boss.y, "#fde047", 24);
              popups.push({
                x: boss.x,
                y: boss.y,
                life: 0.9,
                text: `BOSS DOWN +${bonus}`,
                color: "#4ade80",
              });
              finish("win");
              return;
            }
          }
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      for (let i = popups.length - 1; i >= 0; i--) {
        const pop = popups[i];
        pop.y -= 28 * dt;
        pop.life -= dt;
        if (pop.life <= 0) popups.splice(i, 1);
      }

      // Draw
      ctx.save();
      if (shakeTimer > 0) {
        const mag = 4 * (shakeTimer / 0.35);
        ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
      }

      ctx.fillStyle = theme === "cyber" ? "#030a14" : "#0b101b";
      ctx.fillRect(0, 0, W, H);

      if (theme === "cyber") {
        ctx.strokeStyle = "rgba(46, 242, 255, 0.14)";
        ctx.lineWidth = 1;
        const offset = (elapsed * 48) % 32;
        for (let gx = 0; gx < W; gx += 32) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, H);
          ctx.stroke();
        }
        for (let gy = offset; gy < H; gy += 32) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(W, gy);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = "rgba(226, 232, 240, 0.6)";
        for (const st of stars) {
          ctx.fillRect(st.x, st.y, st.s, st.s);
        }
      }

      // Pixel-art Player Ship
      const blinkHide = invulnTimer > 0 && Math.floor(invulnTimer * 14) % 2 === 0;
      if (!blinkHide) {
        const flameColor = Math.floor(elapsed * 20) % 2 === 0 ? "#fb923c" : "#fef08a";
        drawPixelMatrix(
          ctx,
          PLAYER_SPRITE,
          playerX,
          playerY,
          3.2,
          theme === "cyber"
            ? { "1": "#2ef2ff", "2": "#e0f2fe", "3": "#38bdf8", "4": flameColor }
            : { "1": "#f3c86e", "2": "#fef3c7", "3": "#38bdf8", "4": flameColor },
        );
      }

      // Player Bullets
      ctx.fillStyle = theme === "cyber" ? "#2ef2ff" : "#7ee2a8";
      for (const b of bullets) {
        ctx.fillRect(b.x - 2, b.y - 8, 4, 11);
      }

      // Enemy Bullets (pixel energy orbs)
      for (const eb of enemyBullets) {
        ctx.fillStyle = eb.color;
        ctx.fillRect(eb.x - 3, eb.y - 3, 6, 6);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(eb.x - 1, eb.y - 1, 2, 2);
      }

      // Pixel-art Enemies
      for (const en of enemies) {
        if (en.kind === "patrol_heavy") {
          drawPixelMatrix(
            ctx,
            ENEMY_HEAVY_SPRITE,
            en.x,
            en.y,
            3.4,
            theme === "cyber"
              ? { "1": "#f43f5e", "2": "#fb7185", "3": "#fde047" }
              : { "1": "#ef4444", "2": "#fca5a5", "3": "#fef08a" },
          );
        } else {
          drawPixelMatrix(
            ctx,
            ENEMY_SCOUT_SPRITE,
            en.x,
            en.y,
            3.1,
            theme === "cyber"
              ? { "1": "#ec4899", "2": "#f9a8d4", "3": "#2ef2ff" }
              : { "1": "#fb7185", "2": "#fecdd3", "3": "#38bdf8" },
          );
        }
      }

      // Boss Ship + Top HP Bar
      if (boss.active) {
        const flash = boss.hitFlash > 0;
        drawPixelMatrix(
          ctx,
          BOSS_SPRITE,
          boss.x,
          boss.y,
          4.2,
          flash
            ? { "1": "#ffffff", "2": "#ffffff", "3": "#ffffff", "4": "#ffffff", "5": "#ffffff" }
            : theme === "cyber"
              ? { "1": "#a855f7", "2": "#ec4899", "3": "#2ef2ff", "4": "#f43f5e", "5": "#fef08a" }
              : { "1": "#dc2626", "2": "#f97316", "3": "#facc15", "4": "#38bdf8", "5": "#ffffff" },
        );

        // Boss HP bar
        const bw = 220;
        const bx = (W - bw) / 2;
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(bx - 2, 26, bw + 4, 10);
        ctx.fillStyle = theme === "cyber" ? "#ec4899" : "#ef4444";
        ctx.fillRect(bx, 28, Math.max(0, (bw * boss.hp) / boss.maxHp), 6);
        ctx.font = "bold 10px monospace";
        ctx.fillStyle = "#f8fafc";
        ctx.textAlign = "center";
        ctx.fillText(theme === "cyber" ? "ICE CORE" : "FLAGSHIP BOSS", W / 2, 22);
      } else if (waveTriggers.bossWarn && Math.floor(elapsed * 8) % 2 === 0) {
        ctx.font = "bold 13px monospace";
        ctx.fillStyle = "#fb7185";
        ctx.textAlign = "center";
        ctx.fillText("WARNING // BOSS APPROACHING", W / 2, 42);
      }

      // Particles
      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, pt.life / 0.38);
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - 2, pt.y - 2, 4, 4);
      }
      ctx.globalAlpha = 1;

      // Floating score popups
      ctx.font = "bold 12px monospace";
      ctx.textAlign = "center";
      for (const pop of popups) {
        ctx.globalAlpha = Math.max(0, pop.life * 1.8);
        ctx.fillStyle = pop.color ?? "#fef08a";
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      // Retro Arcade Top Strip (Leaderboard easter egg + Combo)
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
      ctx.fillText(
        theme === "retro" ? "HI-SCORE #1 SEC-001" : "ICE LAYER // OVERRIDE",
        10,
        14,
      );
      if (combo >= 2) {
        ctx.textAlign = "right";
        ctx.fillStyle = "#38bdf8";
        ctx.fillText(`COMBO x${combo}`, W - 10, 14);
      }

      // CRT Scanlines & subtle edge vignette overlay
      ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
      for (let sy = 0; sy < H; sy += 4) {
        ctx.fillRect(0, sy, W, 1);
      }
      ctx.strokeStyle = "rgba(0, 0, 0, 0.45)";
      ctx.lineWidth = 8;
      ctx.strokeRect(0, 0, W, H);

      ctx.restore();

      const timeLeft = Math.max(0, Math.ceil(duration - elapsed));
      hudTick += dt;
      if (hudTick >= 0.15) {
        hudTick = 0;
        setHud({ score, lives, timeLeft, combo });
        onProgressRef.current?.({ score });
      }

      if (lives <= 0) {
        finish("lose");
        return;
      }
      if (elapsed >= duration) {
        finish(score >= targetScore || bossDefeated ? "win" : "lose");
        return;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerMove);
      try {
        void sfxCtx?.close().catch(() => {});
      } catch {}
    };
  }, [targetScore, duration, initialLives, theme, buffed]);

  return (
    <div className="minigame-shooter">
      <div className="minigame-shooter-hud">
        <span>
          {definition.title} ·{" "}
          {t(locale, "shooter.target", { score: targetScore })}
        </span>
        {buffed && (
          <span className="minigame-buff-pill">
            {t(locale, "shooter.aceBuff")}
          </span>
        )}
        <span>{t(locale, "shooter.score", { score: hud.score })}</span>
        <span>{t(locale, "shooter.lives", { lives: hud.lives })}</span>
        <span>{t(locale, "shooter.timeLeft", { sec: hud.timeLeft })}</span>
      </div>
      <div className="minigame-shooter-stage">
        <canvas
          ref={canvasRef}
          width={420}
          height={520}
          className="minigame-shooter-canvas"
        />
        {result && (
          <div className="minigame-shooter-result" role="status">
            <strong>
              {result.outcome === "win"
                ? t(locale, "shooter.win")
                : t(locale, "shooter.end")}
            </strong>
            <div className="minigame-result-rank">
              RANK {result.rank}
              {result.bossDefeated ? " · BOSS CLEAR" : ""}
            </div>
            <p>{t(locale, "shooter.finalScore", { score: result.score })}</p>
            {theme === "retro" && (
              <p className="minigame-shooter-hint" style={{ margin: "2px 0" }}>
                #1 SEC-001 (99990) · #2 ROY ({result.score})
              </p>
            )}
            {result.rank === "S" && theme === "retro" && (
              <p className="minigame-buff-unlocked">
                {t(locale, "shooter.aceUnlocked")}
              </p>
            )}
            <button
              type="button"
              className="rps-finish-btn"
              onClick={() =>
                onFinishRef.current({
                  outcome: result.outcome,
                  score: result.score,
                  variables: { game_rank: result.rank },
                })
              }
            >
              {t(locale, "shooter.finish")}
            </button>
          </div>
        )}
      </div>
      <p className="minigame-shooter-hint">{t(locale, "shooter.hint")}</p>
    </div>
  );
}

minigameRegistry.set("space-shooter", SpaceShooterMinigame);
