import { Page, ScreenHeader, ProgressBar, T, Box } from "@/components/ui";
import { topics, all } from "@/utils/content";
import { useText, usePrefs } from "@/store/preferences";
import { useProgress } from "@/store/progress";
import { pastel } from "@/constants/theme";
export default function Progress() {
  const t = useText(),
    l = usePrefs((x) => x.lang),
    done = useProgress((s) => s.done);
  return (
    <Page>
      <ScreenHeader title={t("My progress", "मेरी प्रगति")} />
      <T bold size={22}>
        {all.filter((x) => done.has(x.id)).length} / {all.length}{" "}
        {t("lessons", "पाठ")}
      </T>
      {topics.map((a, i) => {
        const n = a.items.filter((x) => done.has(x.id)).length;
        return (
          <Box key={a.id} bg={pastel[i % 6]}>
            <T bold>
              {a[l]} · {n}/{a.items.length}
            </T>
            <ProgressBar value={n / a.items.length} />
          </Box>
        );
      })}
    </Page>
  );
}
