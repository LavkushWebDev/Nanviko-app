import { create } from "zustand";
import * as db from "@/services/db";
import { Attempt } from "@/types";
import { Alert } from "react-native";

export const pageSize = 20;
type State = Awaited<ReturnType<typeof db.summary>> & {
  rows: Attempt[];
  offset: number;
};
const empty = (): State => ({
  rows: [],
  offset: 0,
  stars: 0,
  count: 0,
  correct: 0,
  questions: 0,
  done: new Set<string>(),
  last: undefined,
});
export const useProgress = create<State>(() => empty());
// Order writes, page reads and reset so stale page results never overwrite new activity.
let pending = Promise.resolve();
function queue<T>(action: () => Promise<T>) {
  const next = pending.then(action);
  pending = next.then(
    () => {},
    () => {},
  );
  return next;
}
export async function boot() {
  await db.open();
  const totals = await db.summary();
  useProgress.setState({
    ...totals,
    offset: 0,
    rows: await db.history(pageSize),
  });
}
export function showPage(offset: number) {
  return queue(async () => {
    if (offset < 0 || offset >= useProgress.getState().count) return;
    try {
      useProgress.setState({
        offset,
        rows: await db.history(pageSize, offset),
      });
    } catch {
      Alert.alert("Could not load history / इतिहास नहीं मिला");
    }
  });
}
export function record(
  key: string,
  kind: Attempt["kind"],
  score = 1,
  total = 1,
) {
  return queue(async () => {
    try {
      const attempt: Attempt = {
        key,
        kind,
        score,
        total,
        time: Date.now(),
        stars: kind === "quiz" ? (score ? 3 : 0) : 1,
      };
      const stars = await db.save(attempt);
      const s = useProgress.getState();
      const rows =
        s.offset === 0
          ? [{ ...attempt, stars }, ...s.rows.slice(0, pageSize - 1)]
          : await db.history(pageSize);
      useProgress.setState({
        rows,
        offset: 0,
        count: s.count + 1,
        stars: s.stars + stars,
        done:
          kind === "lesson" && !s.done.has(key)
            ? new Set(s.done).add(key)
            : s.done,
        last: kind === "lesson" ? key : s.last,
        correct: s.correct + (kind === "quiz" ? score : 0),
        questions: s.questions + (kind === "quiz" ? total : 0),
      });
      return stars;
    } catch {
      Alert.alert("Could not save / सहेज नहीं सके");
      return -1;
    }
  });
}
export function reset() {
  return queue(async () => {
    try {
      await db.clear();
      useProgress.setState(empty());
    } catch {
      Alert.alert("Reset failed / फिर कोशिश करें");
    }
  });
}
