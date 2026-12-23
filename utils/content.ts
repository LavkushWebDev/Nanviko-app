import data from "@/data/lessons.json";
import { Topic, Item } from "@/types";
export const topics: Topic[] = data;
export const all = topics.flatMap((t) => t.items);
export const items: Record<string, Item> = Object.fromEntries(
  all.map((x) => [x.id, x]),
);
const topicIndex = new Map<string, Topic>();
export const artLabels = new Map<string, Item>();
for (const topic of topics) {
  topicIndex.set(topic.id, topic);
  for (const item of topic.items) {
    topicIndex.set(item.id, topic);
    const previous = artLabels.get(item.art);
    if (
      !previous ||
      item.en.length + item.hi.length < previous.en.length + previous.hi.length
    )
      artLabels.set(item.art, item);
  }
}
export const topicOf = (id: string) => topicIndex.get(id) ?? topics[0];
export function shuffle<T>(a: T[]) {
  const copy = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
export const day = () => new Date().toDateString();
