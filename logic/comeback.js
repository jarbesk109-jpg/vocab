// Chế độ quay lại và gợi ý "Học lại" (Phase 3, mục 6 điểm 3 và 4; Khang 15/11).
import { addDays, dayDiff, isDateStr } from './dates.js';
import { deckMastery } from './mastery.js';
import { planToday } from './schedule.js';

/** Nghỉ đủ ngần này ngày TRỌN thì ngày mở lại là "ngày quay lại". */
export const COMEBACK_DAYS = 3;
/** Trễ QUÁ ngần này lần khoảng ôn của mốc hiện tại thì gợi ý "Học lại" trước khi Kiểm tra. */
export const RELEARN_RATIO = 3;

/** Ngày có học thật: bản ghi kiểu cũ `true`, hoặc có ít nhất một câu / một lượt. */
function studied(rec) {
  if (!rec) return false;
  return rec === true || (rec.n || 0) > 0 || (rec.d || []).length > 0;
}

/**
 * Hôm nay có phải ngày quay lại không. Chỉ xét các ngày TRƯỚC hôm nay, nên học xong rồi thì cả ngày hôm đó
 * vẫn là ngày quay lại; từ hôm sau tự hết.
 * @param {Record<string, any> | undefined} activity
 * @param {string} today
 * @returns {{ active: boolean, daysOff: number }} `daysOff`: số ngày trọn không học (0 khi chưa từng học)
 */
export function comebackInfo(activity, today) {
  let last = null;
  for (const day of Object.keys(activity || {})) {
    if (isDateStr(day) && day < today && studied(activity[day]) && (last === null || day > last)) last = day;
  }
  if (last === null) return { active: false, daysOff: 0 };
  const daysOff = dayDiff(addDays(today, -1), last);
  return { active: daysOff >= COMEBACK_DAYS, daysOff };
}

/**
 * Danh sách Hôm nay mà giao diện dùng. Ngày thường: đúng `planToday`. Ngày quay lại: chỉ đưa MỘT deck,
 * là deck đang chờ dễ đạt nhất (% thuộc cao nhất; hoà thì ít thẻ hơn, rồi theo thứ tự ưu tiên thường);
 * không có deck chờ thì đưa 1 deck mới. Các deck còn lại nằm ở `more` / `stock`, vẫn học thêm được.
 * @param {any[]} sets
 * @param {Record<string, any> | undefined} activity
 * @param {string} today
 */
export function planForDay(sets, activity, today) {
  const plan = planToday(sets, today);
  const info = comebackInfo(activity, today);
  if (!info.active) return { ...plan, comeback: null };

  const waiting = [...plan.reviews, ...plan.more];
  const stock = plan.fresh ? [plan.fresh, ...plan.stock] : plan.stock;
  const comeback = { daysOff: info.daysOff };
  const gate = { ...plan.gate, open: false, reason: 'comeback' };
  if (plan.done.length) return { ...plan, reviews: [], fresh: null, more: waiting, stock, gate, comeback };

  const pct = new Map(waiting.map((x) => [x, deckMastery(x.set).pct]));
  const size = (x) => (x.set.cards || []).length;
  const [easiest] = [...waiting].sort((x, y) => pct.get(y) - pct.get(x) || size(x) - size(y));
  if (easiest) {
    return { ...plan, reviews: [easiest], fresh: null, more: waiting.filter((x) => x !== easiest), stock, gate, comeback };
  }
  return { ...plan, reviews: [], fresh: stock[0] ?? null, more: [], stock: stock.slice(1), gate, comeback };
}

/**
 * Deck ôn đã trễ quá lâu nên khả năng cao đã quên: nên "Học lại" trước khi Kiểm tra. Chỉ là GỢI Ý, không đổi mốc hay lịch.
 * @param {any} status kết quả `deckStatus`
 * @returns {boolean}
 */
export function needsRelearn(status) {
  return !!status && status.kind === 'waiting' && status.stage > 0 && status.late > RELEARN_RATIO * status.gap;
}
