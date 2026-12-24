import { Pop } from "@/components/Picture";
import { LessonArt } from "@/components/LessonArt";
import { router, useLocalSearchParams } from "expo-router";
import { topicOf } from "@/utils/content";
import { usePrefs, useText } from "@/store/preferences";
import {
  Page,
  ScreenHeader,
  Box,
  AppButton,
  T,
  ProgressBar,
  AudioButton,
  s,
} from "@/components/ui";
import { c, pastel } from "@/constants/theme";
import { record, useProgress } from "@/store/progress";
import { useVoice } from "@/hooks/useVoice";
import { View } from "react-native";
import { useEffect } from "react";
export default function Lesson() {
  const { id } = useLocalSearchParams<{ id: string }>(),
    topic = topicOf(id),
    lang = usePrefs((s) => s.lang),
    sound = usePrefs((s) => s.sound),
    t = useText(),
    completed = useProgress((s) => s.done.has(id));
  const i = Math.max(
      0,
      topic.items.findIndex((x) => x.id === id),
    ),
    x = topic.items[i],
    say = useVoice(x.id);
  useEffect(() => {
    void say(x, lang);
  }, [id, lang, say, x]);
  function move(index: number) {
    router.setParams({ id: topic.items[index].id });
  }
  return (
    <Page>
      <ScreenHeader
        title={topic[lang] + "  " + (i + 1) + "/" + topic.items.length}
      />
      <ProgressBar value={(i + 1) / topic.items.length} />
      <Box bg={pastel[i % 6]}>
        <Pop key={x.id}>
          <LessonArt item={x} />
        </Pop>
        <T center bold size={32}>
          {x.en}
        </T>
        <T center size={28}>
          {x.hi}
        </T>
        {sound ? (
          <View style={s.row}>
            {(["en", "hi"] as const).map((l) => (
              <View style={{ flex: 1 }} key={l}>
                <AudioButton
                  label={l === "en" ? "English" : "हिन्दी"}
                  onPress={() => say(x, l)}
                />
              </View>
            ))}
          </View>
        ) : (
          <T center>{t("Sound off", "आवाज़ बंद है")}</T>
        )}
      </Box>
      <AppButton
        disabled={completed}
        label={
          completed
            ? t("⭐ Well done!", "⭐ शाबाश!")
            : t("I learned it!  +1 ⭐", "मैंने सीख लिया! +1 ⭐")
        }
        onPress={() => record(x.id, "lesson")}
      />
      <View style={s.row}>
        <View style={{ flex: 1 }}>
          <AppButton
            bg={c.lilac}
            disabled={!i}
            label={t("Previous", "पीछे")}
            onPress={() => move(i - 1)}
          />
        </View>
        <View style={{ flex: 1 }}>
          <AppButton
            label={t("Next", "आगे")}
            onPress={() =>
              i + 1 < topic.items.length
                ? move(i + 1)
                : router.replace("/quiz?id=" + topic.id)
            }
          />
        </View>
      </View>
    </Page>
  );
}
