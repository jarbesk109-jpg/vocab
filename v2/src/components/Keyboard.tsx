import { useEffect, useRef, type PointerEvent, type ReactNode, type RefObject } from 'react';
import { setKeyboard } from '../keyboard';

const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
/** Giữ phím xoá: chờ một nhịp rồi xoá liên tục. */
const REPEAT_DELAY_MS = 380;
const REPEAT_MS = 55;

type Props = {
  inputRef: RefObject<HTMLInputElement | null>;
  /** Nội dung ô sau mỗi phím. */
  onChange: (v: string) => void;
  onSubmit: () => void;
  submitLabel: string;
  /** Đã chấm: các phím chữ mờ đi, phím gửi vẫn bấm được để đi tiếp. */
  locked: boolean;
};

type KeyProps = { label: string; className?: string; disabled?: boolean; onPress: () => void; onRelease?: () => void; children: ReactNode };

function Key({ label, className, disabled, onPress, onRelease, children }: KeyProps) {
  return (
    <button
      type="button"
      tabIndex={-1}
      className={className ? `key ${className}` : 'key'}
      aria-label={label}
      disabled={disabled}
      onPointerDown={(e: PointerEvent) => {
        if (e.button !== 0) return;
        navigator.vibrate?.(8);
        onPress(); // ăn phím ngay lúc chạm, không đợi nhấc tay
      }}
      onPointerUp={onRelease}
      onPointerCancel={onRelease}
      onPointerLeave={onRelease}
      onMouseDown={(e) => e.preventDefault()} // không lấy focus khỏi ô đáp án
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => {
        if (e.detail === 0) onPress(); // trình đọc màn hình bấm bằng click, không có chạm
      }}
    >
      {children}
    </button>
  );
}

/** Bàn phím của Recall cho câu gõ chữ trên điện thoại. */
export function Keyboard({ inputRef, onChange, onSubmit, submitLabel, locked }: Props) {
  const timer = useRef(0);
  const stop = () => window.clearTimeout(timer.current);
  useEffect(() => stop, []);
  useEffect(stop, [locked]);

  /** Sửa ngay trong ô tại vị trí con trỏ, rồi báo nội dung mới (con trỏ không nhảy về cuối). */
  function edit(text: string, back = false) {
    const el = inputRef.current;
    if (!el) return;
    if (document.activeElement !== el) el.focus({ preventScroll: true });
    const end = el.selectionEnd ?? el.value.length;
    let start = el.selectionStart ?? end;
    if (back && start === end) start = Math.max(0, start - 1);
    el.setRangeText(text, start, end, 'end');
    onChange(el.value);
  }
  const erase = () => {
    stop();
    edit('', true);
    const again = () => {
      edit('', true);
      timer.current = window.setTimeout(again, REPEAT_MS);
    };
    timer.current = window.setTimeout(again, REPEAT_DELAY_MS);
  };
  const letter = (ch: string) => (
    <Key key={ch} label={ch} disabled={locked} onPress={() => edit(ch)}>
      {ch}
    </Key>
  );

  return (
    <div className="keys" role="group" aria-label="Bàn phím của Recall">
      <div className="keys-row">{[...ROWS[0]].map(letter)}</div>
      <div className="keys-row keys-row-mid">{[...ROWS[1]].map(letter)}</div>
      <div className="keys-row">
        <Key label="Dấu gạch nối" className="key-soft" disabled={locked} onPress={() => edit('-')}>
          -
        </Key>
        {[...ROWS[2]].map(letter)}
        <Key label="Xoá" className="key-soft key-wide" disabled={locked} onPress={erase} onRelease={stop}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5.500h10a1.500 1.500 0 0 1 1.500 1.500v10a1.500 1.500 0 0 1-1.500 1.500H9L3.500 12Zm3 4 5 5m0-5-5 5" />
          </svg>
        </Key>
      </div>
      <div className="keys-row">
        <button type="button" tabIndex={-1} className="key key-soft key-wide" aria-label="Dùng bàn phím của máy" onMouseDown={(e) => e.preventDefault()} onClick={() => setKeyboard('system')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm3 3.500h.01M10.300 9.500h.01M13.700 9.500h.01M17 9.500h.01M8 12.700h8M10 19.500l2 1.500 2-1.500" />
          </svg>
        </button>
        <Key label="Dấu nháy" className="key-soft" disabled={locked} onPress={() => edit("'")}>
          ’
        </Key>
        <Key label="Dấu cách" className="key-space" disabled={locked} onPress={() => edit(' ')}>
          dấu cách
        </Key>
        <button type="button" tabIndex={-1} className="key key-enter" onMouseDown={(e) => e.preventDefault()} onClick={onSubmit}>
          {submitLabel}
        </button>
      </div>
    </div>
  );
}
