/* ==========================================================
   Kue Ulang Tahun Virtual — Aisha (Level 12)
   + Level Bonus: Taman Untuk Ibu (22 Desember) dari Gallant
   Pure HTML / CSS / JS | 8 FPS Pixel Art | Web Audio API
   Strict 16-Color Pastel Palette | Relative Local Files
   ========================================================== */

/* ==========================================================
   KONFIGURASI TEKS & FILE LOKAL
   Ubah semua ucapan, kalimat bunga, surat, foto, dan nama file
   di satu objek ini saja.
   Letakkan file lokal berikut satu folder dengan index.html
   (misalnya di D:\Project\Aisha\):
   - video.mp4, ibu1.jpg–ibu10.jpg, lagu.mp3
   ========================================================== */
const CONFIG = {
  files: {
    video: "video.mp4",
    song: "lagu.mp3"
  },
  birthday: {
    hudLabel: "AISHA LV.12",
    footer: "DIBUAT DENGAN PENUH KASIH • EDISI KE-12",
    heading: "KUE ULANG TAHUN\nVIRTUAL",
    greeting: "Hayyy Alinnnnn! Ada kejutan buat kamu",
    startBtn: "START",
    micExplain: "Mikrofon dipakai supaya kamu bisa meniup 12 lilin kuenya secara langsung! Suaramu tidak direkam atau disimpan.",
    allowMicBtn: "IZINKAN MIKROFON",
    skipMicBtn: "KETUK LILIN SAJA",
    calibrating: "Mengukur suara ruangan dulu ya... Tetap tenang sebentar!",
    wishPrompt: "Buat permohonan, lalu tiup lilinnya!",
    fallbackPrompt: "Belum terdeteksi tiupan? Tenang, kamu bisa ketuk lilinnya langsung!",
    tapOnlyDenied: "Mikrofon tidak diizinkan. Buat permohonan, lalu ketuk lilinnya untuk memadamkan!",
    tapOnlyUnavailable: "Mikrofon tidak tersedia. Buat permohonan, lalu ketuk lilinnya untuk memadamkan!",
    tapOnlySkip: "Buat permohonan, lalu ketuk lilinnya untuk memadamkan!",
    celebrationBanner: "LEVEL 12 UNLOCKED!",
    celebrationDialog: "LEVEL 12 UNLOCKED! Selamat ulang tahun, Aisha!",
    seeSurpriseBtn: "Lihat Kejutan",
    videoHeading: "PESAN SPESIAL\nBUAT ALINNNN",
    videoDialog: "Putar videonya ya, CIllllLL! Semoga hari ke-12 ini penuh tawa!",
    videoMissingDialog: "Letakkan file video.mp4 di folder yang sama dengan index.html, lalu ketuk Muat Ulang — atau lewati untuk lanjut.",
    videoDoneDialog: "Kejutan belum selesai! Ada Bonus Level rahasia yang menunggu.",
    skipVideoBtn: "LEWATI VIDEO >>",
    bonusLevelBtn: "BONUS LEVEL"
  },
  bonus: {
    hudLabel: "HARI IBU • 22 DES",
    footer: "DENGAN SEGENAP CINTA DARI GALLANT • 22 DESEMBER",
    secretHeading: "PESAN RAHASIA",
    secretDialog: "Tunggu... ada satu pesan rahasia..... Adik, tolong kasih HP ini ke Ibu ya.",
    secretBtn: "Aku Ibu",
    gardenHeading: "TAMAN UNTUK IBU",
    gardenIntro: "Selamat Hari Ibu, Bu! Ketuk tanah di taman senja ini untuk menanam 5 bunga.",
    gardenHint: "Ketuk tanah untuk menanam bunga!",
    flowerMessages: [
      "Bu, terima kasih sudah merawatku.",
      "Terima kasih untuk semua doanya.",
      "Terima kasih sudah sabar menghadapiku.",
      "Maaf kalau aku sering bikin Ibu khawatir.",
      "Kami sayangggg Ibuuuuu."
    ],
    nightDialog: "Lihat langit malamnya, Bu... Kunang-kunang berkumpul membentuk hati besar untuk Ibu.",
    openLetterBtn: "Buka Surat",
    letterHeading: "SURAT DARI AZIZZ",
    letterDate: "22 DESEMBER • HARI IBU",
    letterBody: [
      "Ibu tersayang,",
      "",
      "Selamat Hari Ibu, Bu.",
      "Terima kasih sudah merawat dan membesarkanku dengan penuh cinta.",
      "Terima kasih untuk setiap doa yang Ibu bisikkan diam-diam, dan untuk kesabaran Ibu yang tidak pernah habis menghadapiku.",
      "",
      "Maaf ya, Bu, kalau aku sering bikin Ibu khawatir atau kerepotan.",
      "Aku mungkin jarang mengucapkannya langsung, tapi aku selalu bersyukur punya Ibu.",
      "",
      "Semoga Ibu selalu sehat, panjang umur, dan bahagia terus.",
      "",
      "Dengan penuh sayang,",
      "—  :))"
    ].join("\n"),
    seePhotosBtn: "Lihat Kenangan",
    photosHeading: "KENANGAN BERSAMA IBU",
    photoAutoMs: 6000,
    photos: [
      { src: "ibu1.jpg", caption: "Kenangan 1/10 — Ketemu fotonyaa awodkoaskdokaosd" },
      { src: "ibu2.jpg", caption: "Kenangan 2/10 — Senyum Ibu yang selalu menenangkan kamiiii" },
      { src: "ibu3.jpg", caption: "Kenangan 3/10 — Terima kasih sudah selalu ada untuk kami semuaaa Bu" },
      { src: "ibu4.jpg", caption: "Kenangan 4/10 — Pelukan dan kasih sayang Ibu tidak pernah ada habisnya" },
      { src: "ibu5.jpg", caption: "Kenangan 5/10 — Setiap tawa bersama Ibu selalu jadi harta paling berharga" },
      { src: "ibu6.jpg", caption: "Kenangan 6/10 — Langkah kecil yang selalu ditemani doa tulus Ibu" },
      { src: "ibu7.jpg", caption: "Kenangan 7/10 — Rumah paling nyaman selalu ada di dekat Ibu" },
      { src: "ibu8.jpg", caption: "Kenangan 8/10 — Terima kasih atas kesabaran Ibu yang luar biasa" },
      { src: "ibu9.jpg", caption: "Kenangan 9/10 — Semoga Ibu selalu sehat dan bahagia setiap hari" },
      { src: "ibu10.jpg", caption: "Kenangan 10/10 — Sayang Ibu selamanya, dari adikkkk sama mass" }
    ],
    photoHint: "Otomatis berganti tiap 6 detik • Ketuk foto untuk lanjut",
    songPlayingText: "Memutar lagu kenangan (lagu.mp3)...",
    songFallbackText: "File lagu.mp3 belum ada — memutar melodi lembut.",
    toBouquetBtn: "Lanjut",
    bouquetHeading: "UNTUK IBU TERHEBAT",
    achievementTitle: "ACHIEVEMENT UNLOCKED: Ibu Terhebat",
    bouquetDialog: "Buket bunga ini spesial dari kami untuk Ibu. Terima kasih sudah menjadi Ibu terhebat di dunia!",
    hugDialog: "Peluk jauhh paling erat dari! Selamat Hari Ibu, Bu. Sehat dan bahagia selalu ya!",
    hugBtn: "Terima pelukan",
    playAgainBtn: "Main Lagi"
  }
};

(() => {
  "use strict";

  // Strict 16-color pastel palette (matches style.css exactly)
  const PAL = {
    ink: "#2D1E3E",
    plum: "#4A3461",
    dusk: "#7A6394",
    lilac: "#B7A6CC",
    lavender: "#E8DDF5",
    cream: "#FFF8EE",
    butter: "#FDE4B8",
    gold: "#F7C66E",
    peach: "#F58B6C",
    berry: "#F46B8A",
    pink: "#F9A8C4",
    blush: "#FFD6E5",
    mint: "#7CCFA4",
    mintLt: "#B8EED0",
    sky: "#7BBCE8",
    skyLt: "#C4E4FA"
  };

  const SPRITE_FPS = 8;
  const FRAME_MS = 1000 / SPRITE_FPS; // 125ms
  const SCENE_W = 160;
  const SCENE_H = 152;
  const CONFETTI_W = 180;

  // 12 Birthday Candles (6 back + 6 front)
  const CANDLE_COLORS = [
    { body: PAL.mint, hi: PAL.mintLt },
    { body: PAL.sky, hi: PAL.skyLt },
    { body: PAL.pink, hi: PAL.blush },
    { body: PAL.gold, hi: PAL.butter },
    { body: PAL.lilac, hi: PAL.lavender },
    { body: PAL.sky, hi: PAL.skyLt }
  ];

  const CANDLE_LAYOUT = [
    { x: 35, baseY: 67, colorIdx: 0, phase: 0 },
    { x: 53, baseY: 67, colorIdx: 1, phase: 2 },
    { x: 71, baseY: 67, colorIdx: 2, phase: 1 },
    { x: 89, baseY: 67, colorIdx: 3, phase: 3 },
    { x: 107, baseY: 67, colorIdx: 4, phase: 1 },
    { x: 125, baseY: 67, colorIdx: 5, phase: 2 },
    { x: 26, baseY: 77, colorIdx: 3, phase: 2 },
    { x: 44, baseY: 77, colorIdx: 2, phase: 0 },
    { x: 62, baseY: 77, colorIdx: 0, phase: 3 },
    { x: 98, baseY: 77, colorIdx: 4, phase: 1 },
    { x: 116, baseY: 77, colorIdx: 1, phase: 3 },
    { x: 134, baseY: 77, colorIdx: 2, phase: 0 }
  ];
  const TOTAL_CANDLES = CANDLE_LAYOUT.length;
  const EXTINGUISH_ORDER = [0, 6, 1, 7, 2, 8, 3, 9, 4, 10, 5, 11];

  // 5 Garden Flower Spots & Species
  const FLOWER_SPOTS = [
    { x: 26, y: 126, type: "rose", petal: PAL.berry, hi: PAL.pink, center: PAL.gold },
    { x: 53, y: 135, type: "sunflower", petal: PAL.gold, hi: PAL.butter, center: PAL.plum },
    { x: 80, y: 122, type: "tulip", petal: PAL.pink, hi: PAL.blush, center: PAL.cream },
    { x: 107, y: 135, type: "bluebell", petal: PAL.sky, hi: PAL.skyLt, center: PAL.cream },
    { x: 134, y: 126, type: "camellia", petal: PAL.peach, hi: PAL.butter, center: PAL.gold }
  ];

  // 22 Firefly target offsets forming a crisp glowing heart centered at (80, 46)
  const HEART_TARGETS = [
    [80, 34], [73, 29], [66, 27], [59, 31], [56, 38], [58, 46], [64, 53], [71, 60],
    [80, 67], [89, 60], [96, 53], [102, 46], [104, 38], [101, 31], [94, 27], [87, 29],
    [70, 38], [80, 42], [90, 38], [73, 49], [87, 49], [80, 56]
  ];

  // ---------------------------------------------------------
  // 8-Bit Web Audio SFX & Original Gentle Chiptune Engine
  // ---------------------------------------------------------
  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.melodyGain = null;
      this.muted = false;
      this.micListening = false;
      this.activeNodes = new Set();
      this.melodyTimer = null;
      this.melodyStep = 0;
      this.melodyActive = false;
      this.melodyFadeTimer = null;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.melodyGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted || this.micListening ? 0 : 0.22;
        this.melodyGain.gain.value = this.muted || this.micListening ? 0 : 0.14;
        this.masterGain.connect(this.ctx.destination);
        this.melodyGain.connect(this.ctx.destination);
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      this.syncGain();
    }

    syncGain() {
      if (!this.ctx) return;
      const silent = this.muted || this.micListening;
      if (this.masterGain) {
        this.masterGain.gain.setValueAtTime(silent ? 0 : 0.22, this.ctx.currentTime);
      }
      if (this.melodyGain) {
        this.melodyGain.gain.setValueAtTime(silent || !this.melodyActive ? 0 : 0.14, this.ctx.currentTime);
      }
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      if (this.muted) this.stopAllSfx();
      this.syncGain();
    }

    setMicListening(listening) {
      this.micListening = Boolean(listening);
      if (this.micListening) {
        this.stopAllSfx();
        this.stopGentleMelody();
      }
      this.syncGain();
    }

    stopAllSfx() {
      for (const node of this.activeNodes) {
        try { node.stop(); } catch (_) {}
      }
      this.activeNodes.clear();
    }

    canPlay() {
      return Boolean(this.ctx && this.masterGain && !this.muted && !this.micListening);
    }

    playTone(freq, startOffset, duration, type = "square", volume = 0.45, slideTo = null, dest = null) {
      if (!this.ctx || this.muted || this.micListening) return;
      const target = dest || this.masterGain;
      if (!target) return;
      const now = this.ctx.currentTime + startOffset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.015, duration * 0.2));
      gain.gain.setValueAtTime(volume * 0.78, now + duration * 0.65);
      gain.gain.linearRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(target);
      if (!dest) this.activeNodes.add(osc);
      osc.onended = () => {
        if (!dest) this.activeNodes.delete(osc);
        osc.disconnect();
        gain.disconnect();
      };
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playNoisePuff(duration = 0.12) {
      if (!this.canPlay()) return;
      const sampleCount = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1200, this.ctx.currentTime);
      filter.Q.setValueAtTime(1.2, this.ctx.currentTime);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.32, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      this.activeNodes.add(src);
      src.onended = () => {
        this.activeNodes.delete(src);
        src.disconnect();
        filter.disconnect();
        gain.disconnect();
      };
      src.start();
    }

    playSelect() {
      this.playTone(523.25, 0, 0.06, "square", 0.32);
      this.playTone(783.99, 0.06, 0.09, "square", 0.32);
    }

    playBlip() {
      this.playTone(620, 0, 0.026, "square", 0.1);
    }

    playSparkle() {
      this.playTone(880, 0, 0.05, "square", 0.18);
      this.playTone(1174.66, 0.05, 0.06, "square", 0.18);
      this.playTone(1567.98, 0.1, 0.08, "triangle", 0.24);
    }

    playCandleOut() {
      if (!this.canPlay()) return;
      this.playNoisePuff(0.12);
      this.playTone(520, 0, 0.11, "triangle", 0.28, 210);
    }

    playTvOn() {
      this.playTone(196, 0, 0.12, "square", 0.22, 587.33);
      this.playTone(783.99, 0.13, 0.12, "triangle", 0.26);
    }

    playFanfare() {
      const melody = [
        [392.0, 0.0, 0.12], [392.0, 0.14, 0.08], [440.0, 0.24, 0.2],
        [392.0, 0.46, 0.2], [523.25, 0.68, 0.2], [493.88, 0.9, 0.36],
        [523.25, 1.32, 0.11], [659.25, 1.44, 0.11], [783.99, 1.56, 0.11],
        [1046.5, 1.68, 0.42]
      ];
      for (const [f, t, d] of melody) {
        this.playTone(f, t, d, "square", 0.28);
        this.playTone(f / 2, t, d, "triangle", 0.2);
      }
    }

    playSecretChime() {
      this.playTone(392.0, 0.0, 0.18, "triangle", 0.26);
      this.playTone(493.88, 0.16, 0.18, "triangle", 0.24);
      this.playTone(659.25, 0.32, 0.34, "sine", 0.28);
    }

    playFlowerBloom(num) {
      const scale = [523.25, 587.33, 659.25, 783.99, 987.77];
      const base = scale[Math.min(scale.length - 1, Math.max(0, num - 1))];
      this.playTone(base, 0.0, 0.09, "triangle", 0.26);
      this.playTone(base * 1.25, 0.07, 0.14, "triangle", 0.22);
      this.playTone(base * 1.5, 0.13, 0.18, "sine", 0.18);
    }

    playFireflyMagic() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((f, i) => {
        this.playTone(f, i * 0.08, 0.26, "triangle", 0.2);
      });
    }

    playEnvelopeOpen() {
      this.playTone(440.0, 0.0, 0.08, "triangle", 0.22);
      this.playTone(554.37, 0.07, 0.1, "triangle", 0.22);
      this.playTone(659.25, 0.14, 0.18, "sine", 0.24);
    }

    playHugChime() {
      this.playTone(659.25, 0.0, 0.12, "triangle", 0.2);
      this.playTone(783.99, 0.1, 0.12, "triangle", 0.2);
      this.playTone(1046.5, 0.2, 0.32, "sine", 0.24);
    }

    // Original warm lullaby chiptune (NOT Shape of My Heart)
    startGentleMelody() {
      if (this.melodyActive || this.micListening) return;
      this.unlock();
      if (!this.ctx || !this.melodyGain) return;
      if (this.melodyFadeTimer) {
        window.clearInterval(this.melodyFadeTimer);
        this.melodyFadeTimer = null;
      }
      this.melodyActive = true;
      this.melodyStep = 0;
      this.melodyGain.gain.setValueAtTime(this.muted ? 0 : 0.14, this.ctx.currentTime);

      // 16-beat original music-box progression (C - G - Am - F)
      const lead = [
        659.25, 0, 587.33, 523.25, 587.33, 0, 392.0, 0,
        523.25, 0, 659.25, 783.99, 659.25, 0, 523.25, 0,
        587.33, 0, 523.25, 440.0, 523.25, 0, 659.25, 0,
        523.25, 0, 440.0, 392.0, 440.0, 0, 0, 0
      ];
      const bass = [
        261.63, 0, 329.63, 0, 246.94, 0, 293.66, 0,
        220.0, 0, 261.63, 0, 174.61, 0, 220.0, 0,
        261.63, 0, 329.63, 0, 196.0, 0, 246.94, 0,
        174.61, 0, 220.0, 0, 196.0, 0, 261.63, 0
      ];

      this.melodyTimer = window.setInterval(() => {
        if (!this.melodyActive) return;
        const i = this.melodyStep % lead.length;
        if (lead[i] > 0) {
          this.playTone(lead[i], 0, 0.42, "triangle", 0.36, null, this.melodyGain);
        }
        if (bass[i] > 0) {
          this.playTone(bass[i], 0, 0.48, "sine", 0.28, null, this.melodyGain);
        }
        this.melodyStep += 1;
      }, 360);
    }

    stopGentleMelody() {
      this.melodyActive = false;
      if (this.melodyTimer !== null) {
        window.clearInterval(this.melodyTimer);
        this.melodyTimer = null;
      }
      if (this.melodyFadeTimer !== null) {
        window.clearInterval(this.melodyFadeTimer);
        this.melodyFadeTimer = null;
      }
      if (this.melodyGain && this.ctx) {
        this.melodyGain.gain.setValueAtTime(0, this.ctx.currentTime);
      }
    }

    fadeOutGentleMelody(durationMs = 900) {
      if (!this.melodyActive || !this.melodyGain || !this.ctx) {
        this.stopGentleMelody();
        return;
      }
      const startVol = this.muted ? 0 : this.melodyGain.gain.value;
      const startTime = performance.now();
      if (this.melodyFadeTimer) window.clearInterval(this.melodyFadeTimer);
      this.melodyFadeTimer = window.setInterval(() => {
        const p = Math.min(1, (performance.now() - startTime) / durationMs);
        const v = startVol * (1 - p);
        if (this.melodyGain && this.ctx) {
          this.melodyGain.gain.setValueAtTime(Math.max(0, v), this.ctx.currentTime);
        }
        if (p >= 1) {
          this.stopGentleMelody();
        }
      }, 40);
    }
  }

  // ---------------------------------------------------------
  // Local Song Player (lagu.mp3) with Fade-In & Mobile Unlock
  // Uses native HTMLAudioElement playback (volume + muted) for
  // consistent behavior on both file:// and HTTPS / GitHub Pages
  // ---------------------------------------------------------
  class SongPlayer {
    constructor(audioEl, audioEngine) {
      this.el = audioEl;
      this.audioEngine = audioEngine;
      this.available = true;
      this.playing = false;
      this.wantsToPlay = false;
      this.suspendReasons = new Set();
      this.startedByGesture = false;
      this.onStateChange = null;
      this.currentLevel = 0;
      this.targetLevel = 0.85;
      this.fadeRaf = null;
      this.muted = false;

      if (this.el) {
        if (this.el.getAttribute("src") !== CONFIG.files.song) {
          this.el.setAttribute("src", CONFIG.files.song);
        }
        this.el.addEventListener("playing", () => {
          if (!this.wantsToPlay || this.suspendReasons.size > 0) {
            try { this.el.pause(); } catch (_) {}
            this.playing = false;
            this.startedByGesture = false;
            if (this.onStateChange) this.onStateChange();
            return;
          }
          this.playing = true;
          if (!this.muted && this.currentLevel < 0.25 && this.fadeRaf === null) {
            this.applyVolume(this.targetLevel);
          }
          if (this.onStateChange) this.onStateChange();
        });
        this.el.addEventListener("pause", () => {
          this.playing = false;
          this.startedByGesture = false;
          if (this.onStateChange) this.onStateChange();
        });
        this.el.addEventListener("error", () => {
          this.available = false;
          this.playing = false;
          this.startedByGesture = false;
          if (this.onStateChange) this.onStateChange();
        });
      }
    }

    isActive() {
      return Boolean(this.available && this.el && !this.el.paused && this.suspendReasons.size === 0);
    }

    isAudiblyReady() {
      return this.isActive();
    }

    applyVolume(level) {
      this.currentLevel = Math.max(0, Math.min(1, level));
      if (!this.el) return;
      this.el.muted = this.muted;
      try {
        this.el.volume = this.muted ? 0 : this.currentLevel;
      } catch (_) {}
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      this.applyVolume(this.currentLevel);
    }

    cancelFade() {
      if (this.fadeRaf !== null) {
        window.cancelAnimationFrame(this.fadeRaf);
        this.fadeRaf = null;
      }
    }

    fadeTo(target, durationMs, onDone) {
      this.cancelFade();
      const start = this.currentLevel;
      const t0 = performance.now();
      const step = (now) => {
        const ratio = Math.min(1, (now - t0) / Math.max(1, durationMs));
        this.applyVolume(start + (target - start) * ratio);
        if (ratio < 1) {
          this.fadeRaf = window.requestAnimationFrame(step);
        } else {
          this.fadeRaf = null;
          if (onDone) onDone();
        }
      };
      this.fadeRaf = window.requestAnimationFrame(step);
    }

    playWithFadeIn(durationMs, onStarted, onFallback, options = {}) {
      const { resetTime = false, fromGesture = true } = options;
      this.wantsToPlay = true;
      if (this.suspendReasons.size > 0) return;

      // Always stop gentle melody first so melodies never collide
      this.audioEngine.stopGentleMelody();
      if (!this.available || !this.el || this.el.error) {
        if (onFallback) onFallback();
        if (this.onStateChange) this.onStateChange();
        return;
      }

      if (!this.el.paused && (!fromGesture || this.startedByGesture)) {
        if (this.fadeRaf === null && this.currentLevel < this.targetLevel) {
          this.fadeTo(this.targetLevel, Math.min(400, durationMs || 400));
        }
        if (onStarted) onStarted();
        if (this.onStateChange) this.onStateChange();
        return;
      }

      if (durationMs > 0) {
        this.applyVolume(Math.max(0.35, this.currentLevel));
      } else {
        this.applyVolume(this.targetLevel);
      }
      if (resetTime) {
        try {
          this.el.currentTime = 0;
        } catch (_) {}
      }

      let fellBack = false;
      const handleFail = () => {
        if (fellBack) return;
        fellBack = true;
        if (this.el.paused) {
          this.playing = false;
          this.startedByGesture = false;
          if (onFallback) onFallback();
          if (this.onStateChange) this.onStateChange();
        }
      };

      const onErrOnce = () => {
        this.available = false;
        handleFail();
      };
      this.el.addEventListener("error", onErrOnce, { once: true });

      if (fromGesture) this.startedByGesture = true;
      try {
        const p = this.el.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            this.el.removeEventListener("error", onErrOnce);
            if (!this.wantsToPlay || this.suspendReasons.size > 0) {
              try { this.el.pause(); } catch (_) {}
              this.playing = false;
              this.startedByGesture = false;
              if (this.onStateChange) this.onStateChange();
              return;
            }
            this.playing = true;
            this.fadeTo(this.targetLevel, Math.min(durationMs || 400, 600));
            if (onStarted) onStarted();
            if (this.onStateChange) this.onStateChange();
          }).catch(() => {
            this.el.removeEventListener("error", onErrOnce);
            handleFail();
          });
        } else {
          if (!this.wantsToPlay || this.suspendReasons.size > 0) {
            try { this.el.pause(); } catch (_) {}
            this.playing = false;
            this.startedByGesture = false;
            if (this.onStateChange) this.onStateChange();
            return;
          }
          this.playing = true;
          this.fadeTo(this.targetLevel, Math.min(durationMs || 400, 600));
          if (onStarted) onStarted();
          if (this.onStateChange) this.onStateChange();
        }
      } catch (_) {
        this.el.removeEventListener("error", onErrOnce);
        handleFail();
      }
    }

    ensurePlaying(fadeInMs = 600, fromGesture = true) {
      this.wantsToPlay = true;
      if (this.suspendReasons.size > 0 || !this.available || !this.el) return;
      this.playWithFadeIn(fadeInMs, null, null, { resetTime: false, fromGesture });
    }

    suspend(reason, fadeOutMs = 150) {
      this.suspendReasons.add(reason);
      this.cancelFade();
      if (!this.el) return;
      if (!this.playing || this.el.paused || fadeOutMs <= 0) {
        this.applyVolume(0);
        try { this.el.pause(); } catch (_) {}
        this.playing = false;
        this.startedByGesture = false;
        if (this.onStateChange) this.onStateChange();
        return;
      }
      this.fadeTo(0, fadeOutMs, () => {
        if (this.suspendReasons.size > 0) {
          try { this.el.pause(); } catch (_) {}
          this.playing = false;
          this.startedByGesture = false;
          if (this.onStateChange) this.onStateChange();
        }
      });
    }

    resumeFrom(reason, fadeInMs = 800) {
      this.suspendReasons.delete(reason);
      if (this.suspendReasons.size === 0 && this.wantsToPlay) {
        this.playWithFadeIn(fadeInMs, null, null, { resetTime: false, fromGesture: true });
      }
    }

    clearSuspends() {
      this.suspendReasons.clear();
    }

    fadeOutAndStop(durationMs = 1200) {
      this.wantsToPlay = false;
      this.startedByGesture = false;
      if (!this.playing || !this.el) {
        this.cancelFade();
        this.applyVolume(0);
        this.playing = false;
        if (this.onStateChange) this.onStateChange();
        return;
      }
      this.fadeTo(0, durationMs, () => {
        try {
          this.el.pause();
          this.el.currentTime = 0;
        } catch (_) {}
        this.playing = false;
        this.startedByGesture = false;
        if (this.onStateChange) this.onStateChange();
      });
    }
  }

  // ---------------------------------------------------------
  // Microphone Calibration & Blow Detector
  // ---------------------------------------------------------
  class MicBlowDetector {
    constructor(audioEngine, callbacks) {
      this.audioEngine = audioEngine;
      this.cb = callbacks;
      this.micCtx = null;
      this.stream = null;
      this.source = null;
      this.analyser = null;
      this.timeData = null;
      this.freqData = null;
      this.intervalId = null;
      this.isListening = false;
      this.phase = "idle";
      this.calStartTime = 0;
      this.calRmsSamples = [];
      this.calLowSamples = [];
      this.noiseFloorRms = 0.02;
      this.noiseFloorLow = 20;
      this.rmsThreshold = 0.07;
      this.lowDeltaThreshold = 20;
      this.sustainMs = 0;
      this.blowAccumMs = 0;
      this.lastTickMs = 0;
      this.lastBlowDetectedMs = 0;
      this.fallbackTriggered = false;
    }

    async start() {
      this.stop();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        this.cb.onError("unavailable");
        return false;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        this.cb.onError("unavailable");
        return false;
      }
      try {
        this.micCtx = new AudioCtx();
        if (this.micCtx.state === "suspended") {
          await this.micCtx.resume().catch(() => {});
        }
      } catch (_) {
        this.stop();
        this.cb.onError("unavailable");
        return false;
      }

      let stream = null;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
          video: false
        });
      } catch (err) {
        if (err && err.name === "OverconstrainedError") {
          try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
          } catch (retryErr) {
            this.stop();
            this.cb.onError(this.classifyError(retryErr));
            return false;
          }
        } else {
          this.stop();
          this.cb.onError(this.classifyError(err));
          return false;
        }
      }

      this.stream = stream;
      this.source = this.micCtx.createMediaStreamSource(stream);
      this.analyser = this.micCtx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.45;
      this.source.connect(this.analyser);

      this.timeData = new Uint8Array(this.analyser.fftSize);
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

      this.isListening = true;
      this.audioEngine.setMicListening(true);

      this.phase = "calibrating";
      this.calStartTime = performance.now();
      this.calRmsSamples = [];
      this.calLowSamples = [];
      this.sustainMs = 0;
      this.blowAccumMs = 0;
      this.fallbackTriggered = false;
      this.lastTickMs = performance.now();

      this.cb.onCalibrationStart();
      this.intervalId = window.setInterval(() => this.tick(), 50);
      return true;
    }

    classifyError(err) {
      if (!err) return "denied";
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") return "denied";
      if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") return "unavailable";
      return "denied";
    }

    computeMetrics() {
      this.analyser.getByteTimeDomainData(this.timeData);
      this.analyser.getByteFrequencyData(this.freqData);
      let sumSq = 0;
      for (let i = 0; i < this.timeData.length; i++) {
        const v = (this.timeData[i] - 128) / 128;
        sumSq += v * v;
      }
      const rms = Math.sqrt(sumSq / this.timeData.length);
      const binHz = this.micCtx.sampleRate / this.analyser.fftSize;
      const startBin = Math.max(1, Math.floor(60 / binHz));
      const endBin = Math.min(this.freqData.length - 1, Math.ceil(1000 / binHz));
      let lowSum = 0;
      const count = Math.max(1, endBin - startBin + 1);
      for (let i = startBin; i <= endBin; i++) lowSum += this.freqData[i];
      return { rms, lowEnergy: lowSum / count };
    }

    median(values) {
      if (!values.length) return 0;
      const sorted = values.slice().sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    }

    tick() {
      if (!this.isListening || !this.analyser) return;
      const now = performance.now();
      const dt = Math.min(120, Math.max(16, now - this.lastTickMs));
      this.lastTickMs = now;
      const { rms, lowEnergy } = this.computeMetrics();

      if (this.phase === "calibrating") {
        const elapsed = now - this.calStartTime;
        this.cb.onCalibrationProgress(Math.min(100, Math.round((elapsed / 1300) * 100)));
        if (elapsed >= 250) {
          this.calRmsSamples.push(rms);
          this.calLowSamples.push(lowEnergy);
        }
        if (elapsed >= 1300) {
          this.noiseFloorRms = Math.min(0.15, this.median(this.calRmsSamples));
          this.noiseFloorLow = Math.min(110, this.median(this.calLowSamples));
          this.rmsThreshold = Math.min(0.26, Math.max(0.05, this.noiseFloorRms * 2.1 + 0.025));
          this.lowDeltaThreshold = Math.max(20, this.noiseFloorLow * 0.6);
          this.phase = "listening";
          this.lastBlowDetectedMs = now;
          this.cb.onCalibrationComplete();
        }
        return;
      }

      if (this.phase === "listening") {
        const isBlowing =
          rms > this.rmsThreshold ||
          (rms > this.noiseFloorRms * 1.6 + 0.016 && (lowEnergy - this.noiseFloorLow) > this.lowDeltaThreshold);
        const ratio = (rms - this.noiseFloorRms) / Math.max(0.05, this.rmsThreshold - this.noiseFloorRms);
        this.cb.onBlowLevel(Math.max(0, Math.min(1, isBlowing ? Math.max(0.35, ratio * 0.65) : ratio * 0.45)), isBlowing);

        if (isBlowing) {
          this.sustainMs += dt;
          if (this.sustainMs >= 120) {
            this.lastBlowDetectedMs = now;
            this.blowAccumMs += dt * Math.min(2.2, 1 + Math.max(0, rms - this.rmsThreshold) * 6);
            if (this.blowAccumMs >= 240) {
              this.blowAccumMs = 0;
              this.cb.onExtinguishStep();
            }
          }
        } else {
          this.sustainMs = Math.max(0, this.sustainMs - dt * 1.5);
        }

        const idleMs = now - this.lastBlowDetectedMs;
        if (!this.fallbackTriggered && idleMs >= 10000) {
          this.fallbackTriggered = true;
          this.cb.onFallbackReady();
        } else if (!this.fallbackTriggered) {
          this.cb.onFallbackTick(Math.max(1, Math.ceil((10000 - idleMs) / 1000)));
        }
      }
    }

    stop() {
      if (this.intervalId !== null) {
        window.clearInterval(this.intervalId);
        this.intervalId = null;
      }
      if (this.source) { try { this.source.disconnect(); } catch (_) {} this.source = null; }
      if (this.analyser) { try { this.analyser.disconnect(); } catch (_) {} this.analyser = null; }
      if (this.stream) {
        for (const t of this.stream.getTracks()) { try { t.stop(); } catch (_) {} }
        this.stream = null;
      }
      if (this.micCtx) { try { this.micCtx.close().catch(() => {}); } catch (_) {} this.micCtx = null; }
      this.timeData = null;
      this.freqData = null;
      this.isListening = false;
      this.phase = "idle";
      this.audioEngine.setMicListening(false);
    }
  }

  // ---------------------------------------------------------
  // Integer Pixel Drawing Helpers
  // ---------------------------------------------------------
  function prepCtx(canvas) {
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    return ctx;
  }

  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  }

  function outlineRect(ctx, x, y, w, h, fillColor, borderColor = PAL.ink) {
    px(ctx, x, y, w, h, borderColor);
    if (w > 2 && h > 2) px(ctx, x + 1, y + 1, w - 2, h - 2, fillColor);
  }

  function ditherBand(ctx, y, colorA, colorB) {
    for (let x = 0; x < SCENE_W; x += 2) {
      px(ctx, x, y, 1, 1, colorA);
      px(ctx, x + 1, y, 1, 1, colorB);
    }
  }

  const DIGIT_1 = ["010", "110", "010", "010", "111"];
  const DIGIT_2 = ["111", "001", "111", "100", "111"];

  function drawBitmap(ctx, bitmap, x, y, scale, color) {
    for (let r = 0; r < bitmap.length; r++) {
      for (let c = 0; c < bitmap[r].length; c++) {
        if (bitmap[r][c] === "1") px(ctx, x + c * scale, y + r * scale, scale, scale, color);
      }
    }
  }

  function drawPixelStar(ctx, x, y, frame, color) {
    if (frame === 0) {
      px(ctx, x, y, 1, 1, color);
    } else if (frame === 2) {
      px(ctx, x, y - 2, 1, 5, color);
      px(ctx, x - 2, y, 5, 1, color);
      px(ctx, x, y, 1, 1, PAL.cream);
    } else {
      px(ctx, x, y - 1, 1, 3, color);
      px(ctx, x - 1, y, 3, 1, color);
    }
  }

  function drawPixelHeart(ctx, x, y, color, scale = 1) {
    drawBitmap(ctx, ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"], x, y, scale, color);
  }

  // ---------------------------------------------------------
  // PART 1 Scenes: Room, Gift, Cake + 12 Candles
  // ---------------------------------------------------------
  function drawRoomBackdrop(ctx, tick, isCelebration) {
    px(ctx, 0, 0, SCENE_W, 124, PAL.lavender);
    for (let y = 16; y < 120; y += 16) {
      for (let x = ((y / 16) % 2 === 0 ? 8 : 0); x < SCENE_W; x += 16) {
        px(ctx, x, y, 1, 1, PAL.lilac);
        px(ctx, x - 1, y + 1, 1, 1, PAL.lilac);
        px(ctx, x + 1, y + 1, 1, 1, PAL.lilac);
        px(ctx, x, y + 2, 1, 1, PAL.lilac);
      }
    }

    const flagShift = tick % 4 < 2 ? 0 : 1;
    const flagCols = [PAL.pink, PAL.mint, PAL.gold, PAL.sky, PAL.berry];
    for (let x = 0; x < SCENE_W; x++) {
      px(ctx, x, 4 + Math.round(Math.sin((x / SCENE_W) * Math.PI) * 7), 1, 1, PAL.plum);
    }
    for (let i = 0; i < 10; i++) {
      const fx = 6 + i * 15;
      const fy = 5 + Math.round(Math.sin(((fx + 5) / SCENE_W) * Math.PI) * 7) + ((i + flagShift) % 2);
      const col = flagCols[(i + (isCelebration ? Math.floor(tick / 2) : 0)) % flagCols.length];
      px(ctx, fx, fy, 11, 2, col);
      px(ctx, fx + 1, fy + 2, 9, 2, col);
      px(ctx, fx + 2, fy + 4, 7, 2, col);
      px(ctx, fx + 3, fy + 6, 5, 2, col);
      px(ctx, fx + 4, fy + 8, 3, 2, col);
      px(ctx, fx + 5, fy + 10, 1, 1, col);
      px(ctx, fx, fy, 11, 1, PAL.ink);
    }

    [[14, 34, PAL.gold, 0], [145, 32, PAL.cream, 2], [24, 50, PAL.cream, 1], [136, 50, PAL.gold, 3], [12, 78, PAL.pink, 2], [148, 82, PAL.mintLt, 1]]
      .forEach(([x, y, c, o]) => drawPixelStar(ctx, x, y, (tick + o) % 4, c));

    if (isCelebration) {
      const hs = (tick * 2) % 24;
      drawPixelHeart(ctx, 10, 62 - hs, PAL.berry);
      drawPixelHeart(ctx, 142, 68 - ((hs + 10) % 24), PAL.pink);
      drawPixelHeart(ctx, 20, 44 - ((hs + 6) % 18), PAL.berry);
      drawPixelHeart(ctx, 134, 46 - ((hs + 14) % 18), PAL.gold);
    }

    px(ctx, 0, 122, SCENE_W, 2, PAL.ink);
    px(ctx, 0, 124, SCENE_W, 10, PAL.lilac);
    px(ctx, 0, 124, SCENE_W, 2, PAL.cream);
    for (let x = 4; x < SCENE_W; x += 12) px(ctx, x, 128, 8, 2, PAL.dusk);

    px(ctx, 0, 134, SCENE_W, 2, PAL.ink);
    px(ctx, 0, 136, SCENE_W, 16, PAL.cream);
    px(ctx, 0, 136, SCENE_W, 4, PAL.blush);
    for (let x = 0; x < SCENE_W; x += 16) {
      px(ctx, x + 2, 140, 12, 3, PAL.blush);
      px(ctx, x + 4, 143, 8, 2, PAL.pink);
      px(ctx, x + 6, 145, 4, 1, PAL.berry);
    }
    px(ctx, 0, 150, SCENE_W, 2, PAL.plum);
  }

  function drawGiftScene(ctx, tick, bonusSparkleFrames) {
    drawRoomBackdrop(ctx, tick, false);
    const frames = [
      { dy: 0, sx: 2, sy: -2 }, { dy: -5, sx: -1, sy: 1 }, { dy: -11, sx: 0, sy: 0 },
      { dy: -14, sx: 0, sy: 0 }, { dy: -12, sx: 0, sy: 0 }, { dy: -6, sx: 0, sy: 0 },
      { dy: 1, sx: 3, sy: -3 }, { dy: 0, sx: 0, sy: 0 }
    ];
    const bf = frames[tick % frames.length];
    const sw = 54 + bf.sx * 4 + Math.floor(bf.dy * 0.9);
    px(ctx, Math.floor((SCENE_W - sw) / 2), 138, sw, 4, PAL.lilac);
    px(ctx, Math.floor((SCENE_W - sw) / 2) + 4, 139, Math.max(8, sw - 8), 2, PAL.dusk);

    const bw = 48 + bf.sx * 2;
    const bh = 34 + bf.sy;
    const bx = Math.floor((SCENE_W - bw) / 2);
    const by = 138 - bh + bf.dy;
    outlineRect(ctx, bx, by, bw, bh, PAL.pink);
    px(ctx, bx + 2, by + 2, 4, bh - 4, PAL.blush);
    px(ctx, bx + bw - 5, by + 2, 3, bh - 4, PAL.berry);
    px(ctx, bx + 2, by + bh - 5, bw - 4, 3, PAL.berry);
    px(ctx, bx + 8, by + 12, 2, 2, PAL.blush);
    px(ctx, bx + bw - 12, by + 12, 2, 2, PAL.blush);

    const rx = Math.floor((SCENE_W - 10) / 2);
    px(ctx, rx - 1, by, 12, bh, PAL.ink);
    px(ctx, rx, by + 1, 10, bh - 2, PAL.mint);
    px(ctx, rx + 2, by + 1, 2, bh - 2, PAL.mintLt);

    const hy = by + Math.floor(bh * 0.45);
    px(ctx, bx, hy - 1, bw, 8, PAL.ink);
    px(ctx, bx + 2, hy, bw - 4, 6, PAL.mint);
    px(ctx, bx + 2, hy + 1, bw - 4, 2, PAL.mintLt);

    const lw = bw + 6;
    const lx = Math.floor((SCENE_W - lw) / 2);
    const ly = by - 9;
    outlineRect(ctx, lx, ly, lw, 12, PAL.berry);
    px(ctx, lx + 2, ly + 2, lw - 4, 4, PAL.pink);
    px(ctx, lx + 2, ly + 2, lw - 10, 2, PAL.blush);
    px(ctx, rx - 1, ly, 12, 12, PAL.ink);
    px(ctx, rx, ly + 1, 10, 10, PAL.mint);
    px(ctx, rx + 2, ly + 1, 2, 10, PAL.mintLt);

    const bowY = ly - 11;
    outlineRect(ctx, 64, bowY, 15, 11, PAL.mint);
    px(ctx, 66, bowY + 2, 10, 3, PAL.mintLt);
    outlineRect(ctx, 81, bowY, 15, 11, PAL.mint);
    px(ctx, 84, bowY + 2, 10, 3, PAL.mintLt);
    outlineRect(ctx, 75, bowY + 3, 10, 9, PAL.gold);
    px(ctx, 77, bowY + 5, 6, 2, PAL.butter);

    const tx = lx + lw - 6;
    const ty = by + 6;
    px(ctx, tx - 1, ty - 3, 2, 4, PAL.gold);
    outlineRect(ctx, tx - 4, ty, 16, 12, PAL.gold);
    px(ctx, tx - 2, ty + 2, 12, 8, PAL.butter);
    drawBitmap(ctx, DIGIT_1, tx - 1, ty + 3, 1, PAL.ink);
    drawBitmap(ctx, DIGIT_2, tx + 4, ty + 3, 1, PAL.ink);

    if (bf.dy <= -11 || bonusSparkleFrames > 0) {
      drawPixelStar(ctx, bx - 10, by - 6, tick % 4, PAL.gold);
      drawPixelStar(ctx, bx + bw + 10, by - 8, (tick + 2) % 4, PAL.cream);
      drawPixelStar(ctx, 58, bowY - 8, (tick + 1) % 4, PAL.mintLt);
      drawPixelStar(ctx, 104, bowY - 6, (tick + 3) % 4, PAL.blush);
    }
    drawPixelHeart(ctx, 28, 102 + (tick % 4 < 2 ? 0 : -2), PAL.berry);
    drawPixelHeart(ctx, 124, 106 + (tick % 4 < 2 ? -2 : 0), PAL.pink);
  }

  function drawCandleSprite(ctx, c, tick, blowLevel, isTapMode, isFirstLit) {
    const cx = c.x;
    const left = cx - 2;
    const top = c.baseY - 14;
    const col = CANDLE_COLORS[c.colorIdx];
    px(ctx, left, c.baseY, 6, 2, PAL.berry);
    outlineRect(ctx, left, top, 5, 14, col.body);
    px(ctx, left + 1, top + 1, 1, 12, col.hi);
    px(ctx, left + 1, top + 4, 3, 1, PAL.cream);
    px(ctx, left + 1, top + 8, 3, 1, PAL.cream);
    px(ctx, cx, top - 2, 1, 2, PAL.ink);

    if (c.lit) {
      const f = (tick + c.phase) % 4;
      const leaning = blowLevel > 0.2;
      const shift = blowLevel > 0.55 ? 3 : leaning ? 2 : 0;
      const fy = top - 3;
      if (!leaning) {
        px(ctx, cx - 3, top - 9, 7, 6, f % 2 === 0 ? PAL.butter : PAL.blush);
        const ts = f === 1 ? -1 : f === 3 ? 1 : 0;
        px(ctx, cx - 2, fy - 4, 5, 4, PAL.peach);
        px(ctx, cx - 1, fy - 6, 3, 2, PAL.peach);
        px(ctx, cx + ts, fy - 8 - (f === 2 ? 1 : 0), 1, 2 + (f === 2 ? 1 : 0), PAL.peach);
        px(ctx, cx - 1, fy - 4, 3, 3, PAL.gold);
        px(ctx, cx, fy - 6, 1, 2, PAL.gold);
        px(ctx, cx, fy - 3, 1, 2, PAL.cream);
      } else {
        px(ctx, cx - 1, fy - 3, 4 + shift, 3, PAL.peach);
        px(ctx, cx + shift, fy - 5, 3, 2, PAL.peach);
        px(ctx, cx, fy - 2, 2 + shift, 2, PAL.gold);
        px(ctx, cx + 1, fy - 2, 2, 1, PAL.cream);
      }
      if (isTapMode && isFirstLit) {
        const py = top - 16 + (tick % 4 < 2 ? 0 : 2);
        px(ctx, cx - 2, py + 2, 5, 1, PAL.ink);
        px(ctx, cx - 1, py + 3, 3, 1, PAL.ink);
        px(ctx, cx, py + 4, 1, 1, PAL.ink);
        px(ctx, cx - 1, py + 2, 3, 1, PAL.gold);
        px(ctx, cx, py, 1, 2, PAL.ink);
      }
    } else if (c.smokeAge >= 0 && c.smokeAge < 8) {
      const a = c.smokeAge;
      const sx = cx + (a % 2) + Math.floor(a / 3);
      const sy = top - 5 - a * 2;
      px(ctx, sx - 1, sy, 3, 2, a < 3 ? PAL.dusk : a < 6 ? PAL.lilac : PAL.cream);
      if (a < 6) px(ctx, sx, sy - 1, 2, 2, a < 3 ? PAL.lilac : PAL.cream);
    }
  }

  function drawStrawberry(ctx, x, y) {
    px(ctx, x - 2, y - 2, 5, 2, PAL.mint);
    px(ctx, x - 3, y, 7, 4, PAL.ink);
    px(ctx, x - 2, y, 5, 4, PAL.berry);
    px(ctx, x - 2, y + 4, 5, 2, PAL.ink);
    px(ctx, x - 1, y + 4, 3, 1, PAL.berry);
    px(ctx, x - 1, y + 1, 1, 1, PAL.blush);
    px(ctx, x + 1, y + 1, 1, 1, PAL.gold);
  }

  function drawCakeScene(ctx, st, tick) {
    const celeb = st.screen === "celebration";
    drawRoomBackdrop(ctx, tick, celeb);

    px(ctx, 42, 141, 76, 4, PAL.lilac);
    px(ctx, 50, 142, 60, 2, PAL.dusk);
    outlineRect(ctx, 54, 134, 52, 8, PAL.cream);
    px(ctx, 56, 136, 48, 2, PAL.skyLt);
    outlineRect(ctx, 70, 124, 20, 11, PAL.cream);
    px(ctx, 72, 125, 6, 9, PAL.skyLt);
    outlineRect(ctx, 10, 118, 140, 8, PAL.cream);
    px(ctx, 12, 120, 136, 2, PAL.skyLt);

    outlineRect(ctx, 16, 78, 128, 41, PAL.butter);
    px(ctx, 18, 113, 124, 4, PAL.gold);
    px(ctx, 18, 94, 124, 9, PAL.cream);
    px(ctx, 18, 97, 124, 4, PAL.berry);
    px(ctx, 18, 96, 124, 1, PAL.pink);
    for (let x = 18; x < 140; x += 8) {
      px(ctx, x, 115, 6, 4, PAL.ink);
      px(ctx, x + 1, 116, 4, 2, PAL.cream);
    }

    outlineRect(ctx, 14, 60, 132, 22, PAL.pink);
    px(ctx, 16, 62, 128, 14, PAL.blush);
    px(ctx, 16, 62, 128, 3, PAL.cream);

    const drips = [5, 8, 4, 9, 5, 7, 4, 10, 5, 8, 4, 7, 5, 8, 4, 6];
    drips.forEach((dh, i) => {
      const dx = 16 + i * 8;
      px(ctx, dx, 81, 8, dh + 1, PAL.ink);
      px(ctx, dx + 1, 80, 6, dh, PAL.pink);
      px(ctx, dx + 2, 80, 2, Math.max(1, dh - 2), PAL.blush);
    });

    [[22, 69, PAL.mint], [30, 72, PAL.sky], [40, 66, PAL.gold], [50, 73, PAL.berry],
      [66, 65, PAL.mint], [80, 67, PAL.sky], [94, 65, PAL.gold], [112, 72, PAL.mint],
      [122, 68, PAL.berry], [130, 71, PAL.gold]].forEach(([x, y, c]) => px(ctx, x, y, 2, 1, c));

    outlineRect(ctx, 68, 91, 24, 17, PAL.gold);
    px(ctx, 70, 93, 20, 13, PAL.butter);
    drawBitmap(ctx, DIGIT_1, 72, 95, 2, PAL.ink);
    drawBitmap(ctx, DIGIT_2, 80, 95, 2, PAL.ink);

    drawStrawberry(ctx, 80, 75);
    drawStrawberry(ctx, 20, 74);
    drawStrawberry(ctx, 140, 74);

    const firstLit = st.candles.findIndex((c) => c.lit);
    for (let i = 0; i < TOTAL_CANDLES; i++) {
      drawCandleSprite(ctx, st.candles[i], tick, st.blowVisualLevel, st.tapEnabled && st.screen === "cake", i === firstLit);
    }

    if (st.blowVisualLevel > 0.2 && st.screen === "cake") {
      const shift = (tick * 18) % 160;
      [42, 50, 58, 66].forEach((y, i) => {
        const wx = (shift + i * 37) % (SCENE_W + 24) - 24;
        px(ctx, wx, y, 18, 2, i % 2 === 0 ? PAL.cream : PAL.skyLt);
      });
    }
    if (celeb) {
      drawPixelStar(ctx, 30, 38, tick % 4, PAL.gold);
      drawPixelStar(ctx, 80, 28, (tick + 1) % 4, PAL.cream);
      drawPixelStar(ctx, 130, 38, (tick + 2) % 4, PAL.pink);
    }
  }

  // ---------------------------------------------------------
  // PART 2 Scenes: Secret Intro, Dusk/Night Garden, Envelope,
  // Gallant & Ibu Bouquet/Hug
  // ---------------------------------------------------------
  function drawSkyAndStars(ctx, tick, nightPhase) {
    // nightPhase: 0 (dusk) .. 3 (deep starry night)
    if (nightPhase === 0) {
      px(ctx, 0, 0, SCENE_W, 24, PAL.plum);
      ditherBand(ctx, 24, PAL.plum, PAL.dusk);
      px(ctx, 0, 25, SCENE_W, 20, PAL.dusk);
      ditherBand(ctx, 45, PAL.dusk, PAL.pink);
      px(ctx, 0, 46, SCENE_W, 18, PAL.pink);
      ditherBand(ctx, 64, PAL.pink, PAL.peach);
      px(ctx, 0, 65, SCENE_W, 16, PAL.peach);
      ditherBand(ctx, 81, PAL.peach, PAL.gold);
      px(ctx, 0, 82, SCENE_W, 18, PAL.gold);
      // Setting pixel sun
      px(ctx, 64, 68, 32, 24, PAL.butter);
      px(ctx, 68, 64, 24, 30, PAL.butter);
      px(ctx, 70, 68, 20, 20, PAL.cream);
      // Drifting pastel clouds
      const drift = Math.floor(tick / 4) % SCENE_W;
      const drawCloud = (cx, cy, c) => {
        const x = (cx + drift) % (SCENE_W + 30) - 20;
        px(ctx, x, cy, 18, 4, c);
        px(ctx, x + 4, cy - 3, 10, 3, c);
      };
      drawCloud(18, 34, PAL.blush);
      drawCloud(96, 28, PAL.lilac);
    } else if (nightPhase === 1) {
      px(ctx, 0, 0, SCENE_W, 44, PAL.ink);
      ditherBand(ctx, 44, PAL.ink, PAL.plum);
      px(ctx, 0, 45, SCENE_W, 26, PAL.plum);
      ditherBand(ctx, 71, PAL.plum, PAL.dusk);
      px(ctx, 0, 72, SCENE_W, 28, PAL.dusk);
    } else {
      px(ctx, 0, 0, SCENE_W, 60, PAL.ink);
      ditherBand(ctx, 60, PAL.ink, PAL.plum);
      px(ctx, 0, 61, SCENE_W, 40, PAL.plum);
      // Pixel crescent moon
      px(ctx, 126, 16, 14, 14, PAL.butter);
      px(ctx, 124, 18, 18, 10, PAL.butter);
      px(ctx, 126, 16, 12, 12, PAL.cream);
      px(ctx, 132, 14, 12, 12, PAL.ink);
      px(ctx, 130, 16, 12, 10, PAL.ink);
    }

    if (nightPhase >= 1) {
      const stars = [
        [16, 18, 0], [38, 12, 2], [62, 20, 1], [96, 14, 3],
        [114, 30, 1], [28, 40, 3], [146, 36, 0], [48, 52, 2], [118, 56, 2]
      ];
      stars.forEach(([x, y, o]) => drawPixelStar(ctx, x, y, (tick + o) % 4, o % 2 === 0 ? PAL.cream : PAL.gold));
    }
  }

  function drawGardenBase(ctx, tick, nightPhase) {
    drawSkyAndStars(ctx, tick, nightPhase);
    // Distant hills
    const hillCol = nightPhase >= 2 ? PAL.ink : PAL.dusk;
    px(ctx, 0, 86, 56, 16, hillCol);
    px(ctx, 10, 80, 34, 6, hillCol);
    px(ctx, 50, 88, 60, 14, hillCol);
    px(ctx, 104, 84, 56, 18, hillCol);
    px(ctx, 118, 78, 30, 6, hillCol);

    // Picket fence
    const fenceCol = nightPhase >= 2 ? PAL.lilac : PAL.cream;
    px(ctx, 0, 96, SCENE_W, 2, PAL.dusk);
    px(ctx, 0, 102, SCENE_W, 2, PAL.dusk);
    for (let x = 2; x < SCENE_W; x += 8) {
      px(ctx, x, 92, 4, 14, PAL.ink);
      px(ctx, x + 1, 93, 2, 12, fenceCol);
    }

    // Grass & twilight garden soil bed
    px(ctx, 0, 104, SCENE_W, 2, PAL.ink);
    px(ctx, 0, 106, SCENE_W, 10, PAL.mint);
    px(ctx, 0, 106, SCENE_W, 3, nightPhase >= 2 ? PAL.mint : PAL.mintLt);
    px(ctx, 0, 114, SCENE_W, 2, PAL.ink);
    px(ctx, 0, 116, SCENE_W, 36, PAL.plum);
    // Soil furrows & pixel stones
    for (let y = 120; y < 148; y += 8) {
      px(ctx, 8, y, SCENE_W - 16, 2, PAL.ink);
      px(ctx, 10, y + 2, SCENE_W - 20, 2, PAL.dusk);
    }
  }

  function drawPlantedFlower(ctx, f, spot, tick, nightPhase) {
    const x = spot.x;
    const baseY = spot.y;
    const sway = f.stage >= 3 && tick % 8 < 4 ? 1 : 0;

    // Ground mound
    px(ctx, x - 6, baseY, 12, 4, PAL.ink);
    px(ctx, x - 5, baseY + 1, 10, 2, PAL.peach);

    if (f.stage === 0) {
      // Unplanted glowing tap target spot
      if (tick % 4 < 2) {
        px(ctx, x - 4, baseY - 2, 8, 2, PAL.gold);
        drawPixelStar(ctx, x, baseY - 6, tick % 4, PAL.butter);
      } else {
        px(ctx, x - 3, baseY - 1, 6, 1, PAL.cream);
      }
      return;
    }

    // Sprout
    if (f.stage === 1) {
      px(ctx, x, baseY - 5, 2, 5, PAL.mint);
      px(ctx, x - 3, baseY - 6, 3, 2, PAL.mintLt);
      px(ctx, x + 2, baseY - 6, 3, 2, PAL.mintLt);
      return;
    }

    // Stem + Leaves
    const stemH = f.stage === 2 ? 12 : 20;
    const topY = baseY - stemH;
    px(ctx, x, topY, 2, stemH, PAL.mint);
    px(ctx, x - 5, baseY - 8, 5, 3, PAL.ink);
    px(ctx, x - 4, baseY - 7, 4, 2, PAL.mintLt);
    px(ctx, x + 2, baseY - 11, 5, 3, PAL.ink);
    px(ctx, x + 2, baseY - 10, 4, 2, PAL.mintLt);

    if (f.stage === 2) {
      // Closed bud
      outlineRect(ctx, x - 3, topY - 6, 6, 7, spot.petal);
      px(ctx, x - 2, topY - 5, 2, 3, spot.hi);
      return;
    }

    // Full blooming pixel flower (stage >= 3)
    const fx = x + sway;
    const fy = topY - 6;
    if (spot.type === "sunflower") {
      px(ctx, fx - 6, fy - 4, 14, 10, PAL.ink);
      px(ctx, fx - 4, fy - 6, 10, 14, PAL.ink);
      px(ctx, fx - 5, fy - 3, 12, 8, spot.petal);
      px(ctx, fx - 3, fy - 5, 8, 12, spot.petal);
      px(ctx, fx - 3, fy - 3, 8, 2, spot.hi);
      outlineRect(ctx, fx - 2, fy - 2, 6, 6, spot.center);
    } else if (spot.type === "tulip") {
      px(ctx, fx - 5, fy - 4, 12, 10, PAL.ink);
      px(ctx, fx - 4, fy - 3, 10, 8, spot.petal);
      px(ctx, fx - 4, fy - 5, 3, 3, spot.petal);
      px(ctx, fx, fy - 6, 2, 4, spot.hi);
      px(ctx, fx + 3, fy - 5, 3, 3, spot.petal);
      px(ctx, fx - 2, fy - 1, 2, 4, spot.hi);
    } else {
      // Rose / bluebell / camellia rosette
      px(ctx, fx - 5, fy - 5, 12, 12, PAL.ink);
      px(ctx, fx - 4, fy - 4, 10, 10, spot.petal);
      px(ctx, fx - 2, fy - 4, 4, 2, spot.hi);
      px(ctx, fx - 4, fy - 2, 2, 4, spot.hi);
      outlineRect(ctx, fx - 1, fy - 1, 4, 4, spot.center);
    }

    // Subtle sparkle on bloomed flower at night
    if (nightPhase >= 2 && (tick + x) % 12 < 2) {
      drawPixelStar(ctx, fx + 5, fy - 6, 2, PAL.cream);
    }
  }

  function drawFireflies(ctx, fireflies, tick) {
    for (let i = 0; i < fireflies.length; i++) {
      const ff = fireflies[i];
      const twinkle = (tick + ff.phase) % 4;
      const gx = Math.round(ff.x);
      const gy = Math.round(ff.y);
      if (twinkle === 0) {
        px(ctx, gx - 1, gy - 1, 3, 3, PAL.butter);
        px(ctx, gx, gy, 1, 1, PAL.cream);
      } else {
        px(ctx, gx - 1, gy, 3, 1, PAL.gold);
        px(ctx, gx, gy - 1, 1, 3, PAL.gold);
        px(ctx, gx, gy, 1, 1, PAL.cream);
      }
    }
  }

  function drawBonusIntroScene(ctx, tick) {
    px(ctx, 0, 0, SCENE_W, SCENE_H, PAL.ink);
    [[20, 22, 0], [42, 40, 2], [134, 26, 1], [118, 54, 3], [28, 118, 1], [140, 110, 2], [80, 18, 2]]
      .forEach(([x, y, o]) => drawPixelStar(ctx, x, y, (tick + o) % 4, o % 2 === 0 ? PAL.gold : PAL.cream));

    const floatY = tick % 8 < 4 ? 0 : -3;
    const ex = 50;
    const ey = 58 + floatY;
    // Glow halo
    px(ctx, ex - 6, ey - 6, 72, 50, PAL.plum);
    // Secret envelope with wax heart seal
    outlineRect(ctx, ex, ey, 60, 38, PAL.cream);
    for (let i = 0; i < 18; i++) {
      px(ctx, ex + 2 + i, ey + 2 + i, 2, 2, PAL.lilac);
      px(ctx, ex + 56 - i, ey + 2 + i, 2, 2, PAL.lilac);
    }
    px(ctx, ex + 18, ey + 18, 24, 2, PAL.lilac);
    // Wax heart seal
    drawPixelHeart(ctx, ex + 23, ey + 14, PAL.berry, 2);
    if (tick % 4 < 2) {
      drawPixelStar(ctx, ex - 8, ey + 6, 2, PAL.pink);
      drawPixelStar(ctx, ex + 66, ey + 22, 2, PAL.gold);
    }
  }

  function drawGardenScene(ctx, st, tick) {
    drawGardenBase(ctx, tick, st.nightPhase);
    for (let i = 0; i < FLOWER_SPOTS.length; i++) {
      drawPlantedFlower(ctx, st.flowers[i], FLOWER_SPOTS[i], tick, st.nightPhase);
    }
    if (st.nightPhase >= 2 && st.fireflies.length) {
      drawFireflies(ctx, st.fireflies, tick);
    }
  }

  function drawLetterScene(ctx, st, tick) {
    px(ctx, 0, 0, SCENE_W, SCENE_H, PAL.ink);
    [[18, 20, 0], [140, 22, 2], [32, 46, 1], [128, 48, 3], [22, 128, 2], [138, 124, 1]]
      .forEach(([x, y, o]) => drawPixelStar(ctx, x, y, (tick + o) % 4, o % 2 === 0 ? PAL.gold : PAL.cream));

    const open = st.envelopeFrame; // 0..6
    const ex = 40;
    const ey = 74;
    // Envelope back body
    outlineRect(ctx, ex, ey, 80, 50, PAL.blush);

    // Rising letter paper sheet inside
    const sheetRise = Math.min(46, open * 8);
    outlineRect(ctx, ex + 8, ey + 6 - sheetRise, 64, 54, PAL.butter);
    for (let row = 0; row < 5; row++) {
      px(ctx, ex + 16, ey + 16 - sheetRise + row * 7, row === 4 ? 26 : 48, 2, PAL.dusk);
    }
    drawPixelHeart(ctx, ex + 60, ey + 42 - sheetRise, PAL.berry, 1);

    // Envelope front V-pocket
    outlineRect(ctx, ex, ey + 2, 80, 48, PAL.cream);
    for (let i = 0; i < 24; i++) {
      px(ctx, ex + 2 + i * 1.5, ey + 4 + i, 2, 2, PAL.lilac);
      px(ctx, ex + 76 - i * 1.5, ey + 4 + i, 2, 2, PAL.lilac);
    }

    // Flap opening upward
    if (open < 3) {
      px(ctx, ex + 4, ey + 4, 72, 12 - open * 3, PAL.blush);
      drawPixelHeart(ctx, ex + 33, ey + 10, PAL.berry, 2);
    } else {
      px(ctx, ex + 4, ey - 24, 72, 26, PAL.ink);
      px(ctx, ex + 6, ey - 22, 68, 22, PAL.blush);
      drawPixelStar(ctx, 80, 14, tick % 4, PAL.gold);
      drawPixelStar(ctx, 36, 36, (tick + 2) % 4, PAL.pink);
      drawPixelStar(ctx, 124, 34, (tick + 1) % 4, PAL.cream);
    }
  }

  function drawPersonSprite(ctx, x, y, opts) {
    // Simple expressive 16-bit character (~22x42 logical)
    // Shoes
    px(ctx, x - 7, y + 36, 6, 4, PAL.ink);
    px(ctx, x + 1, y + 36, 6, 4, PAL.ink);
    // Legs / skirt
    if (opts.skirt) {
      outlineRect(ctx, x - 9, y + 24, 18, 13, opts.lower);
    } else {
      outlineRect(ctx, x - 7, y + 24, 6, 13, opts.lower);
      outlineRect(ctx, x + 1, y + 24, 6, 13, opts.lower);
    }
    // Torso
    outlineRect(ctx, x - 9, y + 10, 18, 16, opts.shirt);
    px(ctx, x - 7, y + 12, 4, 12, opts.shirtHi);
    if (opts.cardigan) {
      px(ctx, x - 3, y + 12, 6, 12, PAL.cream);
    }
    // Head
    outlineRect(ctx, x - 8, y - 8, 16, 18, PAL.butter);
    // Hair
    px(ctx, x - 9, y - 11, 18, 7, PAL.ink);
    px(ctx, x - 8, y - 10, 16, 5, PAL.plum);
    if (opts.longHair) {
      px(ctx, x - 10, y - 4, 3, 14, PAL.plum);
      px(ctx, x + 7, y - 4, 3, 14, PAL.plum);
      px(ctx, x + 5, y - 7, 3, 2, PAL.gold); // hair clip
    }
    // Rosy cheeks & smiling eyes
    px(ctx, x - 6, y + 2, 2, 2, PAL.pink);
    px(ctx, x + 4, y + 2, 2, 2, PAL.pink);
    if (opts.happyClosed) {
      px(ctx, x - 5, y - 1, 3, 1, PAL.ink);
      px(ctx, x + 2, y - 1, 3, 1, PAL.ink);
    } else {
      px(ctx, x - 5, y - 2, 2, 3, PAL.ink);
      px(ctx, x + 3, y - 2, 2, 3, PAL.ink);
    }
    px(ctx, x - 2, y + 4, 4, 1, PAL.berry);
  }

  function drawBouquetSprite(ctx, x, y, tick) {
    // Paper wrap cone
    px(ctx, x - 4, y + 6, 9, 10, PAL.ink);
    px(ctx, x - 3, y + 6, 7, 8, PAL.butter);
    px(ctx, x - 1, y + 10, 3, 4, PAL.mint);
    px(ctx, x - 2, y + 11, 5, 2, PAL.berry); // ribbon
    // Flower heads cluster
    const sway = tick % 8 < 4 ? 0 : 1;
    outlineRect(ctx, x - 7, y - 2 + sway, 6, 6, PAL.berry);
    outlineRect(ctx, x + 1, y - 3, 6, 6, PAL.gold);
    outlineRect(ctx, x - 3, y - 6, 6, 6, PAL.pink);
    px(ctx, x - 1, y - 4, 2, 2, PAL.cream);
    px(ctx, x + 3, y - 1, 2, 2, PAL.butter);
  }

  function drawBouquetScene(ctx, st, tick) {
    drawGardenBase(ctx, tick, 3);
    // Background 5 blooming flowers along sides
    FLOWER_SPOTS.forEach((spot, i) => {
      if (i === 0 || i === 4) {
        drawPlantedFlower(ctx, { stage: 3 }, spot, tick, 3);
      }
    });
    // Soft pulsing firefly heart in sky
    drawFireflies(ctx, st.fireflies, tick);

    if (!st.hugged) {
      const bob = tick % 8 < 4 ? 0 : -1;
      // Gallant (left) holding bouquet out to Ibu (right)
      drawPersonSprite(ctx, 56, 94 + bob, {
        shirt: PAL.sky, shirtHi: PAL.skyLt, lower: PAL.plum,
        skirt: false, longHair: false, cardigan: false, happyClosed: false
      });
      // Extended arm
      outlineRect(ctx, 64, 108 + bob, 14, 5, PAL.sky);
      drawBouquetSprite(ctx, 79, 102 + bob, tick);

      // Ibu (right)
      drawPersonSprite(ctx, 104, 92, {
        shirt: PAL.pink, shirtHi: PAL.blush, lower: PAL.dusk,
        skirt: true, longHair: true, cardigan: true, happyClosed: false
      });
      drawPixelStar(ctx, 80, 82, tick % 4, PAL.gold);
    } else {
      // Warm Hug Pose!
      const bob = tick % 8 < 4 ? 0 : -1;
      drawPersonSprite(ctx, 71, 94 + bob, {
        shirt: PAL.sky, shirtHi: PAL.skyLt, lower: PAL.plum,
        skirt: false, longHair: false, cardigan: false, happyClosed: true
      });
      drawPersonSprite(ctx, 89, 92 + bob, {
        shirt: PAL.pink, shirtHi: PAL.blush, lower: PAL.dusk,
        skirt: true, longHair: true, cardigan: true, happyClosed: true
      });
      // Hug arm across
      outlineRect(ctx, 71, 108 + bob, 18, 5, PAL.pink);
      // Small bouquet tucked happily beside Ibu
      drawBouquetSprite(ctx, 105, 106 + bob, tick);
      // Rising pixel hearts above them
      const hOff = (tick * 3) % 26;
      drawPixelHeart(ctx, 62, 74 - hOff, PAL.berry, 1);
      drawPixelHeart(ctx, 76, 68 - ((hOff + 10) % 26), PAL.pink, 2);
      drawPixelHeart(ctx, 94, 72 - ((hOff + 18) % 26), PAL.gold, 1);
    }
  }

  // ---------------------------------------------------------
  // Small Icon & TV Canvases
  // ---------------------------------------------------------
  function drawMuteIcon(canvas, isMuted) {
    const ctx = prepCtx(canvas);
    ctx.clearRect(0, 0, 14, 14);
    px(ctx, 1, 5, 3, 4, PAL.ink);
    px(ctx, 4, 4, 2, 6, PAL.ink);
    px(ctx, 6, 2, 2, 10, PAL.ink);
    px(ctx, 2, 6, 2, 2, PAL.gold);
    px(ctx, 4, 5, 2, 4, PAL.gold);
    px(ctx, 6, 3, 1, 8, PAL.butter);
    if (isMuted) {
      [[9, 4], [10, 5], [11, 6], [11, 7], [10, 8], [9, 9], [13, 4], [12, 5], [12, 8], [13, 9]]
        .forEach(([x, y]) => px(ctx, x, y, 1, 1, PAL.berry));
    } else {
      px(ctx, 9, 5, 1, 4, PAL.mint);
      px(ctx, 11, 4, 1, 6, PAL.ink);
      px(ctx, 12, 3, 1, 8, PAL.sky);
    }
  }

  function drawTvAntenna(canvas, tick) {
    const ctx = prepCtx(canvas);
    ctx.clearRect(0, 0, 160, 26);
    outlineRect(ctx, 66, 20, 28, 6, PAL.plum);
    px(ctx, 68, 21, 24, 2, PAL.lilac);
    for (let i = 0; i < 16; i++) {
      px(ctx, 74 - i, 19 - i, 2, 2, PAL.ink);
      px(ctx, 84 + i, 19 - i, 2, 2, PAL.ink);
    }
    outlineRect(ctx, 54, 1, 6, 6, PAL.gold);
    outlineRect(ctx, 100, 1, 6, 6, PAL.gold);
    drawPixelStar(ctx, 48, 4, tick % 4, PAL.mintLt);
    drawPixelStar(ctx, 112, 4, (tick + 2) % 4, PAL.blush);
  }

  function drawTvControls(canvas, tick) {
    const ctx = prepCtx(canvas);
    ctx.clearRect(0, 0, 160, 22);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 10; c++) {
        px(ctx, 6 + c * 5, 5 + r * 5, 3, 2, PAL.ink);
        px(ctx, 6 + c * 5, 7 + r * 5, 3, 1, PAL.lilac);
      }
    }
    outlineRect(ctx, 62, 5, 32, 12, PAL.cream);
    px(ctx, 64, 7, 4, 8, PAL.berry);
    px(ctx, 70, 7, 4, 8, PAL.gold);
    px(ctx, 76, 7, 4, 8, PAL.mint);
    px(ctx, 82, 7, 4, 8, PAL.sky);
    px(ctx, 88, 9, 4, 4, PAL.ink);
    px(ctx, 89, 10, 2, 2, tick % 8 < 4 ? PAL.mintLt : PAL.mint);
    outlineRect(ctx, 100, 7, 8, 8, PAL.berry);
    outlineRect(ctx, 110, 7, 8, 8, PAL.gold);
    outlineRect(ctx, 120, 7, 8, 8, PAL.mint);
    outlineRect(ctx, 134, 4, 11, 14, PAL.cream);
    px(ctx, 139, 6, 2, 10, PAL.plum);
    outlineRect(ctx, 147, 4, 11, 14, PAL.cream);
    px(ctx, 149, 10, 7, 2, PAL.plum);
  }

  function drawTvStatic(canvas, tick) {
    const ctx = prepCtx(canvas);
    const tones = [PAL.ink, PAL.plum, PAL.dusk, PAL.lilac, PAL.lavender];
    for (let y = 0; y < canvas.height; y += 4) {
      for (let x = 0; x < canvas.width; x += 4) {
        const n = Math.abs(Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233 + tick * 4.13) * 43758.5453);
        px(ctx, x, y, 4, 4, tones[Math.floor((n - Math.floor(n)) * tones.length)]);
      }
    }
    px(ctx, 0, (tick * 8) % canvas.height, canvas.width, 4, PAL.lavender);
  }

  function drawPolaroidFallback(canvas, tick) {
    const ctx = prepCtx(canvas);
    px(ctx, 0, 0, 120, 90, PAL.plum);
    ditherBand(ctx, 30, PAL.plum, PAL.dusk);
    [[14, 14, 0], [104, 18, 2], [22, 62, 1], [96, 58, 3]]
      .forEach(([x, y, o]) => drawPixelStar(ctx, x, y, (tick + o) % 4, PAL.gold));
    outlineRect(ctx, 34, 24, 52, 34, PAL.cream);
    outlineRect(ctx, 46, 18, 28, 8, PAL.pink);
    outlineRect(ctx, 49, 30, 22, 22, PAL.ink);
    drawPixelHeart(ctx, 53, 35, PAL.berry, 1);
    px(ctx, 76, 28, 6, 4, PAL.gold);
  }

  // ---------------------------------------------------------
  // Overlay Particle Engine (Blocky Confetti & Rising Hearts)
  // ---------------------------------------------------------
  class OverlayParticles {
    constructor(canvas) {
      this.canvas = canvas;
      this.mode = "off"; // off | confetti | hearts
      this.items = [];
      this.colors = [PAL.pink, PAL.mint, PAL.gold, PAL.sky, PAL.berry, PAL.peach, PAL.mintLt, PAL.cream];
      this.resize();
    }

    resize() {
      const vw = Math.max(320, window.innerWidth);
      const vh = Math.max(480, window.innerHeight);
      this.canvas.width = CONFETTI_W;
      this.canvas.height = Math.max(200, Math.round(CONFETTI_W * (vh / vw)));
    }

    startConfetti() {
      this.resize();
      this.mode = "confetti";
      const h = this.canvas.height;
      this.items = Array.from({ length: 68 }, (_, i) => ({
        x: Math.floor(Math.random() * CONFETTI_W),
        y: Math.floor(Math.random() * h) - h * 0.5,
        w: Math.random() > 0.45 ? 3 : 2,
        h: Math.random() > 0.5 ? 3 : 2,
        vy: 3 + Math.floor(Math.random() * 4),
        phase: Math.floor(Math.random() * 8),
        color: this.colors[i % this.colors.length]
      }));
      this.render();
    }

    startHearts() {
      this.resize();
      this.mode = "hearts";
      const h = this.canvas.height;
      const hCols = [PAL.berry, PAL.pink, PAL.blush, PAL.gold];
      this.items = Array.from({ length: 24 }, (_, i) => ({
        x: Math.floor(Math.random() * (CONFETTI_W - 10)),
        y: Math.floor(Math.random() * h) + 20,
        vy: 2 + Math.floor(Math.random() * 3),
        phase: Math.floor(Math.random() * 8),
        color: hCols[i % hCols.length]
      }));
      this.render();
    }

    stop() {
      this.mode = "off";
      this.items = [];
      prepCtx(this.canvas).clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    step(tick) {
      if (this.mode === "off") return;
      const w = this.canvas.width;
      const h = this.canvas.height;
      for (const p of this.items) {
        const sway = (tick + p.phase) % 8 < 4 ? 1 : -1;
        p.x = (p.x + sway + w) % w;
        if (this.mode === "confetti") {
          p.y += p.vy;
          if (p.y > h + 4) { p.y = -4; p.x = Math.floor(Math.random() * w); }
        } else {
          p.y -= p.vy;
          if (p.y < -10) { p.y = h + 6; p.x = Math.floor(Math.random() * (w - 10)); }
        }
      }
      this.render();
    }

    render() {
      const ctx = prepCtx(this.canvas);
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      if (this.mode === "confetti") {
        for (const p of this.items) {
          px(ctx, p.x, p.y, p.w, p.h, p.color);
          if (p.w === 3 && p.h === 3) px(ctx, p.x, p.y, 1, 1, PAL.cream);
        }
      } else if (this.mode === "hearts") {
        for (const p of this.items) drawPixelHeart(ctx, p.x, p.y, p.color, 1);
      }
    }
  }

  // ---------------------------------------------------------
  // RPG Typewriter Utility (supports tap-to-finish)
  // ---------------------------------------------------------
  class Typewriter {
    constructor(audioEngine) {
      this.audioEngine = audioEngine;
      this.active = new Map();
    }

    type(el, cursor, text, charMs = 28) {
      this.cancel(el);
      el.textContent = "";
      if (cursor) cursor.style.visibility = "hidden";
      let idx = 0;
      const id = window.setInterval(() => {
        idx += 1;
        el.textContent = text.slice(0, idx);
        const ch = text[idx - 1];
        if (ch && ch !== " " && ch !== "\n" && idx % 3 === 0) {
          this.audioEngine.playBlip();
        }
        if (idx >= text.length) {
          window.clearInterval(id);
          this.active.delete(el);
          if (cursor) cursor.style.visibility = "visible";
        }
      }, charMs);
      this.active.set(el, { id, text, cursor });
    }

    finishNow(el) {
      const entry = this.active.get(el);
      if (!entry) return false;
      window.clearInterval(entry.id);
      el.textContent = entry.text;
      if (entry.cursor) entry.cursor.style.visibility = "visible";
      this.active.delete(el);
      return true;
    }

    cancel(el) {
      const entry = this.active.get(el);
      if (entry) {
        window.clearInterval(entry.id);
        this.active.delete(el);
      }
    }

    cancelAll() {
      for (const e of this.active.values()) window.clearInterval(e.id);
      this.active.clear();
    }
  }

  // ---------------------------------------------------------
  // DOM Bindings & App State
  // ---------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  const dom = {
    hudBadgeText: $("hud-badge-text"),
    footerText: $("footer-text"),
    btnMute: $("btn-mute"),
    muteIconCanvas: $("mute-icon-canvas"),
    muteLabel: $("mute-label"),
    sceneCanvas: $("scene-canvas"),
    confettiCanvas: $("confetti-canvas"),
    photoSong: $("photo-song"),

    // Screens
    screenTitle: $("screen-title"),
    screenCake: $("screen-cake"),
    screenVideo: $("screen-video"),
    screenBonusIntro: $("screen-bonus-intro"),
    screenGarden: $("screen-garden"),
    screenLetter: $("screen-letter"),
    screenPhotos: $("screen-photos"),
    screenBouquet: $("screen-bouquet"),

    // Canvas Slots
    titleSceneSlot: $("title-scene-slot"),
    cakeSceneSlot: $("cake-scene-slot"),
    bonusIntroSceneSlot: $("bonus-intro-scene-slot"),
    gardenSceneSlot: $("garden-scene-slot"),
    letterSceneSlot: $("letter-scene-slot"),
    bouquetSceneSlot: $("bouquet-scene-slot"),

    // Title
    titleHeading: $("title-heading"),
    titleDialogView: $("title-dialog-view"),
    titleDialogText: $("title-dialog-text"),
    titleDialogCursor: $("title-dialog-cursor"),
    btnStart: $("btn-start"),
    audioUnlockHint: $("audio-unlock-hint"),
    micPromptView: $("mic-prompt-view"),
    micPromptText: $("mic-prompt-text"),
    micPromptCursor: $("mic-prompt-cursor"),
    btnAllowMic: $("btn-allow-mic"),
    btnSkipMic: $("btn-skip-mic"),

    // Cake
    candleCount: $("candle-count"),
    modeChip: $("mode-chip"),
    modeLabel: $("mode-label"),
    celebrationBanner: $("celebration-banner"),
    celebrationBannerText: $("celebration-banner-text"),
    calibrationMeter: $("calibration-meter"),
    calibrationPercent: $("calibration-percent"),
    calibrationBar: $("calibration-bar"),
    calibrationFill: $("calibration-fill"),
    blowMeter: $("blow-meter"),
    blowMeterStatus: $("blow-meter-status"),
    blowSegments: Array.from(document.querySelectorAll("#blow-segments .seg")),
    fallbackCountdown: $("fallback-countdown"),
    cakeDialogText: $("cake-dialog-text"),
    cakeDialogCursor: $("cake-dialog-cursor"),
    tapHint: $("tap-hint"),
    btnSeeSurprise: $("btn-see-surprise"),

    // Video
    videoHeading: $("video-heading"),
    tvAntennaCanvas: $("tv-antenna-canvas"),
    tvControlsCanvas: $("tv-controls-canvas"),
    tvStaticCanvas: $("tv-static-canvas"),
    surpriseVideo: $("surprise-video"),
    videoErrorBox: $("video-error-box"),
    btnRetryVideo: $("btn-retry-video"),
    videoDialogText: $("video-dialog-text"),
    videoDialogCursor: $("video-dialog-cursor"),
    btnSkipVideo: $("btn-skip-video"),
    btnBonusLevel: $("btn-bonus-level"),

    // Bonus Intro
    bonusIntroHeading: $("bonus-intro-heading"),
    bonusIntroText: $("bonus-intro-text"),
    bonusIntroCursor: $("bonus-intro-cursor"),
    btnImMom: $("btn-im-mom"),

    // Garden
    gardenHeading: $("garden-heading"),
    flowerCount: $("flower-count"),
    gardenModeChip: $("garden-mode-chip"),
    gardenModeLabel: $("garden-mode-label"),
    gardenDialogText: $("garden-dialog-text"),
    gardenDialogCursor: $("garden-dialog-cursor"),
    gardenHint: $("garden-hint"),
    btnOpenLetter: $("btn-open-letter"),

    // Letter
    letterHeading: $("letter-heading"),
    letterDateTag: $("letter-date-tag"),
    letterBox: $("letter-box"),
    letterDialogText: $("letter-dialog-text"),
    letterDialogCursor: $("letter-dialog-cursor"),
    letterSkipHint: $("letter-skip-hint"),
    btnSeePhotos: $("btn-see-photos"),

    // Photos
    photosHeading: $("photos-heading"),
    polaroidCard: $("polaroid-card"),
    polaroidPhoto: $("polaroid-photo"),
    polaroidFallback: $("polaroid-fallback"),
    polaroidFallbackCanvas: $("polaroid-fallback-canvas"),
    polaroidFallbackMsg: $("polaroid-fallback-msg"),
    polaroidCaption: $("polaroid-caption"),
    polaroidDotsContainer: $("polaroid-dots"),
    polaroidDots: [],
    photoHint: $("photo-hint"),
    songStatusText: $("song-status-text"),
    btnToBouquet: $("btn-to-bouquet"),

    // Bouquet
    achievementText: $("achievement-text"),
    bouquetDialogText: $("bouquet-dialog-text"),
    bouquetDialogCursor: $("bouquet-dialog-cursor"),
    btnHug: $("btn-hug"),
    btnPlayAgain: $("btn-play-again")
  };

  // Apply CONFIG static labels
  dom.titleHeading.innerHTML = CONFIG.birthday.heading.replace("\n", "<br />");
  dom.btnStart.textContent = "▶ " + CONFIG.birthday.startBtn;
  dom.btnAllowMic.textContent = "▶ " + CONFIG.birthday.allowMicBtn;
  dom.btnSkipMic.textContent = CONFIG.birthday.skipMicBtn;
  dom.celebrationBannerText.textContent = CONFIG.birthday.celebrationBanner;
  dom.btnSeeSurprise.textContent = "▶ " + CONFIG.birthday.seeSurpriseBtn;
  dom.videoHeading.innerHTML = CONFIG.birthday.videoHeading.replace("\n", "<br />");
  dom.surpriseVideo.setAttribute("src", CONFIG.files.video);
  dom.btnSkipVideo.textContent = CONFIG.birthday.skipVideoBtn;
  dom.btnBonusLevel.textContent = "▶ " + CONFIG.birthday.bonusLevelBtn;

  dom.bonusIntroHeading.textContent = CONFIG.bonus.secretHeading;
  dom.btnImMom.textContent = "▶ " + CONFIG.bonus.secretBtn;
  dom.gardenHeading.textContent = CONFIG.bonus.gardenHeading;
  dom.gardenHint.textContent = CONFIG.bonus.gardenHint;
  dom.btnOpenLetter.textContent = "▶ " + CONFIG.bonus.openLetterBtn;
  dom.letterHeading.textContent = CONFIG.bonus.letterHeading;
  dom.letterDateTag.textContent = CONFIG.bonus.letterDate;
  dom.btnSeePhotos.textContent = "▶ " + CONFIG.bonus.seePhotosBtn;
  dom.photosHeading.textContent = CONFIG.bonus.photosHeading;
  dom.photoHint.textContent = CONFIG.bonus.photoHint;
  dom.btnToBouquet.textContent = "▶ " + CONFIG.bonus.toBouquetBtn;
  if (dom.polaroidDotsContainer) {
    dom.polaroidDotsContainer.innerHTML = "";
    dom.polaroidDots = CONFIG.bonus.photos.map((_, idx) => {
      const dot = document.createElement("span");
      dot.className = "pdot" + (idx === 0 ? " is-active" : "");
      dom.polaroidDotsContainer.appendChild(dot);
      return dot;
    });
  }
  dom.achievementText.textContent = CONFIG.bonus.achievementTitle;
  dom.btnHug.textContent = "▶ " + CONFIG.bonus.hugBtn;
  dom.btnPlayAgain.textContent = "▶ " + CONFIG.bonus.playAgainBtn;

  const audio = new AudioEngine();
  const song = new SongPlayer(dom.photoSong, audio);
  song.onStateChange = syncAudioHint;
  const typer = new Typewriter(audio);
  const particles = new OverlayParticles(dom.confettiCanvas);

  const state = {
    screen: "title", // title | cake | celebration | video | bonus-intro | garden | letter | photos | bouquet
    candles: [],
    tapEnabled: false,
    blowVisualLevel: 0,
    giftSparkleFrames: 0,
    videoErrored: false,
    videoUnlockedBonus: false,

    flowers: [],
    plantedCount: 0,
    nightPhase: 0,
    nightTimerId: null,
    fireflies: [],
    envelopeFrame: 0,

    photoIndex: 0,
    photoTimerId: null,
    photoFadeTimeoutId: null,
    celebrationMusicTimerId: null,
    hugged: false,

    spriteTick: 0,
    lastFrameTime: 0
  };

  function createFreshCandles() {
    return CANDLE_LAYOUT.map((c, idx) => ({ ...c, id: idx, lit: true, smokeAge: -1 }));
  }

  function createFreshFlowers() {
    return FLOWER_SPOTS.map(() => ({ stage: 0 })); // 0 empty, 1 sprout, 2 bud, 3 bloom
  }

  function createFireflies(gatherImmediately) {
    return HEART_TARGETS.map(([tx, ty], i) => ({
      x: gatherImmediately ? tx : Math.floor(Math.random() * SCENE_W),
      y: gatherImmediately ? ty : 10 + Math.floor(Math.random() * 82),
      tx,
      ty,
      phase: i % 4
    }));
  }

  function litCount() {
    return state.candles.reduce((s, c) => s + (c.lit ? 1 : 0), 0);
  }

  function setModeChip(el, chipEl, label, cls) {
    el.textContent = label;
    chipEl.className = "stat-chip " + (cls || "stat-chip--mode");
  }

  function setTheme(isDark) {
    document.body.classList.toggle("is-dark-theme", isDark);
    dom.hudBadgeText.textContent = isDark ? CONFIG.bonus.hudLabel : CONFIG.birthday.hudLabel;
    dom.footerText.textContent = isDark ? CONFIG.bonus.footer : CONFIG.birthday.footer;
  }

  function clearBonusTimers() {
    if (state.nightTimerId !== null) {
      window.clearTimeout(state.nightTimerId);
      state.nightTimerId = null;
    }
    if (state.photoTimerId !== null) {
      window.clearTimeout(state.photoTimerId);
      state.photoTimerId = null;
    }
    if (state.photoFadeTimeoutId !== null) {
      window.clearTimeout(state.photoFadeTimeoutId);
      state.photoFadeTimeoutId = null;
    }
  }

  function showOnlyScreen(target) {
    const map = {
      title: dom.screenTitle,
      cake: dom.screenCake,
      celebration: dom.screenCake,
      video: dom.screenVideo,
      "bonus-intro": dom.screenBonusIntro,
      garden: dom.screenGarden,
      letter: dom.screenLetter,
      photos: dom.screenPhotos,
      bouquet: dom.screenBouquet
    };
    Object.values(map).forEach((el) => {
      el.hidden = true;
      el.classList.remove("screen--active");
    });
    const active = map[target];
    if (active) {
      active.hidden = false;
      active.classList.add("screen--active");
    }
  }

  function syncAudioHint() {
    if (!dom.audioUnlockHint) return;
    dom.audioUnlockHint.hidden = state.screen !== "title" || audio.muted || song.isActive() || !song.available;
  }

  function clearCelebrationMusicTimer() {
    if (state.celebrationMusicTimerId !== null) {
      window.clearTimeout(state.celebrationMusicTimerId);
      state.celebrationMusicTimerId = null;
    }
  }

  // Unlock both Web Audio & lagu.mp3 on very first user gesture on HP
  function unlockAllAudio() {
    audio.unlock();
    if (!audio.muted) {
      song.ensurePlaying(600, true);
    }
  }

  const FIRST_GESTURE_EVENTS = ["click", "touchend", "keydown"];
  function handleFirstGesture(ev) {
    if (song.isAudiblyReady()) {
      for (const evt of FIRST_GESTURE_EVENTS) {
        window.removeEventListener(evt, handleFirstGesture, { capture: true });
      }
      return;
    }
    if (ev.target && typeof ev.target.closest === "function" && ev.target.closest("#btn-mute")) {
      return;
    }
    audio.unlock();
    if (!audio.muted && song.suspendReasons.size === 0) {
      song.ensurePlaying(600, true);
    }
  }
  for (const evt of FIRST_GESTURE_EVENTS) {
    window.addEventListener(evt, handleFirstGesture, { capture: true });
  }

  // ---------------------------------------------------------
  // Mic Detector Setup
  // ---------------------------------------------------------
  const mic = new MicBlowDetector(audio, {
    onCalibrationStart() {
      dom.calibrationMeter.hidden = false;
      dom.blowMeter.hidden = true;
      dom.tapHint.hidden = true;
      setModeChip(dom.modeLabel, dom.modeChip, "KALIBRASI", "stat-chip--mode");
      typer.type(dom.cakeDialogText, dom.cakeDialogCursor, CONFIG.birthday.calibrating, 24);
    },
    onCalibrationProgress(pct) {
      dom.calibrationPercent.textContent = `${pct}%`;
      dom.calibrationFill.style.width = `${pct}%`;
      dom.calibrationBar.setAttribute("aria-valuenow", String(pct));
    },
    onCalibrationComplete() {
      dom.calibrationMeter.hidden = true;
      dom.blowMeter.hidden = false;
      dom.fallbackCountdown.hidden = false;
      dom.fallbackCountdown.textContent = "Mode ketuk aktif dalam 10 detik jika belum terdeteksi.";
      setModeChip(dom.modeLabel, dom.modeChip, "TIUP SEKARANG", "stat-chip--mode");
      typer.type(dom.cakeDialogText, dom.cakeDialogCursor, CONFIG.birthday.wishPrompt, 26);
    },
    onBlowLevel(level, isBlowing) {
      state.blowVisualLevel = level;
      const n = Math.round(level * dom.blowSegments.length);
      dom.blowSegments.forEach((seg, i) => {
        seg.className = "seg" + (i < n ? (i >= 7 ? " seg--high" : i >= 4 ? " seg--mid" : " seg--on") : "");
      });
      dom.blowMeterStatus.textContent = isBlowing ? "MENIUP!" : "MENDENGARKAN";
    },
    onExtinguishStep() {
      for (const idx of EXTINGUISH_ORDER) {
        if (state.candles[idx] && state.candles[idx].lit) {
          extinguishCandleByIndex(idx, "mic");
          return;
        }
      }
    },
    onFallbackTick(secsLeft) {
      if (!state.tapEnabled) {
        dom.fallbackCountdown.textContent = `Mode ketuk aktif dalam ${secsLeft} detik jika belum terdeteksi.`;
      }
    },
    onFallbackReady() {
      state.tapEnabled = true;
      dom.fallbackCountdown.textContent = "Atau ketuk langsung lilin di kue!";
      dom.tapHint.hidden = false;
      setModeChip(dom.modeLabel, dom.modeChip, "TIUP / KETUK", "stat-chip--tap");
      typer.type(dom.cakeDialogText, dom.cakeDialogCursor, CONFIG.birthday.fallbackPrompt, 24);
      renderScene();
    },
    onError(reason) {
      enterTapOnlyMode(reason);
    }
  });

  function enterTapOnlyMode(reason) {
    mic.stop();
    song.resumeFrom("mic", 600);
    state.tapEnabled = true;
    state.blowVisualLevel = 0;
    dom.calibrationMeter.hidden = true;
    dom.blowMeter.hidden = true;
    dom.tapHint.hidden = false;
    setModeChip(dom.modeLabel, dom.modeChip, "MODE KETUK", "stat-chip--tap");
    const msg =
      reason === "denied" ? CONFIG.birthday.tapOnlyDenied :
      reason === "unavailable" ? CONFIG.birthday.tapOnlyUnavailable :
      CONFIG.birthday.tapOnlySkip;
    typer.type(dom.cakeDialogText, dom.cakeDialogCursor, msg, 24);
    renderScene();
  }

  function extinguishCandleByIndex(idx, source) {
    const c = state.candles[idx];
    if (!c || !c.lit) return;
    c.lit = false;
    c.smokeAge = 0;
    dom.candleCount.textContent = `${litCount()}/${TOTAL_CANDLES}`;
    if (source === "tap" && !mic.isListening) audio.playCandleOut();
    renderScene();
    if (litCount() === 0) enterCelebrationScreen();
  }

  // ---------------------------------------------------------
  // PART 1 Screen Transitions
  // ---------------------------------------------------------
  function enterTitleScreen(fadeOutMusic = false) {
    mic.stop();
    particles.stop();
    clearBonusTimers();
    clearCelebrationMusicTimer();
    typer.cancelAll();

    audio.stopGentleMelody();
    song.clearSuspends();
    if (!audio.muted) {
      song.ensurePlaying(fadeOutMusic ? 600 : 800, Boolean(fadeOutMusic));
    }
    syncAudioHint();

    try { dom.surpriseVideo.pause(); dom.surpriseVideo.currentTime = 0; } catch (_) {}

    setTheme(false);
    state.screen = "title";
    state.candles = createFreshCandles();
    state.tapEnabled = false;
    state.blowVisualLevel = 0;
    state.giftSparkleFrames = 0;
    state.videoUnlockedBonus = false;
    state.hugged = false;

    dom.titleSceneSlot.appendChild(dom.sceneCanvas);
    dom.sceneCanvas.setAttribute("aria-label", "Kado ulang tahun pixel art yang memantul");
    dom.titleDialogView.hidden = false;
    dom.micPromptView.hidden = true;
    showOnlyScreen("title");
    typer.type(dom.titleDialogText, dom.titleDialogCursor, CONFIG.birthday.greeting, 32);
    renderScene();
  }

  function prepareCakeScreen() {
    state.screen = "cake";
    state.candles = createFreshCandles();
    state.tapEnabled = false;
    state.blowVisualLevel = 0;
    dom.candleCount.textContent = `${TOTAL_CANDLES}/${TOTAL_CANDLES}`;
    dom.cakeSceneSlot.appendChild(dom.sceneCanvas);
    dom.sceneCanvas.setAttribute("aria-label", "Kue ulang tahun pixel art dengan 12 lilin menyala");
    dom.celebrationBanner.hidden = true;
    dom.btnSeeSurprise.hidden = true;
    dom.calibrationMeter.hidden = true;
    dom.blowMeter.hidden = true;
    dom.tapHint.hidden = true;
    setModeChip(dom.modeLabel, dom.modeChip, "SIAP", "stat-chip--mode");
    showOnlyScreen("cake");
    renderScene();
  }

  function enterCelebrationScreen() {
    mic.stop();
    if (song.suspendReasons.has("mic")) {
      clearCelebrationMusicTimer();
      state.celebrationMusicTimerId = window.setTimeout(() => {
        state.celebrationMusicTimerId = null;
        song.resumeFrom("mic", 1000);
      }, 2200);
    }
    state.screen = "celebration";
    state.tapEnabled = false;
    state.blowVisualLevel = 0;
    dom.calibrationMeter.hidden = true;
    dom.blowMeter.hidden = true;
    dom.tapHint.hidden = true;
    dom.celebrationBanner.hidden = false;
    dom.btnSeeSurprise.hidden = false;
    setModeChip(dom.modeLabel, dom.modeChip, "SELESAI!", "stat-chip--done");
    particles.startConfetti();
    renderScene();
    window.setTimeout(() => {
      if (state.screen === "celebration") audio.playFanfare();
    }, 120);
    typer.type(dom.cakeDialogText, dom.cakeDialogCursor, CONFIG.birthday.celebrationDialog, 28);
  }

  function enterVideoScreen() {
    mic.stop();
    particles.stop();
    clearCelebrationMusicTimer();
    song.suspendReasons.delete("mic");
    song.suspend("video", 300);
    audio.unlock();
    audio.playTvOn();

    state.screen = "video";
    state.videoUnlockedBonus = false;
    dom.btnSkipVideo.hidden = false;
    dom.btnBonusLevel.hidden = true;
    showOnlyScreen("video");
    drawTvAntenna(dom.tvAntennaCanvas, state.spriteTick);
    drawTvControls(dom.tvControlsCanvas, state.spriteTick);
    typer.type(dom.videoDialogText, dom.videoDialogCursor, CONFIG.birthday.videoDialog, 26);
    loadSurpriseVideo(false);
  }

  function unlockBonusButton() {
    if (state.videoUnlockedBonus) return;
    state.videoUnlockedBonus = true;
    try { dom.surpriseVideo.pause(); } catch (_) {}
    song.resumeFrom("video", 800);
    dom.btnSkipVideo.hidden = true;
    dom.btnBonusLevel.hidden = false;
    audio.playSparkle();
    typer.type(dom.videoDialogText, dom.videoDialogCursor, CONFIG.birthday.videoDoneDialog, 24);
  }

  function loadSurpriseVideo(isRetry) {
    state.videoErrored = false;
    dom.videoErrorBox.hidden = true;
    dom.surpriseVideo.hidden = false;
    if (isRetry) {
      dom.surpriseVideo.src = `${CONFIG.files.video}?t=${Date.now()}`;
    } else if (!dom.surpriseVideo.getAttribute("src")) {
      dom.surpriseVideo.setAttribute("src", CONFIG.files.video);
    }
    try { dom.surpriseVideo.load(); } catch (_) { showVideoError(); }
  }

  function showVideoError() {
    state.videoErrored = true;
    dom.surpriseVideo.hidden = true;
    dom.videoErrorBox.hidden = false;
    drawTvStatic(dom.tvStaticCanvas, state.spriteTick);
    if (!state.videoUnlockedBonus) {
      typer.type(dom.videoDialogText, dom.videoDialogCursor, CONFIG.birthday.videoMissingDialog, 20);
    }
  }

  // ---------------------------------------------------------
  // PART 2 Screen Transitions: Bonus "Taman Untuk Ibu"
  // ---------------------------------------------------------
  function enterBonusIntroScreen() {
    mic.stop();
    particles.stop();
    clearBonusTimers();
    clearCelebrationMusicTimer();
    try { dom.surpriseVideo.pause(); } catch (_) {}
    song.suspendReasons.delete("mic");
    song.resumeFrom("video", 800);
    unlockAllAudio();
    audio.playSecretChime();

    setTheme(true);
    state.screen = "bonus-intro";
    dom.bonusIntroSceneSlot.appendChild(dom.sceneCanvas);
    dom.sceneCanvas.setAttribute("aria-label", "Amplop pesan rahasia dari Gallant di langit malam");
    showOnlyScreen("bonus-intro");
    typer.type(dom.bonusIntroText, dom.bonusIntroCursor, CONFIG.bonus.secretDialog, 28);
    renderScene();
  }

  function enterGardenScreen() {
    unlockAllAudio();
    audio.playSelect();
    clearBonusTimers();

    state.screen = "garden";
    state.flowers = createFreshFlowers();
    state.plantedCount = 0;
    state.nightPhase = 0;
    state.fireflies = [];

    dom.flowerCount.textContent = "0/5";
    setModeChip(dom.gardenModeLabel, dom.gardenModeChip, "TAMAN SENJA", "stat-chip--tap");
    dom.gardenHint.hidden = false;
    dom.btnOpenLetter.hidden = true;
    dom.gardenSceneSlot.appendChild(dom.sceneCanvas);
    dom.sceneCanvas.setAttribute("aria-label", "Taman senja tempat menanam 5 bunga untuk Ibu");
    showOnlyScreen("garden");
    typer.type(dom.gardenDialogText, dom.gardenDialogCursor, CONFIG.bonus.gardenIntro, 24);
    renderScene();
  }

  function plantNextFlower() {
    if (state.plantedCount >= FLOWER_SPOTS.length) return;
    const idx = state.plantedCount;
    state.flowers[idx].stage = 1;
    state.plantedCount += 1;
    dom.flowerCount.textContent = `${state.plantedCount}/5`;
    audio.playFlowerBloom(state.plantedCount);
    typer.type(dom.gardenDialogText, dom.gardenDialogCursor, CONFIG.bonus.flowerMessages[idx], 26);
    renderScene();

    if (state.plantedCount === 5) {
      dom.gardenHint.hidden = true;
      // Pause ~1.8s so Ibu reads "Kami sayangggg Ibuuuuu." before night falls
      state.nightTimerId = window.setTimeout(() => beginNightTransition(), 1800);
    }
  }

  function beginNightTransition() {
    if (state.screen !== "garden") return;
    state.nightPhase = 1;
    setModeChip(dom.gardenModeLabel, dom.gardenModeChip, "MALAM HATI", "stat-chip--night");
    renderScene();

    state.nightTimerId = window.setTimeout(() => {
      if (state.screen !== "garden") return;
      state.nightPhase = 2;
      state.fireflies = createFireflies(false);
      audio.playFireflyMagic();
      if (!song.isActive()) audio.startGentleMelody();
      dom.btnOpenLetter.hidden = false;
      typer.type(dom.gardenDialogText, dom.gardenDialogCursor, CONFIG.bonus.nightDialog, 26);
      renderScene();
    }, 550);
  }

  function enterLetterScreen() {
    clearBonusTimers();
    audio.unlock();
    audio.playEnvelopeOpen();
    if (!audio.melodyActive && !song.isActive()) audio.startGentleMelody();

    state.screen = "letter";
    state.envelopeFrame = 0;
    dom.letterSceneSlot.appendChild(dom.sceneCanvas);
    dom.sceneCanvas.setAttribute("aria-label", "Amplop surat dari Gallant terbuka");
    showOnlyScreen("letter");
    typer.type(dom.letterDialogText, dom.letterDialogCursor, CONFIG.bonus.letterBody, 22);
    renderScene();
  }

  function enterPhotosScreen() {
    clearBonusTimers();
    clearCelebrationMusicTimer();
    song.clearSuspends();
    audio.unlock();
    // Stop gentle chiptune melody BEFORE starting lagu.mp3 so they never collide!
    audio.stopGentleMelody();

    state.screen = "photos";
    state.photoIndex = 0;
    showOnlyScreen("photos");
    displayPhoto(0, false);

    dom.songStatusText.textContent = CONFIG.bonus.songPlayingText;
    if (song.isActive()) {
      return;
    }
    song.playWithFadeIn(
      1200,
      () => {
        if (state.screen === "photos") dom.songStatusText.textContent = CONFIG.bonus.songPlayingText;
      },
      () => {
        if (state.screen === "photos") dom.songStatusText.textContent = CONFIG.bonus.songFallbackText;
        audio.startGentleMelody();
      },
      { resetTime: false, fromGesture: true }
    );
  }

  function displayPhoto(idx, withFade) {
    if (state.photoTimerId !== null) window.clearTimeout(state.photoTimerId);
    if (state.photoFadeTimeoutId !== null) window.clearTimeout(state.photoFadeTimeoutId);

    const photos = CONFIG.bonus.photos;
    const item = photos[idx];
    const apply = () => {
      state.photoIndex = idx;
      dom.polaroidCaption.textContent = item.caption;
      dom.polaroidDots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
      dom.polaroidFallback.hidden = true;
      dom.polaroidPhoto.hidden = false;
      dom.polaroidPhoto.src = item.src;
      dom.polaroidPhoto.classList.remove("is-fading");

      state.photoTimerId = window.setTimeout(() => {
        if (state.screen !== "photos") return;
        const nextIdx = (state.photoIndex + 1) % photos.length;
        displayPhoto(nextIdx, true);
      }, CONFIG.bonus.photoAutoMs);
    };

    if (withFade) {
      dom.polaroidPhoto.classList.add("is-fading");
      state.photoFadeTimeoutId = window.setTimeout(apply, 420);
    } else {
      apply();
    }
  }

  function advancePhotoManually() {
    if (state.screen !== "photos") return;
    const nextIdx = (state.photoIndex + 1) % CONFIG.bonus.photos.length;
    displayPhoto(nextIdx, true);
  }

  function enterBouquetScreen() {
    clearBonusTimers();
    // Keep lagu.mp3 (or gentle melody fallback) playing seamlessly!
    state.screen = "bouquet";
    state.hugged = false;
    state.fireflies = createFireflies(true);
    dom.bouquetSceneSlot.appendChild(dom.sceneCanvas);
    dom.sceneCanvas.setAttribute("aria-label", "Karakter pixel Gallant memberikan buket bunga ke Ibu");
    dom.btnHug.disabled = false;
    showOnlyScreen("bouquet");
    typer.type(dom.bouquetDialogText, dom.bouquetDialogCursor, CONFIG.bonus.bouquetDialog, 26);
    renderScene();
  }

  function triggerHug() {
    if (state.screen !== "bouquet") return;
    state.hugged = true;
    particles.startHearts();
    audio.playHugChime();
    typer.type(dom.bouquetDialogText, dom.bouquetDialogCursor, CONFIG.bonus.hugDialog, 24);
    renderScene();
  }

  // ---------------------------------------------------------
  // Unified Render & 8 FPS Animation Loop
  // ---------------------------------------------------------
  function renderScene() {
    const ctx = prepCtx(dom.sceneCanvas);
    ctx.clearRect(0, 0, SCENE_W, SCENE_H);
    const t = state.spriteTick;
    if (state.screen === "title") drawGiftScene(ctx, t, state.giftSparkleFrames);
    else if (state.screen === "cake" || state.screen === "celebration") drawCakeScene(ctx, state, t);
    else if (state.screen === "bonus-intro") drawBonusIntroScene(ctx, t);
    else if (state.screen === "garden") drawGardenScene(ctx, state, t);
    else if (state.screen === "letter") drawLetterScene(ctx, state, t);
    else if (state.screen === "bouquet") drawBouquetScene(ctx, state, t);
  }

  function onSpriteTick() {
    state.spriteTick += 1;
    if (state.giftSparkleFrames > 0) state.giftSparkleFrames -= 1;

    for (const c of state.candles) {
      if (!c.lit && c.smokeAge >= 0 && c.smokeAge < 8) c.smokeAge += 1;
    }
    if (state.screen === "garden") {
      for (const f of state.flowers) {
        if (f.stage > 0 && f.stage < 3) f.stage += 1;
      }
      if (state.nightPhase >= 2) {
        for (const ff of state.fireflies) {
          ff.x += (ff.tx - ff.x) * 0.25;
          ff.y += (ff.ty - ff.y) * 0.25;
        }
      }
    }
    if (state.screen === "letter" && state.envelopeFrame < 6) {
      state.envelopeFrame += 1;
    }

    if (["title", "cake", "celebration", "bonus-intro", "garden", "letter", "bouquet"].includes(state.screen)) {
      renderScene();
    }
    if (state.screen === "celebration" || (state.screen === "bouquet" && state.hugged)) {
      particles.step(state.spriteTick);
    }
    if (state.screen === "video") {
      drawTvAntenna(dom.tvAntennaCanvas, state.spriteTick);
      drawTvControls(dom.tvControlsCanvas, state.spriteTick);
      if (state.videoErrored) drawTvStatic(dom.tvStaticCanvas, state.spriteTick);
    }
    if (state.screen === "photos" && !dom.polaroidFallback.hidden) {
      drawPolaroidFallback(dom.polaroidFallbackCanvas, state.spriteTick);
    }
  }

  function loop(now) {
    if (!state.lastFrameTime) state.lastFrameTime = now;
    if (now - state.lastFrameTime >= FRAME_MS) {
      state.lastFrameTime = now - ((now - state.lastFrameTime) % FRAME_MS);
      onSpriteTick();
    }
    window.requestAnimationFrame(loop);
  }

  // ---------------------------------------------------------
  // Event Handlers
  // ---------------------------------------------------------
  dom.btnMute.addEventListener("click", () => {
    audio.unlock();
    const muted = !audio.muted;
    audio.setMuted(muted);
    song.setMuted(muted);
    dom.btnMute.setAttribute("aria-pressed", String(muted));
    dom.btnMute.classList.toggle("is-muted", muted);
    dom.muteLabel.textContent = muted ? "BISU" : "SUARA";
    drawMuteIcon(dom.muteIconCanvas, muted);
    if (!muted) {
      audio.playSelect();
      song.ensurePlaying(600, true);
    }
    syncAudioHint();
  });

  dom.btnStart.addEventListener("click", () => {
    unlockAllAudio();
    audio.playSelect();
    dom.titleDialogView.hidden = true;
    dom.micPromptView.hidden = false;
    typer.type(dom.micPromptText, dom.micPromptCursor, CONFIG.birthday.micExplain, 22);
  });

  dom.btnAllowMic.addEventListener("click", async () => {
    audio.unlock();
    song.suspend("mic", 120);
    prepareCakeScreen();
    await mic.start();
  });

  dom.btnSkipMic.addEventListener("click", () => {
    unlockAllAudio();
    audio.playSelect();
    prepareCakeScreen();
    enterTapOnlyMode("skip");
  });

  dom.sceneCanvas.addEventListener("click", (ev) => {
    const rect = dom.sceneCanvas.getBoundingClientRect();
    const lx = ((ev.clientX - rect.left) / rect.width) * SCENE_W;
    const ly = ((ev.clientY - rect.top) / rect.height) * SCENE_H;

    if (state.screen === "title") {
      unlockAllAudio();
      audio.playSparkle();
      state.giftSparkleFrames = 6;
      renderScene();
      return;
    }

    if (state.screen === "cake" && state.tapEnabled) {
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let i = 0; i < state.candles.length; i++) {
        const c = state.candles[i];
        if (!c.lit) continue;
        const dist = Math.hypot(lx - c.x, ly - (c.baseY - 12));
        if (dist < bestDist) { bestDist = dist; bestIdx = i; }
      }
      if (bestIdx !== -1 && (bestDist <= 28 || (ly >= 36 && ly <= 96 && lx >= 10 && lx <= 150))) {
        extinguishCandleByIndex(bestIdx, "tap");
      }
      return;
    }

    if (state.screen === "garden" && state.plantedCount < FLOWER_SPOTS.length) {
      if (ly >= 68 || state.plantedCount === 0 || lx >= 0) {
        plantNextFlower();
      }
    }
  });

  dom.btnSeeSurprise.addEventListener("click", enterVideoScreen);
  dom.btnSkipVideo.addEventListener("click", unlockBonusButton);
  dom.surpriseVideo.addEventListener("play", () => {
    song.suspend("video", 200);
  });
  dom.surpriseVideo.addEventListener("ended", unlockBonusButton);
  dom.surpriseVideo.addEventListener("error", showVideoError);
  dom.surpriseVideo.addEventListener("loadeddata", () => {
    state.videoErrored = false;
    dom.videoErrorBox.hidden = true;
    dom.surpriseVideo.hidden = false;
    if (!state.videoUnlockedBonus) {
      typer.type(dom.videoDialogText, dom.videoDialogCursor, CONFIG.birthday.videoDialog, 26);
    }
  });
  dom.btnRetryVideo.addEventListener("click", () => {
    audio.unlock();
    audio.playSelect();
    loadSurpriseVideo(true);
  });
  dom.btnBonusLevel.addEventListener("click", enterBonusIntroScreen);

  dom.btnImMom.addEventListener("click", enterGardenScreen);
  dom.btnOpenLetter.addEventListener("click", enterLetterScreen);
  dom.letterBox.addEventListener("click", () => {
    typer.finishNow(dom.letterDialogText);
  });
  dom.btnSeePhotos.addEventListener("click", enterPhotosScreen);

  dom.polaroidPhoto.addEventListener("error", () => {
    dom.polaroidPhoto.hidden = true;
    dom.polaroidFallback.hidden = false;
    dom.polaroidFallbackMsg.textContent = `File ${CONFIG.bonus.photos[state.photoIndex].src} belum ada di folder`;
    drawPolaroidFallback(dom.polaroidFallbackCanvas, state.spriteTick);
  });
  dom.polaroidCard.addEventListener("click", advancePhotoManually);
  dom.polaroidCard.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      advancePhotoManually();
    }
  });
  dom.btnToBouquet.addEventListener("click", enterBouquetScreen);

  dom.btnHug.addEventListener("click", triggerHug);
  dom.btnPlayAgain.addEventListener("click", () => {
    audio.unlock();
    audio.playSelect();
    enterTitleScreen(true);
  });

  window.addEventListener("resize", () => {
    if (state.screen === "celebration" || (state.screen === "bouquet" && state.hugged)) {
      particles.resize();
      particles.render();
    }
  });
  window.addEventListener("beforeunload", () => {
    mic.stop();
    audio.stopGentleMelody();
    song.fadeOutAndStop(0);
  });

  // Boot
  drawMuteIcon(dom.muteIconCanvas, false);
  enterTitleScreen(false);
  window.requestAnimationFrame(loop);
})();
