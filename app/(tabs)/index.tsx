import { router } from "expo-router";
import { LockKeyhole } from "lucide-react-native";
import {
  Page,
  ScreenHeader,
  MascotCard,
  AppButton,
  StarBadge,
  T,
  Box,
  s,
} from "@/components/ui";
import { View } from "react-native";
import { useText, usePrefs } from "@/store/preferences";
import { useProgress } from "@/store/progress";
import { all, topicOf } from "@/utils/content";
import { c } from "@/constants/theme";
import { Categories } from "@/features/Categories";
export default function Home() {
  const t = useText(),
    age = usePrefs((s) => s.age),
    lang = usePrefs((s) => s.lang),
    last = useProgress((s) => s.last),
    done = useProgress((s) => s.done),
    stars = useProgress((s) => s.stars);
  const next =
    topicOf(last ?? "abc").items.find((a) => !done.has(a.id)) ??
    all.find((a) => !done.has(a.id)) ??
    all[0];
  return (
    <Page>
      <ScreenHeader
        title="Nanviko"
        back={false}
        right={
          <View style={s.row}>
            <StarBadge n={stars} />
            <AppButton
              label={t("Parents", "अभिभावक")}
              bg={c.lilac}
              onPress={() => router.push("/parents")}
            >
              <LockKeyhole color={c.purple} />
            </AppButton>
          </View>
        }
      />
      <MascotCard
        title={t("Hello, little star!", "नमस्ते, नन्हे सितारे!")}
        subtitle={t("Let’s learn together.", "चलो साथ सीखें।")}
      />
      <AppButton
        label={
          (last ? t("Continue", "आगे सीखें") : t("Start", "शुरू करें")) +
          "   " +
          next.art +
          "  " +
          next[lang]
        }
        onPress={() => router.push("/lesson?id=" + next.id)}
      />
      <T bold size={23}>
        {t("Pick a topic", "विषय चुनें")}
      </T>
      <Categories limit={4} />
      <AppButton
        bg={c.lilac}
        label={t("All 16 topics  →", "सभी 16 विषय  →")}
        onPress={() => router.navigate("/learn")}
      />
      <Box bg="#FFF0BF">
        <T bold size={22}>
          ☀️ {t("Daily challenge", "आज की चुनौती")}
        </T>
        <AppButton
          label={t("Try 5 questions", "5 सवाल हल करें")}
          onPress={() => router.push("/quiz?id=daily")}
        />
      </Box>
      <T bold size={23}>
        {t("For you", "आपके लिए")}
      </T>
      <AppButton
        bg="#D9F6ED"
        label={
          age < 6
            ? t("🎨 Find colors", "🎨 रंग पहचानें")
            : t("➕ Add together", "➕ जोड़ें")
        }
        onPress={() => router.push("/game?id=" + (age < 6 ? 5 : 7))}
      />
    </Page>
  );
}
