import * as THREE from "./three.module.js";
import { I18N } from "./i18n.js";

const MAX_NAME = 80;
const MAX_CODE = 32;
const MAX_WORD = 30;
const MAX_MSG = 4500;
const MAX_TOAST = 2500;
const DRAFT_KEY = "newyear_capsule_draft_v1";
const LANG_KEY = "newyear_capsule_lang_v1";
const VALID_LANGS = ["es", "fr", "en"];

const currentCalendarYear = new Date().getFullYear();
const nextCalendarYear = currentCalendarYear + 1;

const prevEl = document.getElementById("prev-year");
const currEl = document.getElementById("curr-year");
if (prevEl) prevEl.textContent = String(currentCalendarYear - 1);
if (currEl) currEl.textContent = String(currentCalendarYear);

let currentLang = "es";
let calmMode = false;
let musicPlaying = false;
let cardMode = "simple";
let activeYear = nextCalendarYear;

function getInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && VALID_LANGS.includes(saved)) return saved;
  } catch {}
  return "es";
}

function applyLanguage(lang, persist = true) {
  if (!VALID_LANGS.includes(lang)) lang = "es";
  currentLang = lang;
  document.documentElement.lang = lang;
  if (persist) {
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
  }

  const t = I18N[lang];
  if (!t) return;

  const langLabel = document.getElementById("lang-label-text");
  if (langLabel && t.langLabel) langLabel.textContent = t.langLabel;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && t[key]) el.textContent = t[key];
  });

  const msgLabel = document.getElementById("message-label");
  if (msgLabel) {
    msgLabel.textContent = cardMode === "double" ? t.labelMessageBalance : t.labelMessageSimple;
  }

  const calmBtn = document.getElementById("calm-btn");
  if (calmBtn) {
    calmBtn.textContent = calmMode ? t.calmOn : t.calmOff;
    calmBtn.setAttribute("aria-pressed", String(calmMode));
  }

  const musicBtn = document.getElementById("music-btn");
  if (musicBtn) musicBtn.textContent = musicPlaying ? t.musicOn : t.musicOff;

  const setPh = (id, text) => {
    const el = document.getElementById(id);
    if (el && text) el.placeholder = text;
  };
  setPh("recipient", t.placeholderTo);
  setPh("sender", t.placeholderFrom);
  setPh("secret-code", t.placeholderCode);
  setPh("word-of-year", t.placeholderWord);
  setPh("message", t.placeholderMsg);
  setPh("message-toast", t.placeholderToast);
  setPh("code-input", t.labelCode);

  const shareNote = document.getElementById("share-note");
  if (shareNote && !shareNote.dataset.edited && (t.defaultShareNote || t.note)) {
    shareNote.value = t.defaultShareNote || t.note;
  }

  const m1 = document.getElementById("medallion-year");
  const m2 = document.getElementById("lock-medallion-year");
  if (m1) m1.textContent = String(activeYear);
  if (m2) m2.textContent = String(activeYear);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang || "es"));
});

const calmBtn = document.getElementById("calm-btn");
if (calmBtn) {
  calmBtn.addEventListener("click", () => {
    calmMode = !calmMode;
    document.body.classList.toggle("calm-mode", calmMode);
    const t = I18N[currentLang] || I18N.es;
    calmBtn.textContent = calmMode ? t.calmOn : t.calmOff;
    calmBtn.setAttribute("aria-pressed", String(calmMode));
  });
}

const baseUrlClean = `${window.location.origin}${window.location.pathname}`;
document.getElementById("nav-home-btn")?.addEventListener("click", () => (window.location.href = baseUrlClean));
document.getElementById("nav-create-btn")?.addEventListener("click", () => (window.location.href = baseUrlClean));
document.getElementById("nav-code-btn")?.addEventListener("click", () => {
  window.location.href = `${baseUrlClean}?demo=1&lang=${currentLang}`;
});

/* =========================================================
   ESCENA 3D CON TUS PNGs DE assets/3d/ + PARTÍCULAS DORADAS
   ========================================================= */
function initNewYearScene3D() {
  const canvas = document.getElementById("scene-3d");
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 9.5);

  const loader = new THREE.TextureLoader();
  const assetFiles = [
    "glasses-3d.png",
    "champagne-3d.png",
    "bow-3d.png",
    "clock-3d.png",
    "streamers-3d.png",
    "balloons-3d.png",
    "candles-3d.png",
    "gifts-3d.png",
    "hats-3d.png",
    "sphere-year-3d.png"
  ];

  const props3D = assetFiles.map((file, i) => {
    const mat = new THREE.SpriteMaterial({ transparent: true, opacity: 0.85 });
    loader.load(
      `./assets/3d/${file}`,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        mat.map = tex;
        mat.needsUpdate = true;
      },
      undefined,
      () => {}
    );

    const sp = new THREE.Sprite(mat);
    const side = i % 2 === 0 ? -1 : 1;
    const baseX = side * (4.4 + (i % 3) * 0.7);
    const baseY = -2.8 + ((i * 1.3) % 5.6);
    sp.position.set(baseX, baseY, -2.2);
    sp.scale.set(1.25, 1.25, 1);
    scene.add(sp);

    return { sp, baseX, baseY, phase: i * 0.9 };
  });

  const count = 260;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = Math.random() * 14 - 7;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ color: 0xffe58f, size: 0.08, transparent: true, opacity: 0.8 })
  );
  scene.add(points);

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const factor = calmMode ? 0.15 : 1;

    props3D.forEach((item) => {
      item.sp.position.y = item.baseY + Math.sin(t * 0.75 * factor + item.phase) * 0.22;
      item.sp.position.x = item.baseX + Math.cos(t * 0.35 * factor + item.phase) * 0.14;
      item.sp.material.rotation = Math.sin(t * 0.5 * factor + item.phase) * 0.06;
    });

    const arr = geo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += 0.015 * factor;
      if (arr[i * 3 + 1] > 7.2) arr[i * 3 + 1] = -7;
    }
    geo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }
  animate();
}

initNewYearScene3D();

/* =========================================================
   MÚSICA DE AÑO NUEVO (WEB AUDIO API)
   ========================================================= */
const musicController = (() => {
  const btn = document.getElementById("music-btn");
  let audioCtx = null;
  let timer = null;

  const notes = [
    { f: 392.0, d: 0.45 }, { f: 523.25, d: 0.65 }, { f: 523.25, d: 0.25 },
    { f: 523.25, d: 0.45 }, { f: 659.25, d: 0.45 }, { f: 587.33, d: 0.65 },
    { f: 523.25, d: 0.25 }, { f: 587.33, d: 0.45 }, { f: 659.25, d: 0.45 },
    { f: 523.25, d: 0.55 }, { f: 523.25, d: 0.35 }, { f: 659.25, d: 0.45 },
    { f: 783.99, d: 0.45 }, { f: 880.0, d: 0.9 }
  ];

  function playNote(freq, dur) {
    if (!audioCtx || !musicPlaying) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function runSynth() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    let idx = 0;
    const step = () => {
      if (!musicPlaying) return;
      const n = notes[idx % notes.length];
      playNote(n.f, n.d);
      idx++;
      timer = setTimeout(step, n.d * 1000);
    };
    step();
  }

  function start() {
    if (musicPlaying) return;
    musicPlaying = true;
    const t = I18N[currentLang] || I18N.es;
    if (btn) {
      btn.textContent = t.musicOn;
      btn.setAttribute("aria-pressed", "true");
    }
    runSynth();
  }

  function stop() {
    musicPlaying = false;
    clearTimeout(timer);
    timer = null;
    const t = I18N[currentLang] || I18N.es;
    if (btn) {
      btn.textContent = t.musicOff;
      btn.setAttribute("aria-pressed", "false");
    }
  }

  if (btn) btn.addEventListener("click", () => (musicPlaying ? stop() : start()));
  return { start, stop };
})();

/* =========================================================
   UTILIDADES DE ENLACE, VALIDACIÓN Y COMPARTIR
   ========================================================= */
function normalizeCode(str) {
  return String(str || "").trim().replace(/\s+/g, " ").toLowerCase();
}

function isValidPayload(data) {
  if (!data || typeof data !== "object") return false;
  if (typeof data.to !== "string" || typeof data.from !== "string") return false;
  if (typeof data.code !== "string" || typeof data.msg !== "string") return false;
  if (!data.to.trim() || !data.from.trim() || !data.code.trim() || !data.msg.trim()) return false;
  if (data.to.length > MAX_NAME || data.from.length > MAX_NAME) return false;
  if (data.code.length > MAX_CODE || data.msg.length > MAX_MSG) return false;
  if (data.mode === "double" && typeof data.toast === "string" && data.toast.length > MAX_TOAST) return false;
  if (data.word && (typeof data.word !== "string" || data.word.length > MAX_WORD)) return false;
  if (data.lang && !VALID_LANGS.includes(data.lang)) return false;
  return true;
}

function encodePayload(obj) {
  if (!isValidPayload(obj)) throw new Error("Invalid payload");
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePayload(token) {
  if (typeof token !== "string" || !token.length || token.length > 24000) {
    throw new Error("Invalid token");
  }
  let b64 = token.replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4) b64 += "=";
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const parsed = JSON.parse(new TextDecoder().decode(bytes));
  if (!isValidPayload(parsed)) throw new Error("Invalid content");
  return parsed;
}

async function shareCapsule(title, text, url) {
  const payload = `${text}\n${url}`;
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return "shared";
    } catch (err) {
      if (err?.name === "AbortError") return "cancelled";
    }
  }
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(payload);
    return "copied";
  }
  return "unsupported";
}

/* =========================================================
   INICIALIZACIÓN PRINCIPAL
   ========================================================= */
const params = new URLSearchParams(window.location.search);
const encodedData = params.get("d");
const isDemo = params.get("demo") === "1";

const creatorView = document.getElementById("creator-view");
const viewerView = document.getElementById("viewer-view");

applyLanguage(getInitialLang(), false);

if (!encodedData && !isDemo) {
  creatorView?.classList.remove("hidden");

  const yearSelect = document.getElementById("year-select");
  if (yearSelect) {
    [currentCalendarYear, nextCalendarYear, nextCalendarYear + 1].forEach((yr) => {
      const opt = document.createElement("option");
      opt.value = String(yr);
      opt.textContent = String(yr);
      if (yr === nextCalendarYear) opt.selected = true;
      yearSelect.appendChild(opt);
    });
    yearSelect.addEventListener("change", () => {
      activeYear = Number(yearSelect.value) || nextCalendarYear;
      const m1 = document.getElementById("medallion-year");
      const m2 = document.getElementById("lock-medallion-year");
      if (m1) m1.textContent = String(activeYear);
      if (m2) m2.textContent = String(activeYear);
    });
  }

  const modeSimpleBtn = document.getElementById("mode-simple-btn");
  const modeDoubleBtn = document.getElementById("mode-double-btn");
  const toastGroup = document.getElementById("toast-group");
  const messageLabel = document.getElementById("message-label");

  const setMode = (mode) => {
    cardMode = mode === "double" ? "double" : "simple";
    modeSimpleBtn?.classList.toggle("active", cardMode === "simple");
    modeDoubleBtn?.classList.toggle("active", cardMode === "double");
    toastGroup?.classList.toggle("hidden", cardMode !== "double");
    const t = I18N[currentLang] || I18N.es;
    if (messageLabel) {
      messageLabel.textContent = cardMode === "double" ? t.labelMessageBalance : t.labelMessageSimple;
    }
  };
  modeSimpleBtn?.addEventListener("click", () => setMode("simple"));
  modeDoubleBtn?.addEventListener("click", () => setMode("double"));

  const recipientInput = document.getElementById("recipient");
  const senderInput = document.getElementById("sender");
  const codeInput = document.getElementById("secret-code");
  const unlockDateInput = document.getElementById("unlock-date");
  const wordInput = document.getElementById("word-of-year");
  const templateSelect = document.getElementById("template-select");
  const textarea = document.getElementById("message");
  const toastTextarea = document.getElementById("message-toast");
  const counterEl = document.getElementById("char-counter");
  const counterToastEl = document.getElementById("char-counter-toast");
  const undoBtn = document.getElementById("undo-btn");
  const redoBtn = document.getElementById("redo-btn");
  const clearDraftBtn = document.getElementById("clear-draft-btn");
  const demoBtn = document.getElementById("demo-btn");

  let undoStack = [""];
  let redoStack = [];
  const syncHistory = () => {
    if (undoBtn) undoBtn.disabled = undoStack.length <= 1;
    if (redoBtn) redoBtn.disabled = redoStack.length === 0;
  };
  const pushSnap = (val) => {
    if (undoStack[undoStack.length - 1] !== val) {
      undoStack.push(val);
      if (undoStack.length > 50) undoStack.shift();
      redoStack = [];
      syncHistory();
    }
  };
  const updateCounters = () => {
    if (counterEl && textarea) counterEl.textContent = `${textarea.value.length} / ${MAX_MSG}`;
    if (counterToastEl && toastTextarea) counterToastEl.textContent = `${toastTextarea.value.length} / ${MAX_TOAST}`;
  };
  const persistDraft = () => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({
        to: recipientInput?.value || "",
        from: senderInput?.value || "",
        code: codeInput?.value || "",
        date: unlockDateInput?.value || "",
        word: wordInput?.value || "",
        mode: cardMode,
        msg: textarea?.value || "",
        toast: toastTextarea?.value || ""
      }));
    } catch {}
  };

  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
    if (saved && typeof saved === "object") {
      if (saved.to && recipientInput) recipientInput.value = saved.to;
      if (saved.from && senderInput) senderInput.value = saved.from;
      if (saved.code && codeInput) codeInput.value = saved.code;
      if (saved.date && unlockDateInput) unlockDateInput.value = saved.date;
      if (saved.word && wordInput) wordInput.value = saved.word;
      if (saved.msg && textarea) textarea.value = saved.msg;
      if (saved.toast && toastTextarea) toastTextarea.value = saved.toast;
      if (saved.mode) setMode(saved.mode);
      undoStack = [textarea?.value || ""];
    }
  } catch {}
  updateCounters();
  syncHistory();

  undoBtn?.addEventListener("click", () => {
    if (undoStack.length <= 1 || !textarea) return;
    redoStack.push(undoStack.pop());
    textarea.value = undoStack[undoStack.length - 1] ?? "";
    updateCounters();
    persistDraft();
    syncHistory();
  });
  redoBtn?.addEventListener("click", () => {
    if (!redoStack.length || !textarea) return;
    const next = redoStack.pop();
    undoStack.push(next);
    textarea.value = next;
    updateCounters();
    persistDraft();
    syncHistory();
  });

  [recipientInput, senderInput, codeInput, unlockDateInput, wordInput, toastTextarea].forEach((el) => {
    el?.addEventListener("input", () => {
      updateCounters();
      persistDraft();
    });
  });

  textarea?.addEventListener("input", () => {
    pushSnap(textarea.value);
    updateCounters();
    persistDraft();
  });

  textarea?.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      document.getElementById("letter-form")?.requestSubmit();
    }
  });

  templateSelect?.addEventListener("change", () => {
    const val = templateSelect.value;
    if (!textarea) return;
    pushSnap(textarea.value);
    if (!val) {
      textarea.value = "";
      if (toastTextarea) toastTextarea.value = "";
    } else {
      const tpl = I18N[currentLang]?.templates?.[val];
      if (tpl) {
        textarea.value = tpl.wishText ?? tpl.main ?? "";
        if (cardMode === "double" && toastTextarea) toastTextarea.value = tpl.toast ?? "";
      }
    }
    pushSnap(textarea.value);
    updateCounters();
    persistDraft();
  });

  clearDraftBtn?.addEventListener("click", () => {
    if (textarea) pushSnap(textarea.value);
    [recipientInput, senderInput, codeInput, unlockDateInput, wordInput, textarea, toastTextarea].forEach((el) => {
      if (el) el.value = "";
    });
    if (templateSelect) templateSelect.value = "";
    pushSnap("");
    updateCounters();
    try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
  });

  demoBtn?.addEventListener("click", () => {
    window.location.href = `${baseUrlClean}?demo=1&lang=${currentLang}`;
  });

  const shareBox = document.getElementById("share-box");
  const shareLink = document.getElementById("share-link");
  const shareNote = document.getElementById("share-note");
  const copyLinkBtn = document.getElementById("copy-link-btn");
  const copyCodeBtn = document.getElementById("copy-code-btn");
  const shareNativeBtn = document.getElementById("share-native-btn");
  const urlWarnEl = document.getElementById("url-length-warning");
  const feedbackEl = document.getElementById("share-feedback");

  let lastGeneratedUrl = "";
  let lastGeneratedCode = "";

  shareNote?.addEventListener("input", () => {
    shareNote.dataset.edited = "1";
  });

  document.getElementById("letter-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = document.getElementById("creator-error");
    errEl?.classList.add("hidden");
    feedbackEl?.classList.add("hidden");

    const t = I18N[currentLang] || I18N.es;
    const payload = {
      to: (recipientInput?.value || "").trim(),
      from: (senderInput?.value || "").trim(),
      code: (codeInput?.value || "").trim(),
      msg: (textarea?.value || "").trim().replace(/\r\n/g, "\n"),
      toast: cardMode === "double" ? (toastTextarea?.value || "").trim().replace(/\r\n/g, "\n") : "",
      mode: cardMode,
      year: activeYear,
      date: unlockDateInput?.value || "",
      word: (wordInput?.value || "").trim(),
      lang: currentLang
    };

    try {
      const token = encodePayload(payload);
      lastGeneratedUrl = `${baseUrlClean}?d=${token}`;
      lastGeneratedCode = payload.code;
      if (shareLink) shareLink.value = lastGeneratedUrl;
      shareBox?.classList.remove("hidden");

      if (urlWarnEl) {
        if (lastGeneratedUrl.length > 2500) {
          urlWarnEl.textContent = t.urlLongWarn;
          urlWarnEl.classList.remove("hidden");
        } else {
          urlWarnEl.classList.add("hidden");
        }
      }
      try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    } catch {
      if (errEl) {
        errEl.textContent = "Error generating link.";
        errEl.classList.remove("hidden");
      }
    }
  });

  copyLinkBtn?.addEventListener("click", () => {
    if (!lastGeneratedUrl) return;
    navigator.clipboard?.writeText(lastGeneratedUrl);
    if (feedbackEl) {
      feedbackEl.textContent = (I18N[currentLang] || I18N.es).copiedLink;
      feedbackEl.classList.remove("hidden");
    }
  });

  copyCodeBtn?.addEventListener("click", () => {
    if (!lastGeneratedCode) return;
    navigator.clipboard?.writeText(lastGeneratedCode);
    if (feedbackEl) {
      feedbackEl.textContent = (I18N[currentLang] || I18N.es).copiedCode;
      feedbackEl.classList.remove("hidden");
    }
  });

  shareNativeBtn?.addEventListener("click", async () => {
    if (!lastGeneratedUrl) return;
    const t = I18N[currentLang] || I18N.es;
    const note = (shareNote?.value || t.defaultShareNote || t.note || "").trim();
    const status = await shareCapsule(t.title, note, lastGeneratedUrl);
    if (status === "copied" && feedbackEl) {
      feedbackEl.textContent = t.copiedLink;
      feedbackEl.classList.remove("hidden");
    }
  });
} else {
  viewerView?.classList.remove("hidden");

  let letterData = null;
  const demoHintEl = document.getElementById("demo-hint");
  const dateNoticeEl = document.getElementById("date-lock-notice");
  const bypassBtn = document.getElementById("preview-bypass-btn");

  if (isDemo) {
    const demoLang = params.get("lang");
    if (demoLang && VALID_LANGS.includes(demoLang)) applyLanguage(demoLang, false);
    const t = I18N[currentLang] || I18N.es;
    letterData = { ...(t.demo || {}), year: nextCalendarYear, lang: currentLang };
    if (demoHintEl && t.demoHint) {
      demoHintEl.textContent = t.demoHint;
      demoHintEl.classList.remove("hidden");
    }
  } else {
    try {
      letterData = decodePayload(encodedData);
      if (letterData.lang) applyLanguage(letterData.lang, false);
    } catch {
      document.getElementById("error-msg")?.classList.remove("hidden");
    }
  }

  if (letterData?.year) {
    activeYear = Number(letterData.year) || nextCalendarYear;
    const m1 = document.getElementById("medallion-year");
    const m2 = document.getElementById("lock-medallion-year");
    if (m1) m1.textContent = String(activeYear);
    if (m2) m2.textContent = String(activeYear);
  }

  let dateLocked = false;
  if (letterData?.date) {
    const today = new Date().toISOString().slice(0, 10);
    if (today < letterData.date && dateNoticeEl) {
      dateLocked = true;
      const t = I18N[currentLang] || I18N.es;
      dateNoticeEl.textContent = `${t.dateLockedPrefix} ${letterData.date}.`;
      dateNoticeEl.classList.remove("hidden");
      bypassBtn?.classList.remove("hidden");
    }
  }

  const lockScreen = document.getElementById("lock-screen");
  const letterContent = document.getElementById("letter-content");
  const unlockForm = document.getElementById("unlock-form");
  const unlockCodeInput = document.getElementById("code-input");
  const errorMsg = document.getElementById("error-msg");
  const flipControls = document.getElementById("flip-controls");
  const flipCard = document.getElementById("flip-card");
  const tabFront = document.getElementById("tab-front");
  const tabBack = document.getElementById("tab-back");
  const flipBtn = document.getElementById("flip-card-btn");

  const openLetter = () => {
    errorMsg?.classList.add("hidden");
    lockScreen?.classList.add("hidden");
    letterContent?.classList.remove("hidden");
    musicController.start();

    const t = I18N[currentLang] || I18N.es;
    const isDouble = letterData.mode === "double" && Boolean(letterData.toast);

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("view-year-badge", String(letterData.year || nextCalendarYear));
    setText("view-recipient", letterData.to);
    setText("view-message", letterData.msg);
    setText("view-sender", letterData.from);

    const wordBadge = document.getElementById("view-word-badge");
    if (wordBadge) {
      if (letterData.word) {
        wordBadge.textContent = letterData.word;
        wordBadge.classList.remove("hidden");
      } else {
        wordBadge.classList.add("hidden");
      }
    }

    if (isDouble) {
      flipControls?.classList.remove("hidden");
      setText("view-message-toast", letterData.toast);
      setText("view-sender-back", letterData.from);
    } else {
      flipControls?.classList.add("hidden");
    }

    setText("print-title-front", `${t.title} ${letterData.year || nextCalendarYear}`);
    setText("print-word-line", letterData.word ? `${t.wordLinePrefix} ${letterData.word}` : "");
    setText("print-recipient", letterData.to);
    setText("print-body-front", letterData.msg);
    setText("print-sender", letterData.from);

    const printBack = document.getElementById("print-page-back");
    if (isDouble && printBack) {
      printBack.classList.remove("hidden");
      setText("print-body-back", letterData.toast);
      setText("print-sender-back", letterData.from);
    } else {
      printBack?.classList.add("hidden");
    }
  };

  unlockForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!letterData) return;
    if (normalizeCode(unlockCodeInput?.value) === normalizeCode(letterData.code)) {
      openLetter();
    } else {
      errorMsg?.classList.remove("hidden");
    }
  });

  bypassBtn?.addEventListener("click", () => {
    if (!letterData || !dateLocked) return;
    openLetter();
  });

  const setFlipped = (flipped) => {
    flipCard?.classList.toggle("is-flipped", flipped);
    tabFront?.classList.toggle("active", !flipped);
    tabBack?.classList.toggle("active", flipped);
  };
  tabFront?.addEventListener("click", () => setFlipped(false));
  tabBack?.addEventListener("click", () => setFlipped(true));
  flipBtn?.addEventListener("click", () => setFlipped(!flipCard?.classList.contains("is-flipped")));

  const pdfModal = document.getElementById("pdf-preview-modal");
  document.getElementById("preview-pdf-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!letterData) return;
    const t = I18N[currentLang] || I18N.es;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("preview-year-line", `${t.title} · ${letterData.year || nextCalendarYear}`);
    const pWord = document.getElementById("preview-word-line");
    if (pWord) {
      if (letterData.word) {
        pWord.textContent = `${t.wordLinePrefix} ${letterData.word}`;
        pWord.classList.remove("hidden");
      } else {
        pWord.classList.add("hidden");
      }
    }
    setText("preview-recipient", letterData.to);
    setText("preview-message", letterData.msg);
    setText("preview-sender", letterData.from);

    const pToastSec = document.getElementById("preview-toast-section");
    if (letterData.mode === "double" && letterData.toast && pToastSec) {
      pToastSec.classList.remove("hidden");
      setText("preview-message-toast", letterData.toast);
    } else {
      pToastSec?.classList.add("hidden");
    }
    pdfModal?.classList.remove("hidden");
  });

  document.getElementById("close-preview-btn")?.addEventListener("click", () => pdfModal?.classList.add("hidden"));
  document.getElementById("print-pdf-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    window.print();
  });
  document.getElementById("confirm-print-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    pdfModal?.classList.add("hidden");
    window.print();
  });
}
