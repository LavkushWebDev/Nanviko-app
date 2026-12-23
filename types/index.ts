export type Lang = "en" | "hi";
export type Pair = { en: string; hi: string };
export type Item = Pair & { id: string; art: string };
export type Topic = Pair & { id: string; items: Item[] };
export type Attempt = {
  key: string;
  kind: "lesson" | "quiz" | "game" | "story";
  score: number;
  total: number;
  stars: number;
  time: number;
};
