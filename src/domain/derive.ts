/** Tudo o que as telas mostram e que é calculado a partir dos dados (sem duplicar estado). */
import { evaluateAchievements } from './achievements';
import { dayKey } from './dates';
import { computeJourney, pearls, weeklyChallenge } from './journey';
import { closedDays, todayPlan } from './plan';
import { longestStreak, streak } from './progress';
import type { UserData } from './types';
import { GOALS, stageFor, studyXpOn, totalXp, xpLedger } from './xp';

export function snapshot(data: UserData, now: Date) {
  const journey = computeJourney(data.activities, data.settings);
  const closed = closedDays(data.activities, data.routine, journey);
  const ledger = xpLedger(data.activities, {
    createdAt: data.createdAt,
    missionDoneAt: journey.missions.filter((m) => m.doneAt).map((m) => m.doneAt!),
    closedDays: closed,
    goal: data.settings.dailyGoal,
  });
  const xp = totalXp(ledger);
  const today = dayKey(now);
  const goal = GOALS[data.settings.dailyGoal];
  const achievements = evaluateAchievements({ activities: data.activities, missionsDone: journey.done, closedDays: closed.size });
  return {
    journey,
    today: todayPlan(data.activities, data.routine, journey, now),
    ledger,
    xp,
    stage: stageFor(xp),
    goal: { ...goal, current: studyXpOn(ledger, today) },
    streak: streak(data.activities, now),
    record: longestStreak(data.activities),
    challenge: weeklyChallenge(data.activities, now),
    pearls: pearls(data.activities, now),
    achievements,
    closedDays: closed,
  };
}

export type Snapshot = ReturnType<typeof snapshot>;
