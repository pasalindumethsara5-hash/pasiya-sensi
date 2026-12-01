const APK_URL = 'https://github.com/pasalindumethsara5-hash/pasiya-sensi-android-builder/releases/latest/download/PasiyaSensi.apk';
const IPA_URL = 'https://github.com/pasalindumethsara5-hash/pasiya-sensi-ios-builder/releases/latest/download/PasiyaSensi.ipa';

// 1. Bilingual Toggle (English <-> Sinhala)
let currentLang = localStorage.getItem('ps_web_lang') || 'si';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('ps_web_lang', lang);
  const label = document.getElementById('langToggleLabel');
  if (label) {
    label.textContent = lang === 'si' ? 'English' : 'සිංහල';
  }
  document.querySelectorAll('[data-en][data-si]').forEach((el) => {
    el.textContent = lang === 'si' ? el.getAttribute('data-si') : el.getAttribute('data-en');
  });
  detectUserOSBanner();
}

document.getElementById('langToggleBtn')?.addEventListener('click', () => {
  applyLanguage(currentLang === 'si' ? 'en' : 'si');
});

// 2. Smart Visitor OS Detection
function detectUserOSBanner() {
  const ua = navigator.userAgent || '';
  const notice = document.getElementById('osSmartNotice');
  const andBtn = document.getElementById('heroAndroidBtn');
  const iosBtn = document.getElementById('heroIosBtn');
  if (!notice) return;

  if (/android/i.test(ua)) {
    notice.style.display = 'inline-flex';
    notice.textContent = currentLang === 'si'
      ? '🤖 ඔයාගේ Android Phone එක හඳුනාගත්තා — කෙලින්ම PasiyaSensi.apk Download කරගන්න!'
      : '🤖 Android Device Detected — Tap Download for Android (.APK) for 1-Tap Install!';
    andBtn?.classList.add('recommended-os');
  } else if (/iPad|iPhone|iPod/.test(ua)) {
    notice.style.display = 'inline-flex';
    notice.textContent = currentLang === 'si'
      ? '🍎 ඔයාගේ iPhone එක හඳුනාගත්තා — PasiyaSensi.ipa Download කරගන්න!'
      : '🍎 iPhone / iOS Detected — Tap Download for iPhone (.IPA) Ready for Sideload!';
    iosBtn?.classList.add('recommended-os');
  }
}

// 3. Interactive Hero Phone Mockup Tabs + Live Telemetry Simulation
const dockBtns = document.querySelectorAll('.dock-btn');
dockBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    dockBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const idx = btn.getAttribute('data-pane');
    document.querySelectorAll('.mock-pane').forEach((p) => p.classList.remove('active'));
    document.getElementById(`mockPane${idx}`)?.classList.add('active');
  });
});

document.getElementById('mockBoostTrigger')?.addEventListener('click', () => {
  const ramEl = document.getElementById('liveMockRam');
  const toast = document.getElementById('mockBoostToast');
  if (ramEl) ramEl.textContent = '38%';
  if (toast) toast.style.display = 'block';
});

let simShots = 0;
document.getElementById('arenaFireBtn')?.addEventListener('click', () => {
  simShots++;
  const pop = document.getElementById('arenaPopText');
  if (!pop) return;
  const dmgs = ['💀 495 RED ONE-TAP!', '💀 312 M1887 HEADSHOT!', '💀 550 DESERT EAGLE RED!'];
  pop.textContent = dmgs[simShots % dmgs.length];
  pop.classList.add('show');
  setTimeout(() => pop.classList.remove('show'), 950);
});

setInterval(() => {
  const tempEl = document.getElementById('liveMockTemp');
  const pingEl = document.getElementById('liveMockPing');
  const fpsEl = document.getElementById('liveMockFps');
  if (tempEl) tempEl.textContent = (35.4 + Math.random() * 0.8).toFixed(1) + '°C';
  if (pingEl) pingEl.textContent = (24 + Math.floor(Math.random() * 5)) + ' ms';
  if (fpsEl) fpsEl.textContent = Math.random() > 0.15 ? '120' : '119';
}, 1800);

// 3D Tilt on Desktop Hero Phone
const phoneMock = document.getElementById('phoneMockup');
if (phoneMock && window.matchMedia('(min-width: 980px)').matches) {
  phoneMock.addEventListener('mousemove', (e) => {
    const r = phoneMock.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    phoneMock.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
  phoneMock.addEventListener('mouseleave', () => {
    phoneMock.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

// 4. Live Ballistic Sensi Calculator
let selectedStyle = 'onetap';
let selectedScale = 200;

function updateSensiCalculator() {
  const tier = document.getElementById('calcDeviceSelect')?.value || 'and_low';
  const baseMap = {
    onetap:   { gen: 192, red: 186, s2x: 176, s4x: 162, awm: 118, free: 170, fire: 47 },
    smg:      { gen: 187, red: 181, s2x: 172, s4x: 158, awm: 112, free: 178, fire: 51 },
    balanced: { gen: 181, red: 174, s2x: 166, s4x: 152, awm: 108, free: 162, fire: 52 },
    sniper:   { gen: 185, red: 173, s2x: 168, s4x: 164, awm: 144, free: 166, fire: 50 },
  };
  const tierShift = { ios_pro: -2, ios_std: 4, and_120: 0, and_low: 5 }[tier] ?? 2;
  const b = baseMap[selectedStyle];

  const scaleFn = (val200) => {
    const clamped = Math.min(200, Math.max(60, val200 + tierShift));
    return selectedScale === 200 ? clamped : Math.round(clamped / 2);
  };

  const vals = {
    Gen: scaleFn(b.gen),
    Red: scaleFn(b.red),
    '2x': scaleFn(b.s2x),
    '4x': scaleFn(b.s4x),
    Awm: scaleFn(b.awm),
    Free: scaleFn(b.free),
  };

  Object.entries(vals).forEach(([k, v]) => {
    const out = document.getElementById(`out${k}`);
    const bar = document.getElementById(`bar${k}`);
    if (out) out.textContent = String(v);
    if (bar) bar.style.width = `${Math.min(100, Math.round((v / selectedScale) * 100))}%`;
  });

  const fireEl = document.getElementById('outFire');
  if (fireEl) fireEl.textContent = `${tier === 'and_low' ? b.fire - 1 : b.fire}%`;

  const dpiLbl = document.getElementById('outDpiLabel');
  const dpiVal = document.getElementById('outDpi');
  const dpiSub = document.getElementById('outDpiSub');
  if (tier.startsWith('ios')) {
    if (dpiLbl) dpiLbl.textContent = 'iOS GLIDING SPEED';
    if (dpiVal) dpiVal.textContent = tier === 'ios_pro' ? '114 / 120' : '118 / 120';
    if (dpiSub) dpiSub.textContent = 'Switch Control Refined';
  } else {
    if (dpiLbl) dpiLbl.textContent = 'SAFE PRO DPI';
    if (dpiVal) dpiVal.textContent = tier === 'and_120' ? '456 dp' : '442 dp';
    if (dpiSub) dpiSub.textContent = 'Zero SystemUI Crash';
  }
}

document.getElementById('calcDeviceSelect')?.addEventListener('change', updateSensiCalculator);
document.querySelectorAll('.style-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.style-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    selectedStyle = btn.getAttribute('data-style') || 'onetap';
    updateSensiCalculator();
  });
});
document.querySelectorAll('.scale-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.scale-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    selectedScale = Number(btn.getAttribute('data-scale')) || 200;
    updateSensiCalculator();
  });
});

document.getElementById('copyWebSensiBtn')?.addEventListener('click', (e) => {
  const btn = e.currentTarget;
  const txt = [
    `🔥 PASIYA SENSI PRO (${selectedScale} Scale) 🔥`,
    `• General: ${document.getElementById('outGen')?.textContent}`,
    `• Red Dot: ${document.getElementById('outRed')?.textContent}`,
    `• 2x Scope: ${document.getElementById('out2x')?.textContent}`,
    `• 4x Scope: ${document.getElementById('out4x')?.textContent}`,
    `• Sniper: ${document.getElementById('outAwm')?.textContent}`,
    `• Free Look: ${document.getElementById('outFree')?.textContent}`,
    `• Fire Button: ${document.getElementById('outFire')?.textContent}`,
    `• ${document.getElementById('outDpiLabel')?.textContent}: ${document.getElementById('outDpi')?.textContent}`,
  ].join('\n');
  navigator.clipboard?.writeText(txt);
  const old = btn.textContent;
  btn.textContent = '✅ Copied to Clipboard!';
  setTimeout(() => { btn.textContent = old; }, 2000);
});

// 5. Install Guide Switcher
document.querySelectorAll('.guide-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.guide-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.getAttribute('data-guide');
    document.getElementById('guideAndroid')?.classList.toggle('active', target === 'android');
    document.getElementById('guideIos')?.classList.toggle('active', target === 'ios');
  });
});

// 6. Real ISO-18004 Scannable QR Code Renderer
function renderRealQR(canvasId, url) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (typeof window.qrcode !== 'function') {
    ctx.fillStyle = '#07070B';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FFC72E';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DIRECT DL', canvas.width / 2, canvas.height / 2 + 4);
    return;
  }
  const qr = window.qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  const count = qr.getModuleCount();
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const cell = size / count;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#07070B';
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) {
        ctx.fillRect(Math.floor(c * cell), Math.floor(r * cell), Math.ceil(cell), Math.ceil(cell));
      }
    }
  }
}

// 7. Scroll Reveal Observer & Subtle Particle Canvas
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 38 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.8 + 0.6,
    vy: -(Math.random() * 0.35 + 0.12),
    color: Math.random() > 0.5 ? 'rgba(255,36,61,0.45)' : 'rgba(255,199,46,0.38)',
  }));

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
}

// Boot
applyLanguage(currentLang);
updateSensiCalculator();
renderRealQR('qrAndroidCanvas', APK_URL);
renderRealQR('qrIosCanvas', IPA_URL);
initParticles();
