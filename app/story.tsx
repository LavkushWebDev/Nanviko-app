import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
import { VoiceButton } from "@/components/audio/VoiceButton";
import { AnimatedMascot } from "@/components/mascot/AnimatedMascot";
import { View } from "react-native";
import { Picture } from "@/components/Picture";
import stories from "@/data/stories.json";
import {
  Page,
  ScreenHeader,
  Box,
  T,
  AppButton,
  ProgressBar,
} from "@/components/ui";
import { router, useLocalSearchParams } from "expo-router";
import { pastel } from "@/constants/theme";
import { usePrefs, useText } from "@/store/preferences";
import { record } from "@/store/progress";
import { useState } from "react";
export default function Story() {
  const id = Number(useLocalSearchParams().id),
    story = stories[id] ?? stories[0],
    lang = usePrefs((x) => x.lang),
    t = useText(),
    [i, go] = useState(0),
    page = story.pages[i];
  const read = useVoiceGuidance(page[lang], { key: story.en + i });
  return (
    <Page>
      <ScreenHeader title={story[lang]} />
      <ProgressBar value={(i + 1) / story.pages.length} />
      <Box bg={pastel[i]}>
        <Picture art={page.art} size={192} animate />
        <T center size={24}>
          {page[lang]}
        </T>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AnimatedMascot
            size={84}
            expression={i === 2 ? "sleeping" : "idle"}
          />
          <VoiceButton label={page[lang]} onPress={() => read(page[lang])} />
        </View>
      </Box>
      <AppButton
        label={i === 2 ? t("The end ⭐", "समाप्त ⭐") : t("Next", "आगे")}
        onPress={async () => {
          if (i < 2) go(i + 1);
          else if (
            (await record("story" + stories.indexOf(story), "story")) >= 0
          )
            router.back();
        }}
      />
      <AppButton
        disabled={!i}
        bg={pastel[2]}
        label={t("Previous", "पीछे")}
        onPress={() => go(i - 1)}
      />
    </Page>
  );
}
