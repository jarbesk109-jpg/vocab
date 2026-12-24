import { describe, it, expect } from 'vitest';
import { POOL_MAX, gradePrompt, paragraphPrompt, poolWords, streakWeek, nextMilestone, suggestDecks } from '../logic/index.js';
import { mkCard, mkDeck, mkReviewDeck, mkStudiedDeck } from './fixtures/small.js';

const T = '2026-12-24'; // thứ năm
const known = { r: 3, streak: 3, last: '2026-12-01' };
const weak = { r: 1, w: 2, streak: 0, last: '2026-12-01' };

describe('dịch đoạn văn', () => {
  it('gợi ý: deck học gần đây nhất trước, tối đa 2; bỏ deck chưa học và deck rỗng', () => {
    const decks = [
      mkDeck('kho'),
      mkStudiedDeck('cu', '2026-12-01', { stageIdx: 2 }),
      mkStudiedDeck('moi', '2026-12-23', { stageIdx: 1 }),
      mkStudiedDeck('giua', '2026-12-10', { stageIdx: 2 }),
      mkStudiedDeck('rong', T, { stageIdx: 2, cards: [] }),
    ];
    expect(suggestDecks(decks)).toEqual(['id-moi', 'id-giua']);
    expect(suggestDecks([mkDeck('kho')])).toEqual([]);
  });
  it('chọn từ: từ chưa thuộc và có sao đứng trước, tối đa POOL_MAX, không trùng', () => {
    const cards = Array.from({ length: 20 }, (_, i) => mkCard('c' + i, { term: 't' + i, prod: known, recog: known }));
    cards[19] = mkCard('c19', { term: 'yeu', prod: weak, recog: known });
    cards[18] = mkCard('c18', { term: 'sao', starred: true, prod: known, recog: known });
    cards[17] = mkCard('c17', { term: 'T0', prod: known, recog: known });
    const d = mkReviewDeck('a', 2, T, { cards });
    const out = poolWords([d, mkDeck('b')], ['id-a']);
    expect(POOL_MAX).toBe(15);
    expect(out).toHaveLength(15);
    expect(out.slice(0, 2)).toEqual(['yeu', 'sao']);
    expect(new Set(out.map((s) => s.toLowerCase())).size).toBe(15);
    expect(poolWords([d], [])).toEqual([]);
  });
  it('câu lệnh có đủ từ, đoạn văn, bản dịch; chủ đề chỉ xuất hiện khi có', () => {
    const p = paragraphPrompt(['scarce', 'boost'], 'môi trường');
    expect(p).toContain('scarce, boost');
    expect(p).toContain('môi trường');
    expect(paragraphPrompt(['x'], '  ')).toContain('chủ đề IELTS thường gặp');
    const g = gradePrompt('Water is scarce.', 'Nước khan hiếm.', ['scarce']);
    for (const s of ['Water is scarce.', 'Nước khan hiếm.', 'scarce']) expect(g).toContain(s);
  });
});

describe('dải 7 ngày và mốc kế của streak', () => {
  it('tuần từ thứ hai tới chủ nhật chứa hôm nay', () => {
    const a = { '2026-12-21': true, '2026-12-22': { n: 5, by: {}, d: [], a: 1 }, '2026-12-23': { n: 40, by: {}, d: ['x'], a: 1 } };
    const w = streakWeek(a, T);
    expect(w.map((d) => d.day)).toEqual(['2026-12-21', '2026-12-22', '2026-12-23', T, '2026-12-25', '2026-12-26', '2026-12-27']);
    expect(w.map((d) => d.met)).toEqual([true, false, true, false, false, false, false]);
    expect(w.map((d) => d.when)).toEqual(['past', 'past', 'past', 'today', 'future', 'future', 'future']);
    expect(streakWeek({}, '2026-12-27')[6]).toMatchObject({ day: '2026-12-27', when: 'today' });
  });
  it('mốc kế: 10, 50, 100, rồi mỗi 100', () => {
    expect([0, 9, 10, 49, 50, 99, 100, 199, 200].map(nextMilestone)).toEqual([10, 10, 50, 50, 100, 100, 200, 200, 300]);
  });
});
