import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
import { VoiceButton } from "@/components/audio/VoiceButton";
import { messages } from "@/constants/voiceMessages";
import { useEffect, useRef } from "react";
import { router, useIsFocused } from "expo-router";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import RAnimated, {
  FadeInDown,
  useReducedMotion,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import games from "@/data/games.json";
import { T } from "@/components/ui";
import { Picture } from "@/components/Picture";
import {
  GradientFill,
  HomeBackdrop,
  LockButton,
  NaviAvatar,
  SPARKLE_SHAPE,
  StarPill,
  TOPIC_THEMES,
} from "@/components/GlossySurface";
import { usePrefs, useText } from "@/store/preferences";
import { useProgress } from "@/store/progress";

export default function Play() {
  const t = useText(),
    lang = usePrefs((x) => x.lang),
    stars = useProgress((s) => s.stars);

  const guideText = messages.games[lang],
    say = useVoiceGuidance(guideText, { once: "play" });
  const reduced = useReducedMotion();
  const focused = useIsFocused();
  const isNative = Platform.OS !== "web";
  const sparkleAnim = useRef(new Animated.Value(0)).current;
  const floatAnims = useRef(games.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    if (!focused || reduced) return;
    const makeYoyo = (val: Animated.Value, duration: number, delay = 0) =>
      Animated.loop(
        Animated.sequence([
          ...(delay ? [Animated.delay(delay)] : []),
          Animated.timing(val, {
            toValue: 1,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: isNative,
          }),
          Animated.timing(val, {
            toValue: 0,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: isNative,
          }),
        ]),
        { iterations: 3 },
      );

    const loops = [
      makeYoyo(sparkleAnim, 1000),
      ...floatAnims.map((anim, i) =>
        makeYoyo(anim, 1400 + (i % 4) * 180, (i % 6) * 180),
      ),
    ];
    loops.forEach((l) => l.start());
    return () => {
      loops.forEach((l) => l.stop());
    };
  }, [sparkleAnim, floatAnims, isNative, focused, reduced]);

  const sparkleScale = sparkleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.85, 1.22],
  });
  const sparkleRotate = sparkleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["-10deg", "16deg"],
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
            <T bold size={26} color="#4A2E87">
              {t("Play", "खेलें")}
            </T>
            <Animated.View
              style={{
                transform: [{ scale: sparkleScale }, { rotate: sparkleRotate }],
              }}
            >
              <Svg width={22} height={22} viewBox="-12 -12 24 24">
                <Path d={SPARKLE_SHAPE} fill="#FFD14D" />
              </Svg>
            </Animated.View>
          </View>
          <View style={styles.headerRight}>
            <StarPill stars={stars} id="playStarGrad" />
            <LockButton
              label={t("Parents", "अभिभावक")}
              onPress={() => router.push("/parents")}
              id="playLockGrad"
            />
          </View>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={{ flex: 1 }}>
            <T bold>{guideText}</T>
          </View>
          <VoiceButton label={guideText} onPress={() => say(guideText)} />
        </View>

        {/* 2-Column Glossy Pastel Game Grid */}
        <View style={styles.grid}>
          {games.map((g, i) => {
            const theme = TOPIC_THEMES[i % TOPIC_THEMES.length];
            const artY = floatAnims[i].interpolate({
              inputRange: [0, 1],
              outputRange: [2, -6],
            });
            const artScale = floatAnims[i].interpolate({
              inputRange: [0, 1],
              outputRange: [0.97, 1.08],
            });
            const artTilt = floatAnims[i].interpolate({
              inputRange: [0, 1],
              outputRange: [
                i % 2 === 0 ? "-3.5deg" : "3.5deg",
                i % 2 === 0 ? "3.5deg" : "-3.5deg",
              ],
            });

            return (
              <RAnimated.View
                key={i}
                entering={FadeInDown.delay(Math.min(i * 50, 380)).duration(350)}
                style={styles.cell}
              >
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={g[lang]}
                  onPress={() => router.push("/game?id=" + i)}
                  style={({ pressed }) => [
                    styles.card,
                    {
                      borderColor: theme.border,
                      borderBottomColor: theme.bottom,
                      shadowColor: theme.shadow,
                    },
                    pressed && styles.pressed,
                  ]}
                >
                  <GradientFill
                    id={`playGameGrad${i}`}
                    colors={theme.bg}
                    radius={22}
                  />
                  <View style={styles.cardGloss} pointerEvents="none" />
                  <Animated.View
                    style={[
                      styles.artWrap,
                      {
                        transform: [
                          { translateY: artY },
                          { scale: artScale },
                          { rotate: artTilt },
                        ],
                      },
                    ]}
                  >
                    <Picture art={g.art} size={66} />
                  </Animated.View>
                  <View style={styles.textWrap}>
                    <T bold center size={17.5} color="#362A4C">
                      {g[lang]}
                    </T>
                  </View>
                </Pressable>
              </RAnimated.View>
            );
          })}
        </View>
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
    paddingBottom: 24,
    gap: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },
  cell: {
    width: "48%",
  },
  card: {
    width: "100%",
    minHeight: 142,
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 2,
    borderBottomWidth: 4,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 5,
  },
  cardGloss: {
    position: "absolute",
    top: 3,
    left: 14,
    right: 14,
    height: 14,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.42)",
  },
  artWrap: {
    marginBottom: 2,
    zIndex: 2,
  },
  textWrap: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
});
