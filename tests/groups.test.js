import { describe, it, expect } from 'vitest';
import { groupDecks } from '../logic/index.js';
import { mkDeck, mkReviewDeck, mkStudiedDeck } from './fixtures/small.js';

const T = '2026-12-25';
const names = (g) => g.map((x) => x.name);

describe('groupDecks: danh sách Học phần chia nhóm', () => {
  const decks = [
    mkStudiedDeck('xong', '2026-12-01', { stageIdx: 5 }),
    mkDeck('moi1'),
    mkReviewDeck('hen-xa', 3, '2026-12-30'),
    mkReviewDeck('tre-it', 3, '2026-12-24'),
    mkReviewDeck('hen-gan', 2, '2026-12-27'),
    mkReviewDeck('tre-nhieu', 2, '2026-12-10'),
    mkDeck('moi2'),
  ];
  const g = groupDecks(decks, T);
  it('cần ôn: trễ nhiều đứng trước', () => expect(names(g.waiting)).toEqual(['tre-nhieu', 'tre-it']));
  it('đã hẹn: ngày gần đứng trước', () => expect(names(g.scheduled)).toEqual(['hen-gan', 'hen-xa']));
  it('chưa học và đã xong vòng: giữ thứ tự của người dùng', () => {
    expect(names(g.stock)).toEqual(['moi1', 'moi2']);
    expect(names(g.graduated)).toEqual(['xong']);
  });
  it('mỗi deck nằm đúng một nhóm, không sửa đầu vào', () => {
    expect(g.waiting.length + g.scheduled.length + g.stock.length + g.graduated.length).toBe(decks.length);
    expect(names(decks)[0]).toBe('xong');
    expect(groupDecks([], T)).toEqual({ waiting: [], scheduled: [], stock: [], graduated: [] });
  });
});
