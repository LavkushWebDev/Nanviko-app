import { useLocalSearchParams } from "expo-router";
import { usePrefs } from "@/store/preferences";
import games from "@/data/games.json";
import { Round } from "@/features/Round";
import { Creative } from "@/features/Creative";
import { generateGame } from "@/utils/game";
export default function Game() {
  const param = Number(useLocalSearchParams().id),
    id = games[param] ? param : 0,
    lang = usePrefs((s) => s.lang),
    age = usePrefs((s) => s.age),
    title = games[id][lang];
  return id === 4 || id === 9 ? (
    <Creative title={title} memory={id === 4} />
  ) : (
    <Round
      game
      title={title}
      code={"game" + id}
      generate={() => generateGame(id, lang, age)}
    />
  );
}
