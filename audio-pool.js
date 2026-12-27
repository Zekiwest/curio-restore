function makePool(createAudio, count, volume) {
  const items = [];
  for (let i = 0; i < count; i++) {
    try {
      const el = createAudio();
      el.preload = 'auto';
      el.volume = volume;
      const entry = { el, ready: false };
      el.addEventListener('canplay', function () {
        entry.ready = true;
      });
      items.push(entry);
    } catch (e) {}
  }
  let cursor = 0;
  return function play() {
    if (!items.length) return;
    const item = items[cursor % items.length];
    cursor = (cursor + 1) % items.length;
    try {
      if (item.ready && item.el.paused === false) {
        item.el.currentTime = 0;
      } else if (item.ready && item.el.currentTime > 0) {
        item.el.currentTime = 0;
      }
      const p = item.el.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) {}
  };
}

export function createAudioEngine() {
  const taps = [
    makePool(function () { return new Audio('assets/audio/tap_01.mp3'); }, 2, 0.72),
    makePool(function () { return new Audio('assets/audio/tap_02.mp3'); }, 2, 0.72),
    makePool(function () { return new Audio('assets/audio/tap_03.mp3'); }, 2, 0.72),
    makePool(function () { return new Audio('assets/audio/tap_04.mp3'); }, 2, 0.72)
  ];
  const scrubs = [
    makePool(function () { return new Audio('assets/audio/scrub_01.mp3'); }, 2, 0.56),
    makePool(function () { return new Audio('assets/audio/scrub_02.mp3'); }, 2, 0.56),
    makePool(function () { return new Audio('assets/audio/scrub_03.mp3'); }, 2, 0.56),
    makePool(function () { return new Audio('assets/audio/scrub_04.mp3'); }, 2, 0.56)
  ];
  const chimes = [
    makePool(function () { return new Audio('assets/audio/chime_1.mp3'); }, 2, 0.50),
    makePool(function () { return new Audio('assets/audio/chime_2.mp3'); }, 2, 0.50),
    makePool(function () { return new Audio('assets/audio/chime_3.mp3'); }, 2, 0.50),
    makePool(function () { return new Audio('assets/audio/chime_4.mp3'); }, 2, 0.50),
    makePool(function () { return new Audio('assets/audio/chime_5.mp3'); }, 2, 0.50),
    makePool(function () { return new Audio('assets/audio/chime_6.mp3'); }, 2, 0.54)
  ];
  const pops = [
    makePool(function () { return new Audio('assets/audio/pop_01.mp3'); }, 3, 0.78),
    makePool(function () { return new Audio('assets/audio/pop_02.mp3'); }, 3, 0.78)
  ];
  const peelPlay = makePool(function () { return new Audio('assets/audio/peel_strip.mp3'); }, 2, 0.68);
  const gemPlay = makePool(function () { return new Audio('assets/audio/gem_ding.mp3'); }, 2, 0.76);
  const feverPlay = makePool(function () { return new Audio('assets/audio/fever_jet.mp3'); }, 1, 0.80);
  const critPlay = makePool(function () { return new Audio('assets/audio/crit_shatter.mp3'); }, 2, 0.80);
  const stampPlay = makePool(function () { return new Audio('assets/audio/stamp_seal.mp3'); }, 1, 0.82);
  const finishPlay = makePool(function () { return new Audio('assets/audio/finish.mp3'); }, 1, 0.78);

  let bgm = null;
  let active = true;
  let lastTapIdx = -1;
  let lastScrubAt = 0;
  let lastChimeAt = 0;
  let lastPeelAt = 0;

  try {
    bgm = new Audio('assets/audio/bgm.mp3');
    bgm.preload = 'auto';
    bgm.loop = true;
    bgm.volume = 0.25;
  } catch (e) {}

  function ensureBgm() {
    if (!active || !bgm || !bgm.paused) return;
    try {
      const p = bgm.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) {}
  }

  function setForeground(visible) {
    active = Boolean(visible);
    if (!bgm) return;
    if (!active) {
      try { bgm.pause(); } catch (e) {}
    } else {
      ensureBgm();
    }
  }

  function playTap() {
    if (!active) return;
    ensureBgm();
    let idx = (Math.random() * taps.length) | 0;
    if (idx === lastTapIdx) idx = (idx + 1) % taps.length;
    lastTapIdx = idx;
    taps[idx]();
  }

  function playPop(comboStep) {
    if (!active) return;
    ensureBgm();
    pops[comboStep % pops.length]();
    const idx = Math.max(0, Math.min(chimes.length - 1, comboStep % chimes.length));
    chimes[idx]();
  }

  function playPeel(nowMs) {
    if (!active) return;
    ensureBgm();
    if (nowMs - lastPeelAt < 110) return;
    lastPeelAt = nowMs;
    peelPlay();
  }

  function playGemDing() {
    if (!active) return;
    ensureBgm();
    gemPlay();
  }

  function playFever() {
    if (!active) return;
    ensureBgm();
    feverPlay();
  }

  function playCrit() {
    if (!active) return;
    ensureBgm();
    critPlay();
  }

  function playStamp() {
    if (!active) return;
    stampPlay();
  }

  function playScrub(nowMs) {
    if (!active) return;
    ensureBgm();
    if (nowMs - lastScrubAt < 75) return;
    lastScrubAt = nowMs;
    scrubs[(Math.random() * scrubs.length) | 0]();
  }

  function playChime(step, nowMs) {
    if (!active) return;
    if (nowMs - lastChimeAt < 120) return;
    lastChimeAt = nowMs;
    const idx = Math.max(0, Math.min(chimes.length - 1, step % chimes.length));
    chimes[idx]();
  }

  function playFinish() {
    if (!active) return;
    ensureBgm();
    finishPlay();
  }

  return {
    ensureBgm,
    setForeground,
    playTap,
    playPop,
    playPeel,
    playGemDing,
    playFever,
    playCrit,
    playStamp,
    playScrub,
    playChime,
    playFinish
  };
}
