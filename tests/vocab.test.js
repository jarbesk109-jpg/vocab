import { describe, it, expect } from 'vitest';
import {
  VOCAB_DECK_SIZE, VOCAB_LOW, VOCAB_ROW_ID, applyCommand, createStore, diffRows, emptyServer, planToday, serverToState,
  toV1, toV2, vocabInfo, wantsVocabDraw,
} from '../logic/index.js';
import { mkDeck, mkReviewDeck, mkState, mkStudiedDeck } from './fixtures/small.js';

const T = '2026-12-24';
const words = (n, p = 'w') => Array.from({ length: n }, (_, i) => ({ term: `${p}${i}`, def: `nghĩa ${p}${i}` }));
const stateOf = (sets = [], over = {}, vocab = []) => ({ ...toV2(mkState(sets, over)), deleted: [], vocab });
const cmd = (type, over = {}) => ({ id: 'c1', day: T, type, ...over });
const drawn = (s) => s.decks.find((d) => d.fromVocab);

describe('nạp kho', () => {
  it('vocabAdd thêm từ, bỏ từ đã có trong kho (so theo norm) và dòng thiếu nghĩa', () => {
    let s = applyCommand(stateOf(), cmd('vocabAdd', { words: words(3) }));
    s = applyCommand(s, cmd('vocabAdd', { words: [{ term: 'W1', def: 'khác' }, { term: 'moi', def: 'x' }, { term: 'thieu', def: '' }] }));
    expect(s.vocab.map((w) => w.term)).toEqual(['w0', 'w1', 'w2', 'moi']);
  });
  it('vocabClear xoá sạch kho, không đụng deck', () => {
    const s = applyCommand(stateOf([mkDeck('a')], {}, words(5)), cmd('vocabClear'));
    expect(s.vocab).toEqual([]);
    expect(s.decks).toHaveLength(1);
  });
});

describe('wantsVocabDraw: hôm nay có cần rút deck mới từ kho không', () => {
  it('kho deck mới hết, không deck nào trễ → cần', () => {
    expect(wantsVocabDraw(stateOf([], {}, words(20)), T)).toBe(true);
  });
  it('kho từ rỗng → không', () => expect(wantsVocabDraw(stateOf(), T)).toBe(false));
  it('còn deck mới chưa học → không', () => expect(wantsVocabDraw(stateOf([mkDeck('a')], {}, words(20)), T)).toBe(false));
  it('hôm nay đã học xong 1 deck mới → không', () => {
    const d = mkStudiedDeck('a', T, { stageIdx: 1, anchor: T, startedAt: T });
    expect(wantsVocabDraw(stateOf([d], {}, words(20)), T)).toBe(false);
  });
  it('đang có deck trễ, mới bắt đầu deck mới gần đây → không (cổng deck mới đóng)', () => {
    const d = mkReviewDeck('a', 2, '2026-12-22', { started: '2026-12-22', startedAt: '2026-12-22' });
    expect(wantsVocabDraw(stateOf([d], {}, words(20)), T)).toBe(false);
  });
  it('quá 3 ngày chưa có deck mới → cần dù còn 1 deck trễ (trần 3 ngày)', () => {
    const d = mkReviewDeck('a', 2, '2026-12-22', { started: '2026-12-01', startedAt: '2026-12-01' });
    expect(wantsVocabDraw(stateOf([d], {}, words(20)), T)).toBe(true);
  });
  it('ngày quay lại mà còn deck chờ ôn → không', () => {
    const d = mkReviewDeck('a', 2, '2026-12-12', { started: '2026-12-01', startedAt: '2026-12-01' });
    const s = stateOf([d], { activity: { '2026-12-10': { n: 20, by: {}, d: ['a'] } } }, words(20));
    expect(wantsVocabDraw(s, T)).toBe(false);
  });
});

describe('vocabDraw', () => {
  const draw = (s, over) => applyCommand(s, cmd('vocabDraw', { seed: 7, ...over }));
  it('rút 15 từ thành 1 deck mới trong kho deck; các từ đó rời kho từ', () => {
    const s = draw(stateOf([], {}, words(40)));
    const d = drawn(s);
    expect(VOCAB_DECK_SIZE).toBe(15);
    expect(d.cards).toHaveLength(15);
    expect(d).toMatchObject({ id: 'vocab-c1', name: 'Từ kho 24/12', stageIdx: 0, lastCompleted: null, history: [], anchor: T });
    expect(s.vocab).toHaveLength(25);
    const left = new Set(s.vocab.map((w) => w.term));
    expect(d.cards.every((c) => !left.has(c.term))).toBe(true);
    expect(new Set(d.cards.map((c) => c.id)).size).toBe(15);
    expect(s.meta.deckOrder).toContain(d.id);
    expect(planToday(s.decks, T).fresh.set.id).toBe(d.id);
  });
  it('ngẫu nhiên nhưng cùng seed cho cùng kết quả (áp lại lệnh không ra deck khác)', () => {
    const s0 = stateOf([], {}, words(40));
    expect(draw(s0)).toEqual(draw(s0));
    expect(drawn(draw(s0, { seed: 8 })).cards.map((c) => c.term)).not.toEqual(drawn(draw(s0)).cards.map((c) => c.term));
    expect(drawn(draw(s0)).cards.map((c) => c.term)).not.toEqual(words(15).map((w) => w.term));
  });
  it('bỏ qua từ đã có trong deck khác, và bỏ luôn các từ đó khỏi kho', () => {
    const old = mkStudiedDeck('cu', '2026-12-01', { stageIdx: 5, startedAt: '2026-12-01' });
    old.cards[0].term = 'W3';
    const s = draw(stateOf([old], {}, words(20)));
    expect(drawn(s).cards.map((c) => c.term)).not.toContain('w3');
    expect(s.vocab).toHaveLength(4);
    expect(s.vocab.map((w) => w.term)).not.toContain('w3');
  });
  it('kho còn ít hơn 15: lấy hết', () => {
    const s = draw(stateOf([], {}, words(4)));
    expect(drawn(s).cards).toHaveLength(4);
    expect(s.vocab).toEqual([]);
  });
  it('mọi từ trong kho đều trùng: không tạo deck, kho về rỗng', () => {
    const old = mkStudiedDeck('cu', '2026-12-01', { stageIdx: 5, startedAt: '2026-12-01' });
    old.cards = old.cards.map((c, i) => ({ ...c, term: `w${i}` }));
    const s = draw(stateOf([old], {}, words(3)));
    expect(drawn(s)).toBeUndefined();
    expect(s.vocab).toEqual([]);
  });
  it('hai máy cùng rút trong một ngày: lệnh thứ hai không làm gì', () => {
    const s1 = draw(stateOf([], {}, words(40)));
    expect(applyCommand(s1, { ...cmd('vocabDraw', { seed: 9 }), id: 'c2' })).toBe(s1);
  });
});

describe('đang học dở một deck mới thì không rút thêm deck thứ hai', () => {
  const answer = (s, d) => applyCommand(s, { id: 'a1', day: T, type: 'answer', deckId: d.id, cardId: d.cards[0].id, dir: 'prod', ok: true });
  it('deck vừa rút từ kho, mới trả lời 1 câu', () => {
    let s = applyCommand(stateOf([], {}, words(40)), cmd('vocabDraw', { seed: 7 }));
    s = answer(s, drawn(s));
    expect(wantsVocabDraw(s, T)).toBe(false);
    expect(applyCommand(s, { id: 'c2', day: T, type: 'vocabDraw', seed: 9 })).toBe(s);
  });
  it('deck tự soạn học dở cũng vậy', () => {
    let s = stateOf([mkDeck('a')], {}, words(40));
    s = answer(s, s.decks[0]);
    expect(wantsVocabDraw(s, T)).toBe(false);
  });
});

describe('vocabInfo', () => {
  it('sắp hết kho khi còn dưới 3 deck (45 từ), không báo khi kho chưa từng dùng', () => {
    expect(VOCAB_LOW).toBe(45);
    expect(vocabInfo(stateOf([], {}, words(45)))).toMatchObject({ words: 45, low: false });
    expect(vocabInfo(stateOf([], {}, words(44)))).toMatchObject({ words: 44, low: true });
    expect(vocabInfo(stateOf([mkDeck('a')]))).toMatchObject({ used: false, low: false, finished: false });
  });
  it('học hết kho: hết từ và mọi deck rút từ kho đã qua Ngày 1', () => {
    const d = (over) => ({ ...mkStudiedDeck('k', '2026-12-20'), fromVocab: true, ...over });
    expect(vocabInfo(stateOf([d({ stageIdx: 0 })])).finished).toBe(false);
    expect(vocabInfo(stateOf([d({ stageIdx: 1 })])).finished).toBe(true);
    expect(vocabInfo(stateOf([d({ stageIdx: 1 })], {}, words(1))).finished).toBe(false);
  });
});

describe('kho từ đi qua máy chủ và bản sao', () => {
  it('kho là MỘT dòng riêng trong bảng decks, không lẫn vào danh sách deck', () => {
    const s = applyCommand({ ...serverToState(emptyServer()) }, cmd('vocabAdd', { words: words(3) }));
    const rows = diffRows(emptyServer(), s);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ id: VOCAB_ROW_ID, rev: 0, deleted: false });
    const back = serverToState({ meta: s.meta, metaRev: 1, decks: [{ ...rows[0], rev: 1 }] });
    expect(back.decks).toEqual([]);
    expect(back.vocab).toEqual(s.vocab);
  });
  it('kho không đổi thì không gửi lại', () => {
    const server = { meta: toV2(mkState()).meta, metaRev: 1, decks: [{ id: VOCAB_ROW_ID, data: { id: VOCAB_ROW_ID, kind: 'vocab', words: words(3) }, rev: 4, deleted: false }] };
    const s = serverToState(server);
    expect(diffRows(server, s)).toEqual([]);
    const s2 = applyCommand(s, cmd('vocabClear'));
    expect(diffRows(server, s2)).toMatchObject([{ id: VOCAB_ROW_ID, rev: 4, data: { words: [] } }]);
  });
  it('chưa từng có kho thì không tạo dòng rỗng', () => {
    expect(diffRows(emptyServer(), serverToState(emptyServer()))).toEqual([]);
  });
  it('bản sao v1 giữ được kho; nhập lại thì có kho', () => {
    const s = stateOf([mkDeck('a')], {}, words(3));
    const v1 = toV1(s.meta, s.decks, s.vocab);
    expect(v1.vocab).toEqual(words(3));
    const v2 = toV2(JSON.parse(JSON.stringify(v1)));
    expect(v2.vocab).toEqual(words(3));
    expect(v2.meta.vocab).toBeUndefined();
    expect('vocab' in toV1(s.meta, s.decks, [])).toBe(false);
  });
  it('replaceAll bằng bản v1 không có kho: kho đang có được GIỮ; bản có kho thì thay', async () => {
    let server = { meta: toV2(mkState()).meta, metaRev: 1, decks: [{ id: VOCAB_ROW_ID, data: { id: VOCAB_ROW_ID, kind: 'vocab', words: words(3) }, rev: 1, deleted: false }] };
    const snaps = [];
    const backend = {
      load: async () => structuredClone(server),
      save: async (meta, rev, rows) => {
        const m = new Map(server.decks.map((r) => [r.id, r]));
        for (const r of rows) m.set(r.id, { ...r, rev: r.rev + 1 });
        server = { meta, metaRev: rev + 1, decks: [...m.values()] };
      },
      snapshot: async (_r, d) => void snaps.push(d),
    };
    const mem = new Map();
    let n = 0;
    const store = createStore({ backend, storage: { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) }, newId: () => 'i' + n++, today: () => T });
    await store.load();
    expect(await store.replaceAll(toV2(mkState([mkDeck('a')])), 'before-import')).toEqual({ ok: true });
    expect(store.getState().vocab).toHaveLength(3);
    expect(store.getState().decks.map((d) => d.name)).toEqual(['a']);
    expect(snaps[0].vocab).toHaveLength(3);
    await store.replaceAll(toV2(mkState([mkDeck('a')], { vocab: words(1) })), 'before-import');
    expect(store.getState().vocab).toHaveLength(1);
  });
});
