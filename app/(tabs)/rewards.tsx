import { Niko } from "@/components/Niko";
import { Confetti } from "@/components/Confetti";
import {
  Page,
  ScreenHeader,
  StarBadge,
  Box,
  T,
  AppButton,
  ProgressBar,
} from "@/components/ui";
import { router } from "expo-router";
import { pastel } from "@/constants/theme";
import { useText } from "@/store/preferences";
import { useProgress } from "@/store/progress";
import { RewardStar } from "@/components/RewardStar";
import { useState } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
export default function Rewards() {
  const size = Math.min((useWindowDimensions().width - 50) / 2, 190);
  const [play, replay] = useState(0);
  const reduced = useReducedMotion();
  const stars = useProgress((s) => s.stars),
    t = useText();
  return (
    <Page>
      <ScreenHeader
        back={false}
        title={t("My rewards", "मेरे इनाम")}
        right={<StarBadge n={stars} />}
      />
      {!reduced && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t(
            "Replay star animation",
            "तारे का ऐनिमेशन फिर चलाएँ",
          )}
          onPress={() => replay((n) => n + 1)}
          style={{
            backgroundColor: "#EEE8FF",
            borderRadius: 26,
            paddingVertical: 14,
            overflow: "hidden",
          }}
        >
          <View
            key={play}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Niko size={size} mood="cheer" />
            <RewardStar size={size} />
          </View>
          <Confetti key={"paper" + play} />
          <T center bold size={16}>
            {t("Tap the star!", "तारे को छुएँ!")}
          </T>
        </Pressable>
      )}
      {[1, 5, 15, 30, 60, 100].map((n, i) => (
        <Box key={n} bg={pastel[i]}>
          <T bold size={22}>
            {stars >= n ? ["🌱", "🌻", "🦋", "🚀", "🏆", "👑"][i] : "🔒"}{" "}
            {
              [
                "Seed",
                "Bloom",
                "Butterfly",
                "Explorer",
                "Champion",
                "Superstar",
              ].map((name, k) =>
                t(name, ["बीज", "फूल", "तितली", "खोजी", "विजेता", "सितारा"][k]),
              )[i]
            }{" "}
            · {n} ⭐
          </T>
          <ProgressBar value={Math.min(1, stars / n)} />
        </Box>
      ))}
      <AppButton
        label={t("My progress", "मेरी प्रगति")}
        onPress={() => router.push("/progress")}
      />
    </Page>
  );
}
