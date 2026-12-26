# Recall — PLAN

Kế hoạch vá v1 và dựng v2 cho app học từ vựng của Khang (tên cũ "Kingston's Vocab", tên mới **Recall**).
Khang duyệt ngày 13/11/2026. Tiến độ sống ở file này và ở Git, không ở trong khung chat.

Mục tiêu số 1: Khang mở app MỖI NGÀY. Thước đo: giữ được streak 100 ngày đầu tiên.

---

## 0. Cách làm việc (đọc trước mỗi phiên)

**Trước một task**
1. Đọc lại `PLAN.md` (mục 0, mục 3 phần liên quan, và task sắp làm).
2. Làm đúng MỘT task: task đầu tiên chưa tick, theo thứ tự.

**Trong task**
- Task có nhãn **[TDD]**: viết test theo đặc tả ở mục 3 trước, chạy thấy ĐỎ, rồi mới viết code tới khi XANH.
- Task có nhãn **[UI]**: không TDD. Làm xong thì tự đi qua "Tiêu chí tay" của task.
- Logic thuần chỉ nằm trong `logic/`. File trong `logic/` không được đụng `document`, `window`, `localStorage`, `fetch`, `Date.now()` (ngày giờ luôn truyền vào qua tham số).
- Không tự đổi luật. Nếu đặc tả mâu thuẫn, hoặc test viết đúng đặc tả mà không thể xanh: DỪNG, ghi vào mục 9 "Câu hỏi mở", hỏi Khang.
- "Ko sửa gì khi ko có sự cho phép": chỉ làm đúng phạm vi task.

**Sau task**
1. Chạy toàn bộ test: `npm test` (phải xanh hết).
2. Tick ô của task trong `PLAN.md`.
3. Commit: một task = một commit, thông điệp dạng `P1.2: logic hàng chờ Hôm nay`.

**Luật an toàn Git (không có ngoại lệ)**
- KHÔNG BAO GIỜ force push (`--force`, `--force-with-lease`), không `reset --hard` lên nhánh đã push, không sửa lịch sử đã push.
- Push bị từ chối thì DỪNG và báo Khang, không tự xử lý.
- Phase 1: làm hết một mạch trên nhánh `phase-1`, KHÔNG push giữa chừng. Xong task 1.7 thì DỪNG. Khang xuất backup v1, thử theo checklist, đồng ý rồi mới làm task 1.8 (push MỘT lần).
- Phase 2: làm trên nhánh `phase-2`; không push cho tới khi xong task 2.2 (Đợt A của mục 5 làm trước 2.2 nên cả Đợt A không push). Task 2.2 và 2.17 (đổi cách trang thật được phục vụ) phải có Khang xác nhận trước khi push.
- Không bao giờ commit: file JSON dữ liệu thật, `HANDOVER.md`, `RULES.md`, `PROMPT_FABLE.md`, `.env*`, `node_modules/`.

**Hai thư mục**
| Thư mục | Vai trò |
|---|---|
| `C:\Kingston\Vibe-coding\Vocab-app` | Bản bàn giao, CHỈ ĐỌC: `HANDOVER.md`, `RULES.md`, `index.html` (v1 + bản vá 11/11), file JSON thật. |
| `C:\Kingston\Vibe-coding\vocab` | Thư mục làm việc: clone của `github.com/jarbesk109-jpg/vocab` (tạo ở task 1.1). Từ task 1.1 trở đi, `PLAN.md` trong thư mục NÀY là bản duy nhất được tick. |

**Lệnh**
- Chạy toàn bộ test: `npm test`
- Chạy v1 ở máy: `python -m http.server 5173 --bind 127.0.0.1` rồi mở `http://127.0.0.1:5173` (không mở file trực tiếp được vì dùng ES modules).
- Chạy v2 ở máy (từ Phase 2): `npm run dev`

**Ngôn ngữ**: trả lời Khang bằng tiếng Việt; thuật ngữ kỹ thuật, tên file, lệnh giữ tiếng Anh. Chữ trên giao diện app: tiếng Việt.

---

## 1. Quyết định đã chốt

| Chủ đề | Quyết định |
|---|---|
| Cách làm | Logic: sửa dần, chuyển từ v1 sang `logic/` có test. Giao diện + đồng bộ: làm lại (v2). |
| Người dùng | Chỉ Khang. |
| Thiết bị | Laptop và điện thoại. ONLINE là chính: tiến độ chỉ ghi khi có mạng. Phiên bắt đầu lúc có mạng mà rớt mạng giữa chừng: giữ kết quả, có mạng thì tự gửi. Luyện offline không ghi tiến độ (Phase 3). |
| Server | GIỮ Supabase (project sẵn có). Supabase Auth email + mật khẩu, bảng mới, RLS `user_id = auth.uid()`. Bỏ đồng bộ bằng mã; khoá bảng `vocab_sync` cũ lúc chuyển hẳn. Giữ `keepalive.yml`. |
| Công nghệ v2 | Vite + React + TypeScript, CSS tay theo design token (chuẩn so: app Track List ở `C:\Kingston\Vibe-coding\Fable-5.2-test\index.html`). Không thư viện giao diện. |
| Test | Vitest. `npm test`. Cần Node 22.12+ (Vitest 5; sửa 15/11, trước ghi Node 20+). |
| Hosting | GitHub Pages, repo `jarbesk109-jpg/vocab`. Chi phí: 0 đ/năm. Tên miền `.id.vn`: Phase 3. |
| AI API | Không gọi trong v2. |
| Tên | **Recall**: trung tính kiểu công cụ, xanh chàm, gọn. |
| Lên mốc | Phương án (c): deck mới xong qua Học; mọi lượt ôn cần Kiểm tra đạt KPI. |
| KPI | Là cài đặt; giữ 90 của Khang; app trống mặc định 90. |
| Hàng chờ | Tối đa 3 ôn + 1 mới MỌI LÚC, có thứ tự ưu tiên, trần 3 ngày, van an toàn (mục 3.2). |
| Streak | 7 luật của Khang + 5 cách hiểu đã duyệt (mục 3.4). Không tự dùng băng. |
| Kiểm tra | Bài tính lên mốc = đủ thẻ × 2 chiều; hai chiều của một từ cách nhau ít nhất 8 câu. |
| Số từ mỗi deck | Không giới hạn, không cảnh báo. |
| Backup | Một nút "Tải bản sao" khuất trong Cài đặt, không nhắc nhở. App tự lưu bản sao hằng tuần trên server. |
| Dữ liệu thật | Không đưa lên repo public: file JSON nằm trong `.gitignore`; gỡ `SNAPSHOT` khỏi code v1 trước khi commit. |
| Tên deck | (Khang 15/11) Deck xong Ngày 1 thì TỰ ĐỔI TÊN thành ngày học xong dạng `DDMM` (vd `1411`); ôn không đổi tên; mọi deck đều đổi; trùng thì thêm `b`, `c`… (mục 3.10). Chỉ áp dụng trong v2; KHÔNG vá v1. Deck xong Ngày 1 trên v1 từ 15/11 được đổi tên bù lúc chuyển dữ liệu sang v2 (2.6). |
| ĐỀ XUẤT logic | Chưa áp dụng cái nào trong v2 (xem Phase 3). |

Mâu thuẫn `RULES.md` §11 đã chốt: #1 giữ mốc sau khi gãy nhịp; #2 theo mục 3.2; #3 chỉ chấp nhận học 2 deck/ngày, không lên lịch cho nó; #4 học sớm thì hôm đó là Ngày 1; #5 phương án (c); #6 KPI là cài đặt; #7 tắt tiếng toàn cục, không theo dõi; #8 giữ trường `note`, không đổi định dạng nhập; #9 không có trường từ loại; #10 tên deck tự do cho tới khi xong Ngày 1, lúc đó app tự đổi tên thành ngày xong Ngày 1 (mục 3.10, Khang 15/11; thay cho "app hiện Ngày 1 thật"); #11 đăng nhập bằng tài khoản; #12 bỏ; #13 theo mục 3.4; #14 có khung thời gian + mục "Không làm".

---

## 2. Cấu trúc thư mục (trong clone)

```
index.html            v1: HTML + CSS (script đã tách ra)
app.js                v1: toàn bộ script cũ (classic script, không phải module)
logic/                logic thuần, ES modules, JavaScript + JSDoc. v1 và v2 dùng chung.
  index.js            re-export tất cả
  dates.js  migrate.js  schedule.js  streak.js  pace.js          (Phase 1)
  answers.js  mastery.js  session.js  store.js  decks.js         (Phase 2)
tests/
  *.test.js
  fixtures/kingston-vocab-backup-2026-11-11.json   (KHÔNG commit, nằm trong .gitignore)
  fixtures/small.js                                 (dữ liệu giả nhỏ, có commit)
v2/                   Vite + React + TypeScript (Phase 2)
supabase/schema.sql   bảng, RLS, hàm save_state (Phase 2)
V1_TAG                tên tag Git của bản v1 đang được phục vụ (Phase 2)
.github/workflows/    keepalive.yml (có sẵn), deploy.yml (Phase 2)
package.json  .gitignore  .nojekyll  PLAN.md
```

---

## 3. Đặc tả luật

Khi mục này và code v1 lệch nhau ở chỗ KHÔNG được nhắc tới ở đây, code v1 là đúng: chuyển nguyên văn. Chỗ nào mục này nói khác v1 thì mục này thắng (đó là luật mới Khang đã duyệt).

### 3.1 Ngày học (`logic/dates.js`)

- Mọi "hôm nay" trong app (lịch ôn, hoạt động, streak) là **ngày học**: múi giờ Asia/Bangkok (UTC+7, không đổi giờ), ngày mới bắt đầu lúc **4h sáng**.
- `studyDay(ms)` → `'YYYY-MM-DD'`: `new Date(ms + 3 * 3600000).toISOString().slice(0, 10)` (cộng 7 giờ múi giờ, trừ 4 giờ mốc ngày).
- `addDays(day, n)`, `dayDiff(a, b)` (= a − b, tính bằng ngày), `isDateStr(s)`: tính trên chuỗi ngày bằng UTC, không dùng giờ máy.
- Ngày luôn lưu dạng chuỗi `YYYY-MM-DD`. Không lưu, không so sánh bằng timestamp.

Test bắt buộc: `studyDay(Date.parse('2026-11-12T20:59:59Z'))` = `'2026-11-12'` (03:59 sáng 13/11 giờ VN); `studyDay(Date.parse('2026-11-12T21:00:00Z'))` = `'2026-11-13'`; `addDays('2026-12-31', 1)` = `'2027-01-01'`; `dayDiff('2026-11-13', '2026-11-11')` = 2.

### 3.2 Trạng thái deck và danh sách Hôm nay (`logic/schedule.js`)

Hằng số: `OFFSETS = [0, 1, 3, 7, 16]`, `REV_PER_DAY = 3`, `NEW_PER_DAY = 1`, `NEW_MAX_GAP_DAYS = 3`, `LATE_VALVE = 4`, `RECOVERY_LATE = 2`.

**Không còn dời ngày ôn.** Bỏ hẳn `spreadDecks`, `applyReschedule`, `dayLoads`, trạng thái "broken". Mỗi deck giữ ngày đến hạn thật; Hôm nay chỉ CHỌN ra tối đa 4 deck.

`hasStudied(set)`: chuyển nguyên văn `daHoc` của v1 (có `lastCompleted`, hoặc có `history`, hoặc có thẻ nào `r > 0` hay `w > 0`).

`deckStatus(set, today)` trả về một trong:
| kind | Điều kiện | Trường kèm |
|---|---|---|
| `graduated` | `stageIdx >= 5` | |
| `stock` | `stageIdx === 0` và chưa `hasStudied` (deck mới trong kho; KHÔNG phụ thuộc `anchor`) | |
| `waiting` | `stageIdx === 0` và đã `hasStudied` (deck mới học dở) | `stage: 0`, `late = max(0, dayDiff(today, anchor))`, `gap: 1` |
| `scheduled` | `due > today`, với `due = addDays(anchor, OFFSETS[stageIdx])` | `due`, `days` |
| `waiting` | còn lại (`due <= today`) | `due`, `stage = OFFSETS[stageIdx]`, `late = dayDiff(today, due)`, `gap`, `ratio`, `recovery` |

- `gap` = khoảng cách ôn của mốc hiện tại: `stageIdx <= 1` thì 1; ngược lại `OFFSETS[stageIdx] − OFFSETS[stageIdx − 1]` (2, 4, 9).
- `ratio = late / gap` (trễ so với khoảng cách ôn của chính deck).
- `recovery = set.recovering === true || late > RECOVERY_LATE`.

**Thứ tự ưu tiên của các deck `waiting`** (sắp tăng dần theo bộ khoá):
1. `tier`: `stageIdx <= 1` là 0 (mốc +1 và deck mới học dở luôn đứng đầu: "không bao giờ bỏ mẻ hôm qua"), còn lại là 1.
2. `ratio` giảm dần (trễ nhiều so với khoảng cách ôn thì lên trước).
3. `stageIdx` tăng dần (mốc thấp trước).
4. `anchor` tăng dần, rồi `name` tăng dần.

`startedDay(set)` = `set.startedAt` nếu có; không thì ngày sớm nhất trong `history`; không thì `lastCompleted`; không thì `null`. (`startedAt` là trường MỚI, ghi khi deck xong Ngày 1, xem 3.3.)

`planToday(sets, today)`:
```
done      = các deck có lastCompleted === today
newDone   = số deck trong done có startedAt === today
revDone   = done.length − newDone
waiting   = các deck kind 'waiting' và KHÔNG nằm trong done, đã sắp theo ưu tiên
stockAll  = các deck kind 'stock', sắp theo (anchor, createdAt, name)
lateCount = số deck trong waiting có late >= 1
lastNew   = ngày lớn nhất của startedDay(set) trên các deck đã hasStudied (null nếu không có)
daysSinceNew = lastNew ? dayDiff(today, lastNew) : null

onTrack = lateCount === 0 && waiting.length <= max(0, REV_PER_DAY − revDone)
ceiling = daysSinceNew === null || daysSinceNew > NEW_MAX_GAP_DAYS
valve   = lateCount > LATE_VALVE

Cổng deck mới (xét theo đúng thứ tự này):
  newDone >= NEW_PER_DAY      → đóng, reason 'doneNew'
  stockAll rỗng               → đóng, reason 'emptyStock'
  onTrack                     → MỞ,   reason 'onTrack'
  valve                       → đóng, reason 'valve'
  ceiling                     → MỞ,   reason 'ceiling'
  còn lại                     → đóng, reason lateCount > 0 ? 'late' : 'full'

fresh    = cổng mở ? stockAll[0] : null
revCap   = (fresh || newDone > 0) ? REV_PER_DAY : REV_PER_DAY + NEW_PER_DAY     // 3, hoặc 4 khi hôm nay không có deck mới
revSlots = max(0, revCap − revDone)
reviews  = waiting.slice(0, revSlots)
more     = waiting.slice(revSlots)
stock    = stockAll bỏ fresh
upcoming = các deck kind 'scheduled', sắp theo due
```
Trả về `{ today, done, reviews, fresh, more, stock, upcoming, gate: { open, reason, lateCount, daysSinceNew } }`. Mỗi phần tử deck kèm `status` của nó; phần tử trong `done` kèm `wasNew`.

Ý nghĩa bằng lời:
- Hôm nay hiện tối đa 4 deck: 3 ôn + 1 mới. Khi không có deck mới thì ô thứ 4 là deck ôn kế tiếp.
- Deck mới chỉ được mời khi Khang đang theo kịp (không deck ôn nào trễ, số deck ôn chờ vừa 3 ô).
- **Trần 3 ngày:** quá 3 ngày chưa bắt đầu deck mới nào thì vẫn mời 1 deck mới dù còn bài ôn tồn.
- **Van an toàn:** đang có hơn 4 deck ôn trễ thì tạm bỏ trần 3 ngày.
- `more` và `stock` vẫn học được ("học thêm"), ghi nhận đầy đủ: lên mốc, streak, % thuộc.
- Deck chưa làm không đi đâu cả: nó ở lại hàng chờ, `ratio` tăng dần nên tự leo lên đầu.

`availableUnits(sets, today, creditedIds)` (dùng cho streak, mục 3.4) =
số deck kind `waiting` có `lastCompleted !== today` và id không nằm trong `creditedIds`
+ (nếu có deck nào `startedAt === today` thì 0, ngược lại `min(1, số deck 'stock' không nằm trong creditedIds)`).

**Kết quả mong đợi với file JSON thật** (chưa học gì sau 10/10):
| Ngày | reviews (đúng thứ tự) | fresh | more | gate.reason |
|---|---|---|---|---|
| 2026-11-11 | `2108` (+3), `1708` (+7), `2008` (+7) | `2208` | — | `onTrack` |
| 2026-11-12 | `2108`, `1708`, `2008` | `2208` | `1608` | `ceiling` (lateCount 3) |
| 2026-11-13 | `2108`, `1708`, `2008` | `2208` | `1608` | `ceiling` (lateCount 4) |
Ngày 11/11: `upcoming` = `1608` (đến hạn 12/11), `stock` = `3108`, `0209`, `1109`. Dòng 11/11 chính là khẳng định bắt buộc trong `HANDOVER.md`.

Test bằng dữ liệu giả (`tests/fixtures/small.js`) phải phủ: mốc +1 đúng hạn đứng trước deck +7 trễ 5 ngày; sắp theo `ratio`; hoà thì mốc thấp trước; 5 deck trễ → `valve`, không deck mới, `reviews` có 4; 2 deck trễ và `daysSinceNew = 4` → `ceiling` mở; `daysSinceNew = 3` → đóng `late`; đã xong 1 deck mới hôm nay → `doneNew`; đã xong 2 deck ôn hôm nay → còn 1 ô ôn; deck `stageIdx 0` đã có câu trả lời là `waiting` chứ không phải `stock`; deck `stageIdx 5` là `graduated`; kho rỗng → `emptyStock` và `revCap = 4`.

### 3.3 Lên mốc, phương án (c) (`logic/schedule.js`)

`learnedToday(set, today)`: deck có ít nhất 1 thẻ, và MỌI thẻ có ít nhất một chiều `k` thoả `st[k].last === today && st[k].streak >= 1`. (Học theo mẻ nhỏ cộng dồn được.)

`applySessionResult(set, { mode, pct, full }, today, kpi)` → `{ set, advanced, dropped, credit, stageFrom, stageTo }`. Hàm thuần: trả về bản sao đã sửa, không sửa đầu vào. `mode` ∈ `'flash' | 'learn' | 'write' | 'test'`. `full = true` nghĩa là bài Kiểm tra đủ thẻ × 2 chiều.

Các bước, theo thứ tự:
1. `status = deckStatus(set, today)` tính TRƯỚC mọi thay đổi.
2. Nếu `mode === 'test' && full`: thêm vào `history` phần tử `{ date: today, pct: Math.round(pct), mode: 'test', stage: set.stageIdx }` (luôn thêm, kể cả các bước dưới không đổi gì).
3. Nếu `set.lastCompleted === today`: dừng, không đổi mốc, `credit = false` (mỗi deck tối đa 1 mốc và 1 lượt mỗi ngày).
4. **Deck mới** (`status.kind === 'stock'`, hoặc `'waiting'` với `stageIdx === 0`):
   - `complete` = (`mode === 'test' && full && pct >= kpi`) hoặc (`mode` là `'learn'` hay `'write'` và `learnedToday(set, today)`).
   - `credit` = `complete` hoặc (`mode === 'test' && full`).
   - Nếu `complete`: `anchor = today`, `stageIdx = 1`, `lastCompleted = today`, `startedAt = today`, `rescheduled = false`, `recovering = false`, `advanced = true`.
5. **Deck ôn** (`status.kind === 'waiting'`, `stageIdx >= 1`): chỉ xét khi `mode === 'test' && full`:
   - `credit = true` (làm xong bài là tính lượt, không cần đạt KPI).
   - `pct >= kpi`: `anchor = addDays(anchor, status.late)`, `stageIdx++`, `lastCompleted = today`, `rescheduled = false`, `recovering = false`, `advanced = true`.
   - `pct < kpi` và `status.recovery`: `stageIdx = max(1, stageIdx − 1)`, `anchor = addDays(today, 1 − OFFSETS[stageIdx])` (đến hạn ngày mai), `lastCompleted = today`, `recovering = false`, `dropped = true` nếu mốc có đổi.
   - `pct < kpi` và không phải phục hồi: không đổi gì (deck đứng yên trong hàng chờ).
6. Deck `scheduled` hoặc `graduated`: không đổi mốc, `credit = false` (học thêm deck chưa đến hạn vô hại; điểm từng thẻ vẫn ghi ở chỗ khác).
7. `mode === 'flash'` không bao giờ đổi mốc, không bao giờ `credit`.

Test bắt buộc (`tests/stage.test.js`): deck kho + Học xong đủ thẻ → mốc 1, `anchor = startedAt = today`; Học mới được nửa deck → không đổi, không credit; deck kho + Kiểm tra trượt → không đổi mốc nhưng credit; deck ôn + Học → không đổi, không credit; deck ôn đúng hạn + Kiểm tra đạt → mốc +1, `anchor` giữ; ôn trễ 2 ngày + đạt → `anchor` dời 2 ngày; ôn trễ 5 ngày + trượt → lùi 1 mốc, đến hạn ngày mai, không lùi dưới mốc 1; ôn thường + trượt → đứng yên, credit; đã `lastCompleted === today` → không đổi dù đạt; mốc 4 đạt → `stageIdx 5`; deck `scheduled` + đạt → chỉ thêm `history`; `flash` → không gì cả; đầu vào không bị sửa.

### 3.4 Streak (`logic/streak.js`)

**Luật của Khang**
1. Một ngày được tính khi xong ít nhất 1 lượt học/ôn đến hạn. Hôm nào không có deck đến hạn: tối thiểu 20 câu.
2. Ngày mới bắt đầu lúc 4h sáng (mục 3.1).
3. Băng giữ lửa: nhận 1 băng khi streak chạm 21, 42, 63…; giữ tối đa 1.
4. Lỡ 1 ngày: hôm nay streak "đang nguy". Cứu bằng 1 trong 2 cách, cả hai đều phải học hôm nay: (a) có băng: bấm "Dùng băng" + 1 lượt; (b) học bù gấp đôi: 2 lượt (thiếu deck thì mỗi lượt thiếu = 20 câu), tự lên lại không cần bấm.
5. Lỡ 2 ngày liên tiếp: streak về 0, băng không cứu.
6. Ngày bị lỡ cộng 0; ngày cứu vẫn cộng 1 như ngày thường.
7. Từ streak 3: mỗi lần lên số có hiệu ứng lửa bùng. Mốc 10, 50, 100, 200, 300, 400…: màn chúc mừng lớn (hiệu ứng làm ở Phase 2).

**Cách hiểu đã duyệt**
- Một "lượt" = `credit` của `applySessionResult` (mục 3.3). Mỗi deck tối đa 1 lượt/ngày.
- 20 câu thay cho một lượt thiếu phải là câu NGOÀI các deck đã tính lượt hôm đó. Lật flashcard không tính là câu.
- Đang nguy mà chỉ học 1 lượt và không bấm "Dùng băng": hết ngày chuỗi cũ mất, hôm đó thành ngày 1 của chuỗi mới. App KHÔNG tự dùng băng.

**Dữ liệu**: `activity[day]` có 2 dạng:
- cũ: `true` hoặc `{ n }` (giữ nguyên, không chuyển đổi);
- mới: `{ n, by: { [deckId]: số câu }, d: [deckId đã tính lượt], a: số lượt có thể làm hôm đó }`.

Thêm trường cấp cao nhất `streak: { freezeUsedDays: [] }`.

**Hàm** (đều thuần, trả về bản mới):
- `recordAnswer(activity, day, deckId, avail)`: `n++`, `by[deckId]++`, khởi tạo `d = []` nếu chưa có, đặt `a = d.length + avail`. Bản ghi cũ `true` được coi là `{ n: 20 }` trước khi cộng.
- `creditSession(activity, day, deckId, avail)`: thêm `deckId` vào `d` (không trùng), đặt `a = d.length + avail`.
- `avail` luôn là `availableUnits(sets, today, d)` tính SAU khi đã cập nhật deck.
- `dayUnits(rec, needed)`:
  ```
  rec không có            → 0
  rec === true            → 1
  rec.d === undefined     → rec.n > 0 ? 1 : 0          (ngày kiểu cũ: luật v1, tối đa 1)
  S     = rec.d.length
  extra = rec.n − tổng rec.by[id] với id trong rec.d
  a     = max(rec.a ?? S, S)
  → S + min(floor(extra / 20), max(0, needed − a))
  ```
  `met1 = dayUnits(rec, 1) >= 1`; `met2 = dayUnits(rec, 2) >= 2`.
- `useFreeze(freezeUsedDays, day)`: thêm `day` (không trùng).
- `computeStreak(activity, freezeUsedDays, today)` → `{ count, best, freezes, status, needUnits }`:
  ```
  count = 0; best = 0; freezes = 0; missed = false; status = 'pending'
  inc(): count++; best = max(best, count); nếu count % 21 === 0 thì freezes = min(1, freezes + 1)

  với mỗi ngày từ ngày sớm nhất trong activity tới today (đi từng ngày, kể cả ngày không có bản ghi):
    isToday = (ngày === today); used = freezeUsedDays có ngày này
    nếu !missed:
        met1                  → inc(); status = 'safe'
        không met1, isToday   → status = 'pending'
        không met1, count > 0 → missed = true              (lỡ 1 ngày)
        còn lại               → (count vẫn 0)
    nếu missed:
        met2                          → inc(); missed = false; status = 'safe'
        met1 && used && freezes > 0   → freezes--; inc(); missed = false; status = 'safe'
        isToday                       → status = 'atRisk'  (chưa cứu xong, ngày còn dang dở)
        met1                          → count = 1; best = max(best, 1); missed = false   (chuỗi cũ mất, chuỗi mới ngày 1)
        còn lại                       → count = 0; missed = false                        (lỡ 2 ngày liên tiếp)
  activity rỗng → { count: 0, best: 0, freezes: 0, status: 'pending', needUnits: 1 }
  ```
  `status` chỉ có nghĩa cho `today`: `'safe'` (hôm nay đã tính), `'pending'` (hôm nay chưa đủ, chưa nguy), `'atRisk'` (hôm qua lỡ, hôm nay chưa cứu xong).
  `needUnits`: `safe` → 0; `pending` → `1 − dayUnits(rec, 1)`; `atRisk` → nếu đã bấm băng và còn băng thì `1 − dayUnits(rec, 1)`, ngược lại `2 − dayUnits(rec, 2)`.
- `streakEvents(before, after)` (Phase 2): `{ increased, fire: increased && after.count >= 3, milestone: increased && (after.count === 10 || after.count === 50 || after.count % 100 === 0), freezeEarned }`.

Test bắt buộc (`tests/streak.test.js`): 3 ngày liền → 3; hôm nay chưa học → `pending`, `count` giữ; lỡ 1 ngày rồi 2 lượt → tiếp +1 (ngày lỡ +0); lỡ 1 ngày, 1 lượt, đã bấm băng và có băng → tiếp +1, hết băng; lỡ 1 ngày, 1 lượt, không băng, ngày đã qua → `count = 1`; cùng tình huống nhưng là hôm nay → `atRisk`, `needUnits = 1`; lỡ 2 ngày → 0; băng ở ngày 21, tới ngày 42 vẫn chỉ 1 băng; bấm băng khi không có băng → vô hiệu; đã bấm băng nhưng làm đủ 2 lượt → băng còn nguyên; ngày kiểu cũ `true` và `{ n: 40 }` tính `met1`, không bao giờ `met2`.
`dayUnits`: 1 deck tính lượt → `met1`; `a = 0`, `n = 20` → `met1`; `a = 0`, `n = 19` → không; `a = 1`, 1 lượt, 20 câu ngoài deck đó → `met2`; `a = 1`, 1 lượt, 50 câu đều trong deck đó → không `met2`; `a = 2`, 1 lượt, 100 câu ngoài → không `met2` (phải làm deck thứ hai); `a = 0`, `n = 40` → `met2`.
Với file JSON thật, `today = '2026-11-13'`: `count = 0`, `best = 5`, `freezes = 0`, `status = 'pending'`.

### 3.5 Nhịp học (`logic/pace.js`)

`paceInfo(activity, today)` → `{ pace, everyDays, everyDaysPlus1 }`:
- Cửa sổ: 7 ngày ngay trước `today` (không gồm `today`). Chỉ tính các ngày từ ngày đầu tiên có bản ghi kiểu mới (có `d`). Ít hơn 3 ngày như vậy → `pace = null`.
- `pace` = tổng `d.length` / số ngày tính, làm tròn 1 chữ số thập phân (ngày không có bản ghi tính 0).
- Mỗi deck tốn 5 lượt trong đời nó (mới, +1, +3, +7, +16), nên `everyDays = pace > 0 ? max(1, round(5 / pace)) : null`; `everyDaysPlus1 = max(1, round(5 / (pace + 1)))`.

Chữ trên màn Hôm nay: `Nhịp hiện tại 1,2 lượt/ngày → từ mới cứ 4 ngày một lần. Làm thêm 1 lượt/ngày → 2 ngày một lần.` (`pace = null`: `Chưa đủ dữ liệu để tính nhịp (cần 3 ngày).`)
Test: `pace 1.2` → 4 và 2; `pace 5` → 1 và 1; dưới 3 ngày → `null`; ngày trống tính 0.

### 3.6 Chấm đáp án (`logic/answers.js`, Phase 2; chuyển nguyên văn từ v1)

- `norm(s)`: chữ thường, cắt khoảng trắng hai đầu, gộp khoảng trắng, bỏ dấu câu cuối (`. , ; ! ?`), bỏ `to/a/an/the` đứng đầu.
- Việt→Anh (`prod`): `term` tách theo `/` hoặc `,`; gõ đúng một cái là đúng.
- Anh→Việt (`recog`): `def` tách theo `/` hoặc `,`; gõ đúng MỘT nghĩa (hoặc cả chuỗi) là đúng; bỏ dấu tiếng Việt khi so (NFD, bỏ `\u0300-\u036f`) và xử lý riêng `đ → d`.
- `bumpCard(card, ok, dir, typo, today)`: đúng thì `r++`, `streak++`, có `typo` thì `typo++`; sai thì `_prevStreak = streak`, `w++`, `streak = 0`; luôn `last = today`. Sai thì gắn sao.
- `overrideRight(card, dir, today)` ("Tôi đã gõ đúng", phím `\`): `w--` (không âm), `r++`, `streak = (_prevStreak || 0) + 1`, xoá `_prevStreak`, gỡ sao.
- MỚI `keyboardMismatch(dir, value, card)`: `dir === 'prod'`, đáp án đúng toàn ký tự ASCII, mà `value` có ký tự ngoài ASCII → `true`. Giao diện khi đó KHÔNG chấm sai, chỉ nhắc "Bàn phím đang ở tiếng Việt, đổi sang English rồi gõ lại".

### 3.7 Thuộc và tiến độ deck (`logic/mastery.js`, Phase 2)

- Chuyển nguyên văn: `knownDir` (`streak >= 2`), `cardKnown` (cả 2 chiều), `deckMastery`, `isMastered`.
- MỚI `deckProgress(set, today)` → `{ total, known, prodPct, recogPct, lastTest, bestTest, lastWrite, stagesPassed, stageIdx, status }`:
  - `lastTest` / `bestTest`: từ các phần tử `history` có `(mode ?? 'test') === 'test'`; `lastWrite`: phần tử `history` cuối có `mode === 'write'` (`null` nếu chưa làm).
  - `stagesPassed`: mảng 5 phần tử cho Mới, +1, +3, +7, +16; phần tử thứ `i` là đã qua khi `stageIdx > i`; ngày qua mốc lấy từ `history` có `stage === i` và `pct >= kpi` nếu có, không có thì `null` (dữ liệu cũ không ghi).

### 3.8 Phiên học (`logic/session.js`, Phase 2)

- `mulberry32(seed)`: bộ sinh số ngẫu nhiên truyền vào mọi hàm cần xáo trộn (test dùng seed cố định; app dùng seed từ thời gian).
- `buildTest(cards, opts, rng)` → danh sách `{ cardId, dir, type }`:
  - Bài đủ (`opts.full`): mỗi thẻ đúng 2 câu, một `prod` một `recog`; tổng `2n` câu.
  - Khoảng cách: giữa hai câu của cùng một thẻ có ít nhất `minGap(n) = min(8, floor(n / 2))` câu khác.
  - Cách dựng: nửa đầu = mọi thẻ xáo trộn, mỗi thẻ chọn ngẫu nhiên chiều hỏi trước; nửa sau = cùng thứ tự với nửa đầu (khoảng cách đúng `n − 1`), rồi thử `n` lần đổi chỗ ngẫu nhiên hai vị trí trong nửa sau, chỉ giữ lần đổi nào mà cả hai thẻ vẫn thoả khoảng cách.
  - Loại câu theo chiều: `opts.typeProd`, `opts.typeRecog` ∈ `'write' | 'mcq' | 'tf' | 'mix'` (`mix`: xoay vòng theo chỉ số câu như v1). Mặc định `prod = write`, `recog = mcq`.
  - Bài rút gọn (`opts.full = false`): `opts.count` câu, `opts.answerIn` ∈ `'en' | 'vi' | 'both'`. Là luyện tập: ghi điểm từng thẻ và hoạt động, KHÔNG lên mốc, KHÔNG tính lượt.
- Máy trạng thái thuần cho Học (hàng đợi, bước `mcq` rồi `write` theo công tắc, đúng thì tiến, sai thì về 0 + gắn sao + xếp lại cách 2 câu, đúng chưa đủ bước thì xếp lại cách 3 câu), Viết (một lượt, sai phải gõ lại đúng mới đi tiếp, điểm = đúng ngay lần đầu) và Kiểm tra (tuần tự; sai thì hiện đáp án, không tự nhảy câu, cho "Tôi đã gõ đúng"). Chuyển đúng hành vi v1.
- Mẻ Học nhỏ hơn deck: ưu tiên thẻ chưa đúng lần nào hôm nay.
- Mọi trạng thái phiên tuần tự hoá được thành JSON để "Học tiếp" sau khi bị ngắt.
- Phím: `1–4` chọn đáp án, `Enter` nộp/đi tiếp, `\` = "Tôi đã gõ đúng", `Space` nghe lại. Trắc nghiệm đúng thì tự qua câu.
- Không bao giờ hiện từ và nghĩa cùng lúc trước khi người học trả lời.

Test bắt buộc cho `buildTest`: với `n` từ 1 tới 30 và 50 seed mỗi `n`: đúng `2n` câu, mỗi thẻ đúng một `prod` một `recog`, khoảng cách ≥ `minGap(n)`; cùng seed cho cùng kết quả.

### 3.9 Dữ liệu và an toàn

**v1 (Phase 1)**: giữ nguyên cấu trúc `localStorage` `vocabvip.v1`, chỉ THÊM trường: `set.startedAt`, `history[].mode`, `history[].stage`, `activity[day].by/d/a`, `streak.freezeUsedDays`. Không xoá, không đổi tên trường nào. Đồng bộ Supabase bằng mã của v1 giữ nguyên tới task 2.17.

**Chuyển dữ liệu (`logic/migrate.js`)**
- `normalize(o, today)`, `summarize(o)`: chuyển nguyên văn từ v1.
- `toV2(v1)` → `{ meta, decks }`: `decks` = các phần tử `sets` nguyên vẹn (kể cả trường lạ, kể cả `_prevStreak`); `meta` = mọi khoá cấp cao nhất khác `sets`, cộng `schemaVersion: 2`, `deckOrder: [id…]`, `applied: []`.
- `toV1(meta, decks)` → đối tượng v1: bỏ 3 khoá riêng của v2, ghép `sets` theo `deckOrder`.
- Bắt buộc: `toV1(toV2(x))` bằng đúng `x` (so sâu) với file JSON thật.
- `compareFreshness(a, b)`: so `cards`, `answers`, `last` của `summarize`; trả về các cảnh báo khi `a` cũ hơn `b`. Số thẻ bằng nhau KHÔNG có nghĩa là cùng tiến độ.

**Supabase (Phase 2)**, file `supabase/schema.sql`:
```sql
create table public.decks (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null,
  data jsonb not null,                 -- nguyên đối tượng deck
  rev integer not null default 1,
  deleted_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
create table public.meta (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null,                 -- settings, activity, streak, deckOrder, applied…
  rev integer not null default 1,
  updated_at timestamptz not null default now()
);
create table public.snapshots (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id bigint generated always as identity,
  reason text not null,                -- 'weekly' | 'before-import' | 'before-reset'
  data jsonb not null,                 -- toàn bộ dữ liệu ở dạng v1 (toV1)
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.decks     enable row level security;
alter table public.meta      enable row level security;
alter table public.snapshots enable row level security;
create policy decks_own on public.decks for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy meta_own on public.meta for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy snapshots_own on public.snapshots for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
```
Ghi nhiều dòng một lúc, chỉ thành công khi không ai ghi chen (so `rev`):
```sql
create or replace function public.save_state(p_meta jsonb, p_meta_rev integer, p_decks jsonb)
returns void language plpgsql security invoker set search_path = public as $$
declare d jsonb; n integer;
begin
  if p_meta_rev = 0 then
    insert into public.meta (user_id, data, rev) values (auth.uid(), p_meta, 1);
  else
    update public.meta set data = p_meta, rev = rev + 1, updated_at = now()
      where user_id = auth.uid() and rev = p_meta_rev;
    get diagnostics n = row_count;
    if n = 0 then raise exception 'REV_CONFLICT meta'; end if;
  end if;
  for d in select * from jsonb_array_elements(coalesce(p_decks, '[]'::jsonb)) loop
    if (d->>'rev')::integer = 0 then
      insert into public.decks (user_id, id, data, rev) values (auth.uid(), d->>'id', d->'data', 1);
    else
      update public.decks
        set data = d->'data', rev = rev + 1, updated_at = now(),
            deleted_at = case when coalesce((d->>'deleted')::boolean, false) then now() else null end
        where user_id = auth.uid() and id = d->>'id' and rev = (d->>'rev')::integer;
      get diagnostics n = row_count;
      if n = 0 then raise exception 'REV_CONFLICT deck %', d->>'id'; end if;
    end if;
  end loop;
end $$;
revoke execute on function public.save_state(jsonb, integer, jsonb) from public, anon;
grant  execute on function public.save_state(jsonb, integer, jsonb) to authenticated;
```
Thân hàm là một transaction: có `REV_CONFLICT` thì không dòng nào được ghi. Người thực thi chạy thử trong SQL Editor; nếu cú pháp cần chỉnh thì chỉnh nhưng giữ đúng hành vi này.

**Kho lệnh (`logic/store.js`, Phase 2)**
- Mọi thay đổi là một lệnh có `id` (uuid) và `day` (ngày học lúc phát sinh): `answer`, `override`, `sessionDone`, `useFreeze`, `star`, `deckUpsert`, `deckDelete`, `settings`.
- `applyCommand(state, cmd)` thuần, `state = { meta, decks }`; bên trong gọi `bumpCard`, `applySessionResult`, `recordAnswer`, `creditSession`…
- Hàng chờ gửi (outbox) lưu ở `localStorage` `recall.outbox.v1`; bản sao server gần nhất (kèm `rev`) ở `recall.cache.v1`.
- Giao diện luôn hiện `áp dụng(bản server, các lệnh còn trong outbox)`.
- Gửi: lấy các lệnh đang chờ → bỏ lệnh có `id` đã nằm trong `meta.applied` → áp lên bản server → gọi `save_state` với `rev` mong đợi → thành công thì cập nhật bản server, xoá lệnh khỏi outbox. `meta.applied` giữ 300 id gần nhất.
- `REV_CONFLICT`: tải lại từ server rồi áp lại (tối đa 3 lần). Lỗi mạng: giữ nguyên outbox, thử lại khi có sự kiện `online`, khi cửa sổ được focus, và mỗi 30 giây.
- Phiên bắt đầu lúc offline không phát lệnh nào.
- Trước mọi thao tác thay thế toàn bộ (nhập dữ liệu vào tài khoản đã có dữ liệu, xoá sạch): ghi một dòng `snapshots` trước, ghi không được thì dừng.
- Xoá deck là xoá mềm (`deleted_at`).
- Lệnh `sessionDone`: sau `applySessionResult`, deck đi qua `renameOnDay1(result, tên các deck KHÁC chưa xoá, cmd.day)` (mục 3.10).

### 3.10 Tự đổi tên deck khi xong Ngày 1 (`logic/decks.js`; luật mới, Khang 15/11)

- Khi một deck **xong Ngày 1** (kết quả `applySessionResult` có `advanced === true` và `stageFrom === 0`: Học/Viết đủ thẻ, hoặc Kiểm tra đủ bài đạt KPI), tên deck tự đổi thành **ngày học xong** dạng `DDMM`. Ví dụ xong ngày 14/11 → `1411`.
- **Ôn không đổi tên**: mọi kết quả ở mốc ≥ 1 (đạt, trượt, lùi mốc phục hồi) giữ nguyên tên. Học dở, Kiểm tra trượt ở deck mới: chưa xong Ngày 1 nên chưa đổi.
- **Mọi deck đều đổi**, tên cũ là gì cũng vậy (tên tự do, tên dạng ngày khác, tên rỗng). Tên cũ không được lưu lại.
- **Trùng**: nếu đã có deck KHÁC (chưa xoá) mang tên đó thì thêm hậu tố trống đầu tiên `b`, `c`, … `z` (`1411`, `1411b`, `1411c`); hết `z` thì `-27`, `-28`… So tên sau khi bỏ khoảng trắng hai đầu, không phân biệt hoa thường. Tên của chính deck không tính là trùng.
- `day1Name(today, otherNames)` → chuỗi tên. `renameOnDay1(result, otherNames, today)` → deck (bản sao đã đổi tên, hoặc đúng `result.set` khi không phải xong Ngày 1). Cả hai thuần.

Cách hiểu của người thực thi (Khang chưa nói rõ, xem mục 9):
- "Ngày học xong" là **ngày học** theo mục 3.1: xong lúc 02:00 sáng 15/11 vẫn là `1411`.
- Chỉ đổi MỘT lần, đúng lúc xong Ngày 1. Sau đó Khang sửa tên tay được, app không đổi lại. Deck đã qua Ngày 1 từ trước (`1608`…`2108`) không bị đổi hồi tố.
- So trùng với MỌI deck khác chưa xoá, kể cả deck cũ trùng `DDMM` của năm trước (xong ngày 16/08/2027 khi còn deck `1608` → `1608b`).
- v1 (đóng băng ở tag `v1-live-1`) KHÔNG có luật này và không được vá thêm; luật chạy trong v2 qua lệnh `sessionDone` (task 2.5).

Khang duyệt 15/11: cả 4 cách hiểu trên, hết `z` thì `-27`, tên cũ không lưu lại.

**Đổi tên bù lúc chuyển dữ liệu v1 → v2 (Khang 15/11).** Vì v1 không tự đổi tên, ở màn chuyển dữ liệu (task 2.6) deck nào đã xong Ngày 1 trên v1 **từ 15/11/2026 trở đi** thì đổi tên theo ngày xong Ngày 1 THẬT (`startedAt`, không phải ngày chuyển), đúng luật ở trên.
- `DAY1_RENAME_FROM = '2026-11-15'`. `renameDay1OnImport(sets, fromDay = DAY1_RENAME_FROM)` → `{ sets, renamed: [{ id, from, to }] }`, thuần.
- Đổi: deck có `startedAt >= fromDay` (dù sau đó đã lên các mốc ôn). Không đổi: deck không có `startedAt` (4 deck cũ `1608`…`2108`), deck xong Ngày 1 trước 15/11, deck kho, deck học dở.
- Xử lý theo thứ tự (`startedAt`, rồi vị trí trong danh sách): hai deck xong cùng ngày thì deck đứng trước nhận `DDMM`, deck sau nhận `b`. So trùng với tên mọi deck khác trong bản nhập. Thứ tự deck giữ nguyên. Chạy lại lần hai không đổi thêm gì.
- Màn chuyển dữ liệu gọi hàm này TRƯỚC `toV2` và hiện danh sách `renamed` trong phần tóm tắt trước khi ghi. `toV2`/`toV1` không đụng tên (`toV1(toV2(x))` vẫn bằng `x`).
- Lưu ý: file "Tải bản sao" của v2 cũng ở dạng v1, nên nếu nhập lại file đó, deck Khang đã tự sửa tên sau khi xong Ngày 1 sẽ bị đổi về `DDMM`. Màn nhập hiện `renamed` nên thấy được trước khi ghi.

Test thêm (`tests/decks.test.js`): tên theo `startedAt`; 14/11 giữ tên; deck cũ, kho, học dở giữ tên; cùng ngày → `b`, `c` theo vị trí; trùng tên deck đang có; chạy lại không đổi; chỉ đổi `name`, không sửa đầu vào.

Test (`tests/decks.test.js`): `1411`, `0209`; trùng → `b`, `c`; lấy hậu tố trống đầu tiên; bỏ khoảng trắng, hoa thường; hết `z` → `-27`; deck kho Học xong → đổi; deck mới Kiểm tra đạt → đổi; học dở từ hôm trước xong hôm nay → tên theo hôm nay; học nửa deck, Kiểm tra trượt → không đổi; ôn đạt / trượt / lùi mốc → không đổi; deck tên sẵn `1411` vẫn `1411`; đầu vào không bị sửa.

---

## 4. Phase 1 — vá v1 (làm một mạch, không push giữa chừng)

Làm trong `C:\Kingston\Vibe-coding\vocab`, nhánh `phase-1`.

- [x] **1.1 Clone repo thật, dựng bộ test, test migration** — [TDD] — cỡ 45 phút
  - Mục tiêu: có thư mục làm việc nối với repo thật, `npm test` chạy được, test đầu tiên của dự án là test migration.
  - Các bước:
    1. `node -v` phải ≥ 20. Chưa có Node thì DỪNG, nhờ Khang cài Node LTS.
    2. `git clone https://github.com/jarbesk109-jpg/vocab.git C:\Kingston\Vibe-coding\vocab` (thư mục này chưa tồn tại; nếu đã tồn tại thì DỪNG hỏi Khang). `git switch -c phase-1`.
    3. So `index.html` của clone với `index.html` trong thư mục bàn giao (`git diff --no-index`). Chỉ được thấy các đoạn có ghi `FIX 11/11` (hằng `SNAPSHOT`, `normalize`, `summarize`, `load`, nhập/hoàn tác backup). Thấy khác biệt nào khác thì DỪNG hỏi Khang.
    4. Chép `index.html` bàn giao sang clone, rồi sửa đúng một chỗ: thay cả giá trị của `const SNAPSHOT = {…}` bằng `null` (dữ liệu thật không lên repo public; `load()` gặp `null` sẽ tự rơi về app trống). Sửa lời chú thích phía trên cho khớp.
    5. Chép `PLAN.md` sang clone. Chép file JSON thật vào `tests/fixtures/`.
    6. Tạo `.gitignore`: `node_modules/`, `dist/`, `tests/fixtures/*.json`, `HANDOVER.md`, `RULES.md`, `PROMPT_FABLE.md`, `.env*`. Tạo `.nojekyll` (file rỗng).
    7. `npm init -y`, đặt `"type": "module"`, `"private": true`, script `"test": "vitest run"`; `npm i -D vitest`.
    8. Chạy `git status`: file JSON thật KHÔNG được xuất hiện.
  - File: `package.json`, `package-lock.json`, `.gitignore`, `.nojekyll`, `index.html`, `PLAN.md`, `tests/migration.test.js`, `tests/fixtures/small.js`, `logic/dates.js`, `logic/migrate.js`, `logic/schedule.js` (chỉ `OFFSETS`, `hasStudied`), `logic/index.js`.
  - Test viết trước (`tests/migration.test.js`, đọc file JSON thật):
    - 8 deck, 175 thẻ; tên theo thứ tự `1608, 1708, 2008, 2108, 2208, 3108, 0209, 1109`.
    - Tổng `r + w` trên mọi thẻ và cả hai chiều = 713; `summarize` = `{ sets: 8, cards: 175, answers: 713, last: '2026-10-10' }`.
    - Đúng 27 bản ghi chiều có trường `_prevStreak`.
    - `normalize` trả về `fixes` rỗng và dữ liệu bằng đúng đầu vào (so sâu); chạy lần hai cho cùng kết quả.
    - Deck có `addDays(anchor, OFFSETS[stageIdx]) === '2026-11-11'` và đã học: đúng `1708` (mốc 7), `2008` (mốc 7), `2108` (mốc 3). Deck chưa học có `anchor` nhỏ nhất: `2208`.
    - Thiếu file JSON: nếu `process.env.CI` thì bỏ qua cả nhóm test; không thì NÉM LỖI ghi rõ cần chép file vào `tests/fixtures/` (ở máy không được lặng lẽ bỏ qua).
    - Test của `dates.js` theo mục 3.1.
  - Xong khi: `npm test` xanh; `git status` không có file JSON thật; commit trên nhánh `phase-1`.

- [x] **1.2 Logic hàng chờ Hôm nay** — [TDD] — cỡ 60 phút
  - Mục tiêu: `deckStatus`, `startedDay`, `planToday`, `availableUnits` đúng mục 3.2.
  - File: `logic/schedule.js`, `tests/schedule.test.js`, `tests/fixtures/small.js`, `tests/migration.test.js` (thêm bảng 11/11, 12/11, 13/11 của mục 3.2).
  - Test viết trước: toàn bộ danh sách ở cuối mục 3.2.
  - Xong khi: `npm test` xanh.

- [x] **1.3 Tách script v1, nối màn Hôm nay vào hàng chờ** — [UI] — cỡ 75 phút
  - Mục tiêu: v1 dùng `logic/`; Hôm nay hiện tối đa 4 deck theo ưu tiên; không còn dời lịch.
  - Các bước:
    1. Cắt nguyên khối nội dung giữa `<script>` và `</script>` cuối `index.html` sang `app.js` (không sửa gì khi cắt).
    2. Cuối `index.html` thay bằng:
       ```html
       <script type="module">
         import * as Logic from './logic/index.js';
         window.Logic = Logic;
         const s = document.createElement('script');
         s.src = './app.js?v=1';
         document.body.appendChild(s);
       </script>
       ```
       (`app.js` là classic script nên các hàm vẫn là biến toàn cục, các `onclick="…"` trong HTML vẫn chạy.)
    3. Trong `app.js`: `todayStr()` không tham số trả về `Logic.studyDay(Date.now())`; `addDays`, `dayDiff` gọi sang `Logic`. Xoá `spreadDecks`, `dayLoads`, `firstFree`, `applyReschedule` và lời gọi trong `renderToday`. CHƯA xoá `setStatus`, `advanceStage` (task 1.6 mới thay).
    4. `renderToday` dùng `Logic.planToday(S.sets, todayStr())`: các deck `done` (✓ xong hôm nay), `reviews`, `fresh`; bên dưới hai mục gập `<details>`: "Đang chờ thêm (n)" = `more`, "Kho deck mới (n)" = `stock`, mỗi dòng có nút "Học thêm". Nhãn: deck mới `HỌC MỚI`; deck ôn `ÔN +N`; có `late` thì thêm `· trễ Nd`; `stage 0` đã học dở `HỌC TIẾP`.
    5. Một dòng giải thích cổng deck mới theo `gate.reason`: `late` "Deck mới tạm dừng: còn N deck trễ"; `valve` "Deck mới tạm dừng: đang có N deck trễ (hơn 4)"; `ceiling` "Đã quá 3 ngày chưa có deck mới nên mở 1 deck mới dù còn bài ôn"; `doneNew` "Hôm nay đã học 1 deck mới"; `emptyStock` "Kho deck mới đã hết, tạo deck mới để mai có từ học"; `full`, `onTrack`: không hiện gì.
    6. Bỏ hai banner "chưa có học phần MỚI cho ngày mai/ngày kia" (đã thay bằng dòng `emptyStock`).
    7. Màn Học phần và `allCardsToday` dùng `deckStatus`/`planToday` thay cho `setStatus` ở phần HIỂN THỊ (`stock` "Trong kho", `waiting` "Đang chờ ôn +N", `scheduled` "Ôn dd/mm", `graduated` "Xong chu kỳ").
    8. Sửa đoạn chữ "Về lịch ôn" trong Cài đặt cho đúng luật mới (giữ mốc, tối đa 3 ôn + 1 mới mỗi ngày).
  - File: `index.html`, `app.js`.
  - Tiêu chí tay (mở qua `python -m http.server`, nhập file JSON thật bằng Cài đặt → Nhập backup, KHÔNG nhập mã đồng bộ):
    - Console không có lỗi; 5 tab đều mở được.
    - Hôm nay hiện đúng `planToday` của ngày hiện tại (nếu chưa học gì sau 10/10: 3 deck ôn `2108`, `1708`, `2008` + deck mới `2208`; "Đang chờ thêm" có `1608`; kho có `3108`, `0209`, `1109`).
    - Tải lại trang: thứ tự không đổi, không deck nào bị đổi `anchor` (so với file JSON).
    - Bấm "Học thêm" ở một deck trong kho: vào được màn Học.
  - Xong khi: tiêu chí tay đạt, `npm test` xanh.

- [x] **1.4 Logic streak và nhịp học** — [TDD] — cỡ 75 phút
  - Mục tiêu: `logic/streak.js` đúng mục 3.4, `logic/pace.js` đúng mục 3.5.
  - File: `logic/streak.js`, `logic/pace.js`, `logic/index.js`, `tests/streak.test.js`, `tests/pace.test.js`, `tests/migration.test.js` (thêm kết quả streak 13/11).
  - Test viết trước: toàn bộ danh sách cuối mục 3.4 và 3.5.
  - Xong khi: `npm test` xanh.

- [x] **1.5 Logic lên mốc (c)** — [TDD] — cỡ 60 phút
  - Mục tiêu: `learnedToday`, `applySessionResult` đúng mục 3.3.
  - File: `logic/schedule.js`, `tests/stage.test.js`.
  - Test viết trước: toàn bộ danh sách cuối mục 3.3.
  - Xong khi: `npm test` xanh.

- [x] **1.6 Nối streak, nhịp và luật lên mốc vào v1** — [UI] — cỡ 75 phút
  - Mục tiêu: v1 chạy theo luật mới từ đầu tới cuối.
  - Các bước (trong `app.js`):
    1. Thêm một hàm `finishSession(set, mode, pct)`: gọi `Logic.applySessionResult(set, { mode, pct, full: mode === 'test' }, todayStr(), S.settings.kpi)`, chép kết quả vào `set` (`Object.assign`), nếu `credit` thì `S.activity = Logic.creditSession(…)`, rồi `save()`. Trả về kết quả để màn Kết quả dùng.
    2. `finishLearn`, `finishWrite`, cuối `nextTest` gọi `finishSession`. `finishFlash` KHÔNG gọi gì làm đổi mốc. Xoá `advanceStage`, `completeStudy`, `recordTest`, `setStatus`, `markActivity`.
    3. `touchActivity()` thành `S.activity = Logic.recordAnswer(S.activity, todayStr(), session.set.id, avail)` với `avail = Logic.availableUnits(S.sets, todayStr(), d hôm nay)`. Bỏ lời gọi `touchActivity()` trong nút "Sau →" của flashcard (lật thẻ không tính là câu).
    4. `startLearn`: khi mẻ nhỏ hơn deck, đưa các thẻ chưa đúng lần nào hôm nay lên trước rồi mới cắt mẻ.
    5. Số streak ở header lấy từ `Logic.computeStreak(S.activity, S.streak?.freezeUsedDays ?? [], todayStr())`; "Chuỗi dài nhất" lấy `best`. Xoá `currentStreak`, `bestStreak`.
    6. Dòng trạng thái cạnh số streak: `safe` "🔥 hôm nay đã tính"; `pending` "còn thiếu N lượt để tính hôm nay"; `atRisk` banner đỏ "Streak đang nguy: hôm qua lỡ. Hôm nay cần 2 lượt (thiếu deck thì 20 câu thay 1 lượt)" + nút **Dùng băng** khi `freezes > 0` (bấm → `Logic.useFreeze`, banner đổi thành "Đã dùng băng: cần 1 lượt hôm nay"). Hiện "🧊 1 băng" khi có băng.
    7. Màn Hôm nay thêm dòng nhịp học theo mục 3.5.
    8. Chữ ở màn Kết quả theo kết quả thật: lên mốc / lùi mốc / chưa đạt KPI nên chưa lên mốc / "Còn N thẻ chưa đúng lần nào hôm nay, học tiếp để xong Ngày 1".
  - File: `app.js`, `index.html`.
  - Tiêu chí tay: xem Phụ lục B.
  - Xong khi: tiêu chí tay đạt, `npm test` xanh.

- [x] **1.7 Chuẩn bị bàn giao cho Khang rồi DỪNG** — cỡ 20 phút
  - Rà Phụ lục B một lượt trên Chrome laptop và ở bề rộng điện thoại (DevTools). Ghi kết quả vào mục 9.
  - Báo Khang: Phase 1 xong, chưa push. Khang cần (a) mở trang thật hiện tại → Cài đặt → Xuất backup và giữ file; (b) tự thử theo Phụ lục B; (c) trả lời đồng ý.
  - KHÔNG push.

- [x] **1.8 Push một lần (chỉ sau khi Khang đồng ý)** — cỡ 15 phút — đã push `main`, tag `v1-live-1` (commit `f553b30`)
  - `git switch main`, `git merge --ff-only phase-1`, `git push origin main`. Bị từ chối thì DỪNG.
  - `git tag v1-live-1`, `git push origin v1-live-1`.
  - Đợi trang thật cập nhật, tải lại cứng (Ctrl+Shift+R) trên laptop và điện thoại, kiểm tra: dữ liệu còn nguyên, Hôm nay đúng, đồng bộ bằng mã vẫn chạy.

Điểm dừng hợp lệ nếu hết buổi: sau 1.3 (đã có hàng chờ 4 deck) hoặc sau 1.6. Dù dừng ở đâu cũng không push khi chưa qua 1.7.
Để sang Phase 2: hiệu ứng lửa và màn chúc mừng, khoảng cách 8 câu, màn thiết lập Kiểm tra, tiến độ từng deck, tên mới, tài khoản.

---

## 5. Phase 2 — v2 "Recall" dùng hằng ngày (tham khảo: 14/11 → 21/11)

Trong suốt Phase 2, v1 đã vá vẫn là app học hằng ngày của Khang. Học xong hôm đó mới code.

Nhận diện Recall: trung tính kiểu công cụ, gọn; một màu nhấn xanh chàm (sáng `#4F46E5`, tối `#818CF8`); màu ấm duy nhất là cam của ngọn lửa streak; font hệ thống; có sáng/tối.
Chuẩn độ mượt (áp cho mọi task [UI]): bố cục co giãn liên tục bằng `min()`/`clamp()`, không nhảy giật khi kéo cửa sổ; dùng `rem` để zoom trình duyệt 80–200% không vỡ; điểm ngắt 720px; vùng bấm ≥ 44px trên màn cảm ứng; chuyển cảnh 150–250ms với `cubic-bezier(0.22, 1, 0.36, 1)`; tôn trọng `prefers-reduced-motion`; không xê dịch bố cục khi dữ liệu về.

**Thứ tự làm (sắp lại 15/11).** Fable chỉ dùng được tới hết 16/11, nên làm TRƯỚC toàn bộ logic có TDD không cần giao diện (Đợt A), rồi mới tới giao diện và hạ tầng (Đợt B). Số task giữ nguyên như cũ để các chỗ tham chiếu (2.2, 2.17…) không đổi; ba task vừa logic vừa giao diện (2.12, 2.13, 2.14) tách thành phần `a` (logic, Đợt A) và phần `b` (giao diện, Đợt B). Luật "task đầu tiên chưa tick, theo thứ tự" tính theo thứ tự LIỆT KÊ trong file, không theo số. Làm trên nhánh `phase-2`; không push cho tới khi xong 2.2.

### Đợt A — logic thuần, TDD, không cần giao diện (khoảng 9 giờ; mục tiêu xong trước hết 16/11)

Trong Đợt A, việc khó suy luận nhất đứng trước (chuyển dữ liệu, chấm đáp án, kho lệnh, máy trạng thái phiên); ba task nhỏ ở cuối nếu không kịp thì làm sau cũng được. 2.7 đứng trước 2.5 vì kho lệnh gọi `bumpCard`, `overrideRight`.

- [x] **2.4 Chuyển dữ liệu v1 ⇄ v2** — [TDD] — cỡ 1,5 giờ
  - File: `logic/migrate.js`, `tests/migration.test.js`.
  - Test viết trước: `toV1(toV2(x))` bằng `x` với file thật; `toV2` giữ 8 deck, 175 thẻ, 713, 27 `_prevStreak`, thứ tự deck; `planToday` trên dữ liệu sau `toV2` ở 11/11 ra đúng bảng mục 3.2; `compareFreshness`: cùng số thẻ nhưng ít lượt trả lời hơn → cảnh báo; ngày học gần nhất cũ hơn → cảnh báo; giống hệt → không cảnh báo.
  - Xong khi: `npm test` xanh.

- [x] **2.7 Chấm đáp án và dựng bài Kiểm tra** — [TDD] — cỡ 1,5 giờ
  - File: `logic/answers.js`, `logic/session.js` (`mulberry32`, `buildTest`), `tests/answers.test.js`, `tests/session.test.js`.
  - Test viết trước: mục 3.6 (`To Reduce.` = `reduce`; `lead to / result in` nhận một trong hai; `chinh phu` = `chính phủ`; `dan den` = `dẫn đến`; gõ một trong hai nghĩa của `thậm chí, ngay cả`; `bumpCard` đúng/sai; `overrideRight` hoàn lại; `keyboardMismatch`) và mục 3.8 (`buildTest`).
  - Xong khi: `npm test` xanh.

- [x] **2.5 Kho lệnh và hàng chờ gửi** — [TDD] — cỡ 2 giờ
  - File: `logic/store.js`, `tests/store.test.js` (dùng backend giả trong bộ nhớ có `rev`).
  - Test viết trước: mỗi loại lệnh đổi state đúng; `sessionDone` làm deck xong Ngày 1 thì deck đổi tên theo mục 3.10 (deck thứ hai cùng ngày ra hậu tố `b`; deck đã xoá mềm không tính trùng; lệnh gửi muộn vẫn lấy tên theo `day` lúc phát sinh), `sessionDone` của deck ôn không đổi tên; phát lệnh khi backend lỗi mạng → lệnh nằm trong outbox, giao diện vẫn thấy kết quả; mạng về → outbox rỗng, server đúng; gửi trùng một lệnh (đã commit nhưng mất phản hồi) → không cộng hai lần; server đổi `rev` giữa chừng → tải lại, áp lại, không mất thay đổi của bên nào; outbox đọc lại được sau "khởi động lại"; lệnh giữ đúng `day` lúc phát sinh dù gửi muộn; phiên offline không phát lệnh.
  - `logic/store.js` vẫn thuần: nơi lưu outbox/cache (`localStorage`) và backend được TRUYỀN VÀO qua tham số, test dùng bản giả trong bộ nhớ.
  - Xong khi: `npm test` xanh.

- [x] **2.8 Máy trạng thái phiên Học, Viết, Kiểm tra** — [TDD] — cỡ 2 giờ
  - File: `logic/session.js`, `tests/session.test.js`.
  - Test viết trước: Học với 2 bước: đúng `mcq` rồi đúng `write` mới tính xong; sai thì về bước đầu, gắn sao, gặp lại sau 2 câu; chỉ bật `write` thì 1 bước; mẻ nhỏ ưu tiên thẻ chưa đúng hôm nay; Viết: sai phải gõ lại, điểm tính lần đầu; Kiểm tra: `pct` = đúng / tổng, "Tôi đã gõ đúng" cộng lại điểm; tuần tự hoá rồi khôi phục giữa chừng cho cùng trạng thái; trắc nghiệm có đúng 1 đáp án đúng và các đáp án nhiễu không trùng nghĩa đáp án đúng.
  - Xong khi: `npm test` xanh.

- [x] **2.12a Tiến độ từng học phần: logic** — [TDD] — cỡ 45 phút
  - File: `logic/mastery.js`, `tests/mastery.test.js`; `logic/store.js`, `tests/store.test.js` (Khang 15/11: phiên Viết ghi vào `history` phần tử `{ date, pct, mode: 'write' }`, làm luôn ở task này).
  - Test viết trước: mục 3.7; với file thật: `1608` thuộc cả hai chiều 100%, `stagesPassed` đã qua Mới, +1, +3, +7; `2208` 0% và chưa qua mốc nào.
  - Xong khi: `npm test` xanh.

- [x] **2.14a Streak: sự kiện** — [TDD] — cỡ 30 phút
  - File: `logic/streak.js` (`streakEvents`, mục 3.4), `tests/streak.test.js`.
  - Test viết trước: số tăng 2 → 3 thì `fire`; 1 → 2 chưa `fire`; chạm 10, 50, 100, 200 thì `milestone`, 20 hay 150 thì không; số không tăng thì mọi cờ `false`; `freezeEarned` khi số băng tăng.
  - Xong khi: `npm test` xanh.

- [x] **2.13a Soạn deck: logic** — [TDD] — cỡ 30 phút
  - File: `logic/decks.js` (`parseCards`, `findDupTerms`; `day1Name`, `renameOnDay1` đã có), `tests/decks.test.js`.
  - Test viết trước: `từ: nghĩa` mỗi dòng một thẻ, tách ở dấu `:` đầu tiên, bỏ dòng trống, đếm dòng lỗi; `findDupTerms` so theo `norm`, bỏ qua chính deck đang sửa.
  - Xong khi: `npm test` xanh.

### Đợt B — giao diện, hạ tầng (theo thứ tự cũ)

- [x] **2.1 Khung v2** — [UI] — cỡ 2 giờ
  - Mục tiêu: `v2/` chạy được với Vite + React + TypeScript; design token Recall; khung điều hướng (thanh dưới trên điện thoại, cột trái trên laptop); các màn rỗng: Hôm nay, Học phần, Cài đặt; định tuyến bằng hash.
  - File: `v2/index.html`, `v2/src/main.tsx`, `v2/src/App.tsx`, `v2/src/styles/tokens.css`, `v2/src/styles/base.css`, `vite.config.ts` (`root: 'v2'`, `base: './'`), `tsconfig.json` (`allowJs`, `checkJs` cho `logic/`), `package.json` (script `dev`, `build`).
  - Tiêu chí tay: `npm run dev` mở được; đổi sáng/tối không nháy; kéo cửa sổ từ 320px tới 1600px không vỡ; zoom 200% dùng được; nút Back của trình duyệt đi đúng màn.
  - Xong khi: tiêu chí đạt, `npm test` và `npm run build` xanh. Không push.

- [x] **2.2 Deploy bằng GitHub Actions** — [UI] — cỡ 1 giờ — CẦN KHANG XÁC NHẬN TRƯỚC KHI PUSH
  - Mục tiêu: trang thật phục vụ v1 ĐÓNG BĂNG theo tag ở `/vocab/` và v2 ở `/vocab/v2/`; sửa `logic/` trong Phase 2 không ảnh hưởng v1 đang chạy.
  - File: `.github/workflows/deploy.yml`, `V1_TAG` (nội dung: `v1-live-1`).
  - Workflow (khi push `main`): checkout đủ tag → Node 22 → `npm ci` → `npm test` (`CI=true`) → `npm run build` → tạo `_site/`: lấy `index.html`, `app.js`, `logic/` từ tag ghi trong `V1_TAG` (`git archive`), chép bản build v2 vào `_site/v2/`, thêm `.nojekyll` → `actions/upload-pages-artifact` → `actions/deploy-pages`.
  - Việc của Khang: repo → Settings → Pages → Source: **GitHub Actions**.
  - Tiêu chí tay: `/vocab/` vẫn là v1 y như trước, dữ liệu còn; `/vocab/v2/` mở được khung v2.
  - Xong khi: cả hai địa chỉ chạy. Từ đây được push sau mỗi task.

- [x] **2.3 Supabase: tài khoản, bảng mới, RLS, màn đăng nhập** — [UI] — cỡ 1,5 giờ
  - Việc của Khang trong Dashboard: Authentication → Users → Add user (email + mật khẩu, Auto Confirm) → tắt cho phép đăng ký mới; SQL Editor → chạy `supabase/schema.sql`.
  - File: `supabase/schema.sql` (mục 3.9), `v2/src/supabase.ts` (URL + publishable key lấy từ `app.js` của v1; đây là khoá công khai, RLS mới là lớp bảo vệ), `v2/src/screens/Login.tsx`. Thêm `@supabase/supabase-js`.
  - Tiêu chí tay: đăng nhập đúng thì vào app, sai thì báo lỗi rõ; tải lại trang vẫn đăng nhập; Đăng xuất hoạt động; chưa đăng nhập mà `select` bảng `decks` bằng publishable key thì ra 0 dòng và `insert` bị từ chối (thử trong console).
  - Xong khi: tiêu chí đạt.

- [x] **2.6 Nối Supabase và màn chuyển dữ liệu lần đầu** — [UI] — cỡ 2 giờ
  - File: `v2/src/data/supabaseBackend.ts` (`load` = `select` hai bảng; `save` = `rpc('save_state')`, ánh xạ lỗi `REV_CONFLICT`), `v2/src/data/useStore.ts`, `v2/src/screens/Import.tsx`.
  - Hành vi: tài khoản chưa có dữ liệu → màn chuyển dữ liệu. Nguồn 1: đọc thẳng `localStorage` `vocabvip.v1` (v1 và v2 cùng origin); nguồn 2: chọn file JSON. Trước `toV2`, chạy `renameDay1OnImport` (mục 3.10): deck xong Ngày 1 trên v1 từ 15/11 đổi tên theo ngày xong Ngày 1 thật. Hiện tóm tắt "N deck · N thẻ · N lượt trả lời · học gần nhất …" kèm danh sách deck được đổi tên ("`2208` → `1511`") rồi mới ghi. Tài khoản đã có dữ liệu: so `compareFreshness`, cảnh báo nếu bản nhập cũ hơn, ghi `snapshots` trước khi thay.
  - Tiêu chí tay: nhập file thật → 8 deck, 175 thẻ, 713 lượt; tải lại trang và mở trên điện thoại thấy cùng dữ liệu; tắt mạng (DevTools offline) rồi phát một thay đổi → thấy trạng thái "đang chờ gửi", bật mạng → tự gửi.
  - Xong khi: tiêu chí đạt.

- [x] **2.9 Màn Hôm nay** — [UI] — cỡ 1,5 giờ
  - File: `v2/src/screens/Today.tsx` + CSS.
  - Hành vi: đầu màn là số streak + trạng thái; MỘT nút chính "Bắt đầu" cho deck đáng làm nhất (kèm số câu); bên dưới các deck còn lại của hôm nay (tối đa 4 tính cả deck chính), deck đã xong có dấu ✓; dòng cổng deck mới; dòng nhịp học; hai mục gập "Đang chờ thêm" và "Kho deck mới"; banner "Học tiếp" khi có phiên dang dở.
  - Tiêu chí tay: khớp `planToday`; xong một deck thì danh sách cập nhật không giật; dùng tốt ở 360px.

- [x] **2.10 Màn Học và Viết** — [UI] — cỡ 2 giờ
  - File: `v2/src/screens/Learn.tsx`, `v2/src/components/` (thẻ câu hỏi, ô đáp án, thanh tiến độ), `v2/src/audio.ts` (Web Speech API, chọn giọng tiếng Anh, nút tắt tiếng toàn cục nhớ theo máy).
  - Hành vi: thanh tiến độ; bật/tắt Trắc nghiệm và Tự luận ngay trên màn; chọn chiều; chọn cỡ mẻ (7/15/20/30/tất cả); phím tắt mục 3.8; ô đáp án có `autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"`; nhắc đổi bàn phím khi `keyboardMismatch`; Anh→Việt đọc từ khi câu hỏi hiện, Việt→Anh đọc sau khi trả lời.
  - Tiêu chí tay: học hết một deck chỉ bằng bàn phím; thoát giữa chừng rồi "Học tiếp" đúng chỗ; trên điện thoại bàn phím không che câu hỏi; chuyển câu mượt.

- [x] **2.11 Thiết lập Kiểm tra, Kiểm tra, Kết quả** — [UI] — cỡ 2 giờ
  - File: `v2/src/screens/TestSetup.tsx`, `Test.tsx`, `Result.tsx`.
  - Hành vi: màn thiết lập: số câu ("Đủ bài: N thẻ × 2 chiều, tính lên mốc" hoặc số tuỳ chọn "luyện tập, không tính mốc"), trả lời bằng tiếng nào, loại câu cho từng chiều. Sai thì hiện đáp án + "Tôi đã gõ đúng" / "Tiếp", không tự nhảy. Kết quả: điểm, đạt hay chưa, mốc đổi thế nào, danh sách câu sai, streak.
  - Tiêu chí tay: deck 20 thẻ ra 40 câu; không thấy hai chiều của một từ gần nhau; rớt mạng giữa bài (DevTools offline) vẫn làm tiếp và kết quả tự gửi khi có mạng; đạt KPI thì deck lên mốc và biến khỏi danh sách chờ.

- [x] **2.12b Tiến độ từng học phần: giao diện** — [UI] — cỡ 1,25 giờ (logic ở 2.12a)
  - File: `v2/src/screens/Decks.tsx`, `DeckDetail.tsx`.
  - Hành vi: mỗi deck hiện % thuộc chiều Việt→Anh và chiều Anh→Việt (hai thanh riêng), Viết đã làm chưa và bao nhiêu %, Kiểm tra lần gần nhất và cao nhất, dải 5 mốc Mới/+1/+3/+7/+16 đánh dấu mốc đã qua, lần ôn kế. Màn chi tiết có danh sách thẻ kèm trạng thái từng chiều và sao.
  - Phiên Viết ghi vào `history` phần tử `{ date, pct, mode: 'write' }`: đã làm ở 2.12a (lệnh `sessionDone`).

- [x] **2.13b Soạn deck: giao diện** — [UI] — cỡ 1 giờ (logic ở 2.13a)
  - File: `v2/src/screens/DeckEditor.tsx`.
  - Hành vi: tạo, sửa, xoá mềm; dán danh sách; cảnh báo từ trùng deck khác (cho bỏ từ trùng hoặc giữ); gắn/gỡ sao. Không giới hạn số từ.
  - Có thể dời sang tuần sau: kho còn 4 deck mới.

- [x] **2.14b Streak: hiệu ứng và màn chúc mừng** — [UI] — cỡ 1 giờ (logic ở 2.14a)
  - File: `v2/src/components/Flame.tsx`, `Celebration.tsx`.
  - Hành vi: từ streak 3, mỗi lần số tăng thì ngọn lửa bùng lên; mốc 10, 50, 100, 200, 300… hiện màn chúc mừng lớn giữa màn hình; trạng thái "đang nguy" + nút "Dùng băng"; hiện băng đang có và còn bao nhiêu ngày tới băng kế.
  - Tiêu chí tay: dùng dữ liệu giả để xem đủ: tăng số, mốc 10, đang nguy, dùng băng; bật `prefers-reduced-motion` thì hiệu ứng rút gọn.

- [x] **2.15 Cài đặt và bản sao** — [UI] — cỡ 1,5 giờ
  - File: `v2/src/screens/Settings.tsx`.
  - Hành vi: KPI; tắt tiếng; tài khoản + Đăng xuất (outbox còn lệnh thì cảnh báo); mục "Nâng cao" gập sẵn chứa nút **Tải bản sao** (JSON dạng v1, tên `recall-backup-YYYY-MM-DD.json`) và danh sách deck đã xoá để khôi phục. Mở app mà bản `snapshots` gần nhất đã quá 7 ngày thì lặng lẽ ghi bản mới (`reason 'weekly'`), giữ 8 bản gần nhất. Không có bất kỳ lời nhắc backup nào.
  - Tiêu chí tay: file tải về nhập lại được và bằng dữ liệu đang có.

- [x] **2.16 Rà độ mượt** — [UI] — cỡ 2 giờ
  - Đi qua mọi màn với chuẩn độ mượt ở đầu mục 5, trên laptop (kéo cửa sổ, zoom 80–200%) và điện thoại thật; so cảm giác với Track List. Sửa mọi chỗ giật, vỡ, nháy.

- [ ] **2.17 Chuyển hẳn sang v2** — [UI] — cỡ 1 giờ — CẦN KHANG XÁC NHẬN TRƯỚC KHI PUSH
  - Điều kiện: Khang đã học bằng v2 ở `/v2/` ít nhất 2 ngày liền không lỗi.
  - Các bước: (1) trên máy có dữ liệu v1 mới nhất, chạy màn chuyển dữ liệu lần cuối; (2) tạo bản v1 lưu trữ: thêm banner "Bản cũ, đã chuyển sang Recall" và ẩn khối đồng bộ bằng mã, gắn tag `v1-live-2`, sửa `V1_TAG`; (3) sửa `deploy.yml`: v2 ở `/vocab/`, v1 ở `/vocab/v1/`; (4) Supabase: tạo bảng `keepalive` 1 dòng cho `keepalive.yml` chạm vào, sửa `keepalive.yml` trỏ sang bảng đó; (5) khoá bảng cũ: `alter table public.vocab_sync enable row level security;` và xoá mọi policy của nó (liệt kê bằng `select policyname from pg_policies where tablename = 'vocab_sync'`).
  - SQL cho bước (4):
    ```sql
    create table public.keepalive (id integer primary key check (id = 1), at timestamptz not null default now());
    insert into public.keepalive (id) values (1);
    alter table public.keepalive enable row level security;
    create policy keepalive_read  on public.keepalive for select to anon, authenticated using (true);
    create policy keepalive_touch on public.keepalive for update to anon, authenticated using (id = 1) with check (id = 1);
    ```
  - KHÔNG tắt project Supabase, KHÔNG xoá `keepalive.yml`.
  - Tiêu chí tay: `/vocab/` là Recall; bằng publishable key không đọc, không ghi được `vocab_sync`; workflow keepalive chạy tay ra xanh.

Khối lượng khoảng 29 giờ. Nếu trễ, cắt theo thứ tự: 2.13b (và 2.13a nếu chưa làm) → phần "deck đã xoá" và bản sao hằng tuần của 2.15 → chế độ Viết. Mốc tham khảo để dừng thêm tính năng và chỉ làm 2.17: 28/11.

---

## 6. Phase 3 — lâu dài (chưa lên task; mỗi mục cần Khang duyệt trước khi làm)

- Luyện offline: service worker để mở app không cần mạng, xem/học thẻ từ bản lưu sẵn, không ghi tiến độ.
- Tên miền `.id.vn` (kiểm tra phí gia hạn sau kỳ miễn phí).
- Tính năng AI: nút tự điền nghĩa và câu ví dụ, chấm bài dịch. Khi làm phải có: lưu dần + bỏ qua mục đã xong, thử lại khi bị giới hạn tốc độ, API key trong `.env` + `.gitignore`, cách soát khoảng 20 kết quả, ước tính chi phí + hạn mức chi.
- Chuyển từ v1 sang: Dịch đoạn văn, chế độ Thẻ (flashcard), quản lý nhiều project.
- Các ĐỀ XUẤT logic (CHƯA duyệt, chưa áp dụng):
  - **FSRS**: lịch ôn theo TỪNG TỪ bằng thuật toán FSRS thay cho lịch theo deck.
  - **A**: ôn trễ mà vẫn đạt thì nhảy 2 mốc.
  - **C**: trượt thì hôm sau thi lại mới tính lên mốc.
  - **D**: bài ôn trộn hằng tuần cho các deck đã xong +16.
  - **F**: gợi ý "gõ nhầm?" khi đáp án lệch 1 ký tự.
  - **G**: loại câu hỏi nghe rồi gõ.
  - **I**: nhắc giờ học cố định (thông báo).
  - Đã bỏ: B (vòng vá lỗi sau Kiểm tra), E (giới hạn số từ mỗi deck), H (tự dùng băng).

**Khang ghi thêm 15/11 (mục 1–6 ĐÃ LÀM ngày 24/12, xem ghi chú P3.1–P3.6 ở mục 9; mục 1–6 là việc Khang muốn có, mục 7 là ĐỀ XUẤT chưa duyệt):**

1. **Kho từ vựng.** Khang nạp file `C:\Kingston\Vibe-coding\Vocab-app\kho-tu-vung.txt` (mỗi dòng `từ<Tab>nghĩa`; file này KHÔNG đưa lên repo). Khi kho deck mới hết mà hôm đó cần deck mới, app tự lấy ngẫu nhiên 15 từ trong kho tạo deck mới và xoá các từ đó khỏi kho; bỏ qua từ đã có trong deck khác; hôm đó đã có deck mới thì không tạo. Kho còn dưới khoảng 3 deck thì báo "sắp hết kho". Học hết kho thì hiện màn chúc mừng lớn.
2. **Thẻ yếu.** Thẻ còn sai ở lần ôn +16 không xong vòng cùng deck, mà tách vào deck "Thẻ yếu" do app tự tạo, chạy lịch ôn riêng.
3. **Chế độ quay lại.** Nghỉ từ 3 ngày trở lên thì ngày đầu chỉ đưa 1 deck, chọn deck dễ đạt nhất (thuộc nhiều nhất), lời chào nhẹ, ẩn bớt số ngày trễ, hiện chuỗi dài nhất; từ hôm sau quay về thứ tự ưu tiên thường.
4. **Gợi ý "Học lại".** Deck trễ quá 3 lần khoảng ôn của mốc hiện tại thì gợi ý "Học lại" trước khi Kiểm tra.
5. **Dịch đoạn văn.** Bản copy-paste không cần API, chọn được deck cụ thể và có gợi ý sẵn. Bản gọi AI (đặt câu, chấm câu) để sau.
6. **Keepalive.** Đang chạy 5 ngày/lần; thêm việc tự commit mỗi tháng để GitHub không tắt workflow khi repo lâu không có commit.
7. **ĐỀ XUẤT, Khang chưa duyệt:** mỗi tuần một bài trộn khoảng 20 câu từ các deck đã xong vòng, tính là một lượt. (Là bản cụ thể hơn của đề xuất **D** ở trên.)

**Rủi ro đã chấp nhận (Khang 15/11):** ngày học offline không tính streak.

---

## 7. Luật nào nằm ở đâu

| Luật (nguồn: `HANDOVER.md`, `RULES.md`, Khang 13/11) | Code | Test |
|---|---|---|
| Import không mất gì: mọi deck, thẻ, điểm, lịch sử, `_prevStreak` | `logic/migrate.js` | `migration` |
| Không lặng lẽ đè bản mới bằng bản cũ; so lượt trả lời + ngày học, không chỉ số thẻ | `logic/migrate.js` `compareFreshness`, `logic/store.js` (`rev`), SQL `save_state` | `migration`, `store` |
| Luôn có bản sao trước khi thay thế | `logic/store.js`, bảng `snapshots` | `store` |
| "Xoá sạch" phải ra trống thật, không nhúng deck vào code | `logic/migrate.js` (`emptyState`), gỡ `SNAPSHOT` | `migration` |
| Ngày là ngày lịch dạng chuỗi; ngày mới lúc 4h sáng Asia/Bangkok | `logic/dates.js` | `dates` (trong `migration.test.js`) |
| Mốc 0, +1, +3, +7, +16 tính từ `anchor` | `logic/schedule.js` | `schedule` |
| Ôn trễ thì dời `anchor` theo số ngày trễ | `applySessionResult` | `stage` |
| Gãy nhịp không reset: giữ mốc; ôn trễ hơn 2 ngày là lượt phục hồi (đạt thì lên, trượt lùi 1 mốc, không về 0, ôn lại mai) | `deckStatus`, `applySessionResult` | `schedule`, `stage` |
| Tối đa 1 mốc mỗi deck mỗi ngày | `applySessionResult` | `stage` |
| Học sớm deck chưa bắt đầu thì hôm đó là Ngày 1; học thêm deck chưa đến hạn không làm lệch lịch | `applySessionResult` | `stage` |
| Deck đã từng học không bao giờ là "mới" | `hasStudied`, `deckStatus` | `schedule` |
| Tối đa 3 ôn + 1 mới mọi lúc; thứ tự ưu tiên; không bỏ mốc +1 | `planToday` | `schedule` |
| Trần 3 ngày; van an toàn hơn 4 deck trễ | `planToday` | `schedule` |
| Nhịp học và "từ mới cứ N ngày một lần" | `logic/pace.js` | `pace` |
| Lên mốc (c): deck mới qua Học, ôn qua Kiểm tra đạt KPI; flashcard không lên mốc | `applySessionResult`, `learnedToday` | `stage` |
| Thuộc 1 chiều = 2 lần đúng liên tiếp; thuộc thẻ = cả 2 chiều; thuộc deck = mọi thẻ | `logic/mastery.js` | `mastery` |
| Kiểm tra đạt khi ≥ KPI; bài tính mốc = đủ thẻ × 2 chiều | `logic/session.js`, `applySessionResult` | `session`, `stage` |
| Hai chiều của một từ cách nhau ≥ 8 câu | `buildTest` | `session` |
| Người học chọn loại câu cho từng chiều | `buildTest` | `session` |
| Chuẩn hoá đáp án; nhiều đáp án tách `/` `,`; tiếng Việt bỏ dấu, `đ → d`; một nghĩa là đủ | `logic/answers.js` | `answers` |
| Typo đếm riêng; "Tôi đã gõ đúng" hoàn lại; sai thì gắn sao | `logic/answers.js` | `answers` |
| Bàn phím tiếng Việt ở ô tiếng Anh: không chấm sai | `keyboardMismatch` | `answers` |
| Không hiện từ và nghĩa cùng lúc trước khi trả lời | `logic/session.js` + màn Học/Kiểm tra | `session` + tiêu chí tay |
| Lưu sau mỗi câu; thoát giữa chừng không mất; "Học tiếp" | `logic/session.js`, `logic/store.js` | `session`, `store` |
| Chỉ cần bàn phím: `1–4`, `Enter`, `\`, `Space` | màn Học/Kiểm tra | tiêu chí tay |
| Tắt tiếng toàn cục, nhớ theo máy, không theo dõi | `v2/src/audio.ts` | tiêu chí tay |
| Streak: 7 luật + băng + cứu | `logic/streak.js` | `streak` |
| Tiến độ chi tiết từng deck | `deckProgress` | `mastery` |
| Định dạng nhập `từ: nghĩa` hoặc `từ<Tab>nghĩa`; cảnh báo từ trùng deck khác | `logic/decks.js` | `decks` |
| Deck xong Ngày 1 tự đổi tên thành `DDMM`; ôn không đổi; trùng thêm `b`, `c`… | `day1Name`, `renameOnDay1`, `logic/store.js` (`sessionDone`) | `decks`, `store` |
| Mỗi người chỉ đọc/ghi dữ liệu của mình | SQL RLS | tiêu chí tay 2.3, 2.17 |

---

## 8. Không làm, rủi ro, mốc thời gian

**Không làm trong v2**: nhiều người dùng; gọi AI API; FastAPI hay backend riêng; game; nút Đẩy lên/Kéo về; nhập xuất JSON bằng tay (trừ lần chuyển dữ liệu và nút "Tải bản sao"); lời nhắc backup; giới hạn số từ mỗi deck; theo dõi thẻ học lúc tắt tiếng; trường từ loại; bất kỳ ĐỀ XUẤT logic nào ở mục 6.

**Rủi ro**
| Rủi ro | Cách giảm |
|---|---|
| Tách `app.js` (1.3) làm hỏng v1 | Cắt nguyên khối, không sửa khi cắt; checklist tay; chưa push nên lùi lại bằng Git dễ dàng. |
| Push Phase 1 làm hỏng dữ liệu thật | Chỉ thêm trường, không đổi trường cũ; Khang xuất backup v1 trước khi push; tag `v1-live-1`. |
| Máy còn code v1 cũ trong cache ghi đè trường mới qua đồng bộ bằng mã | Sau khi push, tải lại cứng trên mọi máy trước khi học. |
| Thử ở máy mà nhập mã đồng bộ thì dữ liệu thử lên mây thật | Checklist ghi rõ: KHÔNG nhập mã đồng bộ khi thử ở `127.0.0.1`. |
| Phase 2 quá tải | Thứ tự cắt ở cuối mục 5; v1 đã vá vẫn dùng tốt nên không có áp lực phải chuyển. |
| Supabase tạm dừng khi nghỉ học hơn 1 tuần và repo im hơn 60 ngày (GitHub tự tắt workflow theo lịch) | Vào Dashboard bấm Restore; dữ liệu không mất. Có bản `snapshots` và nút "Tải bản sao". |
| Bảng `vocab_sync` cũ ai cũng ghi được cho tới 2.17 | Đã tồn tại từ tháng 8; khoá ở 2.17. |
| Làm công cụ thay vì học | Học xong hôm đó mới code. |

**Mốc thời gian (tham khảo)**: Phase 1: 13/11. Phase 2: 14/11 → 21/11, mốc dừng thêm tính năng 28/11. Phase 3: không hạn.

---

## 9. Câu hỏi mở và ghi chú khi làm

(Người thực thi ghi vào đây: chỗ đặc tả chưa rõ, kết quả rà checklist, việc cần Khang quyết.)

**Task 1.1 (13/11)**
- So `index.html` của clone với bản bàn giao: 5 đoạn khác, tất cả là phần THÊM của bản vá 11/11, không có gì ở trang thật mà bản bàn giao thiếu. Bốn đoạn đúng danh sách (`SNAPSHOT`, `normalize`/`summarize`/`load`, nhập backup, hoàn tác). Đoạn thứ năm KHÔNG có nhãn `FIX 11/11`: 2 dòng trong `pullCloud` (kéo từ mây về thì chạy qua `normalize`, hỏng thì báo "Dữ liệu trên mây hỏng"). Người thực thi coi đây là cùng bản vá (lời chú thích của `normalize` ghi rõ nguồn "đám mây") nên làm tiếp. **Khang xem lại trước khi cho push (1.8); nếu không đúng ý thì báo.**
- `emptyState()` trong `logic/migrate.js` đặt KPI mặc định 90 theo mục 1 ("app trống mặc định 90"); `seed()` của v1 trong `index.html` vẫn là 80, chưa đụng. Với file thật không ảnh hưởng (đã có `kpi: 90`).
- Số thẻ từng deck ở Phụ lục A khớp file JSON (đã có test).
- Môi trường: Node 24.22.1, Vitest 5.1.0. Git ở máy này bật `core.autocrlf`, nên có cảnh báo "LF will be replaced by CRLF": vô hại, trong repo vẫn là LF.

**Task 1.3 (13/11)**
- Ngoài 4 hàm ghi trong task, đã xoá thêm `restoreResetDecks` (bản vá một lần 06/10) vì nó gọi `spreadDecks`, tức là cũng dời lịch. Với file thật nó không còn chạy (`fix0610: true`). `repairEarlyLearn` giữ nguyên.
- Trạng thái trung gian tới hết task 1.6: lên mốc vẫn đi qua `setStatus`/`advanceStage` cũ, nên deck trễ hơn 2 ngày (kiểu cũ gọi là "broken") làm xong chưa lên mốc. Task 1.6 thay bằng `applySessionResult`. Không dùng bản ở giữa 1.3 và 1.6 để học thật.
- Màn Học phần: deck `stageIdx 0` đã học dở hiện "Đang học dở" (task chỉ liệt kê 4 nhãn, không có nhãn cho trường hợp này).
- "Lấy từ hôm nay" ở tab Dịch đoạn văn = thẻ của `reviews` + `fresh` (không gồm `more`, `stock`, deck đã xong).
- Tiêu chí tay: người thực thi chạy bằng Chrome headless (nhập file thật qua đúng nút Nhập backup, ngày học 13/11): Hôm nay ra `2108`, `1708`, `2008` + mới `2208`, chờ thêm `1608`, kho `3108`, `0209`, `1109`, dòng cổng `ceiling`; 5 tab mở được; tải lại không đổi thứ tự, `S.sets` bằng đúng file JSON; "Học thêm" deck kho vào được màn Học. Console không có lỗi JavaScript; chỉ có 404 `favicon.ico` (có từ trước, trang chưa bao giờ có favicon).

**Task 1.6 (13/11)**
- **Khang xem lại:** đã xoá thêm `repairEarlyLearn` (bản vá 16/09, không nằm trong danh sách xoá của task). Lý do: nó tự đưa deck `stageIdx 0` lên mốc 1 khi mọi thẻ từng đúng trước `anchor`, tức là một đường lên mốc khác với mục 3.3 (ví dụ deck kho làm Kiểm tra trượt hôm nay thì hôm sau tự lên mốc 1, trái với "deck kho + Kiểm tra trượt → không đổi mốc"). Mục 3 ghi "chỗ nào mục này nói khác v1 thì mục này thắng". Với file thật hàm này không làm gì. Nếu Khang muốn giữ thì báo, khôi phục từ Git được.
- Cũng xoá `finishQuiz` (code chết, chỉ gọi `completeStudy`), `dayCount`, `addAnswer`, `dayFull`, `DAY_FULL` (cách đếm ngày cũ, không còn ai dùng).
- Đổi thứ tự ở 6 chỗ chấm bài: `bumpCard` trước rồi mới `touchActivity`, để `avail` tính SAU khi deck đã cập nhật (mục 3.4).
- **Quan sát, chưa đổi luật:** deck mới học dở (`stageIdx 0`, đã có câu trả lời) tính `late` theo `anchor` cũ đúng như mục 3.2. Ví dụ `2208` (`anchor` 11/11) học 7 thẻ ngày 13/11 thì hiện "HỌC TIẾP · trễ 2d" và được đếm vào số deck trễ, nên dòng cổng đổi thành "đang có 5 deck ôn trễ (hơn 4)". Không ảnh hưởng thứ tự (deck học dở luôn đứng đầu) nhưng chữ hơi lạ. Nếu Khang muốn deck học dở không tính trễ thì cần sửa mục 3.2.
- Banner nhắc xuất backup 7 ngày của v1 vẫn còn (task không yêu cầu bỏ; "không nhắc nhở" là quyết định cho v2). `seed()` của v1 vẫn KPI 80.
- `index.html`: thêm chỗ cho dòng trạng thái streak và "🧊 băng" ở header; 3 chỉnh CSS nhỏ để dòng deck không vỡ chữ ở 375px (`.pill`, `.setrow .meta` không xuống dòng giữa chữ, `.setrow` cho phép xuống hàng).
- Màn Kết quả luôn nói rõ: lên mốc / lùi mốc / chưa đạt KPI / còn N thẻ / deck đã xong lượt hôm nay / deck chưa đến hạn, kèm một dòng streak.

**Task 1.7 (13/11): kết quả rà Phụ lục B**

Cách rà: người thực thi điều khiển Chrome headless (không phải Khang bấm tay), mở `http://127.0.0.1:5173`, nhập file JSON thật qua đúng nút Nhập backup, KHÔNG nhập mã đồng bộ, ngày học 13/11. Mỗi câu hỏi được trả lời qua giao diện thật (bấm đáp án, gõ ô nhập). Rà ở cửa sổ 1100px và ở bề rộng điện thoại 375px. Chưa rà trên điện thoại thật và chưa nghe thử tiếng: phần đó Khang thử.

| # | Mục | Kết quả |
|---|---|---|
| 1 | Console không lỗi; 5 tab mở được | Đạt. Không có lỗi JavaScript. Chỉ có 404 `favicon.ico` (có từ trước). |
| 2 | Hôm nay tối đa 4 deck, thứ tự, dòng giải thích | Đạt: `2108` (+3, trễ 2d), `1708`, `2008` (+7, trễ 2d), mới `2208`; dòng "Đã quá 3 ngày chưa có deck mới nên mở 1 deck mới dù còn bài ôn". |
| 3 | Hai mục gập, nút "Học thêm" | Đạt: "Đang chờ thêm (1)" = `1608`; "Kho deck mới (3)" = `3108`, `0209`, `1109`. |
| 4 | Lật hết flashcard deck đang chờ | Đạt: deck và `activity` hôm nay không đổi gì. |
| 5 | Học hết một deck mới | Đạt: `2208` thành "✓ xong hôm nay", mốc 1, `anchor = startedAt = 13/11`, ôn kế 14/11, streak 0 → 1. |
| 6 | Học mẻ 7 thẻ của deck 25 thẻ | Đạt: deck chưa xong, Kết quả ghi "Còn 18 thẻ chưa đúng lần nào hôm nay". Học tiếp 3 mẻ 7 nữa (18 → 11 → 4 → 0) thì xong Ngày 1. |
| 7 | Kiểm tra deck ôn, đạt KPI | Đạt: `2108` +3 → +7, `anchor` dời 2 ngày (08/11 → 10/11), ôn kế 17/11, rời danh sách chờ, streak được tính. |
| 8 | Kiểm tra deck ôn, cố tình trượt | Đạt: `1708` (đang phục hồi) lùi +7 → +3, hẹn 14/11; `2008` (bỏ cờ phục hồi để thử) đứng yên trong hàng chờ; cả hai đều tính lượt. |

Thử thêm ngoài checklist:
- Thi lại deck đã xong hôm nay: không đổi mốc, chỉ thêm một dòng lịch sử.
- Tải lại trang sau khi học: Hôm nay giữ nguyên, các trường mới (`startedAt`, `history[].mode/stage`, `activity[day].by/d/a`) còn đủ.
- Streak đang nguy (dữ liệu giả 21 ngày rồi lỡ hôm qua): banner đỏ + nút "Dùng băng"; bấm xong đổi thành "Đã dùng băng: cần 1 lượt hôm nay"; làm 1 lượt thì streak 21 → 22, hết băng. Không băng: làm 2 lượt thì 5 → 6.
- Dòng nhịp học: "Chưa đủ dữ liệu để tính nhịp (cần 3 ngày)" với file thật; với dữ liệu giả ra "Nhịp hiện tại 0,9 lượt/ngày → từ mới cứ 6 ngày một lần. Làm thêm 1 lượt/ngày → 3 ngày một lần."
- 375px: không tràn ngang ở Hôm nay, Học phần, Học, Cài đặt.

**Việc của Khang trước task 1.8 (CHƯA push):**
1. Mở trang thật hiện tại → Cài đặt → Xuất backup, giữ file.
2. Tự thử theo Phụ lục B ở máy (`python -m http.server 5173 --bind 127.0.0.1` trong thư mục `vocab`).
3. Xem 3 chỗ người thực thi tự quyết ở trên: 2 dòng `pullCloud` không có nhãn `FIX 11/11` (task 1.1); xoá `restoreResetDecks` (1.3) và `repairEarlyLearn` (1.6); deck học dở hiện "trễ Nd" (1.6).
4. Trả lời đồng ý thì mới làm task 1.8 (push một lần).

**Khang duyệt (13/11, sau task 1.7)**
- Deck mới ĐÃ HỌC DỞ còn tính là trễ (theo `anchor`) cho tới khi xong Ngày 1 theo luật (c): giữ đúng mục 3.2, không đổi luật. Đã thêm 2 test khoá hành vi này trong `tests/schedule.test.js`. Vì số deck trễ có thể gồm deck mới học dở, chữ dòng cổng đổi từ "deck ôn trễ" thành "deck trễ".
- Giữ 2 dòng `normalize` trong `pullCloud`, đã gắn nhãn `FIX 11/11`.
- Đồng ý xoá `restoreResetDecks` và `repairEarlyLearn`.
- Đồng ý push (task 1.8).

**Luật đổi tên deck (Khang 15/11)**
- Đã thêm mục 3.10, `logic/decks.js` (`day1Name`, `renameOnDay1`), `tests/decks.test.js`. Phần nối vào app nằm ở lệnh `sessionDone` của task 2.5.
- **Khang xem lại 5 chỗ người thực thi tự hiểu** (ghi ở mục 3.10): (1) ngày trong tên là ngày học, mốc 4h sáng; (2) chỉ đổi một lần, sau đó sửa tay được, deck cũ không đổi hồi tố; (3) trùng cả với deck cũ cùng `DDMM` năm trước; (4) hết `z` thì `-27`; (5) tên cũ không lưu lại, và v1 đang dùng hằng ngày KHÔNG tự đổi tên (deck xong Ngày 1 bằng v1 trong lúc chờ v2 vẫn giữ tên cũ). Muốn v1 cũng đổi tên thì phải vá `app.js` và ra tag `v1-live-2`: báo nếu cần.
- **Khang trả lời (15/11):** duyệt (1)–(5). KHÔNG vá v1; thay vào đó đổi tên bù lúc chuyển dữ liệu v1 → v2 cho deck xong Ngày 1 trên v1 từ 15/11 trở đi (`renameDay1OnImport`, mục 3.10, nối vào màn ở task 2.6). Người thực thi tự chọn: hai deck xong cùng ngày thì deck đứng trước trong danh sách nhận tên không hậu tố (v1 không ghi giờ xong nên không biết deck nào xong trước).

**Task 2.4 (15/11)**
- `decks` của `toV2` là MẢNG các deck (đúng thứ tự `sets`), dùng lại chính các đối tượng deck, không sao chép sâu.
- `toV1`: deck không có trong `deckOrder` (ví dụ vừa tạo ở máy khác) xếp cuối chứ không bị bỏ; id trong `deckOrder` mà không còn deck thì bỏ qua. Đặc tả không nói tới hai trường hợp này; chọn cách không bao giờ làm mất deck.
- `compareFreshness(a, b)` nhận hai bản dữ liệu dạng v1, trả về mảng `{ kind: 'cards' | 'answers' | 'last', a, b }` (đúng 3 phép so của v1); chữ cảnh báo tiếng Việt để màn chuyển dữ liệu (2.6) dựng.

**Task 2.7 (15/11)**
- `bumpCard`, `overrideRight` trong `logic/answers.js` là hàm THUẦN: trả về thẻ mới, không sửa thẻ truyền vào (v1 sửa tại chỗ). Phép tính giữ đúng v1. Gắn sao khi sai nằm ngay trong `bumpCard` (v1 để ở từng màn).
- Giữ đúng một hành vi của v1 có thể gây ngạc nhiên: chiều Việt→Anh KHÔNG nhận cả chuỗi (`lead to / result in` gõ nguyên chuỗi là sai, phải gõ một trong hai); chiều Anh→Việt thì nhận cả chuỗi. Đã có test khoá lại.
- `mix` xoay vòng theo thứ tự `write`, `mcq`, `tf` (đúng v1).
- Bài rút gọn (đặc tả chỉ ghi `count` và `answerIn`): `en`/`vi` hỏi tối đa `n` câu, không lặp thẻ; `both` lấy `count` câu đầu của một bài đủ, nên chưa quá `n` câu thì không lặp thẻ, quá `n` mới hỏi chiều còn lại và vẫn giữ khoảng cách, tối đa `2n`. `count` thiếu hoặc ≤ 0 → bài rỗng.
- Thêm hai hàm phụ có export: `shuffled(arr, rng)`, `minGap(n)`.

**Task 2.5 (15/11)** — hình dạng cụ thể mà các task giao diện (2.6 trở đi) phải theo:
- `createStore({ backend, storage, newId, today, isOnline })` → `getState()`, `getStatus()`, `subscribe(fn)`, `load()`, `dispatch(cmd)`, `startSession()`, `flush()`, `replaceAll(data, reason)`. `logic/store.js` không tự đụng `localStorage`, mạng hay giờ máy: tất cả truyền vào.
- **Backend phải có** (viết ở 2.6, `supabaseBackend.ts`): `load()` → `{ meta, metaRev, decks: [{ id, data, rev, deleted }] }` (tài khoản trống: `{ meta: null, metaRev: 0, decks: [] }`; `deleted` = `deleted_at` khác null; phải trả CẢ deck đã xoá); `save(meta, metaRev, rows)` gọi `save_state`, ném lỗi có `code = 'REV_CONFLICT'` khi rev lệch (mọi lỗi khác store coi là lỗi mạng); `snapshot(reason, data)` ghi một dòng `snapshots`.
- State là `{ meta, decks, deleted }`: `decks` là deck chưa xoá (theo `deckOrder`), `deleted` là deck xoá mềm (để màn Cài đặt khôi phục).
- `dispatch` chỉ cho lệnh vào outbox, KHÔNG tự gửi. Giao diện gọi `flush()` sau mỗi lệnh, khi `online`, khi focus, mỗi 30 giây. Gọi chồng lên nhau chỉ chạy một lượt.
- Trường của từng lệnh: `answer { deckId, cardId, dir, ok, typo? }`, `override { deckId, cardId, dir }`, `sessionDone { deckId, mode, pct, full? }`, `useFreeze {}`, `star { deckId, cardId, starred }`, `deckUpsert { deck }`, `deckDelete { deckId }`, `settings { patch }`. Store tự gắn `id` và `day`.
- Người thực thi tự quyết (đặc tả không ghi):
  - `deckUpsert` với deck ĐÃ CÓ chỉ đổi tên và nội dung thẻ (`term`, `def`, `note`, thêm/bớt/đổi thứ tự thẻ); mốc, lịch, lịch sử, điểm từng thẻ, sao luôn giữ theo bản đang có. Lý do: bản soạn mở từ trước không được đè mất kết quả học ở máy khác. `deckUpsert` với id của deck đã xoá = khôi phục.
  - `override` không cộng thêm câu vào hoạt động (đúng v1).
  - Lệnh trỏ tới deck/thẻ không còn (máy khác đã xoá) thì vô hiệu, không báo lỗi.
  - Phiên offline: `startSession()` xem mạng lúc BẮT ĐẦU phiên. Offline thì cả phiên không ghi, kể cả khi mạng có lại giữa chừng. Lệnh ngoài phiên (sửa deck, cài đặt) lúc offline vẫn vào outbox và gửi khi có mạng.
  - `replaceAll`: tải bản server mới nhất, ghi bản sao (gồm cả lệnh đang chờ), rồi mới thay. Deck cũ không có trong dữ liệu mới thành xoá mềm (khôi phục được). Lệnh đang chờ bị bỏ. Gặp xung đột lúc ghi thì báo lỗi `conflict` để người dùng bấm lại, không tự thử lại.
  - Xung đột liên tục quá 3 lần tải lại: `flush` trả `{ ok: false, error: 'conflict' }`, lệnh ở lại outbox.
- "Học tiếp" (phiên dang dở): store không giữ; trạng thái phiên tuần tự hoá ở task 2.8, giao diện lưu theo máy.

**Task 2.8 (15/11)** — hình dạng mà màn Học / Kiểm tra (2.10, 2.11) phải theo:
- Mở phiên: `startLearn(cards, { deckId, dir, mcq, write, batch }, today, seed)`, `startWrite(cards, { deckId, dir }, seed)`, `startTest(cards, { deckId, full, count, answerIn, typeProd, typeRecog }, seed)`. Trạng thái trả về là JSON thuần: lưu nguyên vào `localStorage` để "Học tiếp".
- Mỗi bước: `sessionQuestion(state, cards)` (câu để vẽ, không kèm đáp án), `sessionAnswer(state, cards, input)`, `sessionNext(state, cards)` (nút "Tiếp"), `sessionOverride(state, cards)` (phím `\`), `sessionSummary(state)` (tiến độ, kết quả, danh sách câu sai). `input`: chuỗi (tự luận), chỉ số lựa chọn từ 0 (trắc nghiệm), `true`/`false` (đúng/sai).
- Ba hàm thao tác trả về `{ state, cmds, feedback }`. Giao diện đưa từng phần tử `cmds` vào `dispatch` của phiên (`store.startSession()`), rồi `flush()`. Lệnh `sessionDone` tự có trong `cmds` của câu cuối.
- Giữ đúng v1:
  - Học, trắc nghiệm: ghi ngay đúng/sai. Học, tự luận sai: hiện đáp án, CHƯA ghi; "Tiếp" mới ghi sai; phím `\` là "gõ nhầm phím" (tính đúng, đếm typo).
  - Viết: sai thì ghi sai rồi bắt gõ lại; gõ lại đúng không cộng điểm; phím `\` là "Tôi đã gõ đúng" (hoàn lại, cộng điểm).
  - Xếp lại hàng đợi Học: sai gặp lại sau 2 câu, đúng chưa đủ bước gặp lại sau 3 câu.
- Khác v1, theo mục 3.8 / task 2.11: Kiểm tra sai ở MỌI loại câu đều dừng lại hiện đáp án, chờ "Tiếp" (v1 tự nhảy sau trắc nghiệm và đúng/sai).
- Người thực thi tự quyết:
  - "Tôi đã gõ đúng" chỉ có ở câu tự luận; trắc nghiệm và đúng/sai sai thì chỉ có "Tiếp" (như v1).
  - Đáp án nhiễu của trắc nghiệm và đúng/sai bỏ mọi thẻ trùng nghĩa với đáp án đúng theo cả hai phía (v1 lấy ngẫu nhiên, có thể ra hai lựa chọn cùng đúng). Deck dưới 4 thẻ thì ít lựa chọn hơn.
  - Nhắc bàn phím tiếng Việt (`keyboardMismatch`) nằm trong `sessionAnswer`: trả `feedback = { keyboard: true }`, không chấm, không đổi trạng thái; áp dụng cả lúc gõ lại ở chế độ Viết.
  - Thẻ của câu hiện tại bị xoá khỏi deck giữa phiên: `sessionQuestion` trả `null`, không sập; giao diện nên kết thúc phiên.
- **Khang duyệt (15/11)** mọi chỗ tự quyết ở 2.5 và 2.8.

**Task 2.12a (15/11)**
- `deckProgress(set, today, kpi = 90)`: thêm tham số thứ ba `kpi` (mục 3.7 cần KPI để biết bài nào "đạt" nhưng chữ ký không có). Giao diện truyền `meta.settings.kpi`.
- `lastTest`, `bestTest`, `lastWrite` là `{ date, pct }` hoặc `null`; `bestTest` hoà điểm thì lấy lần gần nhất. `stagesPassed[i]` là `{ passed, date }`.
- Ngày qua mốc Mới: lấy `startedAt` nếu có (xong Ngày 1 bằng Học thì không có bài Kiểm tra nào), không thì bài Kiểm tra `stage 0` đạt KPI. Deck lùi mốc rồi qua lại: lấy lần qua cuối.
- Phiên Viết ghi `history` nằm trong lệnh `sessionDone` của `logic/store.js` (không đụng `applySessionResult`): mỗi phiên Viết làm HẾT một lượt là một dòng `{ date, pct (làm tròn), mode: 'write' }`, kể cả khi deck không đổi mốc.
- **Hệ quả cần biết:** `startedDay` (mục 3.2) lấy ngày sớm nhất trong `history`. Deck mới mà làm hết một lượt Viết nhưng CHƯA xong Ngày 1 (còn thẻ sai) thì từ nay có `history`, nên được tính là "đã bắt đầu deck mới hôm đó" khi xét trần 3 ngày. Trước đây trường hợp này không tính. Người thực thi thấy hợp lý (đúng là vừa bắt đầu một deck mới) nên không sửa mục 3.2; Khang không đồng ý thì báo. **Khang duyệt 15/11.**

**Task 2.14a (15/11)**
- `streakEvents(before, after)`: giao diện gọi `computeStreak` trước và sau mỗi lệnh rồi đưa hai kết quả vào. `before` là `null` (lần đầu mở app) thì không có hiệu ứng. Số giảm hoặc đứng yên: mọi cờ `false`.
- `freezeEarned` = số băng sau lớn hơn trước. Trường hợp hiếm không báo: dùng băng đúng ngày chạm bội số 21 (mất 1, nhận 1, số băng không đổi).

**Task 2.13a (15/11)**
- `parseCards(text)` → `{ cards: [{ term, def }], bad, badLines }`. Thẻ chưa có `id`: màn soạn deck (2.13b) tự gắn id rồi phát lệnh `deckUpsert`. Nhận cả `từ: nghĩa` lẫn `từ<Tab>nghĩa` (Khang 15/11: Quizlet xuất ra dùng Tab): mỗi dòng tự xét, dòng có Tab thì tách ở Tab đầu tiên (dấu `:` bên trong giữ nguyên), không có Tab thì tách ở dấu `:` đầu tiên. Không tự bỏ dòng trùng trong chính danh sách dán.
- `findDupTerms(cards, decks, skipDeckId)` → `[{ term, deck, deckId }]`, chuyển từ v1: so NGUYÊN chuỗi từ theo `norm` (`lead to` không trùng `lead to / result in`), mỗi từ báo một lần, deck đứng trước được báo. `decks` truyền `state.decks` (deck đã xoá không tính).
- Thêm `dropDupTerms(cards, dups)` cho nút "bỏ từ trùng".

**Hết Đợt A (15/11).** Mọi logic của v2 đã có trong `logic/` kèm test (`npm test`: 366 test). Task kế tiếp theo thứ tự là 2.1 (khung v2), đầu Đợt B.
- **Khang duyệt (15/11)** các chỗ tự quyết ở 2.12a, 2.14a, 2.13a; riêng `parseCards` sửa lại để nhận cả Tab (đã làm, có test).

**Task 2.1 (15/11)**
- Phiên bản cài: Vite 8, React 19, TypeScript 7, `@vitejs/plugin-react` 6. `npm run dev` chạy ở `http://127.0.0.1:5174` (5173 để cho v1). `npm run build` ra `dist/` (đã có trong `.gitignore`).
- File ngoài danh sách của task, thêm vì cần:
  - `vitest.config.js`: Vitest mặc định đọc `vite.config.ts` (root là `v2/`) nên sẽ không thấy `tests/`; file này giữ `npm test` chạy ở gốc repo.
  - `tsconfig.logic.json`: bật `checkJs` + strict cho `logic/` ra khoảng 200 lỗi, gần hết là "tham số ngầm định any" (dữ liệu deck cố ý để `any`). Nên tách: `tsconfig.json` strict cho `v2/` (vẫn đọc kiểu JSDoc của `logic/`), `tsconfig.logic.json` kiểm `logic/` với `checkJs` nhưng không strict. `npm run build` chạy cả hai. Đã sửa 5 chú thích kiểu lệch trong `logic/schedule.js`, `session.js`, `store.js` (chỉ chú thích JSDoc, không đổi hành vi; 371 test vẫn xanh).
  - `v2/src/router.ts`, `v2/src/theme.ts`, `v2/public/favicon.svg`.
- Màn Cài đặt đã có sẵn nhóm chọn Sáng / Tối / Theo máy (cần có để thử tiêu chí "đổi sáng/tối không nháy"); nhớ theo máy ở `localStorage` `recall.theme`, không đồng bộ.
- Màn Hôm nay hiện ngày học lấy từ `logic/` (`studyDay`), để chắc v2 nhập được `logic/` qua Vite.
- Tiêu chí tay: người thực thi chạy bằng Chrome headless trên `npm run dev` (không phải Khang bấm tay), 86 mục kiểm đều đạt:
  - Bề rộng 320, 360, 480, 600, 719, 720, 721, 900, 1024, 1280, 1600px: không tràn ngang; dưới 720px thanh điều hướng nằm dưới, từ 720px là cột trái; vùng bấm ≥ 44px; chữ không bị cắt.
  - Zoom 200% (mô phỏng bằng bề rộng CSS còn một nửa: 640px và 320px) và 80%: dùng được.
  - Back / Forward đi đúng màn, tiêu đề tab đổi theo; hash lạ về Hôm nay.
  - Sáng/tối: đổi được, tải lại vẫn giữ, theme đã đặt trước khi `<body>` được vẽ; "Theo máy" đổi theo hệ điều hành; `prefers-reduced-motion` rút gọn hiệu ứng.
  - Console không lỗi.
- Chưa thử: điện thoại thật, và kéo cửa sổ bằng tay để xem có giật không (headless chỉ đo từng bề rộng rời). Phần này Khang xem giúp khi mở `npm run dev`.
- **Khang duyệt 2.1 (15/11).**

**Task 2.2 (15/11): đã viết xong và thử ở máy, CHƯA push, chờ Khang**
- File: `.github/workflows/deploy.yml`, `V1_TAG` (`v1-live-1`), thêm `scripts/build-site.mjs` (lệnh `npm run site`: dựng `_site/` gồm v1 lấy thẳng từ tag + bản build v2 ở `_site/v2/`; workflow và máy mình dùng chung một script). `_site/` đã vào `.gitignore`.
- Workflow dùng **Node 22**, không phải Node 20 như task ghi: Vitest 5 cần Node ≥ 22.12, Vite 8 cần ≥ 20.19. Đã sửa `engines` trong `package.json` thành `>=22.12` (máy Khang đang là Node 24).
- Sửa một lỗi của 2.1 lộ ra khi thử bản BUILD: chuyển màn không đưa focus về tiêu đề (bản dev che mất vì StrictMode chạy effect hai lần). Đã sửa trong `v2/src/App.tsx`.
- Đã thử ở máy (`npm test` với `CI=true` → `npm run build` → `npm run site`, rồi phục vụ `_site/` dưới đường dẫn `/vocab/` như GitHub Pages, kiểm bằng Chrome headless):
  - 8 file v1 trong `_site/` khớp từng byte với tag `v1-live-1`; 4 file đã so với trang thật đang chạy cũng khớp. `_site/logic/` chỉ có 6 file của v1 (không có `answers.js`, `store.js`…).
  - `/vocab/`: v1 mở được, nạp đủ `logic/`, 5 tab, không lỗi JavaScript. `/vocab/v2/`: 86/86 mục kiểm của 2.1 đạt trên bản build.
  - Đường lui: phục vụ thẳng thư mục gốc ở HEAD (giống Pages kiểu "Deploy from a branch" sau khi push) thì v1 vẫn mở được, không lỗi.
- Chưa làm được ở máy: chạy workflow thật trên GitHub (Ubuntu), và đọc cấu hình Pages hiện tại (máy không có `gh`).
- **Thứ tự cho Khang:** (1) xuất backup v1; (2) Settings → Pages → Source = GitHub Actions; (3) `git switch main`, `git merge --ff-only phase-2`, `git push origin main`; (4) tab Actions: workflow `deploy` xanh; (5) kiểm `/vocab/` và `/vocab/v2/`. Hỏng thì: Settings → Pages → Source = "Deploy from a branch", `main`, `/ (root)`. Xong mới tick 2.2.

**Task 2.2: đã deploy (15/11)**
- Khang đổi Settings → Pages → Source sang GitHub Actions và bảo push. Đã `git merge --ff-only phase-2` vào `main` rồi `git push origin main` (`f553b30..6143c6a`), không force. Workflow `deploy` chạy lần đầu xanh cả hai job `build` và `deploy`.
- Kiểm trên trang thật (người thực thi, bằng `curl` và Chrome headless):
  - `/vocab/`: 8 file v1 (`index.html`, `app.js`, 6 file `logic/`) khớp từng byte với tag `v1-live-1`; trang mở được, 5 tab, nạp đúng 6 file `logic/`, không lỗi JavaScript.
  - `/vocab/logic/answers.js` và `/vocab/logic/store.js`: 404 (v1 đang chạy bản đóng băng). `/vocab/PLAN.md`, `/vocab/package.json` cũng 404: trang thật giờ chỉ còn v1 và v2, không còn phục vụ cả repo.
  - `/vocab/v2/`: tiêu đề Recall, `index.html` khớp bản build ở máy, 86/86 mục kiểm của 2.1 đạt.
- Chưa kiểm được (trình duyệt headless là hồ sơ trống, không có dữ liệu của Khang): dữ liệu thật còn nguyên, màn Hôm nay đúng, đồng bộ bằng mã, và điện thoại. Khang xem giúp sau khi Ctrl+Shift+R.
- Từ đây: mỗi lần push `main` là một lần deploy (test đỏ hoặc build lỗi thì không deploy). v1 chỉ đổi khi sửa file `V1_TAG`. Theo mục 0 được push sau mỗi task; nhánh `phase-2` đã gộp hết vào `main`.
- **Khang xác nhận (15/11):** v1 và v2 trên trang thật ổn.

**Task 2.3 (15/11): code và SQL đã viết, CHƯA tick, chờ Khang làm phần Dashboard**
- File: `supabase/schema.sql`, `v2/src/supabase.ts`, `v2/src/screens/Login.tsx`; thêm `v2/src/auth.ts` (đọc phiên đăng nhập, đổi lỗi sang tiếng Việt), `supabase/check.sql` (tự kiểm RLS và `save_state` trong SQL Editor, mọi thay đổi thử tự huỷ). Thêm gói `@supabase/supabase-js` 2.119.
- `schema.sql` so với bản nháp ở mục 3.9: chạy lại được (`create table if not exists`, `drop policy if exists`); thêm `grant` trên 3 bảng cho `authenticated`; và trong `save_state`, dòng MỚI (rev 0) mà đã tồn tại thì báo `REV_CONFLICT` thay vì lỗi trùng khoá. Lý do: lần ghi đầu tiên đã vào server nhưng mất phản hồi thì lần gửi lại phải nhận `REV_CONFLICT` để store tải lại, nếu không sẽ kẹt mãi ở lỗi "mạng". Hành vi "chỉ ghi khi không ai ghi chen, xung đột thì không ghi dòng nào" giữ nguyên.
- **SQL chưa được chạy lần nào** (máy không có Postgres): `schema.sql` và `check.sql` mới được đọc soát. Lần chạy đầu trong SQL Editor nếu báo lỗi cú pháp thì gửi lại nguyên văn lỗi.
- App giờ có cửa vào: chưa đăng nhập chỉ thấy màn Đăng nhập (không có đăng ký); đăng nhập rồi mới thấy app. Cài đặt có thẻ Tài khoản (email + Đăng xuất). Phiên lưu ở `localStorage` `recall.auth`.
- Đã thử bằng Chrome headless trên `npm run dev` (19/19 mục đạt): màn đăng nhập ở 320–1280px; sai email/mật khẩu (gọi thật tới Supabase) → "Email hoặc mật khẩu không đúng."; mất mạng → báo lỗi mạng; có phiên đã lưu → vào thẳng app, tải lại vẫn ở trong; Đăng xuất → về màn đăng nhập, phiên bị xoá. Phần "có phiên" dùng một phiên GIẢ vì chưa có tài khoản thật: đăng nhập ĐÚNG bằng tài khoản thật chưa thử được.
- Trạng thái Supabase lúc viết (đọc bằng khoá công khai): 3 bảng mới chưa có; **đăng ký mới đang MỞ** (`disable_signup: false`), Khang cần tắt.
- Việc của Khang trong Dashboard, theo thứ tự: (1) Authentication → Users → Add user (email + mật khẩu, Auto Confirm); (2) tắt cho phép đăng ký mới; (3) SQL Editor: chạy `supabase/schema.sql`; (4) SQL Editor: chạy `supabase/check.sql`, mọi dòng phải `đạt`; (5) báo lại. Sau đó người thực thi kiểm từ ngoài bằng khoá công khai (đọc ra 0 dòng, ghi bị từ chối, đăng ký bị tắt) và Khang đăng nhập thử bằng tài khoản thật.

**Task 2.3: kiểm từ ngoài sau khi Khang làm phần Dashboard (15/11), CHƯA tick**
- Đọc bằng khoá công khai, không đăng nhập: `disable_signup: true` (đăng ký đã tắt); 3 bảng `decks`, `meta`, `snapshots` đã có và `select` ra 0 dòng. Tức là `schema.sql` đã chạy.
- CHƯA kiểm được: `insert` / `save_state` bằng khoá công khai bị từ chối (công cụ của phiên làm việc không cho người thực thi gửi lệnh ghi thử tới project thật). Khang kiểm bằng một trong hai cách: `supabase/check.sql` ra toàn `đạt`, hoặc dán vào console của trang v2 khi CHƯA đăng nhập đoạn ở cuối ghi chú 2.6 bên dưới.
- Còn lại để tick 2.3: Khang đăng nhập bằng tài khoản thật (vào app; tải lại vẫn ở trong; Đăng xuất về màn đăng nhập).

**Task 2.6 (15/11): code đã viết và thử bằng máy chủ GIẢ, CHƯA tick, chờ Khang thử bằng tài khoản thật**
- Làm 2.6 khi 2.3 chưa tick vì phần còn lại của 2.3 chỉ là việc Khang bấm tay; Khang thử cả hai trong một lần.
- File: `v2/src/data/supabaseBackend.ts`, `v2/src/data/useStore.ts`, `v2/src/screens/Import.tsx`; sửa `v2/src/App.tsx`, `v2/src/router.ts` (thêm màn `#/import`), `v2/src/styles/base.css`.
- Luồng mở app: đăng nhập → vẽ ngay từ bản lưu trên máy nếu có, đồng thời tải bản server. Tài khoản chưa có dữ liệu → mọi màn (trừ Cài đặt, để còn đăng xuất) là màn Chuyển dữ liệu. Không tải được mà máy cũng chưa có bản lưu → màn "Chưa tải được dữ liệu" + nút Thử lại, KHÔNG coi là tài khoản trống.
- Màn Chuyển dữ liệu: nguồn 1 `localStorage` `vocabvip.v1` (tự nhận nếu có), nguồn 2 file JSON. Thứ tự xử lý: `normalize` → `renameDay1OnImport` → hiện tóm tắt + danh sách đổi tên + các chỗ `normalize` đã đắp → bấm mới ghi (`store.replaceAll(toV2(...), 'before-import')`). Tài khoản đã có dữ liệu: hiện tóm tắt bản đang có, cảnh báo `compareFreshness`, và LUÔN phải tick xác nhận mới bấm được "Thay dữ liệu" (kể cả khi không cũ hơn); bản sao `snapshots` được ghi trước. Vào lại màn này từ Cài đặt → "Chuyển dữ liệu từ bản cũ".
- Người thực thi tự quyết (Khang xem lại):
  - Thêm sớm vài thứ ngoài danh sách file của task để tiêu chí tay thử được: ô **KPI** trong Cài đặt (thay đổi duy nhất phát được lệnh lúc này, dùng cho bài thử "đang chờ gửi"; thuộc 2.15), thẻ **Dữ liệu** trong Cài đặt (dòng "N học phần · N thẻ · N lượt trả lời · học gần nhất …" + trạng thái gửi), và màn Học phần liệt kê tên deck + số thẻ (2.12b sẽ làm lại).
  - Trạng thái gửi: nhãn nổi góc trên phải, chỉ hiện khi còn thay đổi chưa lên máy chủ ("Đang gửi…", "Mất mạng · N thay đổi đang chờ gửi", "Chưa gửi được · N thay đổi đang chờ gửi"); không chiếm chỗ nên không xê dịch bố cục.
  - Khi cửa sổ được focus mà không có gì chờ gửi thì tải lại bản server (không dày hơn 15 giây một lần), để máy đang mở sẵn thấy thay đổi của máy kia mà không cần tải lại trang.
  - Bản lưu trên máy (`recall.cache.v1`, `recall.outbox.v1`) gắn với một tài khoản (`recall.owner`); tài khoản khác đăng nhập trên cùng máy thì bản lưu và lệnh chờ của người trước bị bỏ, không bao giờ gửi vào tài khoản mới.
  - `supabaseBackend` không có phiên đăng nhập thì ném lỗi thay vì đọc: nếu cứ đọc, RLS trả 0 dòng và app sẽ tưởng tài khoản trống.
  - KPI nhận 50–100.
- Đã thử bằng Chrome headless trên `npm run dev`, 62/62 mục đạt. **Mọi yêu cầu tới Supabase bị chặn và trả lời bằng máy chủ giả trong bộ nhớ (cùng luật `rev` với `save_state`), phiên đăng nhập là phiên giả: chưa có lần nào chạy với Supabase thật.** Đã phủ: tài khoản trống → màn chuyển dữ liệu; file lạ bị từ chối; file thật ra "8 học phần · 175 thẻ · 713 lượt trả lời · học gần nhất 10/10/2026", chưa bấm thì chưa ghi; ghi xong server có 8 deck khớp từng byte với file, 27 `_prevStreak`, `deckOrder` đúng; tải lại và máy không có bản lưu thấy cùng dữ liệu; mất mạng đổi KPI → "1 thay đổi đang chờ gửi", có mạng tự gửi đúng 1 lần; lệnh chờ sống qua tải lại trang; rev lệch → tự tải lại, áp lại, không mất thay đổi của máy kia; nhập bản cũ hơn → cảnh báo, phải tick; bản sao `before-import` ghi trước khi thay; nhập bản thiếu deck → deck thừa thành xoá mềm; nguồn `vocabvip.v1` được nhận và không bị sửa; đổi tên bù `2208 → 1511`, `3108 → 1611` hiện trước khi ghi; máy chủ lỗi + chưa có bản lưu → báo lỗi chứ không mời chuyển dữ liệu; đổi tài khoản → bỏ bản lưu cũ; 320–1100px không tràn ngang; console không lỗi.
- Chưa thử: Supabase thật (đặc biệt `save_state` thật và lỗi `REV_CONFLICT` thật có đúng chữ để app nhận ra), điện thoại thật.
- **Việc của Khang** (`npm run dev` rồi mở `http://127.0.0.1:5174`; bản này CHƯA push nên trang thật `/vocab/v2/` chưa có):
  1. Khi chưa đăng nhập, dán vào console: `const {supabase:s}=await import('/src/supabase.ts'); console.log(await s.from('decks').select('*'), await s.from('decks').insert({id:'thu',data:{}}))` → dòng đầu `data: []`, dòng sau có `error`.
  2. Đăng nhập bằng tài khoản thật → thấy màn Chuyển dữ liệu → Chọn file JSON (file xuất từ v1 MỚI NHẤT, không phải file 11/11 nếu sau đó đã học thêm) → xem tóm tắt → "Chuyển vào Recall".
  3. Học phần: đủ deck. Cài đặt: dòng Dữ liệu đúng. Tải lại trang: vẫn vậy. Đăng xuất rồi đăng nhập lại: vẫn vậy.
  4. DevTools → Network → Offline, đổi KPI (ví dụ 90 → 89, Enter) → thấy "đang chờ gửi"; bỏ Offline → tự gửi, về "Đã lưu trên máy chủ."; đổi lại 90.
  5. Supabase Dashboard → Table Editor: `meta` 1 dòng, `decks` đủ số deck.
  6. Điện thoại chỉ thử được sau khi push (cần Khang cho phép push `main`, sẽ deploy v2 có màn đăng nhập lên `/vocab/v2/`; v1 ở `/vocab/` không đổi).
- **Khang xác nhận (15/11):** đã thử bằng tài khoản thật ở máy: chuyển đủ 8 deck, 175 thẻ; F5 và đăng nhập lại vẫn giữ nguyên. Duyệt 3 thứ thêm sớm (ô KPI, thẻ Dữ liệu, danh sách Học phần). Bảo tick 2.3 và 2.6, push `main`. Khang không nhắc tới bước 1 (ghi bằng khoá công khai bị từ chối) và bước 4 (mất mạng → chờ gửi) nên hai bước đó coi như chưa có kết quả với Supabase thật.

**Task 2.3 + 2.6: đã push và kiểm trang thật (15/11)**
- `git push origin main` (`6143c6a..670d153`, không force). Workflow deploy xong: `/vocab/v2/` phục vụ đúng bản build ở máy (có màn đăng nhập và chuyển dữ liệu).
- v1 không đổi: `index.html`, `app.js`, `logic/index.js`, `logic/schedule.js`, `logic/streak.js` trên trang thật khớp từng byte với tag `v1-live-1`; `/vocab/logic/store.js` và `/vocab/PLAN.md` vẫn 404.
- Chưa kiểm được (cần đăng nhập thật): đăng nhập trên trang thật và trên điện thoại thấy cùng dữ liệu. Khang xem giúp.

**Task 2.9 (15/11): màn Hôm nay**
- File: `v2/src/screens/Today.tsx`; sửa `v2/src/App.tsx`, `v2/src/router.ts`, `v2/src/styles/base.css`.
- Bố cục từ trên xuống: thẻ streak (ngọn lửa cam chỉ sáng khi hôm nay đã tính; số ngày; dòng trạng thái; "N băng" khi có) → banner "Học tiếp" (nếu có phiên dở) → thẻ việc đầu tiên với MỘT nút "Bắt đầu" → các deck còn lại của hôm nay + deck đã xong (✓ xong hôm nay) → dòng cổng deck mới + dòng nhịp học → hai mục gập "Đang chờ thêm (n)", "Kho deck mới (n)", mỗi dòng có "Học thêm".
- Deck chính = deck đầu của `reviews`, không có thì `fresh`. Số câu: deck ôn "Kiểm tra · 2n câu"; deck mới "Học · n thẻ"; deck mới học dở "Học · còn x/n thẻ" (x = số thẻ chưa đúng lần nào hôm nay).
- Chữ nhãn, dòng cổng, dòng nhịp lấy đúng của v1 đã vá (`HỌC MỚI`, `HỌC TIẾP`, `ÔN +N`, `· trễ Nd`, "Deck mới tạm dừng: còn N deck trễ"…).
- Người thực thi tự quyết (Khang xem lại):
  - Thêm đường dẫn `#/study/<id deck>`: mọi nút "Bắt đầu" / "Học thêm" / "Học tiếp" dẫn tới đó. Hiện là màn tạm ("Màn Học đang được làm"); task 2.10 và 2.11 thay bằng màn thật.
  - Banner "Học tiếp" đọc `localStorage` `recall.session.v1` dạng `{ deckId, mode, state }`. Chưa có gì ghi vào khoá này: màn Học (2.10) sẽ ghi. Phiên trỏ tới deck không còn thì không hiện banner.
  - Streak đang nguy: thẻ streak đổi nền đỏ nhạt và ghi "Streak đang nguy: hôm qua lỡ. Hôm nay còn thiếu N lượt (thiếu deck thì 20 câu thay 1 lượt)."; đã bấm băng thì "Đã dùng băng: cần N lượt hôm nay.". Nút **Dùng băng** CHƯA có (thuộc 2.14b).
  - Hết deck của hôm nay: thay thẻ nút chính bằng "Hôm nay xong rồi"; không có deck đến hạn và chưa làm gì: "Hôm nay không có deck đến hạn… Làm 20 câu bất kỳ để giữ streak".
  - `upcoming` (deck đã hẹn ngày ôn) không hiện ở Hôm nay: task không liệt kê; lần ôn kế nằm ở màn Học phần (2.12b).
- **Quan sát, chưa đổi luật:** deck mới HỌC DỞ (có câu trả lời nhưng chưa xong Ngày 1, chưa có `history`) không có `startedDay`, nên không tính là "đã bắt đầu deck mới" khi xét trần 3 ngày. Hệ quả thấy trên màn hình: `2208` học dở 7 thẻ hôm nay thì Hôm nay vừa có `2208` (HỌC TIẾP) vừa mời thêm deck mới `3108` (lý do `ceiling`). Đúng theo chữ của mục 3.2; nếu Khang muốn deck học dở chặn việc mời deck mới khác thì cần sửa mục 3.2.
- Đã thử bằng Chrome headless trên `npm run dev` với máy chủ giả, ngày học 15/11, 80/80 mục đạt. Mỗi tình huống so thẳng màn hình với `planToday` / `computeStreak` / `paceInfo` tính ngoài trình duyệt: file thật (`2108`, `1708`, `2008` + mới `2208`; chờ thêm `1608`; kho `3108`, `0209`, `1109`; cổng `ceiling`); xong 1 deck ôn + học dở deck mới; xong Ngày 1 deck mới (tên đổi thành `1511`, cổng `doneNew`); xong hết; streak đang nguy có băng, đã dùng băng; nhịp học có số; banner Học tiếp; tài khoản 0 deck. Bề rộng 320, 360, 480, 719, 720, 1100, 1600px: không tràn ngang, vùng bấm ≥ 44px, chữ không bị cắt. Bấm "Bắt đầu" tới đúng deck, Back về Hôm nay. Console không lỗi.
- Chưa thử được: "xong một deck thì danh sách cập nhật không giật" (chưa có màn Học để làm xong một deck ngay trên trang; mới thử bằng cách đổi dữ liệu rồi mở lại), điện thoại thật. Thử lại khi xong 2.10 / 2.11.
- **Khang trả lời (15/11):** (1) KHÔNG chặn: giữ luật 3.2 hiện tại, deck mới học dở vẫn để app mời deck mới khác. (2) Push 2.9. Khang cũng ghi thêm 7 mục vào Phase 3 (mục 6) và một rủi ro đã chấp nhận; `kho-tu-vung.txt` được thêm vào `.gitignore` để không lỡ đưa lên repo.

**Task 2.10 (15/11): màn Học và Viết**
- File mới: `v2/src/screens/Learn.tsx`, `v2/src/components/ProgressBar.tsx`, `QuestionCard.tsx`, `AnswerInput.tsx` (ô gõ + danh sách trắc nghiệm), `v2/src/audio.ts`. Sửa `v2/src/App.tsx` (`#/study/<id>` mở màn này), `v2/src/screens/Today.tsx` (export `leftToday`), `v2/src/styles/base.css`.
- Luồng trong `#/study/<id>`: thiết lập (Chế độ Học/Viết, Chiều, Loại câu, Cỡ mẻ; nhớ theo máy ở `recall.learn.prefs.v1`) → phiên → kết quả. Phiên dở lưu ở `recall.session.v1` sau mỗi câu; mở lại đúng deck đó (hoặc bấm banner "Học tiếp") là vào thẳng câu đang dở. Xong phiên thì gỡ bản lưu.
- Phím: `1–4` chọn, `Enter` trả lời / đi tiếp, `\` = "Tôi gõ nhầm phím" (Học) / "Tôi đã gõ đúng" (Viết), `Space` nghe lại (chỉ khi không làm lộ đáp án: Anh→Việt, hoặc đã trả lời; đang gõ trong ô thì Space vẫn là dấu cách). Thiết lập và kết quả cũng đi bằng Enter.
- Âm thanh (`audio.ts`, chuyển cách làm của v1): chọn giọng en-US, ưu tiên Google rồi giọng có sẵn; Anh→Việt đọc khi câu hiện, Việt→Anh đọc sau khi trả lời; nút tắt tiếng trên thanh đầu phiên, nhớ ở `recall.muted`.
- Người thực thi tự quyết (Khang xem lại):
  - Mặc định lần đầu: Học, Việt → Anh, bật cả Trắc nghiệm và Tự luận, mẻ = cả deck. Cỡ mẻ chỉ hiện các cỡ nhỏ hơn số thẻ của deck + "Tất cả (n)". Không tắt được cả hai loại câu (tắt cái này thì cái kia tự bật).
  - "Bật/tắt Trắc nghiệm và Tự luận ngay trên màn": nằm ở phần thiết lập của chính màn này; đang giữa phiên thì bấm "Thiết lập" (bỏ phiên dở, các câu đã trả lời vẫn được ghi) để đổi.
  - Trả lời đúng thì tự qua câu: trắc nghiệm sau 0,45 giây, tự luận sau 0,8 giây (đủ nhìn lại đáp án); Enter qua ngay. Trắc nghiệm SAI thì dừng lại hiện đáp án, chờ Enter / "Tiếp" (máy trạng thái đã ghi sai ngay như v1; chỉ là màn hình giữ lại).
  - Enter khi ô trống: bỏ qua, không chấm sai (tránh lỡ tay bấm Enter hai lần). Thêm nút chữ "Chưa nhớ, xem đáp án" (tính như trả lời sai).
  - Ô đáp án không bị disable lúc hiện phản hồi (chỉ khoá nội dung), và các nút bấm không lấy focus khỏi ô: để bàn phím điện thoại không đóng/mở giữa các câu. Trong phiên, tiêu đề màn được ẩn để đề + ô đáp án nằm trong khoảng 290px đầu màn.
  - Phiên bắt đầu lúc mất mạng: hiện dòng "chỉ là luyện tập, không ghi tiến độ" (luật ở 2.5). Cờ này lưu cùng phiên dở, "Học tiếp" giữ nguyên.
  - Kết quả Học/Viết (màn Kết quả đầy đủ là của 2.11): % chính xác, và với deck mới: "Còn x/n thẻ chưa đúng lần nào hôm nay" hoặc "Xong Ngày 1: học phần đổi tên thành … Mai ôn lần đầu."
  - Deck đang ôn mở `#/study/<id>` hiện chỉ có Học và Viết, kèm dòng "chỉ lên mốc bằng bài Kiểm tra (đang được làm)". Nút "Bắt đầu" của deck ôn ở Hôm nay vẫn ghi "Kiểm tra · 2n câu" nhưng CHƯA dẫn tới Kiểm tra cho tới 2.11.
  - Thẻ đang hỏi bị xoá ở máy khác giữa phiên: dừng phiên, về thiết lập kèm thông báo.
- Đã thử bằng Chrome headless trên `npm run dev` với máy chủ giả (không chạm Supabase thật) và giọng đọc giả, 70/70 mục đạt: học hết mẻ 7 và cả deck 25 thẻ CHỈ bằng bàn phím; trắc nghiệm đúng/sai; tự luận sai chưa ghi cho tới "Tiếp", phím `\` tính đúng + đếm typo; nhắc bàn phím tiếng Việt không chấm, không ghi; thoát giữa chừng → banner "Học tiếp" → tải lại trang → đúng câu, đúng tiến độ, đúng thứ tự lựa chọn; xong Ngày 1 → deck đổi tên `1511`, mốc 1, Hôm nay có ✓ ngay không cần tải lại (bù mục chưa thử của 2.9), streak "đã tính"; Viết: sai phải gõ lại, phím `\` hoàn lại, `history` thêm `mode: 'write'`, mốc không đổi; bắt đầu lúc mất mạng → không lệnh nào vào hàng chờ; rớt mạng giữa phiên → làm tiếp, "đang chờ gửi", có mạng tự gửi; tắt tiếng không đọc gì và nhớ sau khi tải lại; 320/360/414px không tràn ngang, vùng bấm ≥ 44px, phản hồi hiện ra không xê dịch câu hỏi; console không lỗi.
- Chưa thử được: điện thoại thật (bàn phím có che câu hỏi không, bàn phím có đóng/mở giữa các câu không), giọng đọc thật trên từng máy, cảm giác "chuyển câu mượt" bằng mắt. Khang thử giúp ở `/vocab/v2/`.
- Lưu ý khi thử trên trang thật: phiên Học/Viết bắt đầu lúc có mạng sẽ GHI vào dữ liệu thật trong tài khoản (điểm thẻ, hoạt động, streak, xong Ngày 1 thì đổi tên deck).
- **Khang duyệt (15/11)** các chỗ tự quyết ở 2.10.

**Task 2.11 (16/11): Thiết lập Kiểm tra, Kiểm tra, Kết quả + 2 góp ý của Khang**
- Góp ý 1 (Khang): màn Học phần, mỗi deck là một đường dẫn tới `#/study/<id>` (mở màn thiết lập của deck đó). Phần tiến độ từng deck vẫn là việc của 2.12b.
- Góp ý 2 (Khang): màn thiết lập có đủ Học / Viết / Kiểm tra. Deck đã qua Ngày 1 (đang ôn, đã hẹn ngày, đã xong vòng) mặc định Kiểm tra đủ bài; deck mới (kể cả học dở) mặc định Học; lúc nào cũng đổi được. Vì mặc định theo loại deck nên chế độ KHÔNG còn nhớ theo máy; các lựa chọn khác (chiều, loại câu, cỡ mẻ) vẫn nhớ.
- File mới: `v2/src/screens/TestSetup.tsx` (các ô thiết lập Kiểm tra, nhớ ở `recall.test.prefs.v1`), `v2/src/screens/Result.tsx` (màn Kết quả cho cả Học, Viết, Kiểm tra). Sửa `v2/src/screens/Learn.tsx`, `v2/src/components/AnswerInput.tsx` (thêm câu Đúng / Sai), `v2/src/App.tsx`, `v2/src/styles/base.css`.
- Thiết lập Kiểm tra: "Đủ bài: N thẻ × 2 chiều = 2N câu · Tính lên mốc" hoặc "Số câu tuỳ chọn · Luyện tập, không tính mốc" (kèm số câu và Trả lời bằng Tiếng Anh / Tiếng Việt / Cả hai); loại câu cho từng chiều: Tự luận / Trắc nghiệm / Đúng-Sai / Trộn (mặc định Việt→Anh tự luận, Anh→Việt trắc nghiệm).
- Trong bài: sai ở mọi loại câu đều dừng lại hiện đáp án, không tự nhảy; tự luận có "Tôi đã gõ đúng" (phím `\`), trắc nghiệm và đúng/sai chỉ có "Tiếp" (Enter). Đúng/Sai: phím `1` = Đúng, `2` = Sai. Thoát giữa bài rồi "Học tiếp" như 2.10.
- Kết quả: %, số câu đúng, "Đạt / Chưa đạt (KPI x%)", một dòng nói mốc đổi thế nào, dòng streak, danh sách câu sai (chiều + từ + nghĩa), nút "Về Hôm nay" (Enter) và "Làm lại".
- Người thực thi tự quyết (Khang xem lại):
  - Không tạo `Test.tsx`: bài Kiểm tra chạy chung bộ phát câu hỏi với Học và Viết trong `Learn.tsx` (cùng phím tắt, cùng cách lưu phiên dở); tách file riêng sẽ phải chép lại gần hết.
  - "Số câu" luôn mặc định Đủ bài mỗi lần mở thiết lập (kể cả khi lần trước chọn luyện tập), để không lỡ làm bài luyện tập mà tưởng tính mốc. Loại câu, số câu luyện tập, "Trả lời bằng" thì nhớ theo máy.
  - Số câu luyện tập nhập quá mức tối đa (n hoặc 2n) thì tự hạ về tối đa, không chặn nút Bắt đầu.
  - Dòng "mốc đổi thế nào" so mốc lúc bắt đầu bài với mốc sau bài: "Lên mốc +3 → +7. Lần ôn kế: dd/mm."; "Chưa đạt sau khi trễ lâu: lùi mốc +7 → +3, ôn lại ngày mai."; "Chưa đạt KPI x%: mốc giữ nguyên ở +N. Làm lại bài đủ hôm nay vẫn được tính."; "Hôm nay học phần này đã xong lượt rồi (mỗi ngày tối đa 1 mốc)"; "Học phần chưa đến hạn ôn: bài này là học thêm".
  - Danh sách câu sai chỉ gồm câu sai thật (câu đã bấm "Tôi đã gõ đúng" không nằm trong danh sách); bài Học và Viết không có danh sách này.
  - Tiêu đề màn vẫn ghi "Học" cho cả ba chế độ (tên của đường dẫn `#/study`); trong bài thì thanh đầu ghi "tên deck · Kiểm tra" hoặc "· Luyện tập".
- Đã thử bằng Chrome headless trên `npm run dev` với máy chủ giả (không chạm Supabase thật), 45/45 mục đạt, và chạy lại bài thử 2.10: 70/70. Đã phủ: Học phần bấm vào ra thiết lập; mặc định Kiểm tra với deck ôn, Học với deck mới, đổi qua lại được; deck 25 thẻ ra 50 câu; mỗi thẻ đúng một câu mỗi chiều, hai chiều cách nhau ≥ 8 câu (thấp nhất gặp: 10); tải lại trang giữa bài về đúng câu; rớt mạng giữa bài vẫn làm tiếp, "đang chờ gửi", có mạng tự gửi; tự luận sai / trắc nghiệm sai / đúng-sai sai đều dừng lại hiện đáp án; phím `\` chỉ cứu câu tự luận; đạt 98% → mốc +3 → +7, `history` thêm bài test, deck rời danh sách chờ và có ✓ ở Hôm nay; trượt 67% trên deck trễ lâu → lùi mốc đúng như `applySessionResult`, danh sách 12 câu sai; luyện tập 5 câu tiếng Anh → không đổi mốc, lịch, `history`, vẫn ghi điểm thẻ và hoạt động; Kiểm tra bắt đầu lúc mất mạng → không ghi gì; 360px không tràn ngang ở thiết lập, câu đúng/sai, kết quả; console không lỗi.
- Tiêu chí "deck 20 thẻ ra 40 câu": thử trên deck 25 thẻ (50 câu) và 18 thẻ (36 câu); cùng một công thức 2n.
- Chưa thử được: điện thoại thật, Supabase thật. Khang thử giúp ở `/vocab/v2/` (bài Kiểm tra đủ bài bắt đầu lúc có mạng sẽ GHI mốc thật).
- **Khang duyệt (16/11)** các chỗ tự quyết ở 2.11.

**Task 2.12b (17/11): tiến độ từng học phần**
- File mới: `v2/src/screens/Decks.tsx` (màn Học phần + khối tiến độ dùng chung), `v2/src/screens/DeckDetail.tsx`. Sửa `v2/src/router.ts` (thêm `#/decks/<id>`), `v2/src/App.tsx` (bỏ danh sách tối giản cũ), `v2/src/styles/base.css`.
- Học phần: mỗi deck một thẻ gồm tên + nhãn trạng thái (`CHƯA HỌC`, `HỌC TIẾP`, `ÔN +N · trễ Nd`, `HẸN dd/mm`, `XONG VÒNG`) + số thẻ; hai thanh riêng "Việt → Anh x%" và "Anh → Việt x%"; "Viết: x% (dd/mm)" hoặc "chưa làm"; "Kiểm tra: gần nhất x% (dd/mm) · cao nhất y%" hoặc "chưa làm"; dải 5 mốc Mới / +1 / +3 / +7 / +16 (mốc đã qua có ✓ và nền xanh, mốc đang đứng có viền); dòng "Lần ôn kế: …"; hai nút "Học" và "Chi tiết". Mọi số lấy từ `deckProgress(deck, today, kpi)`.
- Chi tiết (`#/decks/<id>`): cùng khối tiến độ, thêm ngày qua từng mốc (dữ liệu cũ không ghi ngày thì ghi "đã qua"); danh sách thẻ theo thứ tự trong deck: từ, nghĩa, ★ nếu có sao, và mỗi chiều một nhãn "chưa học" / "đang học · N đúng, N sai" / "✓ thuộc".
- Người thực thi tự quyết (Khang xem lại):
  - Góp ý trước của Khang là "bấm deck để học". Giờ mỗi thẻ deck có HAI đường: nút "Học" (màu nhấn) mở màn thiết lập, còn bấm tên deck hoặc nút "Chi tiết" mở màn chi tiết. Lý do: cần một đường vào màn chi tiết mà task yêu cầu. Khang muốn bấm tên deck cũng là học thì báo.
  - Sao chỉ HIỂN THỊ ở màn chi tiết; gắn/gỡ sao bằng tay thuộc 2.13b (soạn deck).
  - "đang học" kèm tổng số lần đúng, sai của chiều đó; chiều chưa có lượt trả lời nào ghi "chưa học".
  - Thứ tự deck ở Học phần theo `deckOrder` (như dữ liệu), không sắp theo hạn ôn (việc đó là của Hôm nay).
- Đã thử bằng Chrome headless trên `npm run dev` với máy chủ giả, 65/65 mục đạt: cả 8 deck của file thật (thêm dữ liệu giả để có deck xong vòng, deck vừa làm Viết 83,4% và Kiểm tra 96%, thẻ vừa sai) khớp từng số với `deckProgress` (hai thanh, Viết, Kiểm tra gần nhất/cao nhất, 5 mốc, lần ôn kế, nhãn); màn chi tiết khớp từng thẻ (từ, nghĩa, sao, trạng thái hai chiều) và ngày qua mốc; bấm Học / Chi tiết / "← Học phần" / Back đi đúng màn; id lạ báo không tìm thấy; 320, 360, 720, 1100px không tràn ngang, vùng bấm ≥ 44px, chữ mốc không bị cắt; console không lỗi. Chạy lại bài thử 2.10 (70/70) và 2.11 (44/44; số mục ít hơn lần trước 1 vì một mục chỉ chạy khi câu sai đầu tiên là câu Đúng/Sai).
- Chưa thử được: điện thoại thật.
- **Khang duyệt (17/11)** các chỗ tự quyết ở 2.12b.

**Task 2.13b (17/11): soạn học phần**
- File mới: `v2/src/screens/DeckEditor.tsx`. Sửa `v2/src/router.ts` (thêm `#/decks/new`, `#/decks/<id>/edit`), `v2/src/App.tsx`, `v2/src/screens/Decks.tsx` (nút "Tạo học phần"), `DeckDetail.tsx` (nút "Sửa"), `Today.tsx` (tài khoản 0 deck: dòng "Tạo học phần đầu tiên" thành đường dẫn), `v2/src/styles/base.css`.
- Màn soạn: tên học phần; danh sách thẻ (ô từ, ô nghĩa, nút sao, nút xoá dòng, "Thêm thẻ"); ô "Dán danh sách" (`từ: nghĩa` hoặc `từ<Tab>nghĩa`, dùng `parseCards`); cảnh báo từ trùng học phần khác (`findDupTerms`, ghi rõ trùng với deck nào) kèm nút "Bỏ N từ trùng" (`dropDupTerms`), không bấm thì giữ; nút "Tạo học phần" / "Lưu thay đổi"; khi sửa có thêm "Xoá học phần" (hỏi lại rồi mới xoá, xoá mềm).
- Lưu phát lệnh `deckUpsert` (deck đã có: chỉ đổi tên và nội dung thẻ, tiến độ giữ nguyên, theo 2.5); sao của thẻ ĐÃ CÓ đổi thì phát thêm lệnh `star` cho từng thẻ; thẻ MỚI mang sao theo trong `deckUpsert`. Xoá phát `deckDelete`.
- Người thực thi tự quyết (Khang xem lại):
  - Không lưu khi: chưa đặt tên, không có thẻ nào, hoặc có dòng thiếu từ / thiếu nghĩa (báo số dòng). Dòng trống hoàn toàn thì tự bỏ.
  - Enter ở ô nghĩa: xuống dòng dưới; ở dòng cuối thì thêm dòng mới. Enter không lưu cả học phần (phải bấm nút), để gõ nhanh không lỡ tay lưu.
  - Dán danh sách: dòng không đọc được ở lại trong ô dán để sửa rồi thêm tiếp; không tự bỏ dòng trùng trong chính danh sách dán (như 2.13a).
  - Đang soạn dở mà đóng tab / tải lại thì trình duyệt hỏi lại. Bấm sang màn khác TRONG app thì KHÔNG hỏi, phần đang soạn mất (chưa làm chặn chuyển màn).
  - Sau khi lưu mở màn chi tiết của deck đó; sau khi xoá về Học phần.
  - Lời xác nhận xoá ghi "Dữ liệu vẫn được giữ trên máy chủ để khôi phục": nút khôi phục thuộc 2.15 (Cài đặt → Nâng cao), HIỆN CHƯA CÓ.
  - Id deck mới dạng `s` + 12 ký tự ngẫu nhiên, id thẻ `c` + 12 ký tự.
  - Tài khoản chưa có dữ liệu vẫn chỉ thấy màn Chuyển dữ liệu (luật 2.6), chưa tạo deck từ số 0 được.
- Đã thử bằng Chrome headless trên `npm run dev` với máy chủ giả, 31/31 mục đạt: tạo deck (gõ tay + dán 2 kiểu dấu tách, dòng lỗi, 2 từ trùng không phân biệt hoa thường, bỏ từ trùng, giữ từ trùng, xoá dòng, gắn sao) → máy chủ có deck mới đúng thứ tự thẻ, mốc 0, vào "Kho deck mới" ở Hôm nay; sửa deck đang ôn (đổi tên, sửa nghĩa, đảo sao, bỏ thẻ, thêm thẻ) → mốc, lịch, lịch sử, điểm từng thẻ giữ nguyên; soạn dở tải lại thì trình duyệt hỏi, không ghi gì; xoá hỏi lại, xoá mềm (dòng deck còn trên máy chủ, đủ thẻ); dán 300 thẻ một lần lưu đủ; 360px không tràn ngang, vùng bấm ≥ 44px; console không lỗi. Chạy lại bài thử 2.11 (45/45), 2.12b (65/65).
- Chưa thử được: điện thoại thật, Supabase thật.

**Task 2.14b (17/11): streak, hiệu ứng và màn chúc mừng**
- File mới: `v2/src/components/Flame.tsx` (ngọn lửa dùng chung + nhãn "lửa bùng"), `v2/src/components/Celebration.tsx`. Sửa `v2/src/App.tsx`, `v2/src/screens/Today.tsx`, `Learn.tsx`, `Result.tsx`, `v2/src/router.ts`, `v2/src/styles/base.css`.
- Cách bắt sự kiện: mọi lệnh của app (câu trả lời, xong phiên, dùng băng, cài đặt, soạn deck) đi qua một hàm ở `App.tsx`, hàm này gọi `computeStreak` ngay trước và ngay sau lệnh rồi đưa vào `streakEvents`. Thay đổi tới từ máy khác (tải lại bản server) và lúc mở app không đi qua hàm này nên không gây hiệu ứng.
- Lửa bùng (từ streak 3, mỗi lần số tăng): nhãn nổi giữa đầu màn "N ngày liên tiếp" với ngọn lửa bùng lên, tự tắt sau 2,6 giây, không chiếm chỗ, không lấy focus, không chặn thao tác (hiện được cả lúc đang làm bài). Nhận băng cùng lúc thì thêm dòng "Nhận 1 băng giữ lửa".
- Mốc 10, 50, 100, 200, 300…: màn chúc mừng lớn giữa màn hình (ngọn lửa lớn, tia lửa, số ngày), đóng bằng nút "Tiếp tục", Enter, Esc hoặc bấm ra ngoài. Mốc thì chỉ hiện màn lớn, không hiện thêm nhãn nhỏ.
- Hôm nay: thẻ streak thêm dòng băng ("Đang giữ 1 băng giữ lửa (tối đa 1)." hoặc "Chưa có băng giữ lửa · còn N ngày liên tiếp nữa thì nhận băng.") và nút **Dùng băng** khi đang nguy + có băng + hôm nay chưa bấm (phát lệnh `useFreeze`). Bấm xong dòng trạng thái thành "Đã dùng băng: cần 1 lượt hôm nay."
- Người thực thi tự quyết (Khang xem lại):
  - Lửa bùng là nhãn nổi dùng chung cho mọi màn, không gắn vào ngọn lửa của thẻ streak ở Hôm nay: số streak thường tăng lúc đang ở màn học / kết quả, lúc đó thẻ streak không có trên màn hình.
  - Nhãn "N băng" cũ ở góc thẻ streak được thay bằng dòng băng nói trên.
  - Thêm màn `#/fx` (không có trên thanh điều hướng, gõ địa chỉ mới vào được) để XEM THỬ hiệu ứng: lửa bùng, lửa bùng + nhận băng, mốc 10, mốc 100. Không ghi gì vào dữ liệu. Dùng cho tiêu chí tay "xem đủ" và để thử `prefers-reduced-motion`. Khang không cần thì bảo bỏ.
  - Màn chúc mừng giữ focus cho tới khi đóng (màn kết quả hiện ra bên dưới cùng lúc không cướp được focus); đóng xong focus về nút "Về Hôm nay" hoặc ô đang gõ dở. Trong lúc màn chúc mừng mở, phím tắt của màn học bên dưới không chạy.
  - Giảm chuyển động: nhãn lửa hiện tĩnh rồi tự tắt, màn chúc mừng hiện ngay không chạy hiệu ứng.
  - Trường hợp 2.14a đã ghi (dùng băng đúng ngày chạm bội số 21: mất 1 nhận 1) không báo "nhận băng": giữ nguyên.
- Đã thử bằng Chrome headless trên `npm run dev` với máy chủ giả và dữ liệu streak giả, 36/36 mục đạt: 2 → 3 lửa bùng; 1 → 2 không có gì; tải lại trang không bùng lại; 9 → 10 màn chúc mừng (giữa màn hình, focus ở nút, Enter đóng, không bị màn kết quả cướp focus, 320×568 nằm trọn); 20 → 21 lửa bùng + nhận băng, Hôm nay ghi đang giữ 1 băng; đang nguy có băng → nút "Dùng băng" → máy chủ ghi `freezeUsedDays`, cần 1 lượt, học 1 lượt → 22 và hết băng; đang nguy không băng → không có nút, 1 lượt chưa cứu, lượt thứ 2 cứu được và lửa bùng; `#/fx` chạy đủ 4 hiệu ứng, không ghi dữ liệu; `prefers-reduced-motion` thì hiệu ứng rút gọn mà vẫn nhìn thấy; console không lỗi. Chạy lại bài thử 2.10 (70/70), 2.11 (44/44), 2.12b (65/65), 2.13b (31/31).
- Chưa thử được: nhìn hiệu ứng bằng mắt người (đẹp hay chưa, nhanh chậm ra sao), điện thoại thật. Khang mở `/vocab/v2/#/fx` để xem.
- **Khang duyệt (17/11)** các chỗ tự quyết ở 2.13b và 2.14b; giữ màn `#/fx`. Sửa một điểm của 2.13b: đang soạn deck mà còn thay đổi chưa lưu thì chuyển màn trong app phải hỏi lại trước khi bỏ.

**Sửa 2.13b theo Khang (17/11): hỏi lại khi rời màn soạn dở**
- `v2/src/router.ts` thêm `setLeaveGuard(lời hỏi | null)`; `DeckEditor.tsx` bật khi có thay đổi chưa lưu, tắt khi đã lưu / đã xoá / rời màn.
- Bấm bất kỳ đường dẫn nào trong app (thanh điều hướng, "← Chi tiết học phần"…) hoặc nút Back / Forward của trình duyệt: hiện hộp hỏi của trình duyệt "Học phần đang soạn còn thay đổi chưa lưu. Rời màn này thì các thay đổi đó bị bỏ. Vẫn rời?". Không đồng ý thì ở lại, phần đang soạn còn nguyên. Màn soạn chưa đổi gì thì không hỏi. Đóng tab / tải lại vẫn do trình duyệt hỏi như trước.
- Người thực thi tự quyết: dùng hộp hỏi có sẵn của trình duyệt (`confirm`), không vẽ hộp riêng. Khi từ chối rời bằng nút Back, app đặt lại địa chỉ màn soạn (lịch sử trình duyệt có thêm một mục).

**Task 2.15 (17/11): Cài đặt và bản sao**
- File mới: `v2/src/screens/Settings.tsx` (chuyển phần Cài đặt từ `App.tsx` sang và làm đủ), `v2/src/data/weeklySnapshot.ts`. Sửa `v2/src/data/supabaseBackend.ts` (thêm `latestSnapshotAt`, `pruneWeeklySnapshots`), `v2/src/data/useStore.ts`, `v2/src/App.tsx`, `v2/src/styles/base.css`.
- Màn Cài đặt từ trên xuống: KPI; Âm thanh ("Tắt tiếng đọc từ", cùng công tắc với nút loa ở màn học, nhớ theo máy); Giao diện; Dữ liệu (dòng tóm tắt, trạng thái gửi, "Chuyển dữ liệu từ bản cũ"); Tài khoản + Đăng xuất; mục **Nâng cao** gập sẵn gồm "Tải bản sao" và "Học phần đã xoá".
- Đăng xuất khi hàng chờ còn lệnh: hiện cảnh báo "Còn N thay đổi chưa gửi lên máy chủ…" với hai nút "Ở lại" / "Vẫn đăng xuất". Hàng chờ rỗng thì đăng xuất ngay.
- Tải bản sao: file `recall-backup-YYYY-MM-DD.json` (ngày học hôm nay), nội dung là `toV1(meta, decks)`, nhập lại được ở màn Chuyển dữ liệu.
- Học phần đã xoá: liệt kê tên + số thẻ, nút "Khôi phục" phát `deckUpsert` chỉ với id (luật 2.5: id của deck đã xoá = khôi phục, nội dung và tiến độ y nguyên).
- Bản sao hằng tuần: mỗi lần mở app, sau khi tải được bản server và gửi hết lệnh chờ, hỏi máy chủ thời điểm của bản `snapshots` gần nhất; chưa có bản nào hoặc đã quá 7 ngày thì ghi một bản `reason 'weekly'` rồi dọn. Không hiện gì trên màn; lỗi thì bỏ qua, lần mở sau thử lại. Không có lời nhắc backup nào.
- Người thực thi tự quyết (Khang xem lại):
  - "Giữ 8 bản gần nhất" áp cho các bản `weekly`: chỉ xoá bản `weekly` cũ, KHÔNG xoá bản `before-import` / `before-reset` (đó là bản sao an toàn trước thao tác thay thế, xoá đi thì mất đường lùi). "Bản gần nhất đã quá 7 ngày" thì tính mọi loại bản sao.
  - File tải về KHÔNG chứa học phần đã xoá (dạng v1 không có khái niệm xoá mềm). Hệ quả: nhập lại file này thì các deck đã xoá vẫn nằm trong "Học phần đã xoá" (không mất), các deck đang có giữ nguyên.
  - Mục Nâng cao chỉ hiện khi tài khoản đã có dữ liệu.
  - "Chuyển dữ liệu từ bản cũ" vẫn nằm ở thẻ Dữ liệu (đã duyệt ở 2.6), không dời vào Nâng cao.
  - Cảnh báo đăng xuất nói rõ điều sẽ xảy ra: thay đổi nằm lại trên máy, đăng nhập lại đúng tài khoản thì gửi tiếp, tài khoản khác đăng nhập trên máy đó thì bị bỏ (đúng cách `recall.owner` đang chạy từ 2.6).
- Đã thử bằng Chrome headless trên `npm run dev` với máy chủ giả, 40/40 mục đạt. Hỏi lại khi rời màn soạn: bấm đường dẫn, "← Chi tiết học phần", nút Back đều hỏi; từ chối thì ở lại và phần đang soạn còn nguyên; đồng ý thì rời và không ghi gì; chưa sửa gì hoặc đã lưu thì không hỏi. Cài đặt: Nâng cao gập sẵn; tắt tiếng ở Cài đặt thì màn học cũng tắt; tải bản sao ra đúng tên file, nội dung bằng `toV1` của dữ liệu đang có; **nhập lại chính file đó thì mọi deck trên máy chủ bằng từng byte với trước khi nhập**, meta (cài đặt, hoạt động, thứ tự deck, băng) giữ nguyên; xoá deck → hiện ở "Học phần đã xoá" → Khôi phục → nội dung và tiến độ y nguyên; bản sao gần nhất chưa quá 7 ngày thì không ghi, đã 8 ngày thì ghi đúng 1 bản `weekly`, mở lại không ghi thêm, đang có 9 bản `weekly` thì còn 8 và bản `before-import` không bị dọn; đăng xuất khi còn 1 thay đổi chờ gửi thì cảnh báo, "Ở lại" giữ nguyên, hết chờ thì đăng xuất ngay; 360px không tràn ngang; console không lỗi. Chạy lại bài thử 2.10 (70/70), 2.11 (45/45), 2.12b (65/65), 2.13b (31/31), 2.14b (36/36).
- Chưa thử được: Supabase thật (đọc và xoá dòng `snapshots` thật), điện thoại thật.
- Lưu ý khi dùng trang thật: bản sao hằng tuần sẽ tự ghi vào bảng `snapshots` thật lần đầu mở app sau khi bản sao gần nhất quá 7 ngày (bản `before-import` của Khang ghi ngày 15/11, nên sớm nhất là 22/11).

**SỰ CỐ DEPLOY (17/11, phát hiện sau khi push 2.15): hai luồng deploy chạy đua, CẦN KHANG SỬA Ở SETTINGS**
- Mỗi lần push `main`, GitHub chạy HAI luồng cùng lúc: workflow `deploy` (`.github/workflows/deploy.yml`, dựng v1 đóng băng + bản build v2) và "pages build and deployment" (kiểu cũ: đưa nguyên mã nguồn của nhánh lên). Luồng nào xong SAU thì trang thật theo luồng đó. Danh sách run công khai cho thấy cả hai chạy ở mọi lần push hôm nay; các lần trước workflow `deploy` về sau nên kiểm tra đều khớp.
- Sau lần push 2.15 (`5ac78dc..a99ff29`), luồng kiểu cũ về sau 3 giây. Kết quả đo được trên trang thật: `/vocab/v2/` trả `index.html` MÃ NGUỒN (trỏ tới `/src/main.tsx`, app không chạy, màn trắng); `/vocab/v2/assets/…js` 404; `/vocab/PLAN.md`, `/vocab/logic/store.js`, `/vocab/v2/src/main.tsx` trả 200 (lẽ ra 404). `/vocab/app.js` vẫn khớp từng byte với tag `v1-live-1` (v1 trên `main` chưa đổi), nên v1 vẫn chạy; dữ liệu trên Supabase không bị đụng.
- Nguyên nhân có khả năng nhất: repo → Settings → Pages → Source đang là "Deploy from a branch" thay vì "GitHub Actions" (việc của Khang ở task 2.2). Người thực thi không xem được và không đổi được cài đặt này.
- **Việc của Khang:** repo → Settings → Pages → Build and deployment → Source: chọn **GitHub Actions**. Sau đó luồng kiểu cũ không chạy nữa. Rồi chạy lại workflow `deploy` (Actions → deploy → Run workflow), hoặc bảo người thực thi push một commit.
- Việc người thực thi đã làm: ghi mục này và push (một lần push nữa để hai luồng chạy lại; không sửa workflow, không force). Kết quả ghi ở dòng dưới.
- Kết quả lần push ghi chú (`a99ff29..3de0832`): lần này workflow `deploy` về sau 14 giây. Trang thật đã đúng trở lại: `/vocab/v2/` phục vụ bản build khớp bản build ở máy (có 2.15), `/vocab/PLAN.md` 404. Dòng này được commit ở máy nhưng CỐ Ý CHƯA push, vì mỗi lần push là một lần chạy đua nữa; nó sẽ đi cùng lần push kế tiếp. Chừng nào Khang chưa đổi Source thì mọi lần push sau đều có thể làm trang trắng lại.
- **Khang (17/11):** đã kiểm Settings → Pages → Source = GitHub Actions; duyệt các chỗ tự quyết của 2.15. Lần push `3de0832..15cd2cd` sau đó chỉ còn MỘT luồng `deploy` chạy (không còn "pages build and deployment"); trang thật đúng: `/vocab/v2/` khớp bản build ở máy, `/vocab/PLAN.md`, `/vocab/logic/store.js`, `/vocab/v2/src/main.tsx` đều 404, `app.js` của v1 khớp tag `v1-live-1`.

**Task 2.16 (17/11): rà độ mượt**
- Cách rà: một bài quét tự động bằng Chrome headless (máy chủ giả) đi qua 19 màn / trạng thái: Hôm nay (mở hết mục gập), Học phần, Chi tiết, Sửa học phần, Tạo học phần, Cài đặt (mở Nâng cao), Chuyển dữ liệu, màn chúc mừng, Thiết lập (Kiểm tra / luyện tập / Học), Học trắc nghiệm (hỏi, sai), Học tự luận (hỏi, sai), Kiểm tra đúng/sai, Kết quả có danh sách sai, Đăng nhập. Mỗi màn đo ở 20 bề rộng từ 320 tới 1708px và 4 mức cỡ chữ mặc định (80%, 125%, 150%).
- Zoom trình duyệt 80–200%: zoom N% trên cửa sổ rộng W cho ra đúng bố cục của cửa sổ rộng W × 100 / N, nên được phủ bằng chính các bề rộng 550 (1100 @200%), 683 (1366 @200%), 1375 (1100 @80%), 1708 (1366 @80%).
- Mỗi lần đo kiểm: không tràn ngang; không phần tử nào thò ra ngoài màn; vùng bấm ≥ 44px; chữ không bị cắt; chữ không nhỏ hơn 0.75rem; ô nhập không nhỏ hơn 1rem (để iOS không tự phóng to trang); cuối trang không bị thanh điều hướng dưới che. Ngoài ra đo: độ xê dịch bố cục (CLS) khi phản hồi đúng/sai hiện ra, khi tự qua câu, và khi dữ liệu máy chủ về chậm 0,6 giây sau khi màn đã vẽ từ bản lưu (Hôm nay, Học phần, Cài đặt, Chi tiết); đổi Sáng/Tối; thời lượng mọi `transition`; số điểm ngắt; `prefers-reduced-motion`.
- Lỗi tìm ra và đã sửa (`v2/src/styles/base.css`):
  1. Hai chỗ dùng điểm ngắt 40em (640px) ở màn chi tiết và màn soạn → đổi về 45em (720px) như chuẩn. Giờ cả app chỉ còn một điểm ngắt bề rộng.
  2. Màn chi tiết, chữ to trên màn hẹp (414px, cỡ chữ 150%): dải 5 mốc bị cắt chữ "đã qua" → cho chữ trong ô mốc xuống dòng.
  3. Thẻ chúc mừng hiện ra trong 420ms → 250ms (chuẩn 150–250ms). Ngọn lửa bùng 0,9 giây và tia lửa là hiệu ứng, không phải chuyển cảnh, giữ nguyên.
  4. Bốn chỗ chữ xám nhạt (`--ink-3`) mang thông tin, tương phản thấp ở giao diện sáng (2,95–3,41 : 1): dòng băng ở thẻ streak, tên mốc chưa qua, số thứ tự thẻ ở màn soạn, nhãn "chưa học" → đổi sang `--ink-2`. Không đổi token màu.
- Kết quả sau khi sửa: 30/30 mục đạt, không còn lỗi bố cục nào ở bất kỳ màn / bề rộng / cỡ chữ nào; CLS = 0 ở mọi phép đo; mọi `transition` nằm trong 150–250ms với `cubic-bezier(0.22, 1, 0.36, 1)`; đổi Sáng/Tối có hiệu lực ngay khung hình kế; `prefers-reduced-motion` thì chuyển màn gần như tức thì; console không lỗi. Chạy lại toàn bộ bài thử cũ: 2.10 (70/70), 2.11 (44/44), 2.12b (65/65), 2.13b (31/31), 2.14b (36/36), 2.15 (40/40).
- Còn lại, biết mà chưa sửa (Khang quyết):
  - Chữ xanh lá trên nền xanh nhạt (mốc đã qua, nhãn "✓ thuộc") tương phản 4,36 : 1 ở giao diện sáng, hơi dưới mức 4,5. Muốn sửa phải đổi token `--ok`, là màu của nhận diện đã duyệt.
  - Màn soạn ở đúng 720–800px: ô từ còn khoảng 100px (đủ bấm, hơi hẹp để gõ cụm dài).
- **Phần của task này mà người thực thi KHÔNG làm được:** thử trên điện thoại thật, kéo cửa sổ bằng tay để xem có giật không, và "so cảm giác với Track List". Bài quét chỉ đo được số (kích thước, tràn, xê dịch, thời lượng), không đo được cảm giác. Task được tick theo phần đo được; phần cảm giác chờ Khang thử, thấy chỗ nào giật / vỡ / nháy thì báo để sửa.

- **Khang duyệt 2.16 (17/11)** và quyết hai chỗ còn chờ; đã làm:
  1. Token `--ok` (giao diện sáng) `#15803d` → `#147a3a`: cùng tông xanh, đậm hơn một chút; trên nền `--ok-soft` tương phản 4,36 → 4,71 : 1 (trên nền trắng 5,42). Giao diện tối không đổi (8,2 : 1).
  2. Màn soạn: ô từ và ô nghĩa xếp MỘT hàng chỉ khi khối danh sách thẻ rộng từ 36rem; hẹp hơn thì HAI hàng. Xét theo bề rộng của khối (`@container`), không thêm điểm ngắt màn hình. Đo được: 720px, 760px, 800px → hai hàng (ô từ 301–370px); 880px trở lên → một hàng; 719px (không có cột trái, khối rộng 660px) → một hàng, ô từ 187px. Bài quét 2.16 chạy lại 30/30, bài thử 2.13b 31/31; chỗ tương phản thấp duy nhất còn lại là dấu ★ (trang trí).

**Phase 3, phần LOGIC (Khang 17/11): làm một mạch 4 mục, test trước, mỗi mục một commit + push; CHƯA làm giao diện, CHƯA làm 2.17**

**P3.1 Thẻ yếu: logic (17/11)**
- File: `logic/weak.js` (`WEAK_NAME`, `isWeakCard`, `splitWeak`), `tests/weak.test.js` (25 test, viết trước); `logic/store.js` gọi `splitWeak` trong lệnh `sessionDone` khi deck vừa qua mốc +16.
- Luật đã cài:
  - Thẻ "còn sai ở lần ôn +16" = thẻ có ít nhất một chiều mà lần trả lời gần nhất là HÔM ĐÓ và sai (`last = hôm đó`, `streak = 0`). Sai rồi bấm "Tôi đã gõ đúng" thì không tính.
  - Chỉ tách khi deck VỪA XONG VÒNG: bài Kiểm tra đủ ở mốc +16 đạt KPI. Trượt KPI thì chưa tách gì (deck còn ở mốc +16, làm lại). Luyện tập, Học, Viết không tách.
  - Thẻ tách ra rời hẳn deck gốc, sang deck tên "Thẻ yếu" (`kind: 'weak'`, app tự tạo khi cần, id `weak-<id lệnh>` để mọi máy ra cùng id), giữ nguyên điểm và sao, thêm `weakFrom` = id deck gốc.
  - Lịch riêng: deck "Thẻ yếu" bắt đầu ở mốc +1 tính từ hôm tách (hẹn ôn hôm sau), rồi +3, +7, +16 như deck thường.
- Người thực thi tự quyết (Khang xem lại):
  - Chỉ có MỘT deck "Thẻ yếu". Mỗi lần có thẻ mới vào, cả deck quay về mốc +1 từ hôm đó (kể cả các thẻ yếu cũ đang ở mốc cao hơn). Lý do: lịch ôn tính theo deck, không theo thẻ.
  - Khi chính deck "Thẻ yếu" qua mốc +16: thẻ đã đúng TRỞ VỀ deck gốc (deck gốc đã xong vòng nên thẻ cũng coi như xong); thẻ còn sai ở lại và deck chạy lại từ mốc +1. Hết thẻ sai thì deck "Thẻ yếu" ở trạng thái xong vòng, có thể rỗng (không tự xoá). Deck gốc đã bị xoá thì thẻ ở lại deck "Thẻ yếu", không mất.
  - Deck "Thẻ yếu" không tính là "bắt đầu một deck mới" khi xét cổng deck mới, không đổi tên theo ngày, và đi qua danh sách Hôm nay như một deck ôn bình thường.
  - Deck "Thẻ yếu" đã bị xoá mềm thì không dùng lại; lần sau tạo deck mới.
  - Sửa kèm một dòng ở giao diện đang chạy (`v2/src/screens/Result.tsx`): danh sách câu sai tìm thẻ ở mọi deck, vì thẻ sai ở lần ôn +16 đã sang "Thẻ yếu" ngay lúc xong bài (không sửa thì hiện "(thẻ đã xoá)"). Ngoài dòng này chưa có giao diện nào cho Thẻ yếu: deck hiện ra như một deck thường, màn Kết quả chưa nói "N thẻ đã sang Thẻ yếu".
- LƯU Ý: logic nằm trong bản build v2 nên có hiệu lực trên trang thật ngay sau khi push. Từ giờ, deck qua mốc +16 trên trang thật sẽ tách thẻ sai.
- `npm test`: 396 test xanh; `npm run build` xanh.

**Phase 3, phần còn lại (24/12, Claude làm từ điện thoại theo lời Khang "build hoàn chỉnh"): nhánh `phase-3`, push lên `main` ngày 25/12, CHƯA làm 2.17**

Làm đủ mục 1–6 của "Khang ghi thêm 15/11" ở mục 6. Mục 7 (bài trộn hằng tuần) và các ĐỀ XUẤT vẫn chưa làm vì Khang chưa duyệt.

**P3.2 Chế độ quay lại, gợi ý Học lại** — `logic/comeback.js`, `tests/comeback.test.js`
- Nghỉ đủ 3 ngày TRỌN thì ngày mở lại chỉ đưa 1 deck: deck chờ ôn có % thuộc cao nhất (hoà thì ít thẻ hơn). Không có deck chờ thì đưa 1 deck mới. Hôm sau tự hết. Mở app mà không học thì hôm sau vẫn là ngày quay lại.
- "Học lại" khi trễ QUÁ 3 lần khoảng ôn (đúng 3 lần thì chưa). Chỉ là gợi ý: không đổi mốc, không tính lượt. Học xong có nút "Kiểm tra ngay".

**P3.3 Kho từ vựng** — `logic/vocab.js`, `tests/vocab.test.js`, `v2/src/screens/Vocab.tsx`
- Kho là MỘT dòng riêng trong bảng `decks` (id `vocab-store`), không cần đổi schema. Không để trong `meta` vì `meta` gửi lại sau mỗi câu trả lời.
- Rút deck khi: hết deck mới, hôm đó chưa có deck mới, và cổng deck mới (mục 3.2) sẽ mở. Lệnh tự kiểm tra lại điều kiện nên hai máy cùng mở chỉ ra một deck.
- Đang học dở một deck mới thì không rút thêm deck thứ hai.
- Trên máy Khang có bản viết dở của Fable (17/11, `logic/pool.js`, `tests/pool.test.js`, chưa commit), cùng thiết kế. Đã đối chiếu, lấy luật trên từ đó; `logic/vocab.js` thay cho bản dở.
- Từ trùng deck khác thì bỏ khỏi kho luôn. Bản sao JSON có kèm kho; nhập bản v1 (không có kho) thì giữ kho đang có.
- Khang nạp `kho-tu-vung.txt` ở màn Học phần → Kho từ. File đó vẫn KHÔNG đưa lên repo.

**P3.4 Dịch đoạn văn** — `logic/translate.js`, `v2/src/screens/Translate.tsx`
- Chép câu lệnh rồi dán qua Claude, không gọi API. Gợi ý sẵn 2 deck học gần nhất; tối đa 15 từ, từ chưa thuộc đứng trước. Không tính lượt.

**P3.5 Giao diện**
- "Bắt đầu" ở Hôm nay vào thẳng bài (`#/study/<id>/go`), dùng cài đặt lần trước; muốn đổi thì bấm "Đổi kiểu bài". Tải lại trang hoặc Back không tự mở phiên mới.
- Điện thoại: đang làm bài thì ẩn thanh dưới; trắc nghiệm và Đúng/Sai dồn xuống gần ngón cái; ẩn nhãn phím.
- Thẻ streak: lửa lớn, dải 7 ngày, đường tới mốc kế.
- Thẻ yếu: màn Kết quả báo số thẻ vừa chuyển; màn chi tiết ghi từ học phần nào.

**P3.6 Keepalive** — `.github/workflows/keep-repo-active.yml`: mỗi tháng một commit rỗng. Từ nay trước khi push từ máy phải `git pull`.

**Lỗi có sẵn, tìm thấy khi thử và đã sửa**
- Lệnh phát ra đúng lúc lượt gửi trước vừa xong thì phải chờ tới 30 giây (`logic/store.js` `flush`, `tests/flush-race.test.js`).
- Bấm Enter qua câu cuối làm tắt luôn màn chúc mừng: giờ Enter không đóng trong 0,9 giây đầu.

**P3.7 (25/12) Màn hình chính và danh sách Học phần gọn**
- `manifest.webmanifest`, bộ icon PNG, `v2/src/install.ts`: cài được lên màn hình chính, mở như app. Nút nằm ở Cài đặt; Safari không có nút nên hiện lời hướng dẫn. KHÔNG có service worker: vẫn cần mạng như đã chốt.
- `scope` là `../` để sau 2.17 icon cũ mở `/v2/` vẫn chuyển được về `/vocab/` mà không hiện thanh địa chỉ. Khi làm 2.17: đổi `scope` thành `./`, giữ nguyên `id`.
- Học phần chia nhóm Cần ôn / Đã hẹn ngày / Chưa học / Đã xong vòng (gập), mỗi deck hai dòng: % hai chiều và 5 mốc. Viết, Kiểm tra, ngày qua mốc nằm ở màn chi tiết. Ngày quay lại thì giấu số ngày trễ.

**P3.8 (25/12) Bàn phím của Recall trên điện thoại** — `v2/src/keyboard.ts`, `v2/src/components/Keyboard.tsx`
- Khang muốn (13/11) câu tiếng Anh thì tự đổi sang bàn phím English. Web không ép được ngôn ngữ bàn phím của máy, nên Recall ẩn bàn phím đó (`inputmode="none"`) và hiện bàn phím riêng: chữ trơn, không Telex, không gợi ý từ. Tiếng Việt chấm bỏ dấu nên dùng chung cho hai chiều.
- Mặc định bật trên điện thoại (cảm ứng, dưới 720px); đổi về bàn phím máy bằng nút góc trái dưới hoặc ở Cài đặt, nhớ theo máy. Máy tính không đổi gì.
- Có: chữ, dấu cách, gạch nối, dấu nháy; đủ cho 350/350 đáp án trong bản sao thật ngày 11/11. Không có số và chữ hoa (chấm không phân biệt hoa thường).
- Sửa: vào thẳng bài từ Hôm nay mà câu đầu là câu gõ thì ô đáp án bị mất focus.
- 26/12, Khang thử trên máy thật: "phím chưa mượt". Đo thấy 21% diện tích là khe trống giữa các phím (chạm trúng thì mất chữ). Sửa: vùng chạm liền nhau (0% khe), phím sáng và phóng chữ ngay lúc chạm (không dùng `:active`), không mờ cả bàn phím giữa các câu, phím cao hơn, `touch-action: none`, rung mặc định TẮT (bật ở Cài đặt).

**Đã thử:** Chrome headless với máy chủ GIẢ và dữ liệu giả (đi hết các luồng; 320, 360, 390, 430, 768, 1280px). **CHƯA thử:** ghi lên Supabase thật, điện thoại thật, Safari. Test cần file JSON thật đã chạy ngày 25/12.

---

## Phụ lục A — Sự thật về file JSON thật (để đối chiếu)

- 8 deck, 175 thẻ, 713 lượt trả lời, học gần nhất 2026-10-10, `settings.kpi = 90`, `journeyStart = '2026-10-06'`.
- Số thẻ từng deck: `1608` 19, `1708` 18, `2008` 25, `2108` 25, `2208` 25, `3108` 28, `0209` 20, `1109` 15. (Đếm tay; nếu lệch thì file JSON đúng, sửa con số ở đây và ghi vào mục 9. Ba khẳng định 8 / 175 / 713 thì KHÔNG được lệch.)
- Deck đã học: `1608` (`anchor` 10-27, `stageIdx` 4), `1708` (11-04, 3), `2008` (11-04, 3), `2108` (11-08, 2); cả bốn có `recovering: true`. Deck chưa học: `2208` (`anchor` 11-11), `3108` (11-12), `0209` (11-13), `1109` (11-14).
- `activity`: 8 ngày; `2026-08-19` là kiểu cũ `true`; tổng theo cách đếm của v1 (`true` = 20) là 873, KHÁC 713 vì v1 đếm cả lần lật flashcard. Hai con số độc lập, không suy cái này từ cái kia.
- 27 bản ghi chiều có `_prevStreak` (3 ở `2008`, 24 ở `2108`).
- Ngày lịch sử Kiểm tra sớm nhất: `1608` 08-31, `1708` 09-02, `2008` 10-06, `2108` 10-08 (nên `lastNew` = 2026-10-08).

## Phụ lục B — Checklist tay Phase 1 (Khang thử trước khi cho push)

Chuẩn bị: trên trang thật hiện tại, Cài đặt → Xuất backup, giữ file. Trong thư mục clone chạy `python -m http.server 5173 --bind 127.0.0.1`, mở `http://127.0.0.1:5173`, Cài đặt → Nhập backup → chọn file vừa xuất. KHÔNG nhập mã đồng bộ.

1. Console không lỗi; 5 tab mở được.
2. Hôm nay hiện tối đa 4 deck; thứ tự hợp lý (deck trễ nặng nhất so với mốc của nó đứng trên); có dòng giải thích vì sao có hoặc không có deck mới.
3. "Đang chờ thêm" và "Kho deck mới" mở ra được, mỗi deck có nút "Học thêm".
4. Lật hết flashcard của một deck đang chờ: deck KHÔNG lên mốc, số câu hôm nay không tăng.
5. Học (Trắc nghiệm + Tự luận) hết một deck mới: deck thành "✓ xong hôm nay", mốc kế là +1, streak được tính.
6. Học một mẻ 7 thẻ của deck mới 25 thẻ: deck CHƯA xong, màn Kết quả nói còn bao nhiêu thẻ.
7. Kiểm tra một deck ôn và đạt KPI: deck lên mốc, biến khỏi danh sách chờ, streak được tính.
8. Kiểm tra một deck ôn và cố tình trượt: deck đang phục hồi thì lùi 1 mốc và hẹn mai; deck thường thì đứng yên; cả hai trường hợp streak vẫn được tính.
9. Làm lại bài Kiểm tra của deck vừa lên mốc trong cùng ngày: không lên mốc lần hai.
10. Số streak và dòng trạng thái đúng với những gì vừa làm; "Chuỗi dài nhất" là 5 với dữ liệu cũ.
11. Đổi giờ máy sang 03:30 sáng hôm sau rồi tải lại: app vẫn coi là "hôm nay"; đổi sang 04:30: sang ngày mới. (Nhớ chỉnh giờ máy lại.)
12. Xuất backup từ bản thử, mở file: vẫn 8 deck, 175 thẻ; các trường cũ còn nguyên.
13. Thu cửa sổ về bề rộng điện thoại: Hôm nay và màn Học dùng được.
