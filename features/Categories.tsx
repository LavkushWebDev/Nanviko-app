import { memo } from "react";
import { router } from "expo-router";
import { topics } from "@/utils/content";
import { usePrefs } from "@/store/preferences";
import { useProgress } from "@/store/progress";
import { CategoryCard, Grid } from "@/components/ui";
import { pastel } from "@/constants/theme";
export const Categories = memo(function Categories({
  limit = 16,
}: {
  limit?: number;
}) {
  const l = usePrefs((x) => x.lang),
    done = useProgress((s) => s.done);
  return (
    <Grid>
      {topics.slice(0, limit).map((x, i) => (
        <CategoryCard
          key={x.id}
          art={["🔤", "अ", "123"][i] ?? x.items[0].art}
          label={x[l]}
          detail={
            x.items.filter((a) => done.has(a.id)).length +
            " / " +
            x.items.length
          }
          bg={pastel[i % 6]}
          onPress={() => router.push("/topic?id=" + x.id)}
        />
      ))}
    </Grid>
  );
});
