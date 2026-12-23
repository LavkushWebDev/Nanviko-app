import games from "@/data/games.json";
import { Page, ScreenHeader, Grid, CategoryCard } from "@/components/ui";
import { router } from "expo-router";
import { pastel } from "@/constants/theme";
import { usePrefs, useText } from "@/store/preferences";
export default function Play() {
  const l = usePrefs((x) => x.lang);
  return (
    <Page>
      <ScreenHeader back={false} title={useText()("Play", "खेलें")} />
      <Grid>
        {games.map((g, i) => (
          <CategoryCard
            key={i}
            label={g[l]}
            art={g.art}
            bg={pastel[i % 6]}
            onPress={() => router.push("/game?id=" + i)}
          />
        ))}
      </Grid>
    </Page>
  );
}
