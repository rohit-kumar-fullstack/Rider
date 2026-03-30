
import  performance  from 'react-native-performance';

const isDev = __DEV__;

// fallback safety
const now = () => performance?.now?.() ?? Date.now();


// ==============================
// 🔹 BASIC MARK / MEASURE
// ==============================

export const startMeasure = (name: string) => {
  performance.mark(`${name}-start`);
};

export const endMeasure = (name: string) => {
  performance.mark(`${name}-end`);
  performance.measure(name, `${name}-start`, `${name}-end`);
};


// ==============================
// 🔹 SYNC FUNCTION MEASURE
// ==============================

export const measureFunction = (name: string, fn: () => void) => {
  performance.mark(`${name}-start`);

  fn();

  performance.mark(`${name}-end`);
  performance.measure(name, `${name}-start`, `${name}-end`);
};


// ==============================
// 🔹 ASYNC FUNCTION MEASURE
// ==============================

export const measureAsync = async <T>(
  name: string,
  fn: () => Promise<T>
): Promise<T> => {
  performance.mark(`${name}-start`);

  const result = await fn();

  performance.mark(`${name}-end`);
  performance.measure(name, `${name}-start`, `${name}-end`);

  return result;
};


// ==============================
// 🔹 SLOW FUNCTION DETECTOR (>16ms)
// ==============================

export const measureIfSlow = (name: string, fn: () => void) => {
  const start = now();

  fn();

  const end = now();
  const duration = end - start;

  if (duration > 16 && isDev) {
    console.warn(`🐢 [SLOW] ${name}: ${duration.toFixed(2)} ms`);
  }
};


// ==============================
// 🔹 SCREEN RENDER TRACKING
// ==============================

export const measureScreenRender = (name: string) => {
  performance.mark(`${name}-render-start`);

  requestAnimationFrame(() => {
    performance.mark(`${name}-render-end`);
    performance.measure(
      `${name} Render`,
      `${name}-render-start`,
      `${name}-render-end`
    );
  });
};


// ==============================
// 🔹 FULL RENDER (AFTER INTERACTIONS) (BEST)
// ==============================

export const measureScreen = (name: string) => {
  // console.log(`🚀 [PERF] Starting measurement for ${name}...`);
  const start = performance.now();

  // 1️⃣ First Paint (UI visible)
  requestAnimationFrame(() => {
    const paintTime = performance.now() - start;

    console.log(`🟢 [PERF] ${name} Paint: ${paintTime.toFixed(2)} ms`);
  });

  // 2️⃣ Fully Settled (JS free)
  setTimeout(() => {
    const fullTime = performance.now() - start;

    console.log(`🔵 [PERF] ${name} Settled: ${fullTime.toFixed(2)} ms`);
  }, 0);
};


// ==============================
// 🔹 API TRACKER (MANUAL)
// ==============================

export const measureApi = async <T>(
  name: string,
  apiCall: () => Promise<T>
): Promise<T> => {
  performance.mark(`${name}-start`);

  const result = await apiCall();

  performance.mark(`${name}-end`);
  performance.measure(name, `${name}-start`, `${name}-end`);

  return result;
};


// ==============================
// 🔹 CUSTOM TIMER (NO MARK API)
// ==============================

export const simpleMeasure = (name: string, fn: () => void) => {
  const start = now();

  fn();

  const end = now();

  if (isDev) {
    console.log(`[PERF] ${name}: ${(end - start).toFixed(2)} ms`);
  }
};


// ==============================
// 🔹 GLOBAL CLEANUP (IMPORTANT)
// ==============================

export const clearPerfEntries = () => {
  performance.clearMarks();
  performance.clearMeasures();
};