import { router } from "expo-router";
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowRight, Trophy, Play, ChevronRight } from "lucide-react-native";
import { usePrefs, useText } from "@/store/preferences";
import { useProgress } from "@/store/progress";
import { c } from "@/constants/theme";
import { all, topicOf } from "@/utils/content";
import { T, ProgressBar } from "@/components/ui";
import { LockButton, StarPill, GradientFill } from "@/components/GlossySurface";
import { AnimatedMascot } from "@/components/mascot/AnimatedMascot";
import { MascotSpeechBubble } from "@/components/mascot/MascotSpeechBubble";
import { CategoryGrid } from "@/components/CategoryGrid";
import { messages } from "@/constants/voiceMessages";
import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
import Svg, { Path, Circle } from "react-native-svg";

export default function Home() {
  const lang = usePrefs((s) => s.lang),
    t = useText();
  const last = useProgress((s) => s.last),
    stars = useProgress((s) => s.stars),
    done = useProgress((s) => s.done);
  const next =
    topicOf(last ?? "abc").items.find((a) => !done.has(a.id)) ??
    all.find((a) => !done.has(a.id)) ??
    all[0];
  const greeting = messages.hello[lang],
    say = useVoiceGuidance(greeting, { once: "welcome" });
  const { width, fontScale } = useWindowDimensions(),
    compact = width / fontScale < 350;
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ flex: 1, backgroundColor: c.paper }}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <T bold size={compact ? 25 : 32} color={c.purple}>
              Nanviko
            </T>
          </View>
          <StarPill stars={stars} />
          <LockButton
            label={t("Parents", "अभिभावक")}
            onPress={() => router.push("/parents")}
          />
        </View>
        <View style={styles.island}>
          <GradientFill
            id="skyNavi"
            colors={["#DEF4FF", "#DBF8ED"]}
            radius={30}
          />
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 400 245"
            preserveAspectRatio="none"
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          >
            <Circle cx="33" cy="35" r="19" fill="#FFDE78" />
            <Path
              d="M0 60q20-29 42-11q13-10 37 6H0M296 35q19-31 39-14q28-30 65 9v8Z"
              fill="white"
              opacity=".86"
            />
            <Path d="M0 174Q54 142 155 179T400 148V245H0" fill="#92E4C1" />
            <Path d="M0 175Q64 226 229 182T400 190V245H0" fill="#67CEAA" />
            <Path
              d="M12 205q11 8 18 1M188 201q9 8 14-1M345 224q10 7 20-2"
              stroke="#44B898"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          </Svg>
          <View
            style={[
              styles.row,
              {
                flexDirection: compact ? "column" : "row",
                alignItems: "center",
                gap: 0,
              },
            ]}
          >
            <AnimatedMascot
              size={compact ? 142 : Math.min(width * 0.4, 210)}
              expression="waving"
            />
            <MascotSpeechBubble text={greeting} replay={() => say(greeting)} />
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push("/lesson?id=" + next.id)}
            style={({ pressed }) => [
              styles.action,
              { opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Play fill="white" color="white" size={22} />
            <View style={{ flexShrink: 1 }}>
              <T bold color="white" size={20}>
                {t("Continue learning", "आगे सीखें")}
              </T>
              <T size={15} color="#F0EBFF">
                {next[lang]}
              </T>
            </View>
            <ArrowRight color="white" />
          </Pressable>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/progress")}
          style={{ gap: 8, minHeight: 50, justifyContent: "center" }}
        >
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <T bold>{t("My progress", "मेरी प्रगति")}</T>
            </View>
            <T color="#60459B" bold>
              {done.size} / {all.length}
            </T>
            <ChevronRight size={18} color={c.purple} />
          </View>
          <ProgressBar value={done.size / all.length} />
        </Pressable>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <T bold size={24}>
              {t("Explore", "आओ सीखें")}
            </T>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/learn")}
            style={styles.link}
          >
            <T color="#6239BF" bold>
              {t("All topics", "सभी विषय")}
            </T>
            <ChevronRight color={c.purple} size={19} />
          </Pressable>
        </View>
        <CategoryGrid featured />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/quiz?id=daily")}
          style={({ pressed }) => [
            styles.row,
            styles.daily,
            { opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Trophy size={36} color="#A5610E" fill={c.sun} />
          <View style={{ flex: 1 }}>
            <T bold size={19}>
              {t("Daily learning challenge", "आज की चुनौती")}
            </T>
            <T>{t("Try 5 questions", "5 सवाल हल करें")}</T>
          </View>
          <ArrowRight color={c.ink} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  content: {
    width: "100%",
    maxWidth: 840,
    alignSelf: "center",
    padding: 16,
    gap: 12,
    paddingBottom: 30,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    justifyContent: "space-between",
  },
  island: {
    padding: 12,
    borderRadius: 30,
    overflow: "hidden",
    gap: 10,
    borderBottomWidth: 4,
    borderColor: "#50BDA2",
  },
  action: {
    minHeight: 65,
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 22,
    backgroundColor: c.purple,
    borderBottomWidth: 4,
    borderColor: "#5632AB",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  link: { minHeight: 48, flexDirection: "row", alignItems: "center" },
  daily: {
    borderRadius: 22,
    padding: 18,
    backgroundColor: "#FFF0BC",
    borderBottomWidth: 4,
    borderColor: "#F0CE73",
  },
});
