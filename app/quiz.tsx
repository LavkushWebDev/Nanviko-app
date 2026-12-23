import { useLocalSearchParams } from "expo-router";
import questions from "@/data/questions.json";
import { items, topicOf, shuffle, day } from "@/utils/content";
import { usePrefs, useText } from "@/store/preferences";
import { Round } from "@/features/Round";
export default function Quiz() {
  const { id } = useLocalSearchParams<{ id: string }>(),
    l = usePrefs((x) => x.lang),
    daily = id === "daily",
    topic = topicOf(id),
    t = useText();
  function generate() {
    return shuffle(questions.filter((q) => daily || q.topic === topic.id))
      .slice(0, 5)
      .map((q) => {
        const display = (key: string) =>
          q.topic === "hindi"
            ? items[key].art + " " + items[key].hi.split(" • ")[0]
            : items[key].art;
        return {
          prompt: q[l],
          answer: display(q.answer),
          options: shuffle(q.options.map(display)),
        };
      });
  }
  return (
    <Round
      title={daily ? t("Daily challenge", "आज की चुनौती") : topic[l]}
      generate={generate}
      code={"quiz-" + (daily ? day() : topic.id)}
    />
  );
}
