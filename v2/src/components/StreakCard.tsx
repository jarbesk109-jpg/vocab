import type { ReactNode } from 'react';
import { FREEZE_EVERY, FREEZE_MAX, computeStreak, nextMilestone, streakWeek } from '../../../logic/index.js';
import type { StoreState } from '../data/useStore';
import { Flame } from './Flame';

const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

type Props = { state: StoreState; today: string; /** Đang là ngày quay lại sau khi nghỉ dài. */ comeback: boolean; send: (cmd: Record<string, unknown>) => unknown };

/** Thẻ streak: số ngày lớn, dải 7 ngày trong tuần, và đường tới mốc chúc mừng kế tiếp. */
export function StreakCard({ state, today, comeback, send }: Props) {
  const activity = state.meta.activity || {};
  const freezeDays = state.meta.streak?.freezeUsedDays ?? [];
  const streak = computeStreak(activity, freezeDays, today);
  const week = streakWeek(activity, today);
  const goal = nextMilestone(streak.count);
  const freezeUsedToday = freezeDays.includes(today);
  const canFreeze = streak.status === 'atRisk' && streak.freezes > 0 && !freezeUsedToday;

  let line: ReactNode;
  if (streak.status === 'safe') line = 'Hôm nay đã tính. Hẹn mai nhé!';
  else if (streak.status === 'pending') line = streak.count ? `Làm ${streak.needUnits} lượt để giữ lửa hôm nay.` : `Làm ${streak.needUnits} lượt để thắp lại lửa.`;
  else if (freezeUsedToday && streak.freezes > 0) line = `Đã dùng băng: cần ${streak.needUnits} lượt hôm nay.`;
  else line = `Hôm qua lỡ. Làm ${streak.needUnits} lượt hôm nay để cứu chuỗi (thiếu deck thì 20 câu thay 1 lượt).`;

  const freeze =
    streak.freezes >= FREEZE_MAX ? `Đang giữ ${streak.freezes} băng giữ lửa` : `${FREEZE_EVERY - (streak.count % FREEZE_EVERY)} ngày nữa nhận băng giữ lửa`;
  // Chuỗi đã về 0 (hoặc vừa bắt đầu lại): nhắc chuỗi dài nhất từng làm được thay vì nói về băng.
  const small = streak.best > streak.count && (comeback || streak.count === 0) ? `Dài nhất: ${streak.best} ngày` : freeze;

  return (
    <section className="card streak" data-status={streak.status} aria-label="Streak">
      <div className="streak-top">
        <Flame lit={streak.status === 'safe'} />
        <div className="streak-body">
          <p className="streak-count">
            <strong>{streak.count}</strong> ngày liên tiếp
          </p>
          <p className="streak-status">{line}</p>
        </div>
      </div>

      <ol className="week" aria-label="Tuần này">
        {week.map((d, i) => (
          <li key={d.day} data-met={d.met ? '' : undefined} data-when={d.when}>
            <span aria-hidden="true">{DAYS[i]}</span>
            <i aria-hidden="true">
              {d.met && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 12.5 4 4 8-9" />
                </svg>
              )}
            </i>
            <span className="visually-hidden">
              {DAYS[i]}: {d.met ? 'đã học' : d.when === 'past' ? 'không học' : d.when === 'today' ? 'hôm nay, chưa đủ' : 'chưa tới'}
            </span>
          </li>
        ))}
      </ol>

      <div className="streak-goal">
        <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={streak.count} aria-label={`Tới mốc ${goal} ngày`}>
          <div className="progress-fill" style={{ transform: `scaleX(${streak.count / goal})` }} />
        </div>
        <p>
          <span>
            Còn {goal - streak.count} ngày tới mốc {goal}
          </span>
          <span>{small}</span>
        </p>
      </div>

      {canFreeze && (
        <button className="btn streak-use" type="button" onClick={() => send({ type: 'useFreeze' })}>
          Dùng băng
        </button>
      )}
    </section>
  );
}
