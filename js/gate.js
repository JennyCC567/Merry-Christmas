// 开场分流：第一幕拆圣诞礼物，第二幕输入代号 + 邀请码。
// 命中后把租户交还给 loader.js 注入文案并启动雪夜场景。

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

// 与 js/modules/audio/soundtrack.mjs 同款的 FM 铃铛音色，只用于开场反馈
let audioCtx = null;
function bell(freq, delay = 0, gain = 0.05) {
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return;
    audioCtx ??= new Ctor();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const ctx = audioCtx;
    const t = ctx.currentTime + delay;
    const carrier = ctx.createOscillator();
    const modulator = ctx.createOscillator();
    const modGain = ctx.createGain();
    carrier.frequency.value = freq;
    modulator.frequency.value = freq * 3.01;
    modGain.gain.setValueAtTime(freq * 0.18, t);
    modGain.gain.exponentialRampToValueAtTime(1, t + 0.4);
    modulator.connect(modGain);
    modGain.connect(carrier.frequency);
    const env = ctx.createGain();
    env.gain.setValueAtTime(gain, t);
    env.gain.exponentialRampToValueAtTime(0.0004, t + 1.25);
    carrier.connect(env);
    env.connect(ctx.destination);
    carrier.start(t);
    modulator.start(t);
    carrier.stop(t + 1.35);
    modulator.stop(t + 1.35);
  } catch {
    /* 音频不可用时静默降级 */
  }
}

function chime() {
  bell(880, 0, 0.046);
  bell(1318.5, 0.14, 0.028);
}

function arpeggio() {
  bell(440, 0, 0.1);
  bell(659.3, 0.15, 0.08);
  bell(880, 0.32, 0.072);
}

// 飘雪背景：一层很轻的 Canvas 2D 雪粒，入场即运行、离场即停
function startSnow(canvas) {
  const ctx = canvas.getContext("2d");
  let raf = 0;
  let last = 0;
  let w = 0;
  let h = 0;
  let flakes = [];

  const makeFlakes = () =>
    Array.from({ length: 64 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 1.9,
      speed: 9 + Math.random() * 24,
      phase: Math.random() * Math.PI * 2,
      sway: 5 + Math.random() * 11,
      alpha: 0.2 + Math.random() * 0.55,
    }));

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = makeFlakes();
  };

  const paint = (dt) => {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      if (dt) {
        f.y += f.speed * dt;
        f.phase += dt * 0.9;
        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
      }
      const x = f.x + Math.sin(f.phase) * f.sway;
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,244,226,${f.alpha})`;
      ctx.fill();
    }
  };

  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    paint(dt);
    raf = requestAnimationFrame(tick);
  };

  resize();
  if (REDUCED) {
    paint(0);
  } else {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  window.addEventListener("resize", resize);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
  };
}

function spawnSparks(host) {
  if (REDUCED) return;
  const count = 22;
  for (let i = 0; i < count; i++) {
    const spark = document.createElement("i");
    spark.className = "gate-spark";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
    const dist = 84 + Math.random() * 116;
    spark.style.setProperty("--dx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
    spark.style.setProperty("--dy", `${(Math.sin(angle) * dist - 38).toFixed(1)}px`);
    spark.style.setProperty("--d", `${Math.round(i * 14 + Math.random() * 30)}ms`);
    spark.style.setProperty("--sz", `${(6 + Math.random() * 9).toFixed(1)}px`);
    host.appendChild(spark);
  }
}

/**
 * 展示开场并等待租户命中。
 * @param {{ copy: object, resolve: (codeName: string, inviteCode: string) => {ok: boolean, tenant?: object, reason?: string}, initialName?: string }} options
 * @returns {Promise<object>} 命中的租户
 */
export function runGate({ copy, resolve, initialName = "" }) {
  const root = document.getElementById("gate");
  const scene = root.querySelector("#gift-scene");
  const gift = root.querySelector("#gift-open");
  const card = root.querySelector("#gate-card");
  const form = root.querySelector("#gate-form");
  const nameInput = root.querySelector("#gate-name");
  const codeInput = root.querySelector("#gate-code");
  const errorEl = root.querySelector("#gate-error");
  const submit = root.querySelector("#gate-submit");
  const preludeStatus = document.querySelector(".prelude [role=status]");

  // 注入开场文案
  for (const el of root.querySelectorAll("[data-gate]")) {
    const text = copy[el.dataset.gate];
    if (typeof text === "string") el.textContent = text;
  }
  gift.setAttribute("aria-label", copy.giftAria ?? "拆开圣诞礼物");
  nameInput.placeholder = copy.namePlaceholder ?? "";
  codeInput.placeholder = copy.codePlaceholder ?? "";

  const stopSnow = startSnow(root.querySelector(".gate-snow"));
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, REDUCED ? 0 : ms));

  return new Promise((finishGate) => {
    let opened = false;
    let busy = false;

    const openGift = () => {
      if (opened) return;
      opened = true;
      chime();
      gift.disabled = true;
      scene.classList.add("opening");
      spawnSparks(root.querySelector(".gift-burst"));
      later(() => scene.classList.add("burst"), 520);
      later(() => {
        scene.classList.add("gone");
        scene.setAttribute("aria-hidden", "true");
        card.classList.remove("closed");
        card.classList.add("open");
        if (initialName) nameInput.value = initialName;
        (nameInput.value ? codeInput : nameInput).focus({ preventScroll: true });
      }, 980);
    };

    const clearError = () => {
      errorEl.textContent = "";
      errorEl.classList.remove("show");
    };

    const showError = (message) => {
      errorEl.textContent = message;
      errorEl.classList.add("show");
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
    };

    const acceptTenant = (tenant) => {
      const loadingText = tenant.story?.ui?.loadingText;
      if (preludeStatus && loadingText) preludeStatus.textContent = loadingText;
      card.classList.add("accepted");
      root.querySelector(".gate-arrived-title").textContent = (copy.arrivedTitle ?? "给 {to}").replace(
        "{to}",
        tenant.story?.toName ?? tenant.name
      );
      const arrived = root.querySelector(".gate-arrived");
      arrived.setAttribute("tabindex", "-1");
      arrived.focus({ preventScroll: true });
      later(() => {
        root.classList.add("leaving");
        later(() => {
          stopSnow();
          timers.forEach(clearTimeout);
          root.remove();
          finishGate(tenant);
        }, 880);
      }, 1650);
    };

    gift.addEventListener("click", openGift);
    nameInput.addEventListener("input", clearError);
    codeInput.addEventListener("input", clearError);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (busy) return;
      clearError();
      const name = nameInput.value;
      const code = codeInput.value;
      if (!name.trim() || !code.trim()) {
        showError(copy.empty ?? "代号和邀请码都要写上哦");
        (name.trim() ? codeInput : nameInput).focus({ preventScroll: true });
        return;
      }
      const result = resolve(name, code);
      if (!result.ok) {
        showError(result.reason === "code" ? copy.wrongCode : copy.notFound);
        if (result.reason === "code") {
          codeInput.focus({ preventScroll: true });
          codeInput.select();
        } else {
          nameInput.focus({ preventScroll: true });
          nameInput.select();
        }
        return;
      }
      busy = true;
      submit.disabled = true;
      submit.firstElementChild.textContent = copy.submitting ?? "找到了…";
      arpeggio();
      acceptTenant(result.tenant);
    });
  });
}
