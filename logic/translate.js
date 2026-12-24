// Dịch đoạn văn (Phase 3, mục 6 điểm 5): app chỉ ghép sẵn câu lệnh, người học dán qua Claude. Không gọi API.
// Hai câu lệnh chuyển từ v1; mới: chọn nhiều deck, gợi ý sẵn, ưu tiên từ còn yếu, chủ đề tự chọn.
import { norm } from './answers.js';
import { cardKnown } from './mastery.js';
import { hasStudied, startedDay } from './schedule.js';

/** Số từ tối đa đưa vào một đoạn văn ngắn. */
export const POOL_MAX = 15;

/** Ngày học gần nhất của deck: lần xong mốc hoặc lần trả lời gần nhất của một thẻ. */
function lastStudied(deck) {
  let last = deck.lastCompleted || startedDay(deck) || '';
  for (const c of deck.cards || []) for (const k of ['prod', 'recog']) if ((c.st?.[k]?.last || '') > last) last = c.st[k].last;
  return last;
}

/** Id các deck gợi ý sẵn: học gần đây nhất đứng trước, tối đa `max`. */
export function suggestDecks(decks, max = 2) {
  return (decks || [])
    .filter((d) => (d.cards || []).length && hasStudied(d))
    .map((d) => ({ id: d.id, last: lastStudied(d) }))
    .sort((a, b) => (a.last < b.last ? 1 : a.last > b.last ? -1 : 0))
    .slice(0, max)
    .map((x) => x.id);
}

/** Từ đưa vào đoạn văn: chưa thuộc trước, rồi có sao, rồi còn lại; bỏ trùng; tối đa `POOL_MAX`. */
export function poolWords(decks, ids) {
  const want = new Set(ids || []);
  const cards = (decks || []).filter((d) => want.has(d.id)).flatMap((d) => d.cards || []);
  const rank = (c) => (!cardKnown(c) ? 0 : c.starred ? 1 : 2);
  const seen = new Set();
  const out = [];
  for (const c of [...cards].sort((a, b) => rank(a) - rank(b))) {
    const k = norm(c.term);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(c.term);
    if (out.length === POOL_MAX) break;
  }
  return out;
}

/** Câu lệnh nhờ Claude viết đoạn văn tiếng Anh. */
export function paragraphPrompt(words, topic = '') {
  const about = topic.trim() ? `chủ đề: ${topic.trim()}` : 'chủ đề IELTS thường gặp';
  return (
    `Hãy viết cho tôi MỘT đoạn văn tiếng Anh ngắn (4–6 câu, trình độ khoảng B1, ${about}) dùng tự nhiên càng nhiều càng tốt các từ sau, ` +
    `KHÔNG cần dùng hết nếu bị gượng, và đừng làm đoạn dài quá: ${words.join(', ')}.\n` +
    'Sau đó đừng dịch, để tôi tự dịch sang tiếng Việt. Chỉ in đoạn văn tiếng Anh thôi.'
  );
}

/** Câu lệnh nhờ Claude chấm bản dịch. */
export function gradePrompt(paragraph, translation, words) {
  return (
    `Tôi đang luyện đọc-hiểu tiếng Anh. Đây là đoạn văn:\n"""\n${paragraph.trim()}\n"""\n` +
    `Đây là bản dịch tiếng Việt của tôi:\n"""\n${translation.trim()}\n"""\n` +
    'Hãy chấm theo tiêu chí HIỂU ĐÚNG & ĐỦ Ý (đáp án linh hoạt, không bắt dịch từng chữ):\n' +
    '1) Cho điểm /10 về độ chính xác nghĩa.\n' +
    '2) Chỉ ra chỗ nào tôi hiểu sai hoặc bỏ sót, kèm nghĩa đúng.\n' +
    (words.length ? `3) Trong các từ này: ${words.join(', ')}, từ nào tôi dịch SAI? Liệt kê để tôi thêm vào deck.\n` : '') +
    'Ngắn gọn, thẳng thắn.'
  );
}
