import type { Attempt } from "@/types";

// Web preview storage is independent of the Android SQLite database.
const key = "nanviko.activity.v1";
export async function open() {
  read();
}
function read(): Attempt[] {
  return JSON.parse(localStorage.getItem(key) ?? "[]");
}
export async function history(limit: number, offset = 0) {
  return read().slice(offset, offset + limit);
}
export async function summary() {
  const rows = read(),
    lessons = rows.filter((a) => a.kind === "lesson"),
    quizzes = rows.filter((a) => a.kind === "quiz");
  return {
    stars: rows.reduce((v, a) => v + a.stars, 0),
    count: rows.length,
    correct: quizzes.reduce((v, a) => v + a.score, 0),
    questions: quizzes.reduce((v, a) => v + a.total, 0),
    done: new Set(lessons.map((a) => a.key)),
    last: lessons[0]?.key,
  };
}
export async function save(attempt: Attempt) {
  const rows = read();
  const stars = rows.some((row) => row.key === attempt.key && row.stars > 0)
    ? 0
    : attempt.stars;
  localStorage.setItem(key, JSON.stringify([{ ...attempt, stars }, ...rows]));
  return stars;
}
export async function clear() {
  localStorage.removeItem(key);
}
