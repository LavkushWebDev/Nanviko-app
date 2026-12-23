import * as SQLite from "expo-sqlite";
import { Attempt } from "@/types";
let db: SQLite.SQLiteDatabase;
export async function open() {
  db = await SQLite.openDatabaseAsync("nanviko.db");
  await db.execAsync(`CREATE TABLE IF NOT EXISTS activity(id INTEGER PRIMARY KEY, key TEXT, kind TEXT, score INTEGER,total INTEGER,stars INTEGER,time INTEGER);
CREATE UNIQUE INDEX IF NOT EXISTS award ON activity(key) WHERE stars>0;
CREATE INDEX IF NOT EXISTS by_kind ON activity(kind,id);`);
}
export const history = (limit: number, offset = 0) =>
  db.getAllAsync<Attempt>(
    "SELECT * FROM activity ORDER BY id DESC LIMIT ? OFFSET ?",
    limit,
    offset,
  );
export async function summary() {
  const totals = await db.getFirstAsync<{
    stars: number;
    count: number;
    correct: number;
    questions: number;
  }>(
    `SELECT COALESCE(SUM(stars),0) AS stars, COUNT(*) AS count,
    COALESCE(SUM(CASE WHEN kind='quiz' THEN score ELSE 0 END),0) AS correct,
    COALESCE(SUM(CASE WHEN kind='quiz' THEN total ELSE 0 END),0) AS questions FROM activity`,
  );
  const lessons = await db.getAllAsync<{ key: string }>(
    "SELECT DISTINCT key FROM activity WHERE kind='lesson' ORDER BY id DESC",
  );
  const latest = await db.getFirstAsync<{ key: string }>(
    "SELECT key FROM activity WHERE kind='lesson' ORDER BY id DESC LIMIT 1",
  );
  return {
    ...(totals ?? { stars: 0, count: 0, correct: 0, questions: 0 }),
    done: new Set(lessons.map((x) => x.key)),
    last: latest?.key,
  };
}
export async function save(a: Attempt) {
  const result = await db.runAsync(
    "INSERT INTO activity(key,kind,score,total,stars,time) SELECT ?,?,?,?,CASE WHEN EXISTS(SELECT 1 FROM activity WHERE key=? AND stars>0) THEN 0 ELSE ? END,?",
    a.key,
    a.kind,
    a.score,
    a.total,
    a.key,
    a.stars,
    a.time,
  );
  return (
    (
      await db.getFirstAsync<{ stars: number }>(
        "SELECT stars FROM activity WHERE id=?",
        result.lastInsertRowId,
      )
    )?.stars ?? 0
  );
}
export const clear = () => db.execAsync("DELETE FROM activity");
