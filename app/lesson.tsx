import { useState } from "react";
import { AnimatedMascot } from "@/components/mascot/AnimatedMascot";
import { VoiceButton } from "@/components/audio/VoiceButton";
import { CelebrationOverlay } from "@/components/CelebrationOverlay";
import { messages } from "@/constants/voiceMessages";
import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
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
  s,
} from "@/components/ui";
import { c, pastel } from "@/constants/theme";
import { record, useProgress } from "@/store/progress";
import { useVoice } from "@/hooks/useVoice";
import { View } from "react-native";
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
    say = useVoice(x, lang);
  const [earned, setEarned] = useState(""),
    [saving, save] = useState(false);
  const congrats = useVoiceGuidance(
    earned === x.id ? messages.star[lang] : undefined,
  );
  async function complete() {
    if (completed || saving) return;
    save(true);
    const reward = await record(x.id, "lesson");
    save(false);
    if (reward > 0) setEarned(x.id);
  }
  function move(index: number) {
    setEarned("");
    router.setParams({ id: topic.items[index].id });
  }
  return (
    <Page>
      <ScreenHeader
        title={topic[lang] + "  " + (i + 1) + "/" + topic.items.length}
      />
      <ProgressBar value={(i + 1) / topic.items.length} />
      <Box bg={pastel[i % 6]}>
        {earned !== x.id && (
          <View style={s.row}>
            <AnimatedMascot
              size={80}
              expression={completed ? "happy" : "listening"}
            />
            <View style={{ flex: 1 }}>
              <T bold size={17}>
                {sound
                  ? messages.practice[lang]
                  : t("What do you see?", "क्या दिख रहा है?")}
              </T>
            </View>
            {sound && (
              <VoiceButton
                label={messages.practice[lang]}
                onPress={() => congrats(messages.practice[lang])}
              />
            )}
          </View>
        )}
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
                <VoiceButton
                  showLabel
                  label={l === "en" ? "English" : "हिन्दी"}
                  onPress={() => say(l)}
                />
              </View>
            ))}
          </View>
        ) : (
          <T center>{t("Sound off", "आवाज़ बंद है")}</T>
        )}
      </Box>
      {earned === x.id ? (
        <CelebrationOverlay message={messages.star[lang]} />
      ) : (
        <AppButton
          disabled={completed || saving}
          label={
            completed
              ? t("⭐ Well done!", "⭐ शाबाश!")
              : t("I learned it!  +1 ⭐", "मैंने सीख लिया! +1 ⭐")
          }
          onPress={complete}
        />
      )}
      <View style={s.row}>
        <View style={{ flex: 1 }}>
          <AppButton
            bg={c.lilac}
            disabled={!i || saving}
            label={t("Previous", "पीछे")}
            onPress={() => move(i - 1)}
          />
        </View>
        <View style={{ flex: 1 }}>
          <AppButton
            disabled={saving}
            label={
              i + 1 === topic.items.length ? t("Quiz", "क्विज़") : t("Next", "आगे")
            }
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
