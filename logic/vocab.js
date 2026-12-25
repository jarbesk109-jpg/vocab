// Kho từ vựng (Phase 3, mục 6 điểm 1; Khang 15/11): một kho nhiều từ chưa học. Khi hết deck mới mà hôm đó
// cần deck mới, app tự rút ngẫu nhiên 15 từ thành một deck. Kho nằm ở `state.vocab`: mảng `{ term, def }`.
// Trên máy chủ, kho là MỘT dòng riêng trong bảng `decks` (id `VOCAB_ROW_ID`), nên chỉ gửi khi kho đổi.

import { norm } from './answers.js';
import { planForDay } from './comeback.js';
import { hasStudied } from './schedule.js';
import { mulberry32, shuffled } from './session.js';

export const VOCAB_ROW_ID = 'vocab-store';
/** Số từ mỗi deck rút từ kho. */
export const VOCAB_DECK_SIZE = 15;
/** Còn dưới ngần này từ (3 deck) thì báo sắp hết kho. */
export const VOCAB_LOW = 3 * VOCAB_DECK_SIZE;

/** Các từ thêm được vào kho: đủ từ và nghĩa, chưa có trong kho, không trùng nhau. */
export function addWords(vocab, words) {
  const seen = new Set((vocab || []).map((w) => norm(w.term)));
  const out = [...(vocab || [])];
  for (const w of words || []) {
    const term = String(w?.term ?? '').trim();
    const def = String(w?.def ?? '').trim();
    const k = norm(term);
    if (!k || !def || seen.has(k)) continue;
    seen.add(k);
    out.push({ term, def });
  }
  return out;
}

/**
 * Hôm nay có cần rút một deck mới từ kho không: kho từ còn từ, không còn deck mới nào chưa học,
 * và cổng deck mới của ngày hôm đó sẽ MỞ nếu có deck (thử bằng một deck mới giả).
 * @param {{ meta: any, decks: any[], vocab?: any[] }} state
 * @param {string} today
 */
export function wantsVocabDraw(state, today) {
  if (!(state.vocab || []).length) return false;
  // đang học dở một deck mới (rút từ kho hay tự soạn): xong deck đó đã, không rút thêm deck thứ hai
  if (state.decks.some((d) => (d.stageIdx || 0) === 0 && hasStudied(d))) return false;
  const activity = state.meta.activity;
  const now = planForDay(state.decks, activity, today);
  if (now.fresh || now.stock.length) return false;
  const probe = { id: '\0probe', name: '', stageIdx: 0, anchor: today, history: [], lastCompleted: null, cards: [] };
  return planForDay([...state.decks, probe], activity, today).fresh?.set === probe;
}

/**
 * Áp lệnh rút deck. Tự kiểm tra lại điều kiện, nên hai máy cùng rút trong một ngày chỉ ra một deck.
 * Từ đã có trong deck khác thì bỏ qua và bỏ luôn khỏi kho. Ngẫu nhiên theo `cmd.seed` để áp lại ra đúng deck cũ.
 * @returns state mới, hoặc chính `state` khi không có gì để làm
 */
export function drawVocab(state, cmd) {
  const { day } = cmd;
  if (!wantsVocabDraw(state, day)) return state;
  const owned = new Set(state.decks.flatMap((d) => (d.cards || []).map((c) => norm(c.term))));
  const pool = state.vocab.filter((w) => !owned.has(norm(w.term)));
  if (!pool.length) return { ...state, vocab: [] };
  const picked = shuffled(pool, mulberry32((cmd.seed || 0) >>> 0)).slice(0, VOCAB_DECK_SIZE);
  const taken = new Set(picked);
  const deck = {
    id: 'vocab-' + cmd.id,
    name: `Từ kho ${day.slice(8, 10)}/${day.slice(5, 7)}`,
    fromVocab: true,
    projectId: state.meta.currentProj,
    anchor: day,
    createdAt: day,
    stageIdx: 0,
    lastCompleted: null,
    history: [],
    cards: picked.map((w, i) => ({ id: `v-${cmd.id}-${i}`, term: w.term, def: w.def, note: '', starred: false, st: {} })),
  };
  if (deck.projectId === undefined) delete deck.projectId;
  return {
    ...state,
    decks: [...state.decks, deck],
    vocab: pool.filter((w) => !taken.has(w)),
    meta: { ...state.meta, deckOrder: [...(state.meta.deckOrder || []), deck.id] },
  };
}

/**
 * Tình trạng kho cho giao diện.
 * `used`: kho còn từ hoặc đã từng rút; `low`: sắp hết; `finished`: hết từ VÀ mọi deck rút từ kho đã qua Ngày 1.
 * @param {{ decks: any[], vocab?: any[] }} state
 */
export function vocabInfo(state) {
  const words = (state.vocab || []).length;
  const mine = state.decks.filter((d) => d.fromVocab);
  return {
    words,
    used: words > 0 || mine.length > 0,
    low: words > 0 && words < VOCAB_LOW,
    finished: words === 0 && mine.length > 0 && mine.every((d) => (d.stageIdx || 0) > 0),
  };
}
