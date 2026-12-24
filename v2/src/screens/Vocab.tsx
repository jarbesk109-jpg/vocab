import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { VOCAB_DECK_SIZE, addWords, dropDupTerms, findDupTerms, parseCards, vocabInfo } from '../../../logic/index.js';
import type { StoreState } from '../data/useStore';
import { hrefOf } from '../router';

type Word = { term: string; def: string };

/** Kho từ vựng (Phase 3): nạp từ file .txt hoặc dán vào; app tự rút 15 từ thành học phần mới khi tới lượt. */
export function Vocab({ state, send }: { state: StoreState; send: (cmd: Record<string, unknown>) => unknown }) {
  const vocab: Word[] = state.vocab || [];
  const { words } = vocabInfo(state);
  const [text, setText] = useState('');
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [asking, setAsking] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Xem trước: đọc được bao nhiêu từ, bao nhiêu trùng, bao nhiêu dòng lỗi.
  const preview = useMemo(() => {
    if (!text.trim()) return null;
    const { cards, badLines } = parseCards(text);
    const free = dropDupTerms(cards, findDupTerms(cards, state.decks, null)) as Word[];
    const fresh = addWords(vocab, free).slice(vocab.length) as Word[];
    return { fresh, dup: cards.length - fresh.length, badLines };
  }, [text, vocab, state.decks]);

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setText(await file.text());
      setNote(null);
    } catch {
      setNote({ ok: false, text: 'Không đọc được file.' });
    }
  }

  function add() {
    if (!preview?.fresh.length) return;
    send({ type: 'vocabAdd', words: preview.fresh });
    setNote({ ok: true, text: `Đã thêm ${preview.fresh.length} từ vào kho.` });
    setText('');
  }

  return (
    <div className="vocab">
      <a className="study-exit" href={hrefOf('decks')}>
        ← Học phần
      </a>

      <section className="card vocab-stat">
        <p className="vocab-count">
          <strong>{words}</strong> từ trong kho
        </p>
        <p className="muted">
          {words
            ? `Đủ cho khoảng ${Math.ceil(words / VOCAB_DECK_SIZE)} học phần. Khi hết học phần mới, app tự rút ngẫu nhiên ${VOCAB_DECK_SIZE} từ để học.`
            : `Nạp một danh sách từ vào đây. Khi hết học phần mới, app tự rút ngẫu nhiên ${VOCAB_DECK_SIZE} từ để học, khỏi phải soạn tay.`}
        </p>
      </section>

      <section className="card vocab-add">
        <h2 className="section-title">Nạp thêm từ</h2>
        <p className="muted">Mỗi dòng một từ, dạng “từ: nghĩa” hoặc “từ, phím Tab, nghĩa”.</p>
        <button className="btn" type="button" onClick={() => fileRef.current?.click()}>
          Chọn file .txt
        </button>
        <input ref={fileRef} type="file" accept=".txt,.tsv,.csv,text/plain" onChange={onFile} hidden />
        <textarea
          className="input"
          aria-label="Danh sách từ"
          placeholder={'scarce: khan hiếm\nboost: thúc đẩy'}
          rows={6}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setNote(null);
          }}
        />
        {preview && (
          <div className="vocab-preview" role="status">
            <p>
              <strong>{preview.fresh.length} từ mới</strong>
              {preview.dup > 0 && ` · bỏ ${preview.dup} từ trùng`}
              {preview.badLines.length > 0 && ` · ${preview.badLines.length} dòng không đọc được`}
            </p>
            {preview.badLines.length > 0 && <p className="muted">Dòng lỗi: {preview.badLines.slice(0, 3).join(' | ')}{preview.badLines.length > 3 && ' …'}</p>}
          </div>
        )}
        {note && (
          <p className={note.ok ? 'result-line-ok' : 'alert'} role="status">
            {note.text}
          </p>
        )}
        <button className="btn btn-primary btn-lg" type="button" onClick={add} disabled={!preview?.fresh.length}>
          Thêm vào kho
        </button>
      </section>

      {words > 0 && (
        <details className="card fold">
          <summary>Xem và xoá kho</summary>
          <div className="advanced-body">
            <ul className="vocab-list">
              {vocab.slice(0, 50).map((w) => (
                <li key={w.term}>
                  <strong lang="en">{w.term}</strong> <span className="muted">{w.def}</span>
                </li>
              ))}
            </ul>
            {words > 50 && <p className="muted">Đang hiện 50 trên {words} từ.</p>}
            {asking ? (
              <div className="editor-confirm">
                <span>Xoá cả {words} từ trong kho? Các học phần đã rút không bị đụng tới.</span>
                <button className="btn" type="button" onClick={() => setAsking(false)}>
                  Không
                </button>
                <button
                  className="btn editor-danger"
                  type="button"
                  onClick={() => {
                    send({ type: 'vocabClear' });
                    setAsking(false);
                  }}
                >
                  Xoá kho
                </button>
              </div>
            ) : (
              <button className="btn editor-danger vocab-clear" type="button" onClick={() => setAsking(true)}>
                Xoá kho từ
              </button>
            )}
          </div>
        </details>
      )}
    </div>
  );
}
