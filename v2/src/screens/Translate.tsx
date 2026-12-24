import { useEffect, useMemo, useState } from 'react';
import { gradePrompt, paragraphPrompt, poolWords, suggestDecks } from '../../../logic/index.js';
import type { StoreState } from '../data/useStore';
import { hrefOf } from '../router';

/** Bài đang làm dở, nhớ theo máy. */
const KEY = 'recall.translate.v1';
type Draft = { ids: string[] | null; topic: string; para: string; tr: string };

function readDraft(): Draft {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null') || {};
    const str = (x: unknown) => (typeof x === 'string' ? x : '');
    return { ids: Array.isArray(v.ids) ? v.ids : null, topic: str(v.topic), para: str(v.para), tr: str(v.tr) };
  } catch {
    return { ids: null, topic: '', para: '', tr: '' };
  }
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Nút chép một câu lệnh. Trình duyệt không cho chép thì hiện nguyên câu lệnh để chép tay. */
function CopyButton({ text, label, disabled, primary }: { text: string; label: string; disabled?: boolean; primary?: boolean }) {
  const [state, setState] = useState<'idle' | 'done' | 'manual'>('idle');
  useEffect(() => setState('idle'), [text]);
  return (
    <>
      <button
        className={primary ? 'btn btn-primary btn-lg' : 'btn btn-lg'}
        type="button"
        disabled={disabled}
        onClick={async () => setState((await copyText(text)) ? 'done' : 'manual')}
      >
        {state === 'done' ? '✓ Đã chép, dán qua Claude nhé' : label}
      </button>
      {state === 'manual' && <textarea className="input" readOnly rows={5} value={text} aria-label="Câu lệnh, chép tay" onFocus={(e) => e.currentTarget.select()} />}
    </>
  );
}

/** Dịch đoạn văn (Phase 3): app ghép câu lệnh từ các học phần đã chọn, người học dán qua Claude. Không gọi API, không tính lượt. */
export function Translate({ state }: { state: StoreState }) {
  const [draft, setDraft] = useState<Draft>(readDraft);
  const decks: any[] = state.decks.filter((d: any) => (d.cards || []).length);
  const suggested = useMemo(() => suggestDecks(state.decks), [state.decks]);
  const picked: string[] = ((draft.ids ?? suggested) as string[]).filter((id) => decks.some((d) => d.id === id));
  const words = useMemo(() => poolWords(state.decks, picked), [state.decks, picked.join('|')]);

  const set = (p: Partial<Draft>) => {
    const next = { ...draft, ...p };
    setDraft(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* không lưu được thì bài chỉ mất khi tải lại trang */
    }
  };
  const toggle = (id: string) => set({ ids: picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id] });
  const ordered = [...decks].sort((a, b) => Number(suggested.includes(b.id)) - Number(suggested.includes(a.id)));

  return (
    <div className="translate">
      <a className="study-exit" href={hrefOf('decks')}>
        ← Học phần
      </a>

      <section className="card step">
        <h2 className="section-title">1. Chọn từ</h2>
        {decks.length === 0 ? (
          <p className="muted">Chưa có học phần nào có thẻ.</p>
        ) : (
          <div className="chips" role="group" aria-label="Học phần">
            {ordered.map((d) => (
              <label key={d.id} className="chip">
                <input type="checkbox" checked={picked.includes(d.id)} onChange={() => toggle(d.id)} />
                {d.name}
              </label>
            ))}
          </div>
        )}
        {words.length > 0 && (
          <p className="muted" lang="en">
            {words.join(' · ')}
          </p>
        )}
        <label className="field">
          <span className="field-label">Chủ đề (không bắt buộc)</span>
          <input className="input" value={draft.topic} onChange={(e) => set({ topic: e.target.value })} placeholder="Ví dụ: môi trường" />
        </label>
        <CopyButton primary={!draft.para.trim()} text={paragraphPrompt(words, draft.topic)} label="Chép câu lệnh xin đoạn văn" disabled={!words.length} />
      </section>

      <section className="card step">
        <h2 className="section-title">2. Dán đoạn văn rồi dịch</h2>
        <label className="field">
          <span className="field-label">Đoạn văn Claude viết</span>
          <textarea className="input" lang="en" rows={5} value={draft.para} onChange={(e) => set({ para: e.target.value })} />
        </label>
        <label className="field">
          <span className="field-label">Bản dịch của bạn</span>
          <textarea className="input" rows={5} value={draft.tr} onChange={(e) => set({ tr: e.target.value })} />
        </label>
        <CopyButton primary={!!draft.para.trim()} text={gradePrompt(draft.para, draft.tr, words)} label="Chép câu lệnh nhờ chấm" disabled={!draft.para.trim() || !draft.tr.trim()} />
        {(draft.para || draft.tr) && (
          <button className="link-btn" type="button" onClick={() => set({ ids: null, topic: '', para: '', tr: '' })}>
            Làm bài mới
          </button>
        )}
      </section>
      <p className="muted">Bài dịch là luyện thêm, không tính lượt streak.</p>
    </div>
  );
}
