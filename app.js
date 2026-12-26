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


const I18N = {
  es: {
    navHome: "Menú principal",
    navCreate: "Crear carta",
    navHaveCode: "Tengo un código",
    langLabel: "Traduction:",
    calmOff: "✨ Modo calma OFF",
    calmOn: "🌿 Modo calma ON",
    musicOn: "🔊 Música ON",
    musicOff: "🔇 Música OFF",
    badgeTag: "✦ CÁPSULA DE AÑO NUEVO 3D",
    title: "Carta de Año Nuevo",
    subtitle: "Crea una carta simple o una doble carta giratoria (Balance + Brindis) con código secreto y PDF editorial.",
    modeSimple: "Carta simple",
    modeDouble: "Doble carta giratoria",
    labelTo: "Para",
    labelFrom: "De parte de",
    labelCode: "Código secreto",
    codeExample: "Ejemplo: aniversario, fecha especial, apodo, etc.",
    labelYear: "Año en las esferas 3D",
    labelUnlockDate: "Abrir a partir de (opcional)",
    labelWordYear: "Palabra del año (opcional)",
    labelInspiration: "Inspiración inicial",
    optScratch: "Escribir desde cero",
    optGratitude: "Gratitud por el año",
    optGoals: "Propósitos compartidos",
    optDistance: "Reencuentro a distancia",
    labelMessageSimple: "Mensaje de Año Nuevo",
    labelMessageBalance: "1. Balance del año",
    labelMessageToast: "2. Brindis y deseos para el nuevo año",
    shortcut: "Atajo: Ctrl/Cmd + Enter",
    clearDraft: "Limpiar borrador",
    btnGenerate: "Generar enlace de cápsula",
    btnDemo: "🎯 Probar carta demo",
    shareHeading: "Enlace listo para compartir",
    shareNoteLabel: "Nota previa al compartir",
    defaultShareNote: "Feliz Año Nuevo, ten un pequeño detalle ✨",
    btnCopyLink: "Copiar enlace",
    btnCopyCode: "Copiar código",
    btnShareNative: "Compartir",
    shareEmail: "Correo",
    copiedLink: "¡Enlace copiado!",
    copiedCode: "¡Código copiado!",
    urlLongWarn: "Enlace largo: si falla al enviarlo por redes, acorta un poco el texto.",
    lockedTitle: "Cápsula Sellada",
    lockedSubtitle: "Introduce el código secreto para abrir la carta.",
    dateLockedPrefix: "Esta cápsula está pensada para abrirse el",
    btnUnlock: "Validar código",
    btnPreviewBypass: "Abrir en modo vista previa",
    wrongCode: "Código incorrecto. Inténtalo de nuevo.",
    tabBalance: "1. Balance",
    tabToast: "2. Brindis",
    btnFlip: "↻ Girar carta",
    toastHeading: "Deseos para el nuevo año",
    salutationPrefix: "Para",
    closingText: "Con cariño,",
    saveWarning: "No olvides guardar esta cápsula en PDF si deseas conservarla.",
    btnPreviewPdf: "Vista previa PDF",
    btnPrintPdf: "Guardar en PDF / Imprimir",
    pdfModalTitle: "Vista previa editorial del PDF",
    wordLinePrefix: "Palabra del año:",
    createdBy: "Creado por",
    placeholderTo: "Ej. Sofía",
    placeholderFrom: "Ej. Vania",
    placeholderCode: "Ej. aniversario",
    placeholderWord: "Ej. Claridad",
    placeholderMsg: "Escribe aquí tu mensaje de Año Nuevo...",
    placeholderToast: "Escribe aquí tus deseos y brindis...",
    demoHint: "Modo demo · Código secreto: BRINDIS27",
    templates: {
      gratitud: {
        main: "Gracias por haber compartido este año conmigo. Entre aprendizajes, retos y momentos sencillos, tu compañía hizo una gran diferencia.",
        toast: "Brindo por un nuevo año lleno de salud, calma y nuevos recuerdos juntos."
      },
      propositos: {
        main: "Cerrar este ciclo me recuerda todo lo que somos capaces de construir paso a paso.",
        toast: "Que el nuevo año nos encuentre cumpliendo metas con alegría, paciencia y mucha inspiración."
      },
      distancia: {
        main: "Aunque la distancia nos haya separado este año, siempre estuviste muy presente en mis pensamientos y buenos deseos.",
        toast: "Brindo por el próximo abrazo y por todo lo bonito que nos espera en este nuevo comienzo."
      }
    },
    demo: {
      mode: "double",
      year: nextCalendarYear,
      word: "Claridad",
      to: "Visitante",
      from: "Vania DB",
      code: "BRINDIS27",
      msg: "Esta es una cápsula de demostración de Año Nuevo. Aquí va el balance de lo vivido en el año que termina.",
      toast: "¡Feliz Año Nuevo! Pulsa «Vista previa PDF» para ver el formato editorial limpio sin emojis ni código técnico."
    }
  },
  fr: {
    navHome: "Menu principal",
    navCreate: "Créer une lettre",
    navHaveCode: "J'ai un code",
    langLabel: "Traduction :",
    calmOff: "✨ Mode calme OFF",
    calmOn: "🌿 Mode calme ON",
    musicOn: "🔊 Musique ON",
    musicOff: "🔇 Musique OFF",
    badgeTag: "✦ CAPSULE DU NOUVEL AN 3D",
    title: "Lettre du Nouvel An",
    subtitle: "Créez une lettre simple ou une double lettre pivotante (Bilan + Toast) avec code secret et PDF éditorial.",
    modeSimple: "Lettre simple",
    modeDouble: "Double lettre pivotante",
    labelTo: "Pour",
    labelFrom: "De la part de",
    labelCode: "Code secret",
    codeExample: "Exemple : anniversaire, date spéciale, surnom, etc.",
    labelYear: "Année sur les boules 3D",
    labelUnlockDate: "Ouvrir à partir du (optionnel)",
    labelWordYear: "Mot de l'année (optionnel)",
    labelInspiration: "Inspiration initiale",
    optScratch: "Écrire depuis zéro",
    optGratitude: "Gratitude pour l'année",
    optGoals: "Objectifs partagés",
    optDistance: "Retrouvailles à distance",
    labelMessageSimple: "Message du Nouvel An",
    labelMessageBalance: "1. Bilan de l'année",
    labelMessageToast: "2. Toast et vœux pour la nouvelle année",
    shortcut: "Raccourci : Ctrl/Cmd + Entrée",
    clearDraft: "Effacer le brouillon",
    btnGenerate: "Générer le lien de la capsule",
    btnDemo: "🎯 Tester la démo",
    shareHeading: "Lien prêt à partager",
    shareNoteLabel: "Note avant le partage",
    defaultShareNote: "Bonne année, voici une petite attention ✨",
    btnCopyLink: "Copier le lien",
    btnCopyCode: "Copier le code",
    btnShareNative: "Partager",
    shareEmail: "E-mail",
    copiedLink: "Lien copié !",
    copiedCode: "Code copié !",
    urlLongWarn: "Lien long : raccourcissez légèrement le texte si le partage échoue.",
    lockedTitle: "Capsule Scellée",
    lockedSubtitle: "Saisissez le code secret pour ouvrir la lettre.",
    dateLockedPrefix: "Cette capsule est prévue pour s'ouvrir le",
    btnUnlock: "Valider le code",
    btnPreviewBypass: "Ouvrir en mode aperçu",
    wrongCode: "Code incorrect. Veuillez réessayer.",
    tabBalance: "1. Bilan",
    tabToast: "2. Toast",
    btnFlip: "↻ Retourner la lettre",
    toastHeading: "Vœux pour la nouvelle année",
    salutationPrefix: "Pour",
    closingText: "Avec affection,",
    saveWarning: "N'oubliez pas d'enregistrer cette capsule en PDF pour la conserver.",
    btnPreviewPdf: "Aperçu PDF",
    btnPrintPdf: "Enregistrer en PDF / Imprimer",
    pdfModalTitle: "Aperçu éditorial du PDF",
    wordLinePrefix: "Mot de l'année :",
    createdBy: "Créé par",
    placeholderTo: "Ex. Sophie",
    placeholderFrom: "Ex. Vania",
    placeholderCode: "Ex. anniversaire",
    placeholderWord: "Ex. Clarté",
    placeholderMsg: "Écrivez ici votre message du Nouvel An...",
    placeholderToast: "Écrivez ici vos vœux et votre toast...",
    demoHint: "Mode démo · Code secret : BRINDIS27",
    templates: {
      gratitud: {
        main: "Merci d'avoir partagé cette année avec moi. Entre apprentissages, défis et moments simples, ta présence a fait toute la différence.",
        toast: "Je lève mon verre à une nouvelle année pleine de santé, de sérénité et de beaux souvenirs."
      },
      propositos: {
        main: "Clôturer ce cycle me rappelle tout ce que nous sommes capables de construire pas à pas.",
        toast: "Que cette nouvelle année nous voie réaliser nos projets avec joie et inspiration."
      },
      distancia: {
        main: "Même à distance cette année, tu es resté(e) très présent(e) dans mes pensées et mes vœux.",
        toast: "À nos prochaines retrouvailles et à tout le beau qui nous attend."
      }
    },
    demo: {
      mode: "double",
      year: nextCalendarYear,
      word: "Clarté",
      to: "Visiteur",
      from: "Vania DB",
      code: "BRINDIS27",
      msg: "Ceci est une capsule de démonstration du Nouvel An présentant le bilan de l'année écoulée.",
      toast: "Bonne année ! Cliquez sur « Aperçu PDF » pour voir la mise en page éditoriale épurée."
    }
  },
  en: {
    navHome: "Main menu",
    navCreate: "Create letter",
    navHaveCode: "I have a code",
    langLabel: "Traduction:",
    calmOff: "✨ Calm mode OFF",
    calmOn: "🌿 Calm mode ON",
    musicOn: "🔊 Music ON",
    musicOff: "🔇 Music OFF",
    badgeTag: "✦ 3D NEW YEAR CAPSULE",
    title: "New Year Letter",
    subtitle: "Create a simple letter or a flippable double card (Review + Toast) with a secret code and editorial PDF.",
    modeSimple: "Simple letter",
    modeDouble: "Double flippable card",
    labelTo: "To",
    labelFrom: "From",
    labelCode: "Secret code",
    codeExample: "Example: anniversary, special date, nickname, etc.",
    labelYear: "Year on 3D spheres",
    labelUnlockDate: "Open starting from (optional)",
    labelWordYear: "Word of the year (optional)",
    labelInspiration: "Initial inspiration",
    optScratch: "Start from scratch",
    optGratitude: "Gratitude for the year",
    optGoals: "Shared goals",
    optDistance: "Reunion from afar",
    labelMessageSimple: "New Year message",
    labelMessageBalance: "1. Year in review",
    labelMessageToast: "2. Toast and wishes for the new year",
    shortcut: "Shortcut: Ctrl/Cmd + Enter",
    clearDraft: "Clear draft",
    btnGenerate: "Generate capsule link",
    btnDemo: "🎯 Try demo letter",
    shareHeading: "Link ready to share",
    shareNoteLabel: "Note before sharing",
    defaultShareNote: "Happy New Year, here is a little something ✨",
    btnCopyLink: "Copy link",
    btnCopyCode: "Copy code",
    btnShareNative: "Share",
    shareEmail: "Email",
    copiedLink: "Link copied!",
    copiedCode: "Code copied!",
    urlLongWarn: "Long link: shorten the text slightly if social apps truncate it.",
    lockedTitle: "Sealed Capsule",
    lockedSubtitle: "Enter the secret code to open the letter.",
    dateLockedPrefix: "This capsule is meant to open on",
    btnUnlock: "Unlock letter",
    btnPreviewBypass: "Open in preview mode",
    wrongCode: "Incorrect code. Please try again.",
    tabBalance: "1. Review",
    tabToast: "2. Toast",
    btnFlip: "↻ Flip card",
    toastHeading: "Wishes for the new year",
    salutationPrefix: "To",
    closingText: "With love,",
    saveWarning: "Don't forget to save this capsule as a PDF if you want to keep it.",
    btnPreviewPdf: "PDF Preview",
    btnPrintPdf: "Save as PDF / Print",
    pdfModalTitle: "Editorial PDF Preview",
    wordLinePrefix: "Word of the year:",
    createdBy: "Created by",
    placeholderTo: "e.g. Sophia",
    placeholderFrom: "e.g. Vania",
    placeholderCode: "e.g. anniversary",
    placeholderWord: "e.g. Clarity",
    placeholderMsg: "Write your New Year message here...",
    placeholderToast: "Write your wishes and toast here...",
    demoHint: "Demo mode · Secret code: BRINDIS27",
    templates: {
      gratitud: {
        main: "Thank you for sharing this year with me. Between lessons, challenges, and simple moments, your presence made all the difference.",
        toast: "Here is to a new year filled with health, calm, and new memories together."
      },
      propositos: {
        main: "Closing this chapter reminds me of everything we can build step by step.",
        toast: "May the new year find us reaching our goals with joy and inspiration."
      },
      distancia: {
        main: "Even from afar this year, you were always close in my thoughts and good wishes.",
        toast: "Cheers to our next reunion and everything bright ahead."
      }
    },
    demo: {
      mode: "double",
      year: nextCalendarYear,
      word: "Clarity",
      to: "Visitor",
      from: "Vania DB",
      code: "BRINDIS27",
      msg: "This is a New Year demo capsule showcasing the review of the closing year.",
      toast: "Happy New Year! Click 'PDF Preview' to inspect the clean editorial print layout."
    }
  }
};

let currentLang = "es";
let calmMode = false;
let musicPlaying = false;
let cardMode = "simple";
let activeYear = nextCalendarYear;
let updateYearTextures = () => {};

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
  const langLabel = document.getElementById("lang-label-text");
  if (langLabel) langLabel.textContent = t.langLabel;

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
    if (el) el.placeholder = text;
  };
  setPh("recipient", t.placeholderTo);
  setPh("sender", t.placeholderFrom);
  setPh("secret-code", t.placeholderCode);
  setPh("word-of-year", t.placeholderWord);
  setPh("message", t.placeholderMsg);
  setPh("message-toast", t.placeholderToast);
  setPh("code-input", t.labelCode);

  const shareNote = document.getElementById("share-note");
  if (shareNote && !shareNote.dataset.edited) {
    shareNote.value = t.defaultShareNote;
  }
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang || "es"));
});

const calmBtn = document.getElementById("calm-btn");
if (calmBtn) {
  calmBtn.addEventListener("click", () => {
    calmMode = !calmMode;
    document.body.classList.toggle("calm-mode", calmMode);
    calmBtn.textContent = calmMode ? I18N[currentLang].calmOn : I18N[currentLang].calmOff;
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
   ESFERAS 3D COLGANTES CON AÑO DINÁMICO + PARTÍCULAS DORADAS
   ========================================================= */
function createOrnamentTexture(digit) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 320;
  const ctx = c.getContext("2d");

  // Cinta superior
  ctx.strokeStyle = "#f4c430";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 62);
  ctx.stroke();

  // Casquillo dorado
  ctx.fillStyle = "#d4af37";
  ctx.fillRect(102, 58, 52, 26);

  // Esfera translúcida
  const grad = ctx.createRadialGradient(95, 130, 18, 128, 175, 98);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
  grad.addColorStop(0.65, "rgba(232, 238, 255, 0.65)");
  grad.addColorStop(1, "rgba(200, 180, 255, 0.35)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(128, 178, 96, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(244, 196, 48, 0.85)";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Confeti dorado en la base
  for (let i = 0; i < 45; i++) {
    const angle = Math.PI * 0.15 + Math.random() * Math.PI * 0.7;
    const rad = 52 + Math.random() * 34;
    ctx.fillStyle = i % 2 === 0 ? "#f4c430" : "#ffe58f";
    ctx.beginPath();
    ctx.arc(128 + Math.cos(angle) * rad, 178 + Math.sin(angle) * rad, 2.2 + Math.random() * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dígito metálico dorado
  ctx.fillStyle = "#b8860b";
  ctx.font = "bold 118px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(digit, 130, 184);

  const dg = ctx.createLinearGradient(0, 120, 0, 230);
  dg.addColorStop(0, "#fff4b8");
  dg.addColorStop(0.5, "#f4c430");
  dg.addColorStop(1, "#a67600");
  ctx.fillStyle = dg;
  ctx.fillText(digit, 128, 180);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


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

  // Partículas doradas ascendentes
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



/* =========================================================
   MÚSICA DE AÑO NUEVO (WEB AUDIO API, SIN 404)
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
    if (btn) {
      btn.textContent = I18N[currentLang].musicOn;
      btn.setAttribute("aria-pressed", "true");
    }
    runSynth();
  }

  function stop() {
    musicPlaying = false;
    clearTimeout(timer);
    timer = null;
    if (btn) {
      btn.textContent = I18N[currentLang].musicOff;
      btn.setAttribute("aria-pressed", "false");
    }
  }

  if (btn) btn.addEventListener("click", () => (musicPlaying ? stop() : start()));
  return { start, stop };
})();

/* =========================================================
   UTILIDADES DE ENLACE Y VALIDACIÓN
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
  creatorView.classList.remove("hidden");

  const yearSelect = document.getElementById("year-select");
  [currentCalendarYear, nextCalendarYear, nextCalendarYear + 1].forEach((yr) => {
    const opt = document.createElement("option");
    opt.value = String(yr);
    opt.textContent = String(yr);
    if (yr === nextCalendarYear) opt.selected = true;
    yearSelect.appendChild(opt);
  });
  yearSelect.addEventListener("change", () => {
    activeYear = Number(yearSelect.value) || nextCalendarYear;
    updateYearTextures(activeYear);
  });

  const modeSimpleBtn = document.getElementById("mode-simple-btn");
  const modeDoubleBtn = document.getElementById("mode-double-btn");
  const toastGroup = document.getElementById("toast-group");
  const messageLabel = document.getElementById("message-label");

  const setMode = (mode) => {
    cardMode = mode === "double" ? "double" : "simple";
    modeSimpleBtn.classList.toggle("active", cardMode === "simple");
    modeDoubleBtn.classList.toggle("active", cardMode === "double");
    toastGroup.classList.toggle("hidden", cardMode !== "double");
    messageLabel.textContent =
      cardMode === "double" ? I18N[currentLang].labelMessageBalance : I18N[currentLang].labelMessageSimple;
  };
  modeSimpleBtn.addEventListener("click", () => setMode("simple"));
  modeDoubleBtn.addEventListener("click", () => setMode("double"));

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
    undoBtn.disabled = undoStack.length <= 1;
    redoBtn.disabled = redoStack.length === 0;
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
    counterEl.textContent = `${textarea.value.length} / ${MAX_MSG}`;
    counterToastEl.textContent = `${toastTextarea.value.length} / ${MAX_TOAST}`;
  };
  const persistDraft = () => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({
        to: recipientInput.value,
        from: senderInput.value,
        code: codeInput.value,
        date: unlockDateInput.value,
        word: wordInput.value,
        mode: cardMode,
        msg: textarea.value,
        toast: toastTextarea.value
      }));
    } catch {}
  };

  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
    if (saved && typeof saved === "object") {
      if (saved.to) recipientInput.value = saved.to;
      if (saved.from) senderInput.value = saved.from;
      if (saved.code) codeInput.value = saved.code;
      if (saved.date) unlockDateInput.value = saved.date;
      if (saved.word) wordInput.value = saved.word;
      if (saved.msg) textarea.value = saved.msg;
      if (saved.toast) toastTextarea.value = saved.toast;
      if (saved.mode) setMode(saved.mode);
      undoStack = [textarea.value];
    }
  } catch {}
  updateCounters();
  syncHistory();

  undoBtn.addEventListener("click", () => {
    if (undoStack.length <= 1) return;
    redoStack.push(undoStack.pop());
    textarea.value = undoStack[undoStack.length - 1] ?? "";
    updateCounters();
    persistDraft();
    syncHistory();
  });
  redoBtn.addEventListener("click", () => {
    if (!redoStack.length) return;
    const next = redoStack.pop();
    undoStack.push(next);
    textarea.value = next;
    updateCounters();
    persistDraft();
    syncHistory();
  });

  [recipientInput, senderInput, codeInput, unlockDateInput, wordInput, toastTextarea].forEach((el) => {
    el.addEventListener("input", () => {
      updateCounters();
      persistDraft();
    });
  });

  textarea.addEventListener("input", () => {
    pushSnap(textarea.value);
    updateCounters();
    persistDraft();
  });

  textarea.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      document.getElementById("letter-form").requestSubmit();
    }
  });

  templateSelect.addEventListener("change", () => {
    const val = templateSelect.value;
    pushSnap(textarea.value);
    if (!val) {
      textarea.value = "";
      toastTextarea.value = "";
    } else {
      const tpl = I18N[currentLang].templates[val];
      if (tpl) {
        textarea.value = tpl.main;
        if (cardMode === "double") toastTextarea.value = tpl.toast;
      }
    }
    pushSnap(textarea.value);
    updateCounters();
    persistDraft();
  });

  clearDraftBtn.addEventListener("click", () => {
    pushSnap(textarea.value);
    recipientInput.value = "";
    senderInput.value = "";
    codeInput.value = "";
    unlockDateInput.value = "";
    wordInput.value = "";
    textarea.value = "";
    toastTextarea.value = "";
    templateSelect.value = "";
    pushSnap("");
    updateCounters();
    try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
  });

  demoBtn.addEventListener("click", () => {
    window.location.href = `${baseUrlClean}?demo=1&lang=${currentLang}`;
  });

  const shareBox = document.getElementById("share-box");
  const shareLink = document.getElementById("share-link");
  const shareNote = document.getElementById("share-note");
  const copyLinkBtn = document.getElementById("copy-link-btn");
  const copyCodeBtn = document.getElementById("copy-code-btn");
  const shareNativeBtn = document.getElementById("share-native-btn");
  const waBtn = document.getElementById("share-whatsapp");
  const mailBtn = document.getElementById("share-email");
  const fbBtn = document.getElementById("share-facebook");
  const urlWarnEl = document.getElementById("url-length-warning");
  const feedbackEl = document.getElementById("share-feedback");

  let lastGeneratedUrl = "";
  let lastGeneratedCode = "";

  shareNote.addEventListener("input", () => {
    shareNote.dataset.edited = "1";
    updateSocialLinks();
  });

  function updateSocialLinks() {
    if (!lastGeneratedUrl) return;
    const note = (shareNote.value || I18N[currentLang].defaultShareNote).trim();
    const combined = `${note}\n${lastGeneratedUrl}`;
    waBtn.href = `https://wa.me/?text=${encodeURIComponent(combined)}`;
    mailBtn.href = `mailto:?subject=${encodeURIComponent(I18N[currentLang].title)}&body=${encodeURIComponent(combined)}`;
    fbBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(lastGeneratedUrl)}&quote=${encodeURIComponent(note)}`;
  }

  document.getElementById("letter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = document.getElementById("creator-error");
    errEl.classList.add("hidden");
    feedbackEl.classList.add("hidden");

    const payload = {
      to: recipientInput.value.trim(),
      from: senderInput.value.trim(),
      code: codeInput.value.trim(),
      msg: textarea.value.trim().replace(/\r\n/g, "\n"),
      toast: cardMode === "double" ? toastTextarea.value.trim().replace(/\r\n/g, "\n") : "",
      mode: cardMode,
      year: activeYear,
      date: unlockDateInput.value || "",
      word: wordInput.value.trim(),
      lang: currentLang
    };

    try {
      const token = encodePayload(payload);
      lastGeneratedUrl = `${baseUrlClean}?d=${token}`;
      lastGeneratedCode = payload.code;
      shareLink.value = lastGeneratedUrl;
      shareBox.classList.remove("hidden");
      updateSocialLinks();

      if (lastGeneratedUrl.length > 2500) {
        urlWarnEl.textContent = I18N[currentLang].urlLongWarn;
        urlWarnEl.classList.remove("hidden");
      } else {
        urlWarnEl.classList.add("hidden");
      }
      try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    } catch {
      errEl.textContent = "Error generating link.";
      errEl.classList.remove("hidden");
    }
  });

  copyLinkBtn.addEventListener("click", () => {
    if (!lastGeneratedUrl) return;
    navigator.clipboard.writeText(lastGeneratedUrl);
    feedbackEl.textContent = I18N[currentLang].copiedLink;
    feedbackEl.classList.remove("hidden");
  });

  copyCodeBtn.addEventListener("click", () => {
    if (!lastGeneratedCode) return;
    navigator.clipboard.writeText(lastGeneratedCode);
    feedbackEl.textContent = I18N[currentLang].copiedCode;
    feedbackEl.classList.remove("hidden");
  });


  shareNativeBtn.addEventListener("click", async () => {
    if (!lastGeneratedUrl) return;
    const note = (shareNote.value || I18N[currentLang].defaultShareNote).trim();
    const status = await shareCapsule(I18N[currentLang].title, note, lastGeneratedUrl);
    if (status === "copied") {
    feedbackEl.textContent = I18N[currentLang].copiedLink;
    feedbackEl.classList.remove("hidden");
  }
});







} else {
  viewerView.classList.remove("hidden");

  let letterData = null;
  const demoHintEl = document.getElementById("demo-hint");
  const dateNoticeEl = document.getElementById("date-lock-notice");
  const bypassBtn = document.getElementById("preview-bypass-btn");

  if (isDemo) {
    const demoLang = params.get("lang");
    if (demoLang && VALID_LANGS.includes(demoLang)) applyLanguage(demoLang, false);
    letterData = { ...I18N[currentLang].demo, lang: currentLang };
    demoHintEl.textContent = I18N[currentLang].demoHint;
    demoHintEl.classList.remove("hidden");
  } else {
    try {
      letterData = decodePayload(encodedData);
      if (letterData.lang) applyLanguage(letterData.lang, false);
    } catch {
      document.getElementById("error-msg").classList.remove("hidden");
    }
  }

  if (letterData && letterData.year) {
    activeYear = Number(letterData.year) || nextCalendarYear;
    updateYearTextures(activeYear);
  }

  let dateLocked = false;
  if (letterData && letterData.date) {
    const today = new Date().toISOString().slice(0, 10);
    if (today < letterData.date) {
      dateLocked = true;
      dateNoticeEl.textContent = `${I18N[currentLang].dateLockedPrefix} ${letterData.date}.`;
      dateNoticeEl.classList.remove("hidden");
      bypassBtn.classList.remove("hidden");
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
    errorMsg.classList.add("hidden");
    lockScreen.classList.add("hidden");
    letterContent.classList.remove("hidden");
    musicController.start();

    const isDouble = letterData.mode === "double" && Boolean(letterData.toast);
    document.getElementById("view-year-badge").textContent = String(letterData.year || nextCalendarYear);
    document.getElementById("view-recipient").textContent = letterData.to;
    document.getElementById("view-message").textContent = letterData.msg;
    document.getElementById("view-sender").textContent = letterData.from;

    const wordBadge = document.getElementById("view-word-badge");
    if (letterData.word) {
      wordBadge.textContent = letterData.word;
      wordBadge.classList.remove("hidden");
    }

    if (isDouble) {
      flipControls.classList.remove("hidden");
      document.getElementById("view-message-toast").textContent = letterData.toast;
      document.getElementById("view-sender-back").textContent = letterData.from;
    } else {
      flipControls.classList.add("hidden");
    }

    // Rellena versión limpia de impresión (sin emojis de borde ni SHA-256)
    document.getElementById("print-title-front").textContent = `${I18N[currentLang].title} ${letterData.year || nextCalendarYear}`;
    document.getElementById("print-word-line").textContent = letterData.word ? `${I18N[currentLang].wordLinePrefix} ${letterData.word}` : "";
    document.getElementById("print-recipient").textContent = letterData.to;
    document.getElementById("print-body-front").textContent = letterData.msg;
    document.getElementById("print-sender").textContent = letterData.from;

    const printBack = document.getElementById("print-page-back");
    if (isDouble) {
      printBack.classList.remove("hidden");
      document.getElementById("print-body-back").textContent = letterData.toast;
      document.getElementById("print-sender-back").textContent = letterData.from;
    } else {
      printBack.classList.add("hidden");
    }
  };

  unlockForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!letterData) return;
    if (normalizeCode(unlockCodeInput.value) === normalizeCode(letterData.code)) {
      openLetter();
    } else {
      errorMsg.classList.remove("hidden");
    }
  });

  bypassBtn.addEventListener("click", () => {
    if (!letterData || !dateLocked) return;
    openLetter();
  });

  const setFlipped = (flipped) => {
    flipCard.classList.toggle("is-flipped", flipped);
    tabFront.classList.toggle("active", !flipped);
    tabBack.classList.toggle("active", flipped);
  };
  tabFront?.addEventListener("click", () => setFlipped(false));
  tabBack?.addEventListener("click", () => setFlipped(true));
  flipBtn?.addEventListener("click", () => setFlipped(!flipCard.classList.contains("is-flipped")));

  const pdfModal = document.getElementById("pdf-preview-modal");
  document.getElementById("preview-pdf-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!letterData) return;
    document.getElementById("preview-year-line").textContent = `${I18N[currentLang].title} · ${letterData.year || nextCalendarYear}`;
    const pWord = document.getElementById("preview-word-line");
    if (letterData.word) {
      pWord.textContent = `${I18N[currentLang].wordLinePrefix} ${letterData.word}`;
      pWord.classList.remove("hidden");
    } else {
      pWord.classList.add("hidden");
    }
    document.getElementById("preview-recipient").textContent = letterData.to;
    document.getElementById("preview-message").textContent = letterData.msg;
    document.getElementById("preview-sender").textContent = letterData.from;

    const pToastSec = document.getElementById("preview-toast-section");
    if (letterData.mode === "double" && letterData.toast) {
      pToastSec.classList.remove("hidden");
      document.getElementById("preview-message-toast").textContent = letterData.toast;
    } else {
      pToastSec.classList.add("hidden");
    }
    pdfModal.classList.remove("hidden");
  });

  document.getElementById("close-preview-btn")?.addEventListener("click", () => pdfModal.classList.add("hidden"));
  document.getElementById("print-pdf-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    window.print();
  });
  document.getElementById("confirm-print-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    pdfModal.classList.add("hidden");
    window.print();
  });
}
