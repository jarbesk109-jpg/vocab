import { comebackInfo, deckProgress, groupDecks, vocabInfo } from '../../../logic/index.js';
import type { StoreState } from '../data/useStore';
import { deckHref, hrefOf, studyHref } from '../router';

const STAGE_LABELS = ['Mới', '+1', '+3', '+7', '+16'];

/** '2026-11-15' → '15/11'. */
export function shortDay(day: string): string {
  const [, m, d] = String(day).split('-');
  return `${Number(d)}/${Number(m)}`;
}

/** Nhãn trạng thái ngắn của deck trên màn Học phần. */
function statusTag(status: any): { text: string; kind: 'new' | 'rev' | 'late' | 'ok' | undefined } {
  if (status.kind === 'stock') return { text: 'CHƯA HỌC', kind: undefined };
  if (status.kind === 'graduated') return { text: 'XONG VÒNG', kind: 'ok' };
  if (status.kind === 'scheduled') return { text: `HẸN ${shortDay(status.due)}`, kind: 'rev' };
  const late = status.late ? ` · trễ ${status.late}d` : '';
  if (status.stage === 0) return { text: 'HỌC TIẾP' + late, kind: status.late ? 'late' : 'new' };
  return { text: `ÔN +${status.stage}${late}`, kind: status.late ? 'late' : 'rev' };
}

/** "Lần ôn kế: …" bằng chữ. */
function nextText(status: any): string {
  if (status.kind === 'stock') return 'Chưa bắt đầu học.';
  if (status.kind === 'graduated') return 'Đã xong cả vòng ôn, không còn lần ôn kế.';
  if (status.kind === 'scheduled') return `Lần ôn kế: ${shortDay(status.due)} (còn ${status.days} ngày).`;
  if (status.stage === 0) return 'Chưa xong Ngày 1: học hết các thẻ để bắt đầu lịch ôn.';
  return status.late ? `Lần ôn kế: đã đến hạn, trễ ${status.late} ngày.` : 'Lần ôn kế: hôm nay.';
}

function Bar({ label, pct }: { label: string; pct: number }) {
  return (
    <div className="dp-bar">
      <span className="dp-bar-label">{label}</span>
      <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={`Thuộc chiều ${label}`}>
        <div className="progress-fill" style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
      <span className="dp-bar-pct">{pct}%</span>
    </div>
  );
}

/** Khối tiến độ của một deck: hai thanh theo chiều, Viết, Kiểm tra, dải 5 mốc, lần ôn kế. `dates`: ghi ngày qua từng mốc. */
export function DeckProgress({ deck, today, kpi, dates = false }: { deck: any; today: string; kpi: number; dates?: boolean }) {
  const p = deckProgress(deck, today, kpi);
  const passedCount = p.stagesPassed.filter((s) => s.passed).length;
  return (
    <div className="dp">
      <div className="dp-bars">
        <Bar label="Việt → Anh" pct={p.prodPct} />
        <Bar label="Anh → Việt" pct={p.recogPct} />
      </div>
      <dl className="dp-facts">
        <div>
          <dt>Viết</dt>
          <dd>{p.lastWrite ? `${p.lastWrite.pct}% (${shortDay(p.lastWrite.date)})` : 'chưa làm'}</dd>
        </div>
        <div>
          <dt>Kiểm tra</dt>
          <dd>
            {p.lastTest && p.bestTest
              ? `gần nhất ${p.lastTest.pct}% (${shortDay(p.lastTest.date)}) · cao nhất ${p.bestTest.pct}%`
              : 'chưa làm'}
          </dd>
        </div>
      </dl>
      <ol className="dp-stages" aria-label={`Đã qua ${passedCount}/5 mốc`}>
        {p.stagesPassed.map((s, i) => (
          <li key={i} data-passed={s.passed ? '' : undefined} data-current={!s.passed && i === p.stageIdx ? '' : undefined}>
            <span className="dp-stage-name">
              {s.passed && <span aria-hidden="true">✓ </span>}
              {STAGE_LABELS[i]}
            </span>
            {dates && <span className="dp-stage-date">{s.passed ? (s.date ? shortDay(s.date) : 'đã qua') : '—'}</span>}
          </li>
        ))}
      </ol>
      <p className="muted dp-next">{nextText(p.status)}</p>
    </div>
  );
}

/** Các lối vào phía trên danh sách: tạo học phần, kho từ, dịch đoạn văn. */
function DecksTools({ state }: { state: StoreState }) {
  const { words, low } = vocabInfo(state);
  return (
    <div className="decks-top">
      <a className="btn btn-primary" href={hrefOf('deckNew')}>
        Tạo học phần
      </a>
      <a className="btn" href={hrefOf('vocab')}>
        Kho từ{words > 0 && <span className="tag" data-kind={low ? 'late' : undefined}>{words}</span>}
      </a>
      <a className="btn" href={hrefOf('translate')}>
        Dịch đoạn văn
      </a>
    </div>
  );
}

/** Deck "Thẻ yếu" do app tự tạo: nói rõ nó là gì. */
export function WeakNote({ deck }: { deck: any }) {
  if (deck.kind !== 'weak') return null;
  return (
    <p className="muted">
      {(deck.cards || []).length
        ? 'App tự gom những từ còn sai ở lần ôn +16. Qua hết vòng này thì từ nào đúng sẽ trở về học phần gốc.'
        : 'Đang không có thẻ yếu nào. App tự thêm vào đây khi có từ còn sai ở lần ôn +16.'}
    </p>
  );
}

/** Một deck trong danh sách, gọn trong hai dòng: tên và trạng thái; % thuộc hai chiều và 5 mốc. Chi tiết nằm ở màn riêng. */
function DeckItem({ deck, today, kpi, calm }: { deck: any; today: string; kpi: number; calm: boolean }) {
  const p = deckProgress(deck, today, kpi);
  const tag = statusTag(calm ? { ...p.status, late: 0 } : p.status);
  const passed = p.stagesPassed.filter((s) => s.passed).length;
  return (
    <li className="deck-item">
      <a className="deck-item-main" href={deckHref(deck.id)}>
        <span className="deck-item-head">
          <span className="deck-name">{deck.name}</span>
          <span className="tag" data-kind={tag.kind}>
            {tag.text}
          </span>
          <span className="deck-item-count">{(deck.cards || []).length} thẻ</span>
        </span>
        <span className="deck-item-facts">
          <span>
            Việt → Anh <b>{p.prodPct}%</b>
          </span>
          <span>
            Anh → Việt <b>{p.recogPct}%</b>
          </span>
          <span className="pips" role="img" aria-label={`Đã qua ${passed}/5 mốc`}>
            {p.stagesPassed.map((s, i) => (
              <i key={i} data-passed={s.passed ? '' : undefined} data-current={!s.passed && i === p.stageIdx ? '' : undefined} />
            ))}
          </span>
        </span>
      </a>
      <a className="deck-item-go" href={studyHref(deck.id)} aria-label={`Học ${deck.name}`}>
        Học
      </a>
    </li>
  );
}

/** Màn Học phần: danh sách gọn chia nhóm theo việc cần làm. Bấm vào deck để xem đủ tiến độ, bấm Học để vào học. */
export function Decks({ state, today }: { state: StoreState; today: string }) {
  const kpi: number = state.meta.settings?.kpi ?? 90;
  const calm = comebackInfo(state.meta.activity, today).active; // ngày quay lại: không bày số ngày trễ ra
  if (!state.decks.length) {
    return (
      <div className="card empty">
        <strong>Chưa có học phần nào</strong>
        <span>
          <a href={hrefOf('deckNew')}>Tạo học phần đầu tiên</a>, hoặc <a href={hrefOf('vocab')}>nạp kho từ vựng</a> để app tự chia deck.
        </span>
      </div>
    );
  }
  const g = groupDecks(state.decks, today);
  const list = (decks: any[]) => (
    <ul className="deck-list">
      {decks.map((d) => (
        <DeckItem key={d.id} deck={d} today={today} kpi={kpi} calm={calm} />
      ))}
    </ul>
  );
  const groups: [string, any[]][] = [
    ['Cần ôn', g.waiting],
    ['Đã hẹn ngày', g.scheduled],
    ['Chưa học', g.stock],
  ];
  const onlyDone = groups.every(([, decks]) => !decks.length);
  return (
    <div className="decks">
      <DecksTools state={state} />
      {groups.map(
        ([title, decks]) =>
          decks.length > 0 && (
            <section key={title} className="card deck-group">
              <h2 className="section-title">
                {title} <span className="deck-group-count">{decks.length}</span>
              </h2>
              {list(decks)}
            </section>
          ),
      )}
      {g.graduated.length > 0 && (
        <details className="card fold deck-group" open={onlyDone}>
          <summary>Đã xong vòng ({g.graduated.length})</summary>
          {list(g.graduated)}
        </details>
      )}
    </div>
  );
}
