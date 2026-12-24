import { describe, it, expect } from 'vitest';
import { COMEBACK_DAYS, comebackInfo, needsRelearn, planForDay, deckStatus, applyCommand, toV2, computeStreak } from '../logic/index.js';
import { mkCard, mkDeck, mkReviewDeck, mkState, mkStudiedDeck } from './fixtures/small.js';

const T = '2026-12-24';
const day = (n) => ({ n: 40, by: {}, d: ['x'], a: 1, ...n });
/** Deck ôn có `known` thẻ thuộc trên 4 thẻ. */
const rev = (name, idx, due, known) =>
  mkReviewDeck(name, idx, due, {
    cards: Array.from({ length: 4 }, (_, i) => {
      const s = { r: 3, streak: i < known ? 3 : 0, last: '2026-12-01' };
      return mkCard(`${name}-${i}`, { prod: s, recog: s });
    }),
  });

describe('comebackInfo', () => {
  it('nghỉ đủ 3 ngày trọn → bật, kèm số ngày nghỉ', () => {
    expect(COMEBACK_DAYS).toBe(3);
    // học 20/12, nghỉ 21, 22, 23, mở lại 24
    expect(comebackInfo({ '2026-12-20': day() }, T)).toEqual({ active: true, daysOff: 3 });
  });
  it('nghỉ 2 ngày → không bật', () => {
    expect(comebackInfo({ '2026-12-21': day() }, T)).toEqual({ active: false, daysOff: 2 });
  });
  it('chưa từng học → không bật (người mới, không phải người quay lại)', () => {
    expect(comebackInfo({}, T)).toEqual({ active: false, daysOff: 0 });
    expect(comebackInfo(undefined, T)).toEqual({ active: false, daysOff: 0 });
  });
  it('đã học xong trong ngày quay lại → vẫn là ngày quay lại; hôm sau thì hết', () => {
    const a = { '2026-12-10': day(), [T]: day() };
    expect(comebackInfo(a, T).active).toBe(true);
    expect(comebackInfo(a, '2026-12-25').active).toBe(false);
  });
  it('bản ghi rỗng (n = 0) không tính là ngày học; bản ghi kiểu cũ `true` thì tính', () => {
    expect(comebackInfo({ '2026-12-10': true, '2026-12-23': { n: 0, by: {}, d: [] } }, T)).toEqual({ active: true, daysOff: 13 });
  });
});

describe('planForDay', () => {
  const off = { '2026-12-10': day() };
  const decks = [rev('a', 3, '2026-12-12', 1), rev('b', 2, '2026-12-13', 4), rev('c', 1, '2026-12-14', 2), mkDeck('moi')];

  it('ngày thường: giống hệt planToday, comeback = null', () => {
    const p = planForDay(decks, { [ '2026-12-23']: day() }, T);
    expect(p.comeback).toBe(null);
    expect(p.reviews).toHaveLength(4 - (p.fresh ? 1 : 0));
  });
  it('ngày quay lại: chỉ đưa 1 deck, là deck thuộc nhiều nhất; các deck khác vào `more`', () => {
    const p = planForDay(decks, off, T);
    expect(p.comeback).toEqual({ daysOff: 13 });
    expect(p.reviews.map((x) => x.set.name)).toEqual(['b']);
    expect(p.fresh).toBe(null);
    expect(p.more.map((x) => x.set.name).sort()).toEqual(['a', 'c']);
    expect(p.stock.map((x) => x.set.name)).toEqual(['moi']);
    expect(p.gate).toMatchObject({ open: false, reason: 'comeback' });
  });
  it('hoà % thuộc: ít thẻ hơn đứng trước', () => {
    const small = rev('nho', 3, '2026-12-13', 4);
    small.cards = small.cards.slice(0, 2);
    expect(planForDay([rev('to', 2, '2026-12-13', 4), small], off, T).reviews[0].set.name).toBe('nho');
  });
  it('không deck nào chờ ôn: đưa 1 deck mới trong kho', () => {
    const p = planForDay([mkDeck('m1'), mkDeck('m2')], off, T);
    expect(p.reviews).toEqual([]);
    expect(p.fresh.set.name).toBe('m1');
    expect(p.stock.map((x) => x.set.name)).toEqual(['m2']);
  });
  it('đã xong 1 deck hôm nay: không mời thêm deck nào', () => {
    const doneDeck = mkStudiedDeck('x', T, { stageIdx: 2, anchor: '2026-12-23' });
    const p = planForDay([doneDeck, ...decks], off, T);
    expect(p.done).toHaveLength(1);
    expect(p.reviews).toEqual([]);
    expect(p.fresh).toBe(null);
    expect(p.more).toHaveLength(3);
  });
  it('không sửa đầu vào', () => {
    const before = JSON.stringify(decks);
    planForDay(decks, off, T);
    expect(JSON.stringify(decks)).toBe(before);
  });
  it('làm đúng 1 deck được đưa là đủ tính ngày (streak bắt đầu lại từ 1)', () => {
    let s = { ...toV2(mkState(decks, { activity: off })), deleted: [] };
    s = applyCommand(s, { id: 'c', day: T, type: 'sessionDone', deckId: 'id-b', mode: 'test', pct: 100, full: true });
    expect(computeStreak(s.meta.activity, [], T)).toMatchObject({ count: 1, status: 'safe' });
  });
});

describe('needsRelearn', () => {
  const st = (idx, due) => deckStatus(rev('d', idx, due, 2), T);
  it('trễ QUÁ 3 lần khoảng ôn của mốc hiện tại → gợi ý', () => {
    expect(needsRelearn(st(1, '2026-12-20'))).toBe(true); // +1: khoảng 1, trễ 4
    expect(needsRelearn(st(2, '2026-12-17'))).toBe(true); // +3: khoảng 2, trễ 7
  });
  it('đúng 3 lần → chưa', () => {
    expect(needsRelearn(st(1, '2026-12-21'))).toBe(false);
    expect(needsRelearn(st(2, '2026-12-18'))).toBe(false);
    expect(needsRelearn(st(3, '2026-12-12'))).toBe(false); // +7: khoảng 4, trễ 12
  });
  it('deck kho, học dở, đã hẹn ngày, xong vòng → không bao giờ', () => {
    expect(needsRelearn(deckStatus(mkDeck('m'), T))).toBe(false);
    expect(needsRelearn(deckStatus(mkStudiedDeck('d', '2026-11-01', { anchor: '2026-11-01' }), T))).toBe(false);
    expect(needsRelearn(st(2, '2026-12-30'))).toBe(false);
    expect(needsRelearn(deckStatus(rev('g', 1, T, 1), T))).toBe(false);
    expect(needsRelearn({ kind: 'graduated' })).toBe(false);
  });
});
