import { useSyncExternalStore } from 'react';

/**
 * Bàn phím ở câu gõ chữ trên điện thoại. Trang web không đổi được ngôn ngữ bàn phím của máy, nên Recall có bàn phím
 * riêng: chữ cái trơn, không Telex, không gợi ý từ. Chấm tiếng Việt bỏ qua dấu nên dùng được cho cả hai chiều.
 */
export type KeyboardChoice = 'app' | 'system';

const KEY = 'recall.keyboard';
/** Chỉ điện thoại: màn cảm ứng, không có chuột, bề rộng dưới 720px. */
const phone = window.matchMedia('(hover: none) and (pointer: coarse) and (max-width: 44.99em)');
const listeners = new Set<() => void>();

function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  phone.addEventListener('change', fn);
  return () => {
    listeners.delete(fn);
    phone.removeEventListener('change', fn);
  };
}

let choice: KeyboardChoice = (() => {
  try {
    return localStorage.getItem(KEY) === 'system' ? 'system' : 'app';
  } catch {
    return 'app';
  }
})();

/** Nhớ theo từng máy, không đồng bộ. */
export function setKeyboard(next: KeyboardChoice): void {
  choice = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* không lưu được thì vẫn đổi cho lần này */
  }
  listeners.forEach((l) => l());
}

export function useIsPhone(): boolean {
  return useSyncExternalStore(subscribe, () => phone.matches);
}

/** Bàn phím đang dùng. Không phải điện thoại thì luôn là bàn phím của máy. */
export function useKeyboard(): KeyboardChoice {
  return useSyncExternalStore(subscribe, () => (phone.matches ? choice : 'system'));
}

const BUZZ_KEY = 'recall.keyboard.buzz';
/** Rung khi bấm phím: mặc định TẮT, vì kiểu rung của trang web thô hơn kiểu rung của bàn phím máy. */
let buzz: boolean = (() => {
  try {
    return localStorage.getItem(BUZZ_KEY) === '1';
  } catch {
    return false;
  }
})();
export const canBuzz = () => buzz;

export function setBuzz(next: boolean): void {
  buzz = next;
  try {
    localStorage.setItem(BUZZ_KEY, next ? '1' : '0');
  } catch {
    /* không lưu được thì vẫn đổi cho lần này */
  }
  listeners.forEach((l) => l());
}

export function useBuzz(): boolean {
  return useSyncExternalStore(subscribe, canBuzz);
}
