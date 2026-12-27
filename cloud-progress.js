const SAVE_INTERVAL_MS = 3200;
const TOTAL_CURIOS = 16;

export function createCloudStore(onMerged) {
  const state = {
    restoredCount: 0,
    fameScore: 0,
    gemsFound: 0,
    unlockedCurios: [0, 12, 13, 14, 15], // Unlock first curio + the 4 signature ASMR bonus stages immediately for instant variety!
    rareCurios: [],
    grades: {},
    bestSec: 0,
    selectedTool: 0
  };

  let loadReady = false;
  let loading = false;
  let dirty = false;
  let saving = false;
  let lastSaveAt = 0;
  let saveTimer = null;

  function cleanIdList(arr) {
    const s = new Set();
    if (Array.isArray(arr)) {
      for (let i = 0; i < arr.length; i++) {
        const id = arr[i];
        if (Number.isInteger(id) && id >= 0 && id < TOTAL_CURIOS) s.add(id);
      }
    }
    return Array.from(s).sort((a, b) => a - b);
  }

  function mergeRemote(parsed) {
    if (!parsed || typeof parsed !== 'object') return;
    if (Number.isFinite(parsed.restoredCount) && parsed.restoredCount > state.restoredCount) {
      state.restoredCount = Math.floor(parsed.restoredCount);
    }
    if (Number.isFinite(parsed.fameScore) && parsed.fameScore > state.fameScore) {
      state.fameScore = Math.floor(parsed.fameScore);
    }
    if (Number.isFinite(parsed.gemsFound) && parsed.gemsFound > state.gemsFound) {
      state.gemsFound = Math.floor(parsed.gemsFound);
    }
    const mergedUnlocked = new Set(state.unlockedCurios);
    for (const id of cleanIdList(parsed.unlockedCurios)) mergedUnlocked.add(id);
    mergedUnlocked.add(0);
    mergedUnlocked.add(12);
    mergedUnlocked.add(13);
    mergedUnlocked.add(14);
    mergedUnlocked.add(15);
    state.unlockedCurios = Array.from(mergedUnlocked).sort((a, b) => a - b);

    const mergedRare = new Set(state.rareCurios);
    for (const id of cleanIdList(parsed.rareCurios)) mergedRare.add(id);
    state.rareCurios = Array.from(mergedRare).sort((a, b) => a - b);

    if (parsed.grades && typeof parsed.grades === 'object') {
      for (let i = 0; i < TOTAL_CURIOS; i++) {
        const g = parsed.grades[i];
        if (Number.isInteger(g) && g >= 1 && g <= 3) {
          state.grades[i] = Math.max(state.grades[i] || 0, g);
        }
      }
    }
    if (Number.isFinite(parsed.bestSec) && parsed.bestSec > 0) {
      if (state.bestSec <= 0 || parsed.bestSec < state.bestSec) {
        state.bestSec = Math.round(parsed.bestSec * 10) / 10;
      }
    }
  }

  async function flushSave() {
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (!loadReady || !dirty || saving) return;
    if (typeof dy === 'undefined' || typeof dy.saveArchive !== 'function') return;

    const now = Date.now();
    const wait = SAVE_INTERVAL_MS - (now - lastSaveAt);
    if (wait > 0) {
      saveTimer = setTimeout(() => {
        saveTimer = null;
        void flushSave();
      }, wait);
      return;
    }

    saving = true;
    dirty = false;
    const payload = JSON.stringify({
      version: 3,
      restoredCount: state.restoredCount,
      fameScore: state.fameScore,
      gemsFound: state.gemsFound,
      unlockedCurios: state.unlockedCurios,
      rareCurios: state.rareCurios,
      grades: state.grades,
      bestSec: state.bestSec
    });

    try {
      const res = await dy.saveArchive(payload);
      lastSaveAt = Date.now();
      if (!res || !res.ok) {
        dirty = true;
      }
    } catch (err) {
      dirty = true;
    } finally {
      saving = false;
      if (dirty) {
        saveTimer = setTimeout(() => {
          saveTimer = null;
          void flushSave();
        }, SAVE_INTERVAL_MS);
      }
    }
  }

  async function start() {
    if (loadReady || loading) return;
    if (typeof dy === 'undefined' || typeof dy.loadArchive !== 'function') return;
    loading = true;
    try {
      const res = await dy.loadArchive();
      if (res && res.ok) {
        if (res.exist && typeof res.data === 'string' && res.data.trim()) {
          mergeRemote(JSON.parse(res.data));
        }
        loadReady = true;
        if (typeof onMerged === 'function') onMerged();
        if (dirty) void flushSave();
      }
    } catch (err) {
      console.warn('loadArchive skipped', err);
    } finally {
      loading = false;
    }
  }

  function addGemBonus(fameBonus) {
    state.gemsFound += 1;
    state.fameScore += fameBonus;
    dirty = true;
  }

  function recordRestoration(curioId, elapsedSec, gradeLevel, isRare, gainedFame) {
    state.restoredCount += 1;
    state.fameScore += gainedFame;
    if (state.unlockedCurios.indexOf(curioId) < 0) state.unlockedCurios.push(curioId);
    const nextId = (curioId + 1) % TOTAL_CURIOS;
    if (state.unlockedCurios.indexOf(nextId) < 0) state.unlockedCurios.push(nextId);
    // Also unlock sequential classic curios steadily
    for (let i = 0; i <= Math.min(TOTAL_CURIOS - 1, state.restoredCount + 1); i++) {
      if (state.unlockedCurios.indexOf(i) < 0) state.unlockedCurios.push(i);
    }
    state.unlockedCurios = cleanIdList(state.unlockedCurios);

    if (isRare && state.rareCurios.indexOf(curioId) < 0) {
      state.rareCurios.push(curioId);
      state.rareCurios = cleanIdList(state.rareCurios);
    }
    state.grades[curioId] = Math.max(state.grades[curioId] || 0, gradeLevel);

    const cleanSec = Math.max(1.0, Math.round(elapsedSec * 10) / 10);
    if (state.bestSec <= 0 || cleanSec < state.bestSec) {
      state.bestSec = cleanSec;
    }
    dirty = true;
    void flushSave();
  }

  function isToolUnlocked(toolIndex) {
    if (toolIndex <= 0) return true;
    if (toolIndex === 1) return state.restoredCount >= 1;
    if (toolIndex === 2) return state.restoredCount >= 3;
    return state.restoredCount >= 5;
  }

  function isCurioAvailable(curioId) {
    return state.unlockedCurios.indexOf(curioId) >= 0 || curioId <= state.restoredCount + 1;
  }

  return {
    state,
    start,
    addGemBonus,
    recordRestoration,
    isToolUnlocked,
    isCurioAvailable
  };
}
