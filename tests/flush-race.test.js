import { describe, it, expect } from 'vitest';
import { createStore, toV2 } from '../logic/index.js';
import { mkState } from './fixtures/small.js';

function setup() {
  let server = { meta: toV2(mkState()).meta, metaRev: 1, decks: [] };
  const saves = [];
  const backend = {
    load: async () => structuredClone(server),
    save: async (meta, rev) => {
      saves.push(meta.settings.kpi);
      server = { ...server, meta, metaRev: rev + 1 };
    },
    snapshot: async () => {},
  };
  const mem = new Map();
  let n = 0;
  const store = createStore({ backend, storage: { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) }, newId: () => 'i' + n++, today: () => '2026-12-24' });
  return { store, saves };
}
const kpi = (v) => ({ type: 'settings', patch: { kpi: v } });

describe('lệnh phát ra đúng lúc lượt gửi trước vừa xong', () => {
  it('hàng chờ rỗng, lượt gửi vừa kết thúc nhưng chưa dọn: lệnh mới vẫn được gửi ngay', async () => {
    const { store, saves } = setup();
    await store.load();
    const first = store.flush(); // không có gì để gửi
    store.dispatch(kpi(80));
    store.flush(); // trước đây: trả về lượt cũ đã xong, lệnh nằm chờ tới 30 giây
    await first;
    await new Promise((r) => setTimeout(r, 10));
    expect(saves).toEqual([80]);
    expect(store.getStatus()).toMatchObject({ pending: 0, syncing: false });
  });
  it('lỗi mạng thì KHÔNG tự gửi lại liên tục', async () => {
    const { store } = setup();
    let calls = 0;
    const bad = createStore({
      backend: { load: async () => ({ meta: null, metaRev: 0, decks: [] }), save: async () => { calls++; throw new Error('mạng'); }, snapshot: async () => {} },
      storage: { getItem: () => null, setItem: () => {} }, newId: () => 'x', today: () => '2026-12-24',
    });
    void store;
    bad.dispatch(kpi(80));
    expect(await bad.flush()).toEqual({ ok: false, error: 'network' });
    await new Promise((r) => setTimeout(r, 10));
    expect(calls).toBe(1);
    expect(bad.getStatus().pending).toBe(1);
  });
});
