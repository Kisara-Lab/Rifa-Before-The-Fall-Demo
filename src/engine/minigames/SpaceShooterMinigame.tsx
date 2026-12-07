import { useEffect, useRef, useState } from "react";
import { t } from "../i18n";
import { minigameRegistry, type MinigameComponentProps } from "../minigame";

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
  });
  const [result, setResult] = useState<{
    outcome: "win" | "lose";
    score: number;
    rank: "S" | "A" | "B";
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
    let spawnCooldown = 0;
    let invulnTimer = 0;
    const keys = new Set<string>();
    const bullets: { x: number; y: number }[] = [];
    const enemies: { x: number; y: number; speed: number; r: number }[] = [];
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
    }[] = [];
    const popups: { x: number; y: number; life: number; text: string }[] = [];
    const stars = Array.from({ length: 42 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      s: 0.8 + Math.random() * 1.8,
      v: 35 + Math.random() * 65,
    }));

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

    const finish = (outcome: "win" | "lose") => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      cancelAnimationFrame(rafId);
      const rank: "S" | "A" | "B" =
        outcome === "win" && score >= targetScore
          ? "S"
          : score >= Math.round(targetScore * 0.6)
            ? "A"
            : "B";
      setHud({ score, lives: Math.max(0, lives), timeLeft: 0 });
      onProgressRef.current?.({ score });
      setResult({ outcome, score, rank });
    };

    const step = (now: number) => {
      if (finishedRef.current) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - dt);

      const speed = 270;
      if (keys.has("arrowleft") || keys.has("a")) playerX -= speed * dt;
      if (keys.has("arrowright") || keys.has("d")) playerX += speed * dt;
      if (keys.has("arrowup") || keys.has("w")) playerY -= speed * dt;
      if (keys.has("arrowdown") || keys.has("s")) playerY += speed * dt;
      playerX = Math.max(20, Math.min(W - 20, playerX));
      playerY = Math.max(40, Math.min(H - 20, playerY));

      fireCooldown -= dt;
      if (fireCooldown <= 0) {
        if (buffed) {
          bullets.push({ x: playerX - 8, y: playerY - 16 });
          bullets.push({ x: playerX + 8, y: playerY - 16 });
        } else {
          bullets.push({ x: playerX, y: playerY - 18 });
        }
        fireCooldown = 0.16;
      }

      spawnCooldown -= dt;
      if (spawnCooldown <= 0) {
        enemies.push({
          x: 24 + Math.random() * (W - 48),
          y: -20,
          speed: 95 + Math.random() * 90,
          r: 14,
        });
        spawnCooldown = 0.52;
      }

      for (const st of stars) {
        st.y += st.v * dt;
        if (st.y > H) {
          st.y = -2;
          st.x = Math.random() * W;
        }
      }

      for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= 430 * dt;
        if (bullets[i].y < -10) bullets.splice(i, 1);
      }

      for (let i = enemies.length - 1; i >= 0; i--) {
        const en = enemies[i];
        en.y += en.speed * dt;
        let hit = false;
        for (let b = bullets.length - 1; b >= 0; b--) {
          const dx = bullets[b].x - en.x;
          const dy = bullets[b].y - en.y;
          if (dx * dx + dy * dy < (en.r + 7) * (en.r + 7)) {
            bullets.splice(b, 1);
            enemies.splice(i, 1);
            score += 10;
            hit = true;
            playTone(theme === "cyber" ? 680 : 520, 0.05, 0.025);
            for (let k = 0; k < 8; k++) {
              const ang = (Math.PI * 2 * k) / 8 + Math.random() * 0.4;
              const spd = 60 + Math.random() * 90;
              particles.push({
                x: en.x,
                y: en.y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                life: 0.36,
                color: theme === "cyber" ? "#ff4d9d" : "#f3c86e",
              });
            }
            popups.push({ x: en.x, y: en.y - 6, life: 0.5, text: "+10" });
            break;
          }
        }
        if (hit) continue;

        const pdx = playerX - en.x;
        const pdy = playerY - en.y;
        if (
          invulnTimer <= 0 &&
          pdx * pdx + pdy * pdy < (en.r + 13) * (en.r + 13)
        ) {
          enemies.splice(i, 1);
          lives -= 1;
          invulnTimer = 1.0;
          playTone(140, 0.14, 0.04);
          for (let k = 0; k < 10; k++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 70 + Math.random() * 110;
            particles.push({
              x: playerX,
              y: playerY,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              life: 0.42,
              color: "#fb7185",
            });
          }
          continue;
        }
        if (en.y > H + 20) enemies.splice(i, 1);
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
        ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
        for (const st of stars) {
          ctx.fillRect(st.x, st.y, st.s, st.s);
        }
      }

      // Player ship (blinks when invulnerable after hit)
      const blinkHide = invulnTimer > 0 && Math.floor(invulnTimer * 14) % 2 === 0;
      if (!blinkHide) {
        ctx.beginPath();
        ctx.moveTo(playerX, playerY - 16);
        ctx.lineTo(playerX - 13, playerY + 14);
        ctx.lineTo(playerX + 13, playerY + 14);
        ctx.closePath();
        if (theme === "cyber") {
          ctx.strokeStyle = "#2ef2ff";
          ctx.lineWidth = 2;
          ctx.fillStyle = "rgba(46, 242, 255, 0.22)";
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = "#f3c86e";
          ctx.fill();
        }
      }

      // Bullets
      ctx.fillStyle = theme === "cyber" ? "#2ef2ff" : "#7ee2a8";
      for (const b of bullets) {
        ctx.fillRect(b.x - 2, b.y - 8, 4, 12);
      }

      // Enemies
      for (const en of enemies) {
        if (theme === "cyber") {
          ctx.strokeStyle = "#ff4d9d";
          ctx.lineWidth = 2;
          ctx.fillStyle = "rgba(255, 77, 157, 0.2)";
          ctx.beginPath();
          ctx.moveTo(en.x, en.y - en.r);
          ctx.lineTo(en.x + en.r, en.y);
          ctx.lineTo(en.x, en.y + en.r);
          ctx.lineTo(en.x - en.r, en.y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = "#ff7b7b";
          ctx.beginPath();
          ctx.arc(en.x, en.y, en.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Particles
      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, pt.life / 0.42);
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - 2, pt.y - 2, 4, 4);
      }
      ctx.globalAlpha = 1;

      // Floating +10 score popups
      ctx.font = "bold 12px monospace";
      ctx.textAlign = "center";
      for (const pop of popups) {
        ctx.globalAlpha = Math.max(0, pop.life * 2);
        ctx.fillStyle = "#fef08a";
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      const timeLeft = Math.max(0, Math.ceil(duration - elapsed));
      hudTick += dt;
      if (hudTick >= 0.15) {
        hudTick = 0;
        setHud({ score, lives, timeLeft });
        onProgressRef.current?.({ score });
      }

      if (lives <= 0) {
        finish("lose");
        return;
      }
      if (score >= targetScore || elapsed >= duration) {
        finish("win");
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
            <div className="minigame-result-rank">RANK {result.rank}</div>
            <p>{t(locale, "shooter.finalScore", { score: result.score })}</p>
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
