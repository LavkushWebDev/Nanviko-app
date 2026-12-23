import stories from "@/data/stories.json";
import { Page, ScreenHeader, CategoryCard } from "@/components/ui";
import { router } from "expo-router";
import { pastel } from "@/constants/theme";
import { usePrefs, useText } from "@/store/preferences";
export default function Stories() {
  const lang = usePrefs((x) => x.lang);
  return (
    <Page>
      <ScreenHeader
        back={false}
        title={useText()("Story time", "कहानी का समय")}
      />
      {stories.map((x, i) => (
        <CategoryCard
          key={i}
          label={x[lang]}
          art={x.pages[0].art}
          bg={pastel[i]}
          onPress={() => router.push("/story?id=" + i)}
        />
      ))}
    </Page>
  );
}
