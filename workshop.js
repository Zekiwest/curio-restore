import { DESIGN_W, DESIGN_H } from './safe-layout.js';
import { CURIO_GRIDS } from './curio-masks.js';

// Curio playlist ordered so the very first 5 rounds alternate explosive instant-dopamine mechanics!
// Order when pressing "Next": 0 (Pocket Watch Scrub) -> 15 (Golden Toad Blister Pop!) -> 12 (Imperial Jadeite Slab Shatter!) -> 14 (Dragon Mirror One-Pull Peel!) -> 13 (Crystal Chalice Brittle Shell!) -> ...
export const NEXT_ORDER = [0, 15, 12, 14, 13, 6, 7, 2, 3, 9, 10, 1, 4, 8, 5, 11];

export const CURIOS = [
  {
    id: 0,
    name: '星轨鎏金怀表',
    shortName: '星轨怀表',
    mechanic: 'scrub',
    modeBadge: '泡沫除锈',
    crustLabel: '千年铜绿锈壳',
    crustStyle: 'bronze',
    easterText: '铜锈褪尽，黄金秒针重新滴答走动！',
    accent: '#f6c453',
    crustBase: '#5c4634',
    patinaColor: '#578873',
    src: 'assets/images/curio_0.png'
  },
  {
    id: 1,
    name: '帝王绿翡翠瑞兽',
    shortName: '翡翠瑞兽',
    mechanic: 'scrub',
    modeBadge: '原石打磨',
    crustLabel: '原石风化砂皮',
    crustStyle: 'stone',
    easterText: '原石皮壳褪去，满绿冰种流萤苏醒！',
    accent: '#35e08e',
    crustBase: '#635d54',
    patinaColor: '#7a8a78',
    src: 'assets/images/curio_1.png'
  },
  {
    id: 2,
    name: '霓虹复古掌机',
    shortName: '复古掌机',
    mechanic: 'scrub',
    modeBadge: '泡沫除垢',
    crustLabel: '陈年黑油泥垢',
    crustStyle: 'grime',
    easterText: '主板通电成功，像素小猫开机招手！',
    accent: '#5ce1e6',
    crustBase: '#3d332d',
    patinaColor: '#5c7e78',
    src: 'assets/images/curio_2.png'
  },
  {
    id: 3,
    name: '深海紫光珍珠蚌',
    shortName: '双珠仙蚌',
    mechanic: 'shatter',
    modeBadge: '脆壳敲碎',
    crustLabel: '深海珊瑚脆壳',
    crustStyle: 'ice',
    easterText: '欧气爆发！开出稀有双黄极光珍珠！',
    accent: '#ff9ebb',
    crustBase: '#4b6270',
    patinaColor: '#86b5c2',
    src: 'assets/images/curio_3.png'
  },
  {
    id: 4,
    name: '皇家珐琅八音盒',
    shortName: '珐琅音盒',
    mechanic: 'peel',
    modeBadge: '封蜡撕膜',
    crustLabel: '皇家蜜蜡封膜',
    crustStyle: 'amberfilm',
    easterText: '蜡膜整张揭开，粉晶星芒旋转奏乐！',
    accent: '#7cc6fe',
    crustBase: '#6e4f28',
    patinaColor: '#c99b49',
    src: 'assets/images/curio_4.png'
  },
  {
    id: 5,
    name: '琥珀流心蜜蜡印',
    shortName: '琥珀龙印',
    mechanic: 'scrub',
    modeBadge: '古印抛光',
    crustLabel: '远古岩层砂壳',
    crustStyle: 'stone',
    easterText: '千年松脂通透，内部远古星图点亮！',
    accent: '#ff9f1c',
    crustBase: '#5b432e',
    patinaColor: '#7a6c4d',
    src: 'assets/images/curio_5.png'
  },
  {
    id: 6,
    name: '三星堆鎏金神面',
    shortName: '青铜神面',
    mechanic: 'scrub',
    modeBadge: '吉金除锈',
    crustLabel: '古蜀青铜厚锈',
    crustStyle: 'bronze',
    easterText: '古蜀吉金重现，双瞳绽放神光脉冲！',
    accent: '#38e4ae',
    crustBase: '#4b4737',
    patinaColor: '#48937e',
    src: 'assets/images/curio_6.png'
  },
  {
    id: 7,
    name: '冰封龙鳞水晶蛋',
    shortName: '龙鳞冰蛋',
    mechanic: 'shatter',
    modeBadge: '破冰碎裂',
    crustLabel: '极寒冻脆冰壳',
    crustStyle: 'ice',
    easterText: '寒冰崩裂，水晶核心金色幼龙脉动！',
    accent: '#72efdd',
    crustBase: '#496a80',
    patinaColor: '#9be8f5',
    src: 'assets/images/curio_7.png'
  },
  {
    id: 8,
    name: '敦煌九色琉璃鹿',
    shortName: '九色神鹿',
    mechanic: 'scrub',
    modeBadge: '流沙拂尘',
    crustLabel: '大漠风沙石壳',
    crustStyle: 'stone',
    easterText: '流光溢彩，九色飞天祥云绕鹿流转！',
    accent: '#ffb703',
    crustBase: '#69533e',
    patinaColor: '#8c7456',
    src: 'assets/images/curio_8.png'
  },
  {
    id: 9,
    name: '赛博机械能量核',
    shortName: '能量核心',
    mechanic: 'pop',
    modeBadge: '啵啵爆珠',
    crustLabel: '18颗腐蚀油泡',
    crustStyle: 'grime',
    easterText: '油泡连环爆净，双层等离子电弧充能！',
    accent: '#00f5d4',
    crustBase: '#33353a',
    patinaColor: '#4d6b75',
    src: 'assets/images/curio_9.png'
  },
  {
    id: 10,
    name: '黄金招财机械猫',
    shortName: '黄金招财猫',
    mechanic: 'scrub',
    modeBadge: '泡沫洗金',
    crustLabel: '陈年铜烟包浆',
    crustStyle: 'bronze',
    easterText: '发条满格，招财金爪摇摆天降元宝！',
    accent: '#ffd166',
    crustBase: '#54402d',
    patinaColor: '#697a63',
    src: 'assets/images/curio_10.png'
  },
  {
    id: 11,
    name: '紫晶星象浑天仪',
    shortName: '星象浑天仪',
    mechanic: 'shatter',
    modeBadge: '星壳崩解',
    crustLabel: '秘境星尘脆封',
    crustStyle: 'ice',
    easterText: '星轨归位，紫晶八芒星核联动自转！',
    accent: '#c77dff',
    crustBase: '#453c5c',
    patinaColor: '#7a7599',
    src: 'assets/images/curio_11.png'
  },
  {
    id: 12,
    name: '一刀帝王绿赌石',
    shortName: '赌石开窗',
    mechanic: 'shatter',
    modeBadge: '一刀开窗',
    crustLabel: '老坑翡翠原石皮',
    crustStyle: 'stone',
    easterText: '大涨！一刀切出满色冰种帝王绿！',
    accent: '#10b981',
    crustBase: '#52524c',
    patinaColor: '#78786e',
    src: 'assets/images/curio_12.png'
  },
  {
    id: 13,
    name: '大唐莲花琉璃盏',
    shortName: '脆壳琉璃盏',
    mechanic: 'shatter',
    modeBadge: '万物脆壳',
    crustLabel: '焦糖琥珀脆冰壳',
    crustStyle: 'amberfilm',
    easterText: '脆壳清脆崩光，七宝莲花琉璃盛放！',
    accent: '#fb7185',
    crustBase: '#784820',
    patinaColor: '#d99b43',
    src: 'assets/images/curio_13.png'
  },
  {
    id: 14,
    name: '一撕到底蟠龙镜',
    shortName: '撕膜蟠龙镜',
    mechanic: 'peel',
    modeBadge: '一撕到底',
    crustLabel: '整张翘角封蜡膜',
    crustStyle: 'amberfilm',
    easterText: '一气呵成！整张金膜揭出绝世镜面！',
    accent: '#fbbf24',
    crustBase: '#694e2a',
    patinaColor: '#d4a853',
    src: 'assets/images/curio_14.png'
  },
  {
    id: 15,
    name: '连环啵啵金蟾宝',
    shortName: '啵啵金蟾',
    mechanic: 'pop',
    modeBadge: '连环爆珠',
    crustLabel: '18颗流心包浆泡',
    crustStyle: 'bronze',
    easterText: '18连爆极度舒适！金蟾吐珠财气满格！',
    accent: '#f59e0b',
    crustBase: '#573d26',
    patinaColor: '#b87d32',
    src: 'assets/images/curio_15.png'
  }
];

export const TOOLS = [
  { id: 0, name: '鹿皮绒', radius: 40, power: 1, unlockNeed: 0, color: '#f4d58d', fx: 'cloth' },
  { id: 1, name: '泡沫刷', radius: 58, power: 2, unlockNeed: 1, color: '#7bdff2', fx: 'foam' },
  { id: 2, name: '震裂锤', radius: 70, power: 2, unlockNeed: 3, color: '#ff758f', fx: 'sonic' },
  { id: 3, name: '宗师轮', radius: 86, power: 2, unlockNeed: 5, color: '#ffbe0b', fx: 'gold' }
];

const STAGE_SIZE = 500;
const GRID_N = 36;
const CELL_PX = STAGE_SIZE / GRID_N;
const AUTO_COMPLETE_RATIO = 0.92;
const MAX_PARTICLES = 84;
const MAX_POPUPS = 6;
const CRIT_CYCLE_SEC = 1.75;

const cleanCanvas = document.createElement('canvas');
cleanCanvas.width = STAGE_SIZE;
cleanCanvas.height = STAGE_SIZE;
const cleanCtx = cleanCanvas.getContext('2d');

const crustCanvas = document.createElement('canvas');
crustCanvas.width = STAGE_SIZE;
crustCanvas.height = STAGE_SIZE;
const crustCtx = crustCanvas.getContext('2d');

const TRAY_SIZE = 540;
const trayCanvas = document.createElement('canvas');
trayCanvas.width = TRAY_SIZE;
trayCanvas.height = TRAY_SIZE;
const trayCtx = trayCanvas.getContext('2d');
let trayBaked = false;

const bgCache = document.createElement('canvas');
bgCache.width = DESIGN_W;
bgCache.height = DESIGN_H;
const bgCtx = bgCache.getContext('2d');
let bgBaked = false;

const bgImg = new Image();
let bgLoaded = false;
const crustImg = new Image();
let crustLoaded = false;
export const curioImgs = CURIOS.map(function () { return new Image(); });
export const curioLoaded = CURIOS.map(function () { return false; });
let onAssetsUpdated = null;

const particles = Array.from({ length: MAX_PARTICLES }, function () {
  return { active: false, x: 0, y: 0, vx: 0, vy: 0, r: 5, rot: 0, vrot: 0, life: 0, maxLife: 0.5, color: '#fff', kind: 'crumb' };
});

const popups = Array.from({ length: MAX_POPUPS }, function () {
  return { active: false, text: '', x: 360, y: 600, vy: -60, life: 0, maxLife: 0.75, color: '#ffe599', size: 28 };
});

const banner = { text: '', color: '#ffe599', timer: 0, yOffset: 0 };

export const session = {
  curioIndex: 0,
  playlistPos: 0,
  phase: 'clean', // 'clean' -> 'done'
  grid: new Uint8Array(GRID_N * GRID_N),
  totalUnits: 1,
  cleanedUnits: 0,
  progress: 0,
  completed: false,
  sweepAnim: 0,
  bounceAnim: 0,
  stampAnim: 0,
  hitstopSec: 0,
  shakeTime: 0,
  shakeMag: 0,
  idleSec: 0,
  timeSec: 0,
  elapsedSec: 0,
  hasInteracted: false,
  streakCount: 0,
  comboCount: 0,
  comboTimer: 0,
  critHits: 0,
  critCycle: 0,
  feverCharge: 0, // 0..1 -> triggers 3.5s Golden High-Pressure Overdrive!
  feverTimer: 0,
  itchTarget: { nx: 0.56, ny: 0.54 },
  blisters: [], // For 'pop' mechanic: 18 wobbling 3D gel blisters
  peelProgress: 0.08, // For 'peel' mechanic: 0.08 .. 1.0 diagonal curl peel!
  peelStrokes: 0,
  cracks: [], // For 'shatter' mechanic: spiderweb fracture lines
  hiddenGems: [], // 3 buried sub-mud mini-gems per level!
  gradeLevel: 3,
  gradeTitle: '传世国宝',
  isRareVariant: false,
  gainedFame: 300
};

export function drawRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function pointInRect(p, r) {
  return Boolean(p && r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h);
}

function showBanner(text, color) {
  banner.text = text;
  banner.color = color || '#ffe599';
  banner.timer = 1.3;
  banner.yOffset = 0;
}

function spawnPopup(text, x, y, color, size) {
  for (let i = 0; i < MAX_POPUPS; i++) {
    const pp = popups[i];
    if (!pp.active) {
      pp.active = true;
      pp.text = text;
      pp.x = Math.max(120, Math.min(DESIGN_W - 120, x));
      pp.y = y;
      pp.vy = -75;
      pp.life = 0;
      pp.maxLife = 0.72;
      pp.color = color || '#fef08a';
      pp.size = size || 28;
      return;
    }
  }
}

function triggerJuice(hitstop, shake) {
  session.hitstopSec = Math.max(session.hitstopSec, hitstop);
  session.shakeTime = Math.max(session.shakeTime, 0.18);
  session.shakeMag = Math.max(session.shakeMag, shake);
}

function addFever(amount, stageRect, audio) {
  if (session.completed || session.phase !== 'clean') return;
  if (session.feverTimer > 0) return;
  session.feverCharge = Math.min(1, session.feverCharge + amount);
  if (session.feverCharge >= 1) {
    session.feverCharge = 0;
    session.feverTimer = 3.5;
    triggerJuice(0.035, 3.5);
    showBanner('★ 黄金高压狂热暴走 3.5 秒！横扫顽垢！', '#fde047');
    if (stageRect) spawnParticles(stageRect.cx, stageRect.cy, 24, CURIOS[session.curioIndex], 'gold');
    if (audio) audio.playFever();
  }
}

function bakeAntiqueTray() {
  if (trayBaked) return;
  trayBaked = true;
  const c = TRAY_SIZE * 0.5;

  // Soft wood-table drop shadow
  const drop = trayCtx.createRadialGradient(c, c + 10, c * 0.72, c, c + 12, c * 0.99);
  drop.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
  drop.addColorStop(0.72, 'rgba(0, 0, 0, 0.34)');
  drop.addColorStop(1, 'rgba(0, 0, 0, 0)');
  trayCtx.fillStyle = drop;
  trayCtx.beginPath();
  trayCtx.arc(c, c + 10, c * 0.99, 0, Math.PI * 2);
  trayCtx.fill();

  // Outer antique brushed-brass bezel
  const rim = trayCtx.createLinearGradient(40, 40, TRAY_SIZE - 40, TRAY_SIZE - 40);
  rim.addColorStop(0, '#f3d98b');
  rim.addColorStop(0.35, '#b8893a');
  rim.addColorStop(0.7, '#75511d');
  rim.addColorStop(1, '#d4a652');
  trayCtx.fillStyle = rim;
  trayCtx.beginPath();
  trayCtx.arc(c, c, 246, 0, Math.PI * 2);
  trayCtx.fill();

  // Recessed inner bronze groove + 72 filigree brass beads
  trayCtx.strokeStyle = '#3d260c';
  trayCtx.lineWidth = 5;
  trayCtx.beginPath();
  trayCtx.arc(c, c, 237, 0, Math.PI * 2);
  trayCtx.stroke();

  trayCtx.fillStyle = '#fae5a5';
  for (let i = 0; i < 72; i++) {
    const a = (i * Math.PI * 2) / 72;
    trayCtx.beginPath();
    trayCtx.arc(c + Math.cos(a) * 237, c + Math.sin(a) * 237, 1.7, 0, Math.PI * 2);
    trayCtx.fill();
  }

  // Deep espresso velvet appraisal cushion
  const velvet = trayCtx.createRadialGradient(c - 48, c - 52, 24, c, c, 230);
  velvet.addColorStop(0, '#462b1c');
  velvet.addColorStop(0.58, '#28170f');
  velvet.addColorStop(0.92, '#170d08');
  velvet.addColorStop(1, '#0d0704');
  trayCtx.fillStyle = velvet;
  trayCtx.beginPath();
  trayCtx.arc(c, c, 229, 0, Math.PI * 2);
  trayCtx.fill();

  // Inner gold lip highlight
  trayCtx.strokeStyle = '#c89b4b';
  trayCtx.lineWidth = 2;
  trayCtx.beginPath();
  trayCtx.arc(c, c, 229, 0, Math.PI * 2);
  trayCtx.stroke();
}

function bakeWorkbenchBackground() {
  if (bgBaked) return;
  if (bgLoaded && bgImg.naturalWidth > 0) {
    bgBaked = true;
    const iw = bgImg.naturalWidth;
    const ih = bgImg.naturalHeight;
    const sc = Math.max(DESIGN_W / iw, DESIGN_H / ih);
    const dw = iw * sc;
    const dh = ih * sc;
    bgCtx.drawImage(bgImg, (DESIGN_W - dw) * 0.5, (DESIGN_H - dh) * 0.5, dw, dh);

    const vig = bgCtx.createRadialGradient(360, 640, 210, 360, 640, 820);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(12, 8, 6, 0.44)');
    bgCtx.fillStyle = vig;
    bgCtx.fillRect(0, 0, DESIGN_W, DESIGN_H);
    return;
  }
  const g = bgCtx.createRadialGradient(360, 640, 60, 360, 640, 820);
  g.addColorStop(0, '#3e2b20');
  g.addColorStop(0.55, '#251913');
  g.addColorStop(1, '#140d0a');
  bgCtx.fillStyle = g;
  bgCtx.fillRect(0, 0, DESIGN_W, DESIGN_H);
}

export function drawFullBackground(ctx, canvas) {
  bakeWorkbenchBackground();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cw = canvas.width;
  const ch = canvas.height;
  const sc = Math.max(cw / DESIGN_W, ch / DESIGN_H);
  const dw = DESIGN_W * sc;
  const dh = DESIGN_H * sc;
  ctx.drawImage(bgCache, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
}

function buildBlisters(template) {
  // Place 18 plump wobbling blisters across active silhouette cells!
  const candidates = [];
  for (let gy = 5; gy < GRID_N - 5; gy += 3) {
    for (let gx = 5; gx < GRID_N - 5; gx += 3) {
      if (!template || template[gy * GRID_N + gx] > 0) {
        candidates.push({
          nx: (gx + 0.5) / GRID_N + (Math.sin(gx * 7 + gy) * 0.018),
          ny: (gy + 0.5) / GRID_N + (Math.cos(gy * 5 - gx) * 0.018)
        });
      }
    }
  }
  const out = [];
  const step = Math.max(1, Math.floor(candidates.length / 18));
  for (let i = 0; i < candidates.length && out.length < 18; i += step) {
    out.push({
      nx: candidates[i].nx,
      ny: candidates[i].ny,
      rNorm: 0.056 + (out.length % 3) * 0.010,
      phase: out.length * 0.7,
      hasGem: out.length === 5 || out.length === 13,
      popped: false
    });
  }
  return out;
}

function buildHiddenGems(template, curioIndex) {
  const names = ['小金豆', '冰种珠', '红宝碎'];
  const colors = ['#ffd700', '#4ade80', '#fb7185'];
  const gems = [];
  let seed = (curioIndex + 3) * 131;
  for (let g = 0; g < 3; g++) {
    let best = { nx: 0.35 + g * 0.15, ny: 0.45 + (g % 2) * 0.14 };
    for (let tries = 0; tries < 30; tries++) {
      seed = (seed * 16807) % 2147483647;
      const gx = 7 + (seed % 22);
      seed = (seed * 16807) % 2147483647;
      const gy = 7 + (seed % 22);
      if (!template || template[gy * GRID_N + gx] > 0) {
        best = { nx: (gx + 0.5) / GRID_N, ny: (gy + 0.5) / GRID_N };
        break;
      }
    }
    gems.push({
      nx: best.nx,
      ny: best.ny,
      name: names[g],
      color: colors[g],
      found: false,
      flyAnim: 0
    });
  }
  return gems;
}

function rebakeCurrentTextures() {
  const idx = session.curioIndex;
  const curio = CURIOS[idx];
  cleanCtx.clearRect(0, 0, STAGE_SIZE, STAGE_SIZE);

  if (curioLoaded[idx] && curioImgs[idx].naturalWidth > 0) {
    cleanCtx.drawImage(curioImgs[idx], 0, 0, STAGE_SIZE, STAGE_SIZE);
  } else {
    const c = STAGE_SIZE * 0.5;
    const g = cleanCtx.createRadialGradient(c - 40, c - 45, 20, c, c, 195);
    g.addColorStop(0, '#fff3c4');
    g.addColorStop(0.5, curio.accent);
    g.addColorStop(1, '#2b1e16');
    cleanCtx.fillStyle = g;
    cleanCtx.beginPath();
    cleanCtx.arc(c, c + 10, 188, 0, Math.PI * 2);
    cleanCtx.fill();
  }

  crustCtx.globalCompositeOperation = 'source-over';
  crustCtx.clearRect(0, 0, STAGE_SIZE, STAGE_SIZE);
  if (session.phase !== 'clean') return;

  if (crustLoaded && crustImg.naturalWidth > 0) {
    crustCtx.drawImage(crustImg, 0, 0, STAGE_SIZE, STAGE_SIZE);
    crustCtx.save();
    if (curio.crustStyle === 'ice') {
      crustCtx.globalAlpha = 0.46;
      crustCtx.fillStyle = '#82d8f8';
      crustCtx.fillRect(0, 0, STAGE_SIZE, STAGE_SIZE);
    } else if (curio.crustStyle === 'grime') {
      crustCtx.globalAlpha = 0.46;
      crustCtx.fillStyle = '#18161a';
      crustCtx.fillRect(0, 0, STAGE_SIZE, STAGE_SIZE);
    } else if (curio.crustStyle === 'bronze') {
      crustCtx.globalAlpha = 0.24;
      crustCtx.fillStyle = '#409478';
      crustCtx.fillRect(0, 0, STAGE_SIZE, STAGE_SIZE);
    } else if (curio.crustStyle === 'amberfilm') {
      crustCtx.globalAlpha = 0.52;
      crustCtx.fillStyle = '#c2842b';
      crustCtx.fillRect(0, 0, STAGE_SIZE, STAGE_SIZE);
    }
    crustCtx.restore();
    crustCtx.fillStyle = '#ffffff';
    const shade = crustCtx.createRadialGradient(210, 200, 30, 250, 255, 240);
    shade.addColorStop(0, 'rgba(255, 245, 225, 0.16)');
    shade.addColorStop(1, 'rgba(14, 9, 6, 0.48)');
    crustCtx.fillStyle = shade;
    crustCtx.fillRect(0, 0, STAGE_SIZE, STAGE_SIZE);
  } else {
    crustCtx.fillStyle = curio.crustBase;
    crustCtx.fillRect(0, 0, STAGE_SIZE, STAGE_SIZE);
  }

  // Draw chalk cutting lines for Level 12 (Jade Rough Stone Window) or glossy frost veins for shatter levels!
  if (curio.mechanic === 'shatter') {
    crustCtx.strokeStyle = curio.id === 12 ? '#fef08a' : 'rgba(255, 255, 255, 0.48)';
    crustCtx.lineWidth = curio.id === 12 ? 3.5 : 2.2;
    crustCtx.beginPath();
    crustCtx.moveTo(130, 195);
    crustCtx.lineTo(255, 245);
    crustCtx.lineTo(380, 185);
    crustCtx.moveTo(255, 245);
    crustCtx.lineTo(235, 385);
    crustCtx.stroke();
  }

  crustCtx.globalCompositeOperation = 'destination-in';
  crustCtx.drawImage(cleanCanvas, 0, 0);
  crustCtx.globalCompositeOperation = 'source-over';

  if (curio.mechanic === 'peel') {
    // Erase everything above diagonal peel line: (nx + ny) * 0.5 < peelProgress * 0.92
    applyPeelCutOnCrust(session.peelProgress);
    return;
  }

  const maskTemplate = CURIO_GRIDS[idx];
  crustCtx.globalCompositeOperation = 'destination-out';
  for (let gy = 0; gy < GRID_N; gy++) {
    for (let gx = 0; gx < GRID_N; gx++) {
      const cellIdx = gy * GRID_N + gx;
      const initVal = maskTemplate ? maskTemplate[cellIdx] : 0;
      const curVal = session.grid[cellIdx];
      if (initVal > 0 && curVal < initVal) {
        const lx = (gx + 0.5) * CELL_PX;
        const ly = (gy + 0.5) * CELL_PX;
        const r = curVal === 0 ? CELL_PX * 1.38 : CELL_PX * 1.05;
        const alpha = curVal === 0 ? 1.0 : 0.58;
        const g = crustCtx.createRadialGradient(lx, ly, r * 0.2, lx, ly, r);
        g.addColorStop(0, 'rgba(0, 0, 0, ' + alpha + ')');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        crustCtx.fillStyle = g;
        crustCtx.beginPath();
        crustCtx.arc(lx, ly, r, 0, Math.PI * 2);
        crustCtx.fill();
      }
    }
  }
  crustCtx.globalCompositeOperation = 'source-over';
}

function applyPeelCutOnCrust(peelProg) {
  // Diagonal plane from top-left (0,0) to bottom-right (STAGE_SIZE, STAGE_SIZE): u = (x + y) / (2 * STAGE_SIZE)
  const cutDist = (0.16 + peelProg * 0.86) * STAGE_SIZE * 1.42;
  crustCtx.save();
  crustCtx.globalCompositeOperation = 'destination-out';
  crustCtx.fillStyle = '#000000';
  crustCtx.beginPath();
  crustCtx.moveTo(0, 0);
  crustCtx.lineTo(cutDist * 1.42, 0);
  crustCtx.lineTo(0, cutDist * 1.42);
  crustCtx.closePath();
  crustCtx.fill();
  crustCtx.restore();
}

export function initAssetLoader(onReadyFirstScreen, onRepaint) {
  onAssetsUpdated = onRepaint;
  let notifiedFirst = false;

  function checkInitialReady() {
    if (!notifiedFirst && bgLoaded && crustLoaded && curioLoaded[0]) {
      notifiedFirst = true;
      bgBaked = false;
      rebakeCurrentTextures();
      if (typeof onReadyFirstScreen === 'function') onReadyFirstScreen();
    } else if (typeof onAssetsUpdated === 'function') {
      onAssetsUpdated();
    }
  }

  bgImg.onload = function () { bgLoaded = true; bgBaked = false; checkInitialReady(); };
  bgImg.onerror = function () { bgLoaded = true; checkInitialReady(); };
  bgImg.src = 'assets/images/workbench_bg.jpg';

  crustImg.onload = function () { crustLoaded = true; rebakeCurrentTextures(); checkInitialReady(); };
  crustImg.onerror = function () { crustLoaded = true; checkInitialReady(); };
  crustImg.src = 'assets/images/crust_patina.jpg';

  curioImgs[0].onload = function () {
    curioLoaded[0] = true;
    if (session.curioIndex === 0) rebakeCurrentTextures();
    checkInitialReady();
  };
  curioImgs[0].onerror = function () { curioLoaded[0] = true; checkInitialReady(); };
  curioImgs[0].src = CURIOS[0].src;

  setTimeout(function () {
    if (!notifiedFirst) {
      notifiedFirst = true;
      rebakeCurrentTextures();
      if (typeof onReadyFirstScreen === 'function') onReadyFirstScreen();
    }
  }, 450);
}

export function preloadRemainingCurios() {
  for (let i = 1; i < CURIOS.length; i++) {
    if (curioImgs[i].src) continue;
    (function (idx) {
      curioImgs[idx].onload = function () {
        curioLoaded[idx] = true;
        if (session.curioIndex === idx) rebakeCurrentTextures();
        if (typeof onAssetsUpdated === 'function') onAssetsUpdated();
      };
      curioImgs[idx].src = CURIOS[idx].src;
    })(i);
  }
}

export function loadNextInPlaylist() {
  const curPos = NEXT_ORDER.indexOf(session.curioIndex);
  const nextPos = curPos >= 0 ? (curPos + 1) % NEXT_ORDER.length : (session.playlistPos + 1) % NEXT_ORDER.length;
  session.playlistPos = nextPos;
  loadCurio(NEXT_ORDER[nextPos]);
}

export function loadCurio(index) {
  const idx = ((index % CURIOS.length) + CURIOS.length) % CURIOS.length;
  const curio = CURIOS[idx];
  if (!curioImgs[idx].src) {
    curioImgs[idx].onload = function () {
      curioLoaded[idx] = true;
      if (session.curioIndex === idx) rebakeCurrentTextures();
      if (typeof onAssetsUpdated === 'function') onAssetsUpdated();
    };
    curioImgs[idx].src = curio.src;
  }

  session.curioIndex = idx;
  const pos = NEXT_ORDER.indexOf(idx);
  if (pos >= 0) session.playlistPos = pos;

  session.phase = 'clean';
  session.completed = false;
  session.sweepAnim = 0;
  session.bounceAnim = 1.0;
  session.stampAnim = 0;
  session.hitstopSec = 0;
  session.shakeTime = 0;
  session.idleSec = 0;
  session.elapsedSec = 0;
  session.hasInteracted = false;
  session.streakCount = 0;
  session.comboCount = 0;
  session.comboTimer = 0;
  session.critHits = 0;
  session.critCycle = 0;
  session.feverTimer = 0;
  session.isRareVariant = false;
  session.cracks = [];
  session.peelProgress = 0.12;
  session.peelStrokes = 0;

  const template = CURIO_GRIDS[idx];
  let total = 0;
  for (let i = 0; i < GRID_N * GRID_N; i++) {
    const v = template ? template[i] : 0;
    session.grid[i] = v;
    total += v;
  }
  session.totalUnits = Math.max(1, total);
  session.cleanedUnits = 0;
  session.progress = curio.mechanic === 'peel' ? 0.12 : 0;

  session.blisters = curio.mechanic === 'pop' ? buildBlisters(template) : [];
  session.hiddenGems = buildHiddenGems(template, idx);

  rebakeCurrentTextures();
  if (curio.mechanic !== 'peel' && curio.mechanic !== 'pop') {
    applyLocalClean(STAGE_SIZE * 0.39, STAGE_SIZE * 0.42, 48, 2, false);
  }
  pickNextItchTarget();
}

function pickNextItchTarget() {
  const curio = CURIOS[session.curioIndex];
  if (curio.mechanic === 'pop') {
    for (let i = 0; i < session.blisters.length; i++) {
      if (!session.blisters[i].popped) {
        session.itchTarget = { nx: session.blisters[i].nx, ny: session.blisters[i].ny };
        return;
      }
    }
  }
  for (let gy = 6; gy < GRID_N - 6; gy += 2) {
    for (let gx = 6; gx < GRID_N - 6; gx += 2) {
      if (session.grid[gy * GRID_N + gx] > 0) {
        session.itchTarget = { nx: (gx + 0.5) / GRID_N, ny: (gy + 0.5) / GRID_N };
        return;
      }
    }
  }
}

function spawnParticles(wx, wy, count, curio, mode) {
  let spawned = 0;
  for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
    const p = particles[i];
    if (p.active) continue;
    const ang = Math.random() * Math.PI * 2;
    const isFoam = mode === 'foam';
    const isShard = mode === 'shard';
    const isSpark = mode === 'spark' || mode === 'gold';
    const spd = isFoam ? 30 + Math.random() * 75 : (isShard ? 130 + Math.random() * 260 : 85 + Math.random() * 210);
    p.active = true;
    p.x = wx + (Math.random() - 0.5) * 24;
    p.y = wy + (Math.random() - 0.5) * 24;
    p.vx = Math.cos(ang) * spd;
    p.vy = Math.sin(ang) * spd - (isFoam ? 25 : (isShard ? 140 : 85));
    p.r = isShard ? 8 + Math.random() * 9 : (isFoam ? 7 + Math.random() * 8 : 4 + Math.random() * 6.5);
    p.rot = Math.random() * Math.PI * 2;
    p.vrot = (Math.random() - 0.5) * 14;
    p.life = 0;
    p.maxLife = isShard ? 0.58 + Math.random() * 0.25 : 0.42 + Math.random() * 0.28;
    p.kind = isShard ? 'shard' : (isFoam ? 'foam' : (isSpark ? 'spark' : 'crumb'));
    if (isFoam) p.color = 'rgba(245, 252, 255, 0.88)';
    else if (mode === 'gold') p.color = spawned % 2 === 0 ? '#ffd700' : '#fff6cc';
    else if (isShard) p.color = spawned % 2 === 0 ? curio.patinaColor : '#fffbeb';
    else if (isSpark) p.color = spawned % 2 === 0 ? curio.accent : '#ffffff';
    else p.color = spawned % 2 === 0 ? curio.crustBase : curio.patinaColor;
    spawned++;
  }
}

function checkHiddenGemUncover(nx, ny, radiusNorm, stageRect, audio, store) {
  for (let i = 0; i < session.hiddenGems.length; i++) {
    const g = session.hiddenGems[i];
    if (g.found) continue;
    if (Math.hypot(nx - g.nx, ny - g.ny) <= radiusNorm) {
      g.found = true;
      g.flyAnim = 1.0;
      triggerJuice(0.028, 2.2);
      if (store) store.addGemBonus(50);
      if (audio) audio.playGemDing();
      if (stageRect) {
        const wx = stageRect.x + g.nx * stageRect.size;
        const wy = stageRect.y + g.ny * stageRect.size;
        spawnParticles(wx, wy, 12, CURIOS[session.curioIndex], 'gold');
        spawnPopup('✦ 挖出' + g.name + ' +50!', wx, wy - 20, g.color, 28);
      }
    }
  }
}

export function isCritSweetSpot() {
  const phase = (session.critCycle % CRIT_CYCLE_SEC) / CRIT_CYCLE_SEC;
  return phase >= 0.60;
}

function applyLocalClean(lx, ly, radius, power, fxMode, stageRect, audio, store) {
  if (session.phase !== 'clean') return 0;
  const rCells = radius / CELL_PX;
  const cxCell = lx / CELL_PX;
  const cyCell = ly / CELL_PX;
  const minX = Math.max(0, Math.floor(cxCell - rCells - 0.5));
  const maxX = Math.min(GRID_N - 1, Math.ceil(cxCell + rCells + 0.5));
  const minY = Math.max(0, Math.floor(cyCell - rCells - 0.5));
  const maxY = Math.min(GRID_N - 1, Math.ceil(cyCell + rCells + 0.5));

  let deltaUnits = 0;
  let clearedToMirror = 0;

  for (let gy = minY; gy <= maxY; gy++) {
    for (let gx = minX; gx <= maxX; gx++) {
      const idx = gy * GRID_N + gx;
      const val = session.grid[idx];
      if (val === 0) continue;
      const dx = gx + 0.5 - cxCell;
      const dy = gy + 0.5 - cyCell;
      if (dx * dx + dy * dy <= rCells * rCells) {
        const drop = Math.min(val, power);
        session.grid[idx] = val - drop;
        deltaUnits += drop;
        if (session.grid[idx] === 0) clearedToMirror++;
      }
    }
  }

  crustCtx.globalCompositeOperation = 'destination-out';
  const rOut = power >= 2 ? radius * 1.15 : radius * 1.06;
  const g = crustCtx.createRadialGradient(lx, ly, radius * 0.2, lx, ly, rOut);
  g.addColorStop(0, power >= 2 ? 'rgba(0, 0, 0, 1)' : 'rgba(0, 0, 0, 0.76)');
  g.addColorStop(0.72, power >= 2 ? 'rgba(0, 0, 0, 0.92)' : 'rgba(0, 0, 0, 0.56)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  crustCtx.fillStyle = g;
  crustCtx.beginPath();
  crustCtx.arc(lx, ly, rOut, 0, Math.PI * 2);
  crustCtx.fill();
  crustCtx.globalCompositeOperation = 'source-over';

  if (deltaUnits > 0) {
    session.cleanedUnits = Math.min(session.totalUnits, session.cleanedUnits + deltaUnits);
    session.progress = Math.min(1, session.cleanedUnits / session.totalUnits);
    if (fxMode) {
      checkHiddenGemUncover(lx / STAGE_SIZE, ly / STAGE_SIZE, (radius / STAGE_SIZE) * 1.15, stageRect, audio, store);
      addFever(deltaUnits * 0.0042, stageRect, audio);
    }
    const targetIdx = Math.floor(session.itchTarget.ny * GRID_N) * GRID_N + Math.floor(session.itchTarget.nx * GRID_N);
    if (!session.grid[targetIdx]) pickNextItchTarget();
  }

  if (fxMode && deltaUnits > 0 && stageRect) {
    const curio = CURIOS[session.curioIndex];
    const wx = stageRect.x + (lx / STAGE_SIZE) * stageRect.size;
    const wy = stageRect.y + (ly / STAGE_SIZE) * stageRect.size;
    const pMode = fxMode === 'shard'
      ? 'shard'
      : (fxMode === 'foam' ? 'foam' : (clearedToMirror > 2 ? 'spark' : 'crumb'));
    spawnParticles(wx, wy, Math.min(12, 3 + deltaUnits), curio, pMode);
  }

  if (session.phase === 'clean' && session.progress >= AUTO_COMPLETE_RATIO) {
    completeCurioRestoration(stageRect, audio, store);
  }

  return deltaUnits;
}

function triggerRadialShatter(lx, ly, stageRect, audio, store) {
  const isShatterStage = CURIOS[session.curioIndex].mechanic === 'shatter';
  const mode = isShatterStage ? 'shard' : 'spark';
  let total = applyLocalClean(lx, ly, 92, 2, mode, stageRect, audio, store);
  const baseAng = Math.random() * Math.PI * 2;
  for (let b = 0; b < 3; b++) {
    if (session.phase !== 'clean') break;
    const ang = baseAng + (b * Math.PI * 2) / 3;
    const endNx = Math.max(0.12, Math.min(0.88, (lx + Math.cos(ang) * 145) / STAGE_SIZE));
    const endNy = Math.max(0.12, Math.min(0.88, (ly + Math.sin(ang) * 145) / STAGE_SIZE));
    if (session.cracks.length < 14) {
      session.cracks.push({ x1: lx / STAGE_SIZE, y1: ly / STAGE_SIZE, x2: endNx, y2: endNy });
    }
    for (let step = 1; step <= 3; step++) {
      if (session.phase !== 'clean') break;
      const px = Math.max(20, Math.min(STAGE_SIZE - 20, lx + Math.cos(ang + step * 0.14) * step * 45));
      const py = Math.max(20, Math.min(STAGE_SIZE - 20, ly + Math.sin(ang + step * 0.14) * step * 45));
      total += applyLocalClean(px, py, 48 - step * 6, 2, step === 2 ? mode : false, stageRect, audio, store);
    }
  }
  triggerJuice(0.038, 3.8);
  return total;
}

function popSingleBlister(bIndex, stageRect, audio, store, vibrate) {
  const bl = session.blisters[bIndex];
  if (!bl || bl.popped) return false;
  bl.popped = true;
  session.hasInteracted = true;
  session.idleSec = 0;
  session.comboCount += 1;
  session.comboTimer = 1.4;
  session.bounceAnim = 0.75;

  const lx = bl.nx * STAGE_SIZE;
  const ly = bl.ny * STAGE_SIZE;
  applyLocalClean(lx, ly, 78, 2, 'spark', stageRect, audio, store);

  let poppedCount = 0;
  for (let i = 0; i < session.blisters.length; i++) {
    if (session.blisters[i].popped) poppedCount++;
  }
  session.progress = Math.max(session.progress, poppedCount / Math.max(1, session.blisters.length));

  if (stageRect) {
    const wx = stageRect.x + bl.nx * stageRect.size;
    const wy = stageRect.y + bl.ny * stageRect.size;
    spawnParticles(wx, wy, 12, CURIOS[session.curioIndex], bl.hasGem ? 'gold' : 'spark');
    const callout = session.comboCount >= 3 ? '啵啵连爆 x' + session.comboCount + '!' : '啵!';
    spawnPopup(callout, wx, wy - 14, bl.hasGem ? '#ffd700' : '#72efdd', session.comboCount >= 4 ? 32 : 27);
  }
  checkHiddenGemUncover(bl.nx, bl.ny, 0.14, stageRect, audio, store);
  addFever(0.11, stageRect, audio);

  if (audio) audio.playPop(session.comboCount);
  if (typeof vibrate === 'function') vibrate();
  triggerJuice(0.016, 1.6);
  pickNextItchTarget();

  if (poppedCount >= session.blisters.length && !session.completed) {
    completeCurioRestoration(stageRect, audio, store);
  }
  return true;
}

function advancePeelTo(targetProg, stageRect, audio, store, vibrate, nowMs) {
  if (session.completed || targetProg <= session.peelProgress) return false;
  const prev = session.peelProgress;
  session.peelProgress = Math.min(1, targetProg);
  session.progress = session.peelProgress;
  session.hasInteracted = true;
  session.idleSec = 0;

  applyPeelCutOnCrust(session.peelProgress);
  const midP = session.peelProgress * 0.85;
  checkHiddenGemUncover(midP, midP, 0.22, stageRect, audio, store);

  if (stageRect && session.peelProgress - prev > 0.025) {
    const wx = stageRect.x + session.peelProgress * 0.72 * stageRect.size;
    const wy = stageRect.y + session.peelProgress * 0.72 * stageRect.size;
    spawnParticles(wx, wy, 6, CURIOS[session.curioIndex], 'gold');
    if (audio) {
      audio.playPeel(nowMs || performance.now());
      audio.playChime(Math.floor(session.peelProgress * 6), nowMs || performance.now());
    }
    if (typeof vibrate === 'function') vibrate();
  }

  if (session.peelProgress >= 0.94 && !session.completed) {
    session.peelProgress = 1;
    session.critHits += session.peelStrokes <= 2 ? 2 : 1;
    if (stageRect) {
      spawnPopup(session.peelStrokes <= 2 ? '✦ 一气呵成 · 完美撕膜!' : '✦ 整张揭除!', stageRect.cx, stageRect.cy - 40, '#fde047', 34);
    }
    completeCurioRestoration(stageRect, audio, store);
  }
  return true;
}

export function completeCurioRestoration(stageRect, audio, store) {
  if (session.completed) return;
  session.phase = 'done';
  session.completed = true;
  session.progress = 1;
  session.cleanedUnits = session.totalUnits;
  session.grid.fill(0);
  crustCtx.clearRect(0, 0, STAGE_SIZE, STAGE_SIZE);
  session.sweepAnim = 1.0;
  session.bounceAnim = 1.0;
  session.stampAnim = 1.0;
  session.feverTimer = 0;
  triggerJuice(0.045, 4.2);

  const curio = CURIOS[session.curioIndex];
  const isNationalTreasure = session.critHits >= 1 || session.comboCount >= 5 || session.elapsedSec <= 18;
  session.gradeLevel = isNationalTreasure ? 3 : 2;
  session.gradeTitle = curio.mechanic === 'peel' && session.peelStrokes <= 2
    ? '完美撕膜'
    : (curio.id === 12 ? '一刀帝王绿' : (isNationalTreasure ? '传世国宝' : '宫廷珍品'));
  session.isRareVariant = Math.random() < 0.36 || (store && store.state.restoredCount === 1);
  const baseFame = isNationalTreasure ? 300 : 200;
  session.gainedFame = session.isRareVariant ? baseFame * 2 : baseFame;

  showBanner(
    session.isRareVariant ? '★ 欧气大爆！鉴出稀有异色流光款！' : '✦ ' + curio.easterText,
    session.isRareVariant ? '#ff9ebb' : '#fef08a'
  );

  if (stageRect) spawnParticles(stageRect.cx, stageRect.cy, 36, curio, 'gold');
  if (audio) {
    audio.playFinish();
    setTimeout(function () { audio.playStamp(); }, 200);
  }
  if (store) {
    store.recordRestoration(
      session.curioIndex,
      session.elapsedSec || 4.0,
      session.gradeLevel,
      session.isRareVariant,
      session.gainedFame
    );
  }
}

export function computeStageRect(regionsOrBox, isDetail, hudBottom, bottomUiTop) {
  const safe = regionsOrBox && regionsOrBox.safe ? regionsOrBox.safe : regionsOrBox;
  const topBound = Number.isFinite(hudBottom) ? hudBottom + 8 : safe.top + 132;
  const botBound = Number.isFinite(bottomUiTop) ? bottomUiTop - 8 : safe.bottom - (isDetail ? 148 : 164);
  const cx = DESIGN_W * 0.5;
  const cy = (topBound + botBound) * 0.5;
  const availH = Math.max(260, botBound - topBound);

  let maxHoriz = isDetail ? 516 : 464;
  if (regionsOrBox && typeof regionsOrBox.centeredBand === 'function') {
    const stageBand = regionsOrBox.centeredBand(cy - 165, cy + 165, 6);
    maxHoriz = stageBand.width;
  } else if (safe) {
    maxHoriz = (safe.right - safe.left) * 0.98;
  }

  const targetMax = isDetail ? 468 : 440;
  const size = Math.max(276, Math.min(targetMax, maxHoriz / 1.06, availH / 1.06));
  return { x: cx - size * 0.5, y: cy - size * 0.5, size, cx, cy };
}

export function tapCrackAt(point, stageRect, audio, store, vibrate) {
  if (!point || !stageRect || session.completed) return false;
  const curio = CURIOS[session.curioIndex];

  let lx = ((point.x - stageRect.x) / stageRect.size) * STAGE_SIZE;
  let ly = ((point.y - stageRect.y) / stageRect.size) * STAGE_SIZE;
  if (lx < -24 || lx > STAGE_SIZE + 24 || ly < -24 || ly > STAGE_SIZE + 24) return false;

  // Mode 1 in Feed: Single tap pops a juicy cluster of 3-4 blisters!
  if (curio.mechanic === 'pop') {
    const nx = Math.max(0, Math.min(1, lx / STAGE_SIZE));
    const ny = Math.max(0, Math.min(1, ly / STAGE_SIZE));
    const ranked = session.blisters
      .map(function (b, idx) { return { idx, popped: b.popped, d: Math.hypot(b.nx - nx, b.ny - ny) }; })
      .filter(function (x) { return !x.popped; })
      .sort(function (a, b) { return a.d - b.d; });
    let popped = 0;
    for (let k = 0; k < Math.min(4, ranked.length); k++) {
      if (popSingleBlister(ranked[k].idx, stageRect, k === 0 ? audio : null, store, k === 0 ? vibrate : null)) popped++;
    }
    return popped > 0;
  }

  // Mode 2 in Feed: Single tap peels back a crisp 25% strip of golden wax film!
  if (curio.mechanic === 'peel') {
    session.peelStrokes += 1;
    spawnPopup('嘶啦——!', point.x, point.y - 20, '#fde047', 30);
    return advancePeelTo(session.peelProgress + 0.25, stageRect, audio, store, vibrate, performance.now());
  }

  // Mode 3 & 4 in Feed: Brittle Slab Shatter or Sweet-Spot Crit!
  lx = Math.max(24, Math.min(STAGE_SIZE - 24, lx));
  ly = Math.max(24, Math.min(STAGE_SIZE - 24, ly));
  session.hasInteracted = true;
  session.idleSec = 0;

  const tx = session.itchTarget.nx * STAGE_SIZE;
  const ty = session.itchTarget.ny * STAGE_SIZE;
  const nearTarget = Math.hypot(lx - tx, ly - ty) <= 108;

  if (curio.mechanic === 'shatter' || (nearTarget && isCritSweetSpot())) {
    session.critHits += 1;
    session.bounceAnim = 1.0;
    session.critCycle = 0;
    const label = curio.id === 12 ? '✦ 一刀见绿！原石大块崩落！' : '✦ 脆壳连环崩裂！';
    spawnPopup(curio.id === 12 ? '一刀见绿!' : '脆裂暴击!', point.x, point.y - 20, '#4ade80', 32);
    showBanner(label, '#4ade80');
    triggerRadialShatter(nearTarget ? tx : lx, nearTarget ? ty : ly, stageRect, audio, store);
    if (audio) audio.playCrit();
    if (typeof vibrate === 'function') vibrate();
    return true;
  }

  session.bounceAnim = 0.7;
  let delta = applyLocalClean(lx, ly, 68, 2, 'crumb', stageRect, audio, store);
  if (delta === 0) delta = applyLocalClean(tx, ty, 72, 2, 'crumb', stageRect, audio, store);
  if (delta > 0) {
    spawnPopup('咔嚓!', point.x, point.y - 16, '#fde68a', 26);
    if (audio) audio.playTap();
    if (typeof vibrate === 'function') vibrate();
    return true;
  }
  return false;
}

export function scrubSegment(p0, p1, stageRect, toolIndex, audio, store, vibrate, nowMs, isNewStroke) {
  if (!p1 || !stageRect || session.completed) return false;
  const curio = CURIOS[session.curioIndex];

  // Detail Mode 1: Blister Pop Rapid Swipe!
  if (curio.mechanic === 'pop') {
    const nx = (p1.x - stageRect.x) / stageRect.size;
    const ny = (p1.y - stageRect.y) / stageRect.size;
    let poppedAny = false;
    const reach = session.feverTimer > 0 ? 0.17 : 0.105;
    for (let i = 0; i < session.blisters.length; i++) {
      const b = session.blisters[i];
      if (!b.popped && Math.hypot(nx - b.nx, ny - b.ny) <= reach) {
        if (popSingleBlister(i, stageRect, audio, store, vibrate)) poppedAny = true;
      }
    }
    return poppedAny;
  }

  // Detail Mode 2: Continuous Rolling Film Peel!
  if (curio.mechanic === 'peel') {
    if (isNewStroke) session.peelStrokes += 1;
    const nx = Math.max(0, Math.min(1.1, (p1.x - stageRect.x) / stageRect.size));
    const ny = Math.max(0, Math.min(1.1, (p1.y - stageRect.y) / stageRect.size));
    const diagProj = (nx + ny) * 0.54;
    if (diagProj > session.peelProgress - 0.12) {
      const nextP = Math.max(session.peelProgress + (isNewStroke ? 0.06 : 0.015), diagProj);
      return advancePeelTo(nextP, stageRect, audio, store, vibrate, nowMs);
    }
    return false;
  }

  const tool = TOOLS[toolIndex] || TOOLS[0];
  const feverBoost = session.feverTimer > 0 ? 1.85 : 1.0;
  const a = p0 || p1;
  const dist = Math.hypot(p1.x - a.x, p1.y - a.y);

  const lx1 = ((p1.x - stageRect.x) / stageRect.size) * STAGE_SIZE;
  const ly1 = ((p1.y - stageRect.y) / stageRect.size) * STAGE_SIZE;
  const tx = session.itchTarget.nx * STAGE_SIZE;
  const ty = session.itchTarget.ny * STAGE_SIZE;

  // Brittle shatter impact or Sweet-Spot Crit!
  if (
    (curio.mechanic === 'shatter' && isNewStroke && lx1 >= 20 && lx1 <= 480 && ly1 >= 20 && ly1 <= 480) ||
    (Math.hypot(lx1 - tx, ly1 - ty) <= 86 && (isCritSweetSpot() || (tool.fx === 'sonic' && isNewStroke)))
  ) {
    session.hasInteracted = true;
    session.critHits += 1;
    session.bounceAnim = 1.0;
    session.critCycle = 0;
    const hitX = curio.mechanic === 'shatter' ? lx1 : tx;
    const hitY = curio.mechanic === 'shatter' ? ly1 : ty;
    spawnPopup(curio.id === 12 ? '一刀开窗!' : '脆壳炸裂!', p1.x, p1.y - 24, '#4ade80', 31);
    triggerRadialShatter(hitX, hitY, stageRect, audio, store);
    addFever(0.18, stageRect, audio);
    if (audio) audio.playCrit();
    if (typeof vibrate === 'function') vibrate();
    return true;
  }

  const steps = Math.max(1, Math.min(14, Math.ceil(dist / 14)));
  let totalDelta = 0;
  const fxMode = session.feverTimer > 0
    ? 'gold'
    : (curio.mechanic === 'shatter' ? 'shard' : (tool.fx === 'foam' ? 'foam' : (tool.fx === 'gold' ? 'gold' : 'crumb')));

  for (let s = 0; s <= steps; s++) {
    if (session.phase !== 'clean') break;
    const t = steps === 0 ? 1 : s / steps;
    const px = a.x + (p1.x - a.x) * t;
    const py = a.y + (p1.y - a.y) * t;
    const lx = ((px - stageRect.x) / stageRect.size) * STAGE_SIZE;
    const ly = ((py - stageRect.y) / stageRect.size) * STAGE_SIZE;
    if (lx < 0 || lx > STAGE_SIZE || ly < 0 || ly > STAGE_SIZE) continue;
    const scaledRadius = ((tool.radius * feverBoost) / stageRect.size) * STAGE_SIZE;
    totalDelta += applyLocalClean(
      lx,
      ly,
      scaledRadius,
      session.feverTimer > 0 ? 2 : tool.power,
      s === steps ? fxMode : false,
      stageRect,
      audio,
      store
    );
  }

  if (totalDelta > 0) {
    session.hasInteracted = true;
    session.idleSec = 0;
    session.streakCount += totalDelta;
    if (audio) {
      audio.playScrub(nowMs);
      if (session.streakCount >= 20) {
        audio.playChime(Math.floor(session.progress * 6), nowMs);
        session.streakCount = 0;
      }
    }
    if (typeof vibrate === 'function') vibrate();
    return true;
  }
  return false;
}

export function stepWorkshop(dt) {
  if (session.hitstopSec > 0) {
    session.hitstopSec = Math.max(0, session.hitstopSec - dt);
    if (session.shakeTime > 0) session.shakeTime = Math.max(0, session.shakeTime - dt);
    return true;
  }

  session.timeSec += dt;
  session.critCycle += dt;
  if (session.shakeTime > 0) session.shakeTime = Math.max(0, session.shakeTime - dt);
  if (session.comboTimer > 0) {
    session.comboTimer = Math.max(0, session.comboTimer - dt);
    if (session.comboTimer === 0) session.comboCount = 0;
  }
  if (session.feverTimer > 0) {
    session.feverTimer = Math.max(0, session.feverTimer - dt);
  }
  if (!session.completed) {
    session.idleSec += dt;
    if (session.hasInteracted) session.elapsedSec += dt;
  }
  if (session.sweepAnim > 0) session.sweepAnim = Math.max(0, session.sweepAnim - dt * 1.15);
  if (session.bounceAnim > 0) session.bounceAnim = Math.max(0, session.bounceAnim - dt * 3.4);
  if (session.stampAnim > 0) session.stampAnim = Math.max(0, session.stampAnim - dt * 2.2);
  if (banner.timer > 0) {
    banner.timer = Math.max(0, banner.timer - dt);
    banner.yOffset += dt * 18;
  }
  for (let i = 0; i < session.hiddenGems.length; i++) {
    if (session.hiddenGems[i].flyAnim > 0) {
      session.hiddenGems[i].flyAnim = Math.max(0, session.hiddenGems[i].flyAnim - dt * 1.4);
    }
  }
  for (let i = 0; i < MAX_POPUPS; i++) {
    const pp = popups[i];
    if (!pp.active) continue;
    pp.life += dt;
    if (pp.life >= pp.maxLife) { pp.active = false; continue; }
    pp.y += pp.vy * dt;
  }
  for (let i = 0; i < MAX_PARTICLES; i++) {
    const p = particles[i];
    if (!p.active) continue;
    p.life += dt;
    if (p.life >= p.maxLife) { p.active = false; continue; }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vrot * dt;
    p.vy += (p.kind === 'foam' ? -30 : (p.kind === 'spark' ? 140 : 540)) * dt;
  }
  return true;
}

function drawLivingEasterEgg(ctx, stageRect, curioIndex, t) {
  const s = stageRect.size / STAGE_SIZE;
  const x0 = stageRect.x;
  const y0 = stageRect.y;

  if (curioIndex === 0) {
    const wx = x0 + 250 * s, wy = y0 + 292 * s;
    const secAng = t * 2.4 - Math.PI * 0.5, minAng = t * 0.25 - 0.7;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#ffe599'; ctx.lineWidth = 5.5 * s;
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + Math.cos(minAng) * 68 * s, wy + Math.sin(minAng) * 68 * s); ctx.stroke();
    ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + Math.cos(secAng) * 102 * s, wy + Math.sin(secAng) * 102 * s); ctx.stroke();
  } else if (curioIndex === 2) {
    const sx = x0 + 249 * s, sy = y0 + 179 * s + Math.sin(t * 5.5) * 3.5 * s;
    ctx.fillStyle = 'rgba(20, 66, 52, 0.90)';
    drawRoundRect(ctx, sx - 40 * s, sy - 14 * s, 80 * s, 50 * s, 14 * s); ctx.fill();
    ctx.strokeStyle = '#c7f9cc'; ctx.lineWidth = 3.5 * s;
    ctx.beginPath(); ctx.arc(sx - 16 * s, sy + 8 * s, 7 * s, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(sx + 16 * s, sy + 8 * s, 7 * s, Math.PI, 0); ctx.stroke();
  } else if (curioIndex === 6) {
    const pulse = 0.45 + 0.5 * Math.sin(t * 4.2);
    ctx.fillStyle = 'rgba(86, 255, 214, ' + (pulse * 0.65).toFixed(2) + ')';
    ctx.beginPath(); ctx.arc(x0 + 169 * s, y0 + 266 * s, (18 + pulse * 13) * s, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x0 + 331 * s, y0 + 266 * s, (18 + pulse * 13) * s, 0, Math.PI * 2); ctx.fill();
  } else if (curioIndex === 9) {
    const cx = x0 + 250 * s, cy = y0 + 250 * s;
    ctx.strokeStyle = 'rgba(0, 245, 212, 0.85)'; ctx.lineWidth = 4 * s;
    for (let i = 0; i < 3; i++) {
      const a0 = t * 2.8 + (i * Math.PI * 2) / 3;
      ctx.beginPath(); ctx.arc(cx, cy, 74 * s, a0, a0 + 0.85); ctx.stroke();
    }
  } else if (curioIndex === 12) {
    // Imperial Emerald Jadeite Window: shimmering emerald-gold fireflies
    for (let i = 0; i < 7; i++) {
      const ang = t * 1.8 + i * 0.9, rad = (86 + Math.sin(t * 3 + i) * 24) * s;
      ctx.fillStyle = i % 2 === 0 ? '#6ee7b7' : '#fef08a';
      ctx.beginPath(); ctx.arc(x0 + 250 * s + Math.cos(ang) * rad, y0 + 252 * s + Math.sin(ang) * rad, 5.5 * s, 0, Math.PI * 2); ctx.fill();
    }
  } else if (curioIndex === 14) {
    // Golden Dragon Mirror: sweeping blinding specular mirror ray!
    const sweep = ((t * 0.75) % 1.4) - 0.2;
    if (sweep >= 0 && sweep <= 1) {
      const mx = x0 + (170 + sweep * 160) * s;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 14 * s;
      ctx.beginPath(); ctx.moveTo(mx - 42 * s, y0 + 185 * s); ctx.lineTo(mx + 42 * s, y0 + 315 * s); ctx.stroke();
    }
  } else if (curioIndex === 15) {
    // Lucky Fortune Toad: rising golden coin sparkles from mouth (250, 275)!
    for (let i = 0; i < 5; i++) {
      const ph = (t * 1.3 + i * 0.2) % 1;
      const px = x0 + (250 + Math.sin(ph * 6 + i) * 44) * s;
      const py = y0 + (270 - ph * 110) * s;
      ctx.fillStyle = 'rgba(255, 224, 102, ' + (1 - ph).toFixed(2) + ')';
      ctx.beginPath(); ctx.arc(px, py, 8 * s, 0, Math.PI * 2); ctx.fill();
    }
  }
}

function drawBlistersOverlay(ctx, stageRect, curio, t) {
  for (let i = 0; i < session.blisters.length; i++) {
    const b = session.blisters[i];
    if (b.popped) continue;
    const bx = stageRect.x + b.nx * stageRect.size;
    const by = stageRect.y + b.ny * stageRect.size;
    const wobble = 1 + Math.sin(t * 4.5 + b.phase) * 0.07;
    const rx = b.rNorm * stageRect.size * wobble;
    const ry = b.rNorm * stageRect.size * (2 - wobble);

    ctx.save();
    ctx.translate(bx, by);
    // Drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath(); ctx.ellipse(2, 5, rx, ry, 0, 0, Math.PI * 2); ctx.fill();

    // Glossy 3D translucent gel blister body
    const g = ctx.createRadialGradient(-rx * 0.3, -ry * 0.3, rx * 0.1, 0, 0, rx);
    if (b.hasGem) {
      g.addColorStop(0, '#fffbeb');
      g.addColorStop(0.45, '#fbbf24');
      g.addColorStop(1, 'rgba(180, 83, 9, 0.88)');
    } else if (curio.id === 9) {
      g.addColorStop(0, '#ccfbf1');
      g.addColorStop(0.45, '#14b8a6');
      g.addColorStop(1, 'rgba(17, 94, 89, 0.88)');
    } else {
      g.addColorStop(0, '#fef3c7');
      g.addColorStop(0.5, '#f59e0b');
      g.addColorStop(1, 'rgba(146, 64, 14, 0.88)');
    }
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();

    // Wet specular highlight dot
    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.beginPath(); ctx.ellipse(-rx * 0.32, -ry * 0.32, rx * 0.26, ry * 0.18, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

function drawPeelCurlOverlay(ctx, stageRect, t) {
  if (session.peelProgress >= 1) return;
  // Draw a realistic glossy 3D rolled golden wax ribbon right along the diagonal peel boundary!
  const p = session.peelProgress;
  const diag = (0.16 + p * 0.86) * stageRect.size;
  const xA = stageRect.x + Math.min(stageRect.size * 0.95, diag * 1.15);
  const yA = stageRect.y + Math.max(stageRect.size * 0.08, diag * 1.15 - stageRect.size * 0.82);
  const xB = stageRect.x + Math.max(stageRect.size * 0.08, diag * 1.15 - stageRect.size * 0.82);
  const yB = stageRect.y + Math.min(stageRect.size * 0.95, diag * 1.15);

  ctx.save();
  ctx.lineCap = 'round';
  // Shadow cast onto mirror by curled film
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.lineWidth = 24;
  ctx.beginPath(); ctx.moveTo(xA + 6, yA + 8); ctx.lineTo(xB + 6, yB + 8); ctx.stroke();

  // Rolled wax-gold cylinder body
  ctx.strokeStyle = '#d99b38';
  ctx.lineWidth = 20;
  ctx.beginPath(); ctx.moveTo(xA, yA); ctx.lineTo(xB, yB); ctx.stroke();

  // Specular highlight along curl ridge
  ctx.strokeStyle = '#fff8dc';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(xA - 2, yA - 2); ctx.lineTo(xB - 2, yB - 2); ctx.stroke();

  // Pulsing pull-arrow hint at midpoint of curl!
  const mx = (xA + xB) * 0.5;
  const my = (yA + yB) * 0.5;
  const bob = Math.sin(t * 5) * 6;
  ctx.fillStyle = '#fef08a';
  ctx.beginPath(); ctx.arc(mx + bob, my + bob, 14, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawCurioStage(ctx, font, stageRect) {
  bakeAntiqueTray();
  const curio = CURIOS[session.curioIndex];
  const t = session.timeSec;
  const breath = 1 + Math.sin(t * 2.2) * 0.008;
  const bounce = session.bounceAnim > 0
    ? 1 + Math.sin(session.bounceAnim * Math.PI * 2) * 0.032 * session.bounceAnim
    : 1;
  const scale = breath * bounce;
  const half = stageRect.size * 0.5;

  // Damped micro-screen-shake offset
  const shakeX = session.shakeTime > 0 ? Math.sin(t * 95) * session.shakeMag * (session.shakeTime / 0.18) : 0;
  const shakeY = session.shakeTime > 0 ? Math.cos(t * 82) * session.shakeMag * (session.shakeTime / 0.18) : 0;

  // 1. Concentric Antique Brass & Dark Velvet Restoration Tray (100% locked to stageRect center!)
  const traySize = stageRect.size * 1.06;
  ctx.drawImage(
    trayCanvas,
    stageRect.cx + shakeX * 0.35 - traySize * 0.5,
    stageRect.cy + shakeY * 0.35 - traySize * 0.5,
    traySize,
    traySize
  );

  ctx.save();
  ctx.translate(stageRect.cx + shakeX, stageRect.cy + shakeY);
  ctx.scale(scale, scale);

  const sh = ctx.createRadialGradient(0, 12, half * 0.15, 0, 16, half * 0.88);
  sh.addColorStop(0, 'rgba(0, 0, 0, 0.56)');
  sh.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sh;
  ctx.beginPath(); ctx.arc(0, 16, half * 0.88, 0, Math.PI * 2); ctx.fill();

  // Overdrive Fever Golden Aura!
  if (session.feverTimer > 0) {
    const fg = ctx.createRadialGradient(0, 0, half * 0.38, 0, 0, half * 1.08);
    fg.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
    fg.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(0, 0, half * 1.08, 0, Math.PI * 2); ctx.fill();
  }

  if (session.completed) {
    const glow = ctx.createRadialGradient(0, 0, half * 0.2, 0, 0, half * 1.08);
    glow.addColorStop(0, session.isRareVariant ? 'rgba(255, 158, 187, 0.54)' : 'rgba(255, 224, 130, 0.46)');
    glow.addColorStop(1, 'rgba(255, 224, 130, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, half * 1.08, 0, Math.PI * 2); ctx.fill();
  }

  ctx.drawImage(cleanCanvas, -half, -half, stageRect.size, stageRect.size);
  ctx.restore();

  drawLivingEasterEgg(ctx, stageRect, session.curioIndex, t);

  if (session.phase === 'clean') {
    ctx.save();
    ctx.translate(stageRect.cx + shakeX, stageRect.cy + shakeY);
    ctx.scale(scale, scale);
    ctx.drawImage(crustCanvas, -half, -half, stageRect.size, stageRect.size);
    ctx.restore();

    // Spiderweb fracture lines for 'shatter' levels
    if (session.cracks.length > 0) {
      ctx.strokeStyle = 'rgba(255, 250, 220, 0.72)';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < session.cracks.length; i++) {
        const cr = session.cracks[i];
        ctx.beginPath();
        ctx.moveTo(stageRect.x + cr.x1 * stageRect.size, stageRect.y + cr.y1 * stageRect.size);
        ctx.lineTo(stageRect.x + cr.x2 * stageRect.size, stageRect.y + cr.y2 * stageRect.size);
        ctx.stroke();
      }
    }

    if (curio.mechanic === 'pop') {
      drawBlistersOverlay(ctx, stageRect, curio, t);
    } else if (curio.mechanic === 'peel') {
      drawPeelCurlOverlay(ctx, stageRect, t);
    } else {
      // Sweet-Spot Crit Timing Ring
      const hx = stageRect.x + session.itchTarget.nx * stageRect.size;
      const hy = stageRect.y + session.itchTarget.ny * stageRect.size;
      const cyc = (session.critCycle % CRIT_CYCLE_SEC) / CRIT_CYCLE_SEC;
      const outerR = 58 - cyc * 40;
      const sweet = isCritSweetSpot();

      ctx.strokeStyle = sweet ? 'rgba(74, 222, 128, 0.95)' : 'rgba(255, 232, 160, 0.65)';
      ctx.lineWidth = sweet ? 4 : 2.5;
      ctx.beginPath(); ctx.arc(hx, hy, outerR, 0, Math.PI * 2); ctx.stroke();

      ctx.strokeStyle = sweet ? '#fef08a' : 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(hx, hy, 21, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = sweet ? '#4ade80' : 'rgba(255, 245, 210, 0.85)';
      ctx.beginPath(); ctx.arc(hx, hy, 6.5, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Flying discovered sub-mud mini-gems arcing up toward HUD!
  for (let i = 0; i < session.hiddenGems.length; i++) {
    const g = session.hiddenGems[i];
    if (g.flyAnim <= 0) continue;
    const p = 1 - g.flyAnim;
    const gx = stageRect.x + g.nx * stageRect.size + (360 - (stageRect.x + g.nx * stageRect.size)) * p;
    const gy = stageRect.y + g.ny * stageRect.size - Math.sin(p * Math.PI) * 110 - p * 220;
    ctx.fillStyle = g.color;
    ctx.beginPath(); ctx.arc(gx, gy, 14 * (1 - p * 0.3), 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
  }

  if (session.sweepAnim > 0) {
    const prog = 1 - session.sweepAnim;
    const sweepX = stageRect.x + prog * stageRect.size;
    const sg = ctx.createLinearGradient(sweepX - 70, stageRect.y, sweepX + 70, stageRect.y + stageRect.size);
    sg.addColorStop(0, 'rgba(255, 255, 255, 0)');
    sg.addColorStop(0.5, 'rgba(255, 244, 184, 0.84)');
    sg.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sg;
    drawRoundRect(ctx, stageRect.x, stageRect.y, stageRect.size, stageRect.size, 40);
    ctx.fill();
  }

  if (session.completed) {
    const stampScale = 1 + session.stampAnim * 0.45;
    const sx = stageRect.x + stageRect.size - 74;
    const sy = stageRect.y + 64;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(0.14);
    ctx.scale(stampScale, stampScale);
    ctx.fillStyle = session.isRareVariant ? 'rgba(147, 51, 234, 0.94)' : 'rgba(185, 28, 28, 0.94)';
    drawRoundRect(ctx, -68, -34, 136, 68, 12);
    ctx.fill();
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 3;
    drawRoundRect(ctx, -62, -28, 124, 56, 8);
    ctx.stroke();
    ctx.fillStyle = '#fffbeb';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 22px ' + font;
    ctx.fillText(session.isRareVariant ? '★流光异色' : session.gradeTitle, 0, -6);
    ctx.font = '18px ' + font;
    ctx.fillStyle = '#fde68a';
    ctx.fillText('+' + session.gainedFame + ' 声望', 0, 17);
    ctx.restore();
  }

  // Particles (including spinning polygonal shards!)
  for (let i = 0; i < MAX_PARTICLES; i++) {
    const p = particles[i];
    if (!p.active) continue;
    ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
    ctx.fillStyle = p.color;
    if (p.kind === 'shard') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.lineTo(p.r * 0.9, p.r * 0.7);
      ctx.lineTo(-p.r * 0.85, p.r * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Bouncy Floating Dopamine Callouts!
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < MAX_POPUPS; i++) {
    const pp = popups[i];
    if (!pp.active) continue;
    const prog = pp.life / pp.maxLife;
    ctx.globalAlpha = prog < 0.7 ? 1 : (1 - prog) / 0.3;
    ctx.font = 'bold ' + pp.size + 'px ' + font;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillText(pp.text, pp.x + 2, pp.y + 2);
    ctx.fillStyle = pp.color;
    ctx.fillText(pp.text, pp.x, pp.y);
  }
  ctx.globalAlpha = 1;

  if (banner.timer > 0) {
    ctx.globalAlpha = Math.min(1, banner.timer * 1.6);
    const by = stageRect.y + 18 - banner.yOffset;
    ctx.fillStyle = 'rgba(18, 12, 9, 0.86)';
    drawRoundRect(ctx, stageRect.cx - 216, by - 24, 432, 48, 24);
    ctx.fill();
    ctx.fillStyle = banner.color;
    ctx.font = 'bold 24px ' + font;
    ctx.fillText(banner.text, stageRect.cx, by);
    ctx.globalAlpha = 1;
  }
}

export function drawTopHud(ctx, font, topY, centeredBand, store, showShelfHint) {
  const curio = CURIOS[session.curioIndex];
  const band = centeredBand(topY, topY + 122, 12);
  const cx = band.cx;
  const pct = session.completed ? 100 : Math.min(99, Math.round(session.progress * 100));
  const unlockedCount = store.state.unlockedCurios.length;

  const pillW = Math.min(band.width, 460);
  const pillX = cx - pillW * 0.5;
  ctx.fillStyle = 'rgba(18, 12, 9, 0.84)';
  drawRoundRect(ctx, pillX, topY, pillW, 94, 24);
  ctx.fill();
  ctx.strokeStyle = session.feverTimer > 0 ? '#fde047' : 'rgba(246, 196, 83, 0.48)';
  ctx.lineWidth = session.feverTimer > 0 ? 3.5 : 2;
  drawRoundRect(ctx, pillX, topY, pillW, 94, 24);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff5dc';
  ctx.font = 'bold 28px ' + font;
  const phaseLabel = '【' + curio.modeBadge + '】' + curio.shortName + ' · ' + pct + '%';
  ctx.fillText(phaseLabel, cx, topY + 27);

  const barW = pillW - 52;
  const barX = cx - barW * 0.5;
  const barY = topY + 52;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
  drawRoundRect(ctx, barX, barY, barW, 12, 6);
  ctx.fill();
  if (pct > 0) {
    ctx.fillStyle = session.completed ? '#4ade80' : curio.accent;
    drawRoundRect(ctx, barX, barY, Math.max(12, (barW * pct) / 100), 12, 6);
    ctx.fill();
  }

  // Fever Overdrive Mini-Bar inside HUD bottom!
  const fRatio = session.feverTimer > 0 ? (session.feverTimer / 3.5) : session.feverCharge;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
  drawRoundRect(ctx, barX, topY + 72, barW, 7, 3.5);
  ctx.fill();
  if (fRatio > 0.02) {
    ctx.fillStyle = session.feverTimer > 0 ? '#fde047' : '#fb923c';
    drawRoundRect(ctx, barX, topY + 72, Math.max(10, barW * fRatio), 7, 3.5);
    ctx.fill();
  }

  const numStr = unlockedCount < 10 ? '0' + unlockedCount : String(unlockedCount);
  const subText = showShelfHint
    ? (session.feverTimer > 0
      ? '★ 高压狂热暴走中！点击此处可打开 16 奇物博古架'
      : '✦ 博古架 ' + numStr + '/16 · 挖宝 ' + store.state.gemsFound + ' 颗 · 点此自由选玩法')
    : '【' + curio.modeBadge + '】已收集 ' + numStr + '/16 · 泥下藏有宝石';
  ctx.fillStyle = session.feverTimer > 0 ? '#fde047' : 'rgba(255, 236, 190, 0.94)';
  ctx.font = '21px ' + font;
  ctx.fillText(subText, cx, topY + 113);

  return { x: pillX, y: topY, w: pillW, h: 126 };
}

loadCurio(0);
