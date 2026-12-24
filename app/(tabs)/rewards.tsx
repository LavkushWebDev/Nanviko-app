import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
import { VoiceButton } from "@/components/audio/VoiceButton";
import { messages } from "@/constants/voiceMessages";
import { useEffect, useRef, useState } from "react";
import { router, useIsFocused } from "expo-router";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import RAnimated, {
  FadeInDown,
  useReducedMotion,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { AnimatedMascot } from "@/components/mascot/AnimatedMascot";
import { Confetti } from "@/components/Confetti";
import { RewardStar } from "@/components/RewardStar";
import { T } from "@/components/ui";
import {
  GradientFill,
  HomeBackdrop,
  LockButton,
  NaviAvatar,
  SPARKLE_SHAPE,
  StarPill,
  TOPIC_THEMES,
} from "@/components/GlossySurface";
import { useText } from "@/store/preferences";
import { useProgress } from "@/store/progress";

const BADGES = [
  { n: 1, icon: "🌱", en: "Seed", hi: "बीज" },
  { n: 5, icon: "🌻", en: "Bloom", hi: "फूल" },
  { n: 15, icon: "🦋", en: "Butterfly", hi: "तितली" },
  { n: 30, icon: "🚀", en: "Explorer", hi: "खोजी" },
  { n: 60, icon: "🏆", en: "Champion", hi: "विजेता" },
  { n: 100, icon: "👑", en: "Superstar", hi: "सितारा" },
];

export default function Rewards() {
  const { width } = useWindowDimensions();
  const stageWidth = Math.min(width, 500);
  const size = Math.min((stageWidth - 72) / 2, 168);

  const [play, replay] = useState(0);
  const reduced = useReducedMotion();
  const stars = useProgress((s) => s.stars),
    t = useText();

  const milestone = BADGES.filter((b) => stars >= b.n).at(-1);
  const guideText = milestone
      ? t(
          `You earned the ${milestone.en} badge!`,
          `तुम्हें ${milestone.hi} बैज मिला!`,
        )
      : t(messages.rewards.en, messages.rewards.hi),
    say = useVoiceGuidance(guideText, {
      once: "rewards" + (milestone?.n ?? 0),
    });
  const focused = useIsFocused();
  const isNative = Platform.OS !== "web";
  const sparkleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!focused || reduced) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(sparkleAnim, {
          toValue: 1,
          duration: 1050,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: isNative,
        }),
        Animated.timing(sparkleAnim, {
          toValue: 0,
          duration: 1050,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: isNative,
        }),
      ]),
      { iterations: 4 },
    );
    loop.start();
    return () => loop.stop();
  }, [sparkleAnim, isNative, focused, reduced]);

  const sparkleScale = sparkleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.85, 1.24],
  });
  const sparkleRotate = sparkleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["-12deg", "16deg"],
  });

  return (
    <SafeAreaView style={styles.safe} edges={["left", "right", "top"]}>
      <HomeBackdrop />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scroll}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <NaviAvatar />
            <T bold size={25} color="#4A2E87">
              {t("My rewards", "मेरे इनाम")}
            </T>
            <Animated.View
              style={{
                transform: [{ scale: sparkleScale }, { rotate: sparkleRotate }],
              }}
            >
              <Svg width={21} height={21} viewBox="-12 -12 24 24">
                <Path d={SPARKLE_SHAPE} fill="#FFD14D" />
              </Svg>
            </Animated.View>
          </View>
          <View style={styles.headerRight}>
            <StarPill stars={stars} id="rewardsStarGrad" />
            <LockButton
              label={t("Parents", "अभिभावक")}
              onPress={() => router.push("/parents")}
              id="rewardsLockGrad"
            />
          </View>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={{ flex: 1 }}>
            <T bold>{guideText}</T>
          </View>
          <VoiceButton label={guideText} onPress={() => say(guideText)} />
        </View>

        {/* Hero Interactive Navi + RewardStar Card */}
        {
          <RAnimated.View entering={FadeInDown.duration(360)}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t(
                "Replay star animation",
                "तारे का ऐनिमेशन फिर चलाएँ",
              )}
              onPress={() => {
                replay((n) => n + 1);
                say(guideText);
              }}
              style={({ pressed }) => [
                styles.heroCard,
                pressed && styles.pressed,
              ]}
            >
              <GradientFill
                id="rewardsHeroGrad"
                colors={["#F4F0FF", "#E6DCFC"]}
                radius={28}
              />
              <View style={styles.heroGloss} pointerEvents="none" />

              {/* Soft decorative clouds hugging bottom corners */}
              <Svg
                pointerEvents="none"
                width="100%"
                height={70}
                viewBox="0 0 420 70"
                preserveAspectRatio="none"
                style={styles.heroClouds}
              >
                <Path
                  d="M-10 72 C-10 38 24 26 48 40 C60 14 96 18 106 46 C122 44 136 56 136 72 Z"
                  fill="#FFFFFF"
                  opacity={0.72}
                />
                <Path
                  d="M294 72 C298 48 324 38 344 48 C356 22 396 20 414 48 C422 44 432 54 432 72 Z"
                  fill="#FFFFFF"
                  opacity={0.76}
                />
              </Svg>

              <View key={play} style={styles.riveRow}>
                <AnimatedMascot size={size} expression="jumping" />
                <RewardStar size={size} />
              </View>
              <Confetti key={"paper" + play} />
              <View style={styles.tapRow}>
                <T center bold size={20} color="#4A2E87">
                  {t("Tap the star!", "तारे को छुएँ!")}
                </T>
                <Animated.View
                  style={{
                    transform: [
                      { scale: sparkleScale },
                      { rotate: sparkleRotate },
                    ],
                  }}
                >
                  <Svg width={18} height={18} viewBox="-12 -12 24 24">
                    <Path d={SPARKLE_SHAPE} fill="#FFD14D" />
                  </Svg>
                </Animated.View>
              </View>
            </Pressable>
          </RAnimated.View>
        }

        {/* Glossy Pastel Milestone Badges */}
        <View style={styles.list}>
          {BADGES.map((badge, i) => {
            const theme = TOPIC_THEMES[i % TOPIC_THEMES.length];
            const unlocked = stars >= badge.n;
            const pct = Math.min(1, stars / badge.n);
            return (
              <RAnimated.View
                key={badge.n}
                entering={FadeInDown.delay(90 + i * 55).duration(340)}
                style={[
                  styles.badgeCard,
                  {
                    borderColor: theme.border,
                    borderBottomColor: theme.bottom,
                    shadowColor: theme.shadow,
                  },
                ]}
              >
                <GradientFill
                  id={`badgeGrad${i}`}
                  colors={theme.bg}
                  radius={22}
                />
                <View style={styles.cardGloss} pointerEvents="none" />
                <View style={styles.badgeTop}>
                  <T bold size={21} color="#362A4C">
                    {unlocked ? badge.icon : "🔒"} {t(badge.en, badge.hi)} ·{" "}
                    {badge.n} ⭐
                  </T>
                </View>
                <View style={styles.track}>
                  <View
                    style={[
                      styles.fill,
                      { width: `${Math.max(pct * 100, pct > 0 ? 6 : 0)}%` },
                    ]}
                  />
                </View>
              </RAnimated.View>
            );
          })}
        </View>

        {/* My Progress Button */}
        <RAnimated.View entering={FadeInDown.delay(440).duration(340)}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("My progress", "मेरी प्रगति")}
            onPress={() => router.push("/progress")}
            style={({ pressed }) => [
              styles.progressBtn,
              pressed && styles.pressed,
            ]}
          >
            <GradientFill
              id="progressBtnGrad"
              colors={["#9363F2", "#6C3EC7"]}
              radius={28}
            />
            <View style={styles.pillGloss} pointerEvents="none" />
            <View style={styles.fgCenter}>
              <T bold size={19} color="#FFFFFF">
                {t("My progress", "मेरी प्रगति")}
              </T>
            </View>
          </Pressable>
        </RAnimated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFCF7",
  },
  scroll: {
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 26,
    gap: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    flexShrink: 1,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  heroCard: {
    borderRadius: 28,
    paddingVertical: 16,
    paddingHorizontal: 12,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    borderBottomWidth: 4,
    borderBottomColor: "#C8B6EE",
    shadowColor: "#8E73C7",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.24,
    shadowRadius: 12,
    elevation: 6,
  },
  heroGloss: {
    position: "absolute",
    top: 4,
    left: 18,
    right: 18,
    height: 16,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.5)",
  },
  heroClouds: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  riveRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  tapRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 4,
    zIndex: 2,
  },
  list: {
    gap: 12,
  },
  badgeCard: {
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 10,
    borderWidth: 2,
    borderBottomWidth: 4,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.24,
    shadowRadius: 9,
    elevation: 4,
  },
  cardGloss: {
    position: "absolute",
    top: 3,
    left: 14,
    right: 14,
    height: 12,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.44)",
  },
  badgeTop: {
    zIndex: 2,
  },
  track: {
    height: 13,
    borderRadius: 8,
    backgroundColor: "rgba(120, 108, 148, 0.16)",
    overflow: "hidden",
    zIndex: 2,
  },
  fill: {
    height: 13,
    borderRadius: 8,
    backgroundColor: "#28C4AD",
  },
  progressBtn: {
    minHeight: 54,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#B696F8",
    borderBottomWidth: 4,
    borderBottomColor: "#522C9E",
    overflow: "hidden",
    shadowColor: "#5B34B0",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 6,
    marginTop: 2,
  },
  pillGloss: {
    position: "absolute",
    top: 3,
    left: 20,
    right: 20,
    height: 14,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  fgCenter: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.92,
  },
});
