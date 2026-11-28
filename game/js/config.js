// ============================================================
// [FILE: game/js/config.js]
// ЕДИНСТВЕННОЕ место специфики клиента (Grill King Puzzle).
// Размеры поля — целые числа (полки/ряды/колонки).
// Тюнинг — в мс и долях. Визуал — через COLORS {var,fallback}
// и game/css/theme.css.
// ============================================================

export const gameConfig = {
  STORAGE_KEY: 'beauty_puzzle',
  PLAY_LIMIT_MINUTES: 10,
  LIMIT_RESET_HOURS: 4,

  ASSETS: {
    goatcounter: 'game/assets/goatcounter/count.js',
    logo:        'game/assets/logo.png',
  },

  // ----------------------------------------------------------
  // Поле
  // ----------------------------------------------------------
  SHELF_COUNT:     2,
  ROWS_PER_SHELF:  2,
  COLS_PER_SHELF:  3,
  PLACES_PER_CELL: 3,


    // ----------------------------------------------------------
  // Динамическое поле: при достижении порога добавляется полка.
  // Пустой массив [] = динамики нет, SHELF_COUNT фиксирован.
  // Пример: [{ score: 500, combo: 0, add: 1 }] — при 500 очках +1 полка.
  // combo: 0 — не учитывать комбо. score: 0 — не учитывать очки.
  // add — сколько полок добавить при выполнении условия.
  // ----------------------------------------------------------
  SHELF_GROWTH: [
    { score: 0, combo: 5, add: 1, spawnPerStep: 4 },
  ],
  SHELF_MAX: 3,

  SPAWN_PER_STEP:     3,
  MIN_ITEMS_ON_FIELD: 14,      // было 10 — чтобы после мержа не пустело
  SPAWN_DELAY_MS:     180,
  MAX_ITEMS_ON_FIELD: 33,      // было 28 — 36 слотов − 3 запас

  COMBO_BASE_DURATION_MS:        7500,
  COMBO_MIN_DURATION_MS:         2000,
  COMBO_SPEEDUP_PER_LEVEL:       0.025,
  COMBO_SPEEDUP_PER_SCORE_BONUS: 0.008,
  COMBO_SCORE_STEP:              250,
  COMBO_BASE_POINTS:             10,

  // ----------------------------------------------------------
  // Тексты HUD
  // ----------------------------------------------------------
  TEXTS: {
    scoreLabel:    'Очки',
    maxComboLabel: 'Комбо',
    comboPrefix:   'КОМБО',
    spawnFlash:    '✨',
    comboSuper: 'СУПЕР-КОМБО!',

  },

  // ----------------------------------------------------------
  // Типы еды.
  // Контракт item-renderer:
  //   emoji    — текст (основной вариант Grill King)
  //   src      — <img> (если положите спрайты)
  //   draw     — функция (canvas-узел), вызывается как draw(w, h) → HTMLCanvasElement
  //   fallback — { color, border } для бейджа, если ничего не сработало
  // weight — для взвешенного рандома (0 = не спавнится)
  // ----------------------------------------------------------
FOOD_TYPES: [
  // ---- БАЗОВЫЕ (10% каждый, сумма 50%) ----
  { id: 'comb',       src: 'game/assets/food/comb.png',       weight: 10, padding: 0.05, scale: 1.1 },
  { id: 'cream',      src: 'game/assets/food/cream.png',      weight: 10, padding: 0.05, scale: 1.1 },
  { id: 'hairdryer',  src: 'game/assets/food/hairdryer.png',  weight: 10, padding: 0.05, scale: 1.2 },
  { id: 'kiss',       src: 'game/assets/food/kiss.png',       weight: 10, padding: 0.05, scale: 1.2 },
  { id: 'lipstick',   src: 'game/assets/food/lipstick.png',   weight: 10, padding: 0.05, scale: 1.2 },

  // ---- ЧАСТЫЕ (8% каждый, сумма 24%) ----
  { id: 'makeup',     src: 'game/assets/food/makeup.png',     weight: 8,  padding: 0.05, scale: 1.2 },
  { id: 'mascara',    src: 'game/assets/food/mascara.png',    weight: 8,  padding: 0.05, scale: 1.2 },
  { id: 'mirror',     src: 'game/assets/food/mirror.png',     weight: 8,  padding: 0.05, scale: 1.2 },

  // ---- СРЕДНИЕ (5% + 5% + 10%, сумма 20%) ----
  { id: 'nailpolish', src: 'game/assets/food/nailpolish.png', weight: 5,  padding: 0.05, scale: 1.3 },
  { id: 'perfume',    src: 'game/assets/food/perfume.png',    weight: 5,  padding: 0.05, scale: 1.1 },
  { id: 'powder',     src: 'game/assets/food/powder.png',     weight: 10, padding: 0.05, scale: 1.4 },

  // ---- РЕДКИЕ (6% каждый, сумма 6%) ----
  { id: 'shampoo',    src: 'game/assets/food/shampoo.png',    weight: 6,  padding: 0.05, scale: 1.2 },
],

  // Fit для <img>-режима (аналог INGREDIENT_FIT_*)
  ITEM_FIT:         'contain',
  ITEM_FIT_SCALE:   1.0,
  ITEM_FIT_PADDING: 0,

  // ----------------------------------------------------------
  // Цвета: Core читает эти CSS-переменные (fallback — на случай
  // отсутствия theme.css). Значения задаются в game/css/theme.css.
  // ----------------------------------------------------------
  COLORS: {
    cellBg:        { var: '--color-cell-bg',        fallback: '#1a1410' },
    grillBar:      { var: '--color-grill-bar',      fallback: '#a89480' },
    comboFill:     { var: '--color-combo-fill',     fallback: '#ff7a00' },
    comboFillFast: { var: '--color-combo-fast',     fallback: '#ff1f00' },
    comboTrack:    { var: '--color-combo-track',    fallback: '#2a1b14' },
    comboLabel:    { var: '--color-combo-label',    fallback: '#ffffff' },
    spawnBadge:    { var: '--color-spawn-badge',    fallback: '#ffefc2' },
    accent:        { var: '--color-accent',         fallback: '#ff7a00' },
  },
};

export const DEBUG_DISABLE_LIMIT = false;