/**
 * 环境音乐与音效系统（自 app.js 中的 fB 类逆向重写，行为一致、命名还原）
 *
 * 零音频文件：全部声音由 WebAudio 实时合成。
 *   - 音乐：A 五声音阶（A3 220 / C4 261.63 / D4 293.66 / E4 329.63 / G4 392）
 *     拨弦琶音 + 可选垫底铺底（layer≥1）+ 铃铛点缀（layer2）+ 低音拨弦（layer3）
 *   - 铃铛：FM 合成 —— 载波正弦 + 3.01 倍频调制器接入载波 frequency，1.25s 衰减
 *   - 混响：2.2 秒程序生成脉冲响应（16807 线性同余伪随机白噪声 × 指数衰减）
 *
 * 复用：任何网页 <script type="module"> 后
 *   const sound = new Soundtrack();
 *   sound.start();            // 首次用户手势后调用（浏览器自动播放策略）
 *   sound.setLayer(2);        // 0 琶音 / 1 +铺底 / 2 +铃铛 / 3 低音变奏
 *   sound.trailShimmer();     // 或任意音效方法
 */
export class Soundtrack {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.muted = false;
    this.musicLevel = 0.45;
    this.sfxLevel = 0.52;
    this.layer = 0;
    this._timer = null;
    this._nextNoteTime = 0;
    this._beat = 0;
  }

  /** 启动音频。失败（如无用户手势）时静默降级禁用。 */
  start() {
    if (!this.disabled) {
      try { this._start(); return; } catch {
        this.disabled = true;
        this.enabled = false;
        clearInterval(this._timer);
        this.ctx = null;
      }
    }
  }

  _start() {
    if (this.ctx) {
      if (!this.muted) this.ctx.resume();
      return;
    }
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return;
    const ctx = (this.ctx = new Ctor());

    this.master = ctx.createGain();
    this.master.gain.value = 1;
    this.master.connect(ctx.destination);

    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.musicLevel * 0.5;
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = this.sfxLevel;

    // 卷积混响：音乐总线与部分音效都送进混响
    this.verb = ctx.createConvolver();
    this.verb.buffer = this._impulse(2.2, 2.5);
    this.verbGain = ctx.createGain();
    this.verbGain.gain.value = 0.35;
    this.musicBus.connect(this.verb);
    this.verb.connect(this.verbGain);
    this.verbGain.connect(this.master);
    this.musicBus.connect(this.master);

    this.sfxVerb = ctx.createGain();
    this.sfxVerb.gain.value = 0.24;
    this.sfxBus.connect(this.sfxVerb);
    this.sfxVerb.connect(this.verb);
    this.sfxBus.connect(this.master);

    this.noiseBuf = this._noise(0.3);
    this.enabled = true;
    this._nextNoteTime = ctx.currentTime + 0.1;
    this._beat = 0;
    this._timer = setInterval(() => this._schedule(), 180);

    document.addEventListener("visibilitychange", () => {
      if (!this.ctx) return;
      document.hidden ? this.ctx.suspend() : (this.muted || this.ctx.resume());
    });
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.ctx) (muted ? this.ctx.suspend() : this.ctx.resume());
  }

  setMusicLevel(level) {
    this.musicLevel = level;
    if (this.musicBus) this.musicBus.gain.setTargetAtTime(level * 0.5, this.ctx.currentTime, 0.1);
  }

  setSfxLevel(level) {
    this.sfxLevel = level;
    if (this.sfxBus) this.sfxBus.gain.setTargetAtTime(level, this.ctx.currentTime, 0.1);
  }

  setLayer(layer) {
    this.targetLayer = layer;
    if (!this.ctx) this.layer = layer;
  }

  /** 程序生成卷积混响脉冲响应：LCG 白噪声 × 指数衰减尾 */
  _impulse(seconds, decay) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let seed = 1234;
      for (let i = 0; i < len; i++) {
        seed = (seed * 16807) % 2147483647;
        data[i] = ((seed / 2147483647) * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buffer;
  }

  /** 音效用的短噪声缓冲（脚步声源） */
  _noise(seconds) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let seed = 777;
    for (let i = 0; i < len; i++) {
      seed = (seed * 16807) % 2147483647;
      data[i] = (seed / 2147483647) * 2 - 1;
    }
    return buffer;
  }

  /** 序列器：每拍 1.08 秒，向前调度 0.6 秒内的节拍 */
  _schedule() {
    if (!this.enabled || this.muted) return;
    const ctx = this.ctx;
    const beatSeconds = 1.08;
    while (this._nextNoteTime < ctx.currentTime + 0.6) {
      // 每 8 拍同步一次图层切换；图层混合量平滑过渡（铃铛音量随淡入）
      if (this._beat % 8 === 0 && this.targetLayer !== undefined) {
        this.layer = this.targetLayer;
      }
      this.layerMix = (this.layerMix ?? 0) + ((this.layer === 2 ? 1 : 0) - (this.layerMix ?? 0)) * 0.18;
      this._playBeat(this._nextNoteTime, this._beat);
      this._nextNoteTime += beatSeconds;
      this._beat++;
    }
  }

  _playBeat(time, beat) {
    const scale = [220, 261.63, 293.66, 329.63, 392]; // A3 C4 D4 E4 G4
    const pattern = [0, -1, 2, -1, 3, -1, 1, -1, 4, -1, 2, -1, 3, -1, 1, -1];
    const step = pattern[beat % pattern.length];
    if (step >= 0) this._pluck(scale[step], time, 0.075, 2.8);

    // layer≥1（除 layer3）：每 8 拍铺一层低八度垫底
    if (this.layer >= 1 && this.layer !== 3 && beat % 8 === 0) {
      this._pad(scale[(beat / 8) % 5 | 0] / 2, time, 3.2);
    }
    // layer2：每 2 拍一颗铃铛，音量随图层混合淡入
    if (this.layer === 2) {
      const bells = [0, 2, 4, 3];
      if (beat % 2 === 0) this._bell(scale[bells[(beat / 2) % 4 | 0]] * 2, time, 0.048 * this.layerMix, this.musicBus);
    }
    // layer3：每 16 拍的第 9 拍来一次低音拨弦
    if (this.layer === 3 && beat % 16 === 8) {
      this._pluck(scale[0] / 2, time, 0.12, 2.5);
    }
  }

  /** 拨弦：正弦基音 + 2.001 倍微失谐三角波，低通 1300Hz */
  _pluck(freq, time, gain, decay) {
    const ctx = this.ctx;
    const carrier = ctx.createOscillator();
    carrier.type = "sine";
    carrier.frequency.value = freq;
    const shimmer = ctx.createOscillator();
    shimmer.type = "triangle";
    shimmer.frequency.value = freq * 2.001;
    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.08;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(gain, time + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0004, time + decay);
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 1300;
    carrier.connect(env);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(env);
    env.connect(lowpass);
    lowpass.connect(this.musicBus);
    carrier.start(time);
    shimmer.start(time);
    carrier.stop(time + decay + 0.1);
    shimmer.stop(time + decay + 0.1);
  }

  /** 铺底：三个正弦（1 / 1.5 / 2.003 倍频）缓入缓出，低通 900Hz */
  _pad(freq, time, duration) {
    const ctx = this.ctx;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(0.05, time + duration * 0.4);
    env.gain.linearRampToValueAtTime(0, time + duration);
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 900;
    for (const ratio of [1, 1.5, 2.003]) {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq * ratio;
      osc.connect(env);
      osc.start(time);
      osc.stop(time + duration + 0.1);
    }
    env.connect(lowpass);
    lowpass.connect(this.musicBus);
  }

  /**
   * FM 铃铛：调制器（3.01 倍频）接入载波 frequency 参数，
   * 调制深度从 freq*0.18 衰减到 1，产生"叮"的金属泛音。
   */
  _bell(freq, time, gain, bus = this.sfxBus) {
    const ctx = this.ctx;
    const carrier = ctx.createOscillator();
    carrier.frequency.value = freq;
    const modulator = ctx.createOscillator();
    modulator.frequency.value = freq * 3.01;
    const modGain = ctx.createGain();
    modGain.gain.setValueAtTime(freq * 0.18, time);
    modGain.gain.exponentialRampToValueAtTime(1, time + 0.4);
    modulator.connect(modGain);
    modGain.connect(carrier.frequency);
    const env = ctx.createGain();
    env.gain.setValueAtTime(gain, time);
    env.gain.exponentialRampToValueAtTime(0.0004, time + 1.25);
    carrier.connect(env);
    env.connect(bus);
    carrier.start(time);
    modulator.start(time);
    carrier.stop(time + 1.35);
    modulator.stop(time + 1.35);
  }

  /** 脚步声：滤波噪声脉冲；"fox" 音高更高更轻，t 越大越弱（走远） */
  footstep(who, t = 0) {
    if (!this.enabled || this.muted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = who === "fox" ? 1.5 : 1;
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = who === "fox" ? 1400 : 950;
    lowpass.Q.value = 0.4;
    const env = ctx.createGain();
    const peak = who === "fox" ? 0.016 : 0.044;
    const fade = 1 / (1 + t * 0.35);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak * fade, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.001, now + (who === "fox" ? 0.12 : 0.2));
    src.connect(lowpass);
    lowpass.connect(env);
    env.connect(this.sfxBus);
    src.start(now);
    src.stop(now + 0.25);
  }

  /** 通用叮咚：A5 + E6 */
  chime() {
    if (!this.enabled || this.muted) return;
    const t = this.ctx.currentTime;
    this._bell(880, t, 0.052);
    this._bell(1318.5, t + 0.14, 0.028);
  }

  /** 狐狸的铃铛：G6 + C7 */
  foxBell() {
    if (!this.enabled || this.muted) return;
    const t = this.ctx.currentTime;
    this._bell(1567.98, t, 0.038);
    this._bell(2093, t + 0.085, 0.03);
  }

  /** 流星滑音：A6 → E6 → C6 快速下行 */
  shootingStar() {
    if (!this.enabled || this.muted) return;
    const t = this.ctx.currentTime;
    [1760, 1318.5, 1046.5].forEach((freq, i) => {
      this._bell(freq, t + i * 0.075, 0.024 - i * 0.005);
    });
  }

  /** 许愿进度音：C 大调五声上行（随进度取音） */
  wishTick(progress) {
    if (!this.enabled || this.muted) return;
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    this._bell(scale[Math.min(progress, scale.length - 1)], this.ctx.currentTime, 0.036);
  }

  /** 放置星星：A4 → E5 → A5 琶音 */
  placeStar() {
    if (!this.enabled || this.muted) return;
    const t = this.ctx.currentTime;
    this._bell(440, t, 0.12);
    this._bell(659.3, t + 0.15, 0.095);
    this._bell(880, t + 0.32, 0.085);
  }

  /** 雪径微光：C5-E5-G5-C6 慢琶音 */
  trailShimmer() {
    if (!this.enabled || this.muted) return;
    const t = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      this._bell(freq, t + i * 0.19, 0.032);
    });
  }
}
