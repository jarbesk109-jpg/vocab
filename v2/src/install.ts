import { useSyncExternalStore } from 'react';

/** Sự kiện của Chrome / Edge: trang cài được lên màn hình chính. Safari không có, phải làm bằng tay. */
type PromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

let event: PromptEvent | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

// Sự kiện có thể tới trước khi React dựng xong màn hình, nên phải nghe ngay từ lúc nạp file.
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  event = e as PromptEvent;
  emit();
});
window.addEventListener('appinstalled', () => {
  event = null;
  emit();
});

/** Đang mở từ biểu tượng trên màn hình chính. */
export function isInstalled(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
}

/** `null` khi trình duyệt chưa cho cài; ngược lại là hàm mở hộp thoại cài. */
export function useInstall(): (() => Promise<void>) | null {
  const e = useSyncExternalStore(
    (l) => (listeners.add(l), () => void listeners.delete(l)),
    () => event,
  );
  if (!e) return null;
  return async () => {
    await e.prompt();
    await e.userChoice.catch(() => null);
    event = null; // mỗi sự kiện chỉ dùng được một lần
    emit();
  };
}
