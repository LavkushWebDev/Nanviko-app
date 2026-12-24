import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { CategoryGrid } from "@/components/CategoryGrid";
import { StarPill, LockButton } from "@/components/GlossySurface";
import { T } from "@/components/ui";
import { usePrefs, useText } from "@/store/preferences";
import { useProgress } from "@/store/progress";
import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
import { messages } from "@/constants/voiceMessages";
import { c } from "@/constants/theme";
import { AnimatedMascot } from "@/components/mascot/AnimatedMascot";
import { MascotSpeechBubble } from "@/components/mascot/MascotSpeechBubble";
export default function Learn() {
  const t = useText(),
    lang = usePrefs((s) => s.lang),
    stars = useProgress((s) => s.stars),
    text = messages.learn[lang],
    say = useVoiceGuidance(text, { once: "explore" });
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: c.paper }}
      edges={["left", "right", "top"]}
    >
      <ScrollView
        contentContainerStyle={{
          padding: 16,
          width: "100%",
          maxWidth: 840,
          alignSelf: "center",
          gap: 14,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View style={{ flex: 1 }}>
            <T bold size={25} color="#55309D">
              {t("Explore", "आओ सीखें")}
            </T>
          </View>
          <StarPill stars={stars} id="learnStars" />
          <LockButton
            id="learnLock"
            label={t("Parents", "अभिभावक")}
            onPress={() => router.push("/parents")}
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: c.lilac,
            borderRadius: 24,
            padding: 10,
          }}
        >
          <AnimatedMascot expression="listening" size={110} />
          <MascotSpeechBubble text={text} replay={() => say(text)} />
        </View>
        <CategoryGrid />
      </ScrollView>
    </SafeAreaView>
  );
}
