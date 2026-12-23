import { topicOf, shuffle } from "./content";
import { Lang } from "../types";
import type { Question } from "../features/Round";
export function generateGame(id: number, l: Lang, age: number): Question[] {
  const t = (en: string, hi: string) => (l === "en" ? en : hi);
  const pool = shuffle(
    topicOf(
      ["fruits", "abc", "", "animals", "", "colors", "shapes"][id] || "animals",
    ).items,
  );
  return pool.slice(0, 5).map((x, i) => {
    const options = shuffle([
      x,
      ...shuffle(pool.filter((y) => y !== x)).slice(0, 2),
    ]);
    const limit = age < 6 ? 4 : 9,
      a = 1 + Math.floor(Math.random() * limit),
      b = 1 + Math.floor(Math.random() * a);
    if (id === 2 || id === 7 || id === 8) {
      const n = id === 2 ? a : id === 7 ? a + b : a - b;
      return {
        prompt:
          id === 2
            ? t("How many bees?", "कितनी मधुमक्खियाँ?")
            : a + (id === 7 ? " + " : " − ") + b + " = ?",
        art: id === 2 ? "🐝".repeat(a) : "",
        answer: String(n),
        options: shuffle([n, n + 1, n > 0 ? n - 1 : 2].map(String)),
      };
    }
    if (id === 1)
      return {
        prompt: t("First letter of ", "पहला अक्षर चुनें ") + x.en.slice(6),
        art: x.art,
        options: options.map((y) => y.en[0]),
        answer: x.en[0],
      };
    if (id === 3)
      return {
        prompt: t("Who am I?", "मैं कौन हूँ?"),
        art: x.art,
        answer: x[l],
        options: options.map((y) => y[l]),
      };
    return {
      prompt:
        id === 0
          ? t("Tap the same fruit", "यही फल चुनें")
          : t("Find ", "चुनें ") + x[l],
      art: id === 0 ? x.art : "",
      answer: x.art,
      options: options.map((y) => y.art),
    };
  });
}
