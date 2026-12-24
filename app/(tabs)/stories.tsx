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
import stories from "@/data/stories.json";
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

export default function Stories() {
  const t = useText(),
    lang = usePrefs((x) => x.lang),
    stars = useProgress((s) => s.stars);

  const reduced = useReducedMotion();
  const focused = useIsFocused();
  const isNative = Platform.OS !== "web";
  const sparkleAnim = useRef(new Animated.Value(0)).current;
  const floatAnims = useRef(stories.map(() => new Animated.Value(0))).current;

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
      ...floatAnims.map((anim, i) => makeYoyo(anim, 1600 + i * 200, i * 260)),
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
            <T bold size={24} color="#4A2E87">
              {t("Story time", "कहानी का समय")}
            </T>
            <Animated.View
              style={{
                transform: [{ scale: sparkleScale }, { rotate: sparkleRotate }],
              }}
            >
              <Svg width={20} height={20} viewBox="-12 -12 24 24">
                <Path d={SPARKLE_SHAPE} fill="#FFD14D" />
              </Svg>
            </Animated.View>
          </View>
          <View style={styles.headerRight}>
            <StarPill stars={stars} id="storiesStarGrad" />
            <LockButton
              label={t("Parents", "अभिभावक")}
              onPress={() => router.push("/parents")}
              id="storiesLockGrad"
            />
          </View>
        </View>

        {/* Full-Width Glossy Pastel Story Cards */}
        <View style={styles.list}>
          {stories.map((story, i) => {
            const theme = TOPIC_THEMES[i % TOPIC_THEMES.length];
            const artY = floatAnims[i].interpolate({
              inputRange: [0, 1],
              outputRange: [3, -7],
            });
            const artScale = floatAnims[i].interpolate({
              inputRange: [0, 1],
              outputRange: [0.97, 1.06],
            });
            const artTilt = floatAnims[i].interpolate({
              inputRange: [0, 1],
              outputRange: [
                i % 2 === 0 ? "-3deg" : "3deg",
                i % 2 === 0 ? "3deg" : "-3deg",
              ],
            });

            return (
              <RAnimated.View
                key={i}
                entering={FadeInDown.delay(i * 90).duration(380)}
              >
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={story[lang]}
                  onPress={() => router.push("/story?id=" + i)}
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
                    id={`storyGrad${i}`}
                    colors={theme.bg}
                    radius={26}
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
                    <Picture art={story.pages[0].art} size={92} />
                  </Animated.View>
                  <View style={styles.textWrap}>
                    <T bold center size={23} color="#362A4C">
                      {story[lang]}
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
    gap: 16,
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
  list: {
    gap: 16,
  },
  card: {
    width: "100%",
    minHeight: 174,
    borderRadius: 28,
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 2,
    borderBottomWidth: 5,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 6,
  },
  cardGloss: {
    position: "absolute",
    top: 4,
    left: 18,
    right: 18,
    height: 18,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.44)",
  },
  artWrap: {
    zIndex: 2,
  },
  textWrap: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.92,
  },
});
