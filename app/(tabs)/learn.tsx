import { useEffect, useRef } from "react";
import { router } from "expo-router";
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
import RAnimated, { FadeInDown } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { T } from "@/components/ui";
import { Picture } from "@/components/Picture";
import {
  GradientFill,
  HomeBackdrop,
  LockButton,
  MiniNikoAvatar,
  SPARKLE_SHAPE,
  StarPill,
  TOPIC_THEMES,
} from "@/components/GlossySurface";
import { useText, usePrefs } from "@/store/preferences";
import { useProgress } from "@/store/progress";
import { topics } from "@/utils/content";

export default function Learn() {
  const t = useText(),
    lang = usePrefs((s) => s.lang),
    done = useProgress((s) => s.done),
    stars = useProgress((s) => s.stars);

  const isNative = Platform.OS !== "web";
  const sparkleAnim = useRef(new Animated.Value(0)).current;
  const floatAnims = useRef(
    topics.map(() => new Animated.Value(0)),
  ).current;

  useEffect(() => {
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
      );

    const loops = [
      makeYoyo(sparkleAnim, 1000),
      ...floatAnims.map((anim, i) =>
        makeYoyo(anim, 1450 + (i % 4) * 180, (i % 6) * 190),
      ),
    ];
    loops.forEach((l) => l.start());
    return () => {
      loops.forEach((l) => l.stop());
    };
  }, [sparkleAnim, floatAnims, isNative]);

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
            <MiniNikoAvatar idPrefix="learnMini" />
            <T bold size={26} color="#4A2E87">
              {t("Explore", "आओ सीखें")}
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
            <StarPill stars={stars} id="learnStarGrad" />
            <LockButton
              label={t("Parents", "अभिभावक")}
              onPress={() => router.push("/parents")}
              id="learnLockGrad"
            />
          </View>
        </View>

        {/* 2-Column Glossy Pastel Topic Grid */}
        <View style={styles.grid}>
          {topics.map((topic, i) => {
            const theme = TOPIC_THEMES[i % TOPIC_THEMES.length];
            const art = ["🔤", "अ", "123"][i] ?? topic.items[0].art;
            const completed = topic.items.filter((a) => done.has(a.id)).length;
            const artY = floatAnims[i].interpolate({
              inputRange: [0, 1],
              outputRange: [2, -5],
            });
            const artScale = floatAnims[i].interpolate({
              inputRange: [0, 1],
              outputRange: [0.97, 1.07],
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
                key={topic.id}
                entering={FadeInDown.delay(Math.min(i * 45, 360)).duration(340)}
                style={styles.cell}
              >
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={topic[lang]}
                  onPress={() => router.push("/topic?id=" + topic.id)}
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
                    id={`learnTopicGrad${i}`}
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
                    <Picture art={art} size={64} />
                  </Animated.View>
                  <View style={styles.textWrap}>
                    <T bold center size={18} color="#362A4C">
                      {topic[lang]}
                    </T>
                    <T center size={13.5} color="#6E6482">
                      {completed} / {topic.items.length}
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
    backgroundColor: "#FFF6E8",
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
    gap: 4,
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
