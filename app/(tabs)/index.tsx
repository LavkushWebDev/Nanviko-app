import { useEffect, useRef } from "react";
import { router } from "expo-router";
import { Lock, Star } from "lucide-react-native";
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
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
  Text as SvgText,
} from "react-native-svg";
import { T } from "@/components/ui";
import { Niko } from "@/components/Niko";
import Sunny from "@/components/Sunny";
import { Picture } from "@/components/Picture";
import { GradientFill, HomeBackdrop } from "@/components/GlossySurface";
import { useText, usePrefs } from "@/store/preferences";
import { useProgress } from "@/store/progress";
import { all, topicOf, topics } from "@/utils/content";

const TOPIC_THEMES: {
  bg: [string, string];
  border: string;
  bottom: string;
  shadow: string;
}[] = [
  {
    bg: ["#FFE7CC", "#FFD5B0"],
    border: "#FFF4E8",
    bottom: "#F1BC93",
    shadow: "#E8A878",
  },
  {
    bg: ["#DCF8EE", "#BFEFE0"],
    border: "#F0FDF8",
    bottom: "#9DD9C6",
    shadow: "#7EC9B2",
  },
  {
    bg: ["#EDE4FF", "#D9CCFC"],
    border: "#F7F3FF",
    bottom: "#BDA9F0",
    shadow: "#A38CE2",
  },
  {
    bg: ["#FFE2EC", "#FFCADB"],
    border: "#FFF2F6",
    bottom: "#EBA8BE",
    shadow: "#E28CA8",
  },
];

const SPARKLE =
  "M0 -12 Q1.5 -1.5 12 0 Q1.5 1.5 0 12 Q-1.5 1.5 -12 0 Q-1.5 -1.5 0 -12 Z";

function MiniNikoIcon() {
  return (
    <Svg width={40} height={42} viewBox="0 0 80 84">
      <Defs>
        <RadialGradient id="miniHead" cx="50%" cy="40%" r="60%">
          <Stop offset="0%" stopColor="#FFFDF8" />
          <Stop offset="100%" stopColor="#F5E6D3" />
        </RadialGradient>
        <LinearGradient id="miniEar" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#FFD4D4" />
          <Stop offset="100%" stopColor="#F8A8AE" />
        </LinearGradient>
      </Defs>
      <Ellipse
        cx="25"
        cy="26"
        rx="11"
        ry="19"
        transform="rotate(-12, 25, 26)"
        fill="url(#miniHead)"
        stroke="#DEC8AE"
        strokeWidth="1.5"
      />
      <Ellipse
        cx="25.5"
        cy="27"
        rx="6"
        ry="12"
        transform="rotate(-12, 25.5, 27)"
        fill="url(#miniEar)"
      />
      <Ellipse
        cx="55"
        cy="26"
        rx="11"
        ry="19"
        transform="rotate(12, 55, 26)"
        fill="url(#miniHead)"
        stroke="#DEC8AE"
        strokeWidth="1.5"
      />
      <Ellipse
        cx="54.5"
        cy="27"
        rx="6"
        ry="12"
        transform="rotate(12, 54.5, 27)"
        fill="url(#miniEar)"
      />
      <Ellipse
        cx="40"
        cy="54"
        rx="28"
        ry="24"
        fill="url(#miniHead)"
        stroke="#DEC8AE"
        strokeWidth="1.5"
      />
      <Ellipse cx="22" cy="60" rx="6" ry="3.5" fill="#FFA4AD" opacity={0.85} />
      <Ellipse cx="58" cy="60" rx="6" ry="3.5" fill="#FFA4AD" opacity={0.85} />
      <Ellipse cx="30" cy="52" rx="3.8" ry="4.8" fill="#322642" />
      <Circle cx="31.2" cy="50.2" r="1.4" fill="#FFFFFF" />
      <Ellipse cx="50" cy="52" rx="3.8" ry="4.8" fill="#322642" />
      <Circle cx="51.2" cy="50.2" r="1.4" fill="#FFFFFF" />
      <Ellipse cx="40" cy="57" rx="2.5" ry="1.8" fill="#B24A6A" />
      <Path
        d="M34 61 Q37 65 40 61 Q43 65 46 61"
        stroke="#322642"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

function RainbowLogo() {
  const fontFamily =
    Platform.OS === "web"
      ? '"Fredoka", "Nunito", ui-rounded, sans-serif'
      : "Fredoka";
  return (
    <Svg width={144} height={40} viewBox="0 0 180 48" accessibilityLabel="Nanviko">
      <Defs>
        <LinearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0%" stopColor="#9C6CF5" />
          <Stop offset="38%" stopColor="#B884F8" />
          <Stop offset="66%" stopColor="#F5A1B8" />
          <Stop offset="100%" stopColor="#FFD166" />
        </LinearGradient>
      </Defs>
      <SvgText
        x="4"
        y="37"
        fontFamily={fontFamily}
        fontSize="37"
        fontWeight="700"
        fill="#6941C6"
        stroke="#6941C6"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        Nanviko
      </SvgText>
      <SvgText
        x="4"
        y="37"
        fontFamily={fontFamily}
        fontSize="37"
        fontWeight="700"
        fill="url(#logoGrad)"
      >
        Nanviko
      </SvgText>
    </Svg>
  );
}

function HeroRainbowBackdrop() {
  return (
    <Svg
      pointerEvents="none"
      width={200}
      height={152}
      viewBox="0 0 200 152"
      style={styles.heroArt}
    >
      {/* Soft pastel rainbow behind Rive Niko */}
      <G opacity={0.78}>
        <Path
          d="M 10 144 A 92 92 0 0 1 196 86"
          stroke="#F89EA0"
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M 20 146 A 82 82 0 0 1 196 96"
          stroke="#FBC28E"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M 30 148 A 72 72 0 0 1 196 106"
          stroke="#FAE38F"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M 40 150 A 62 62 0 0 1 196 116"
          stroke="#A5DFC0"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M 50 152 A 52 52 0 0 1 196 126"
          stroke="#94CEF2"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
        />
      </G>

      {/* Sparkles */}
      <Path
        d={SPARKLE}
        fill="#FFE36E"
        transform="translate(36, 40) scale(0.82)"
      />
      <Path
        d={SPARKLE}
        fill="#9AD8FA"
        transform="translate(72, 22) scale(0.55)"
      />
      <Path
        d={SPARKLE}
        fill="#FFEFA6"
        transform="translate(174, 28) scale(0.58)"
      />

      {/* Puffy clouds hugging bottom corners */}
      <Path
        d="M-8 152 C-8 130 16 122 32 130 C40 114 66 116 72 134 C84 132 96 140 96 152 Z"
        fill="#E5DCF9"
        opacity={0.92}
      />
      <Path
        d="M136 152 C138 136 158 128 174 136 C182 124 198 124 204 152 Z"
        fill="#E5DCF9"
        opacity={0.9}
      />
    </Svg>
  );
}

export default function Home() {
  const t = useText(),
    lang = usePrefs((s) => s.lang),
    last = useProgress((s) => s.last),
    done = useProgress((s) => s.done),
    stars = useProgress((s) => s.stars);
  const next =
    topicOf(last ?? "abc").items.find((a) => !done.has(a.id)) ??
    all.find((a) => !done.has(a.id)) ??
    all[0];

  const featured = topics.slice(0, 4);
  const isNative = Platform.OS !== "web";

  const continuePulse = useRef(new Animated.Value(0)).current;
  const sparkleAnim = useRef(new Animated.Value(0)).current;
  const dailyPulse = useRef(new Animated.Value(0)).current;
  const mascotFloat = useRef(new Animated.Value(0)).current;
  const cardFloats = useRef(
    featured.map(() => new Animated.Value(0)),
  ).current;

  useEffect(() => {
    const makeYoyo = (
      val: Animated.Value,
      duration: number,
      delay = 0,
    ) =>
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
      makeYoyo(continuePulse, 1300),
      makeYoyo(sparkleAnim, 950),
      makeYoyo(dailyPulse, 1450, 300),
      makeYoyo(mascotFloat, 1750, 180),
      ...cardFloats.map((anim, i) => makeYoyo(anim, 1400 + i * 180, i * 240)),
    ];
    loops.forEach((loop) => loop.start());
    return () => {
      loops.forEach((loop) => loop.stop());
    };
  }, [continuePulse, sparkleAnim, dailyPulse, mascotFloat, cardFloats, isNative]);

  const continueScale = continuePulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.022],
  });
  const ballBounce = continuePulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -3.5],
  });
  const sparkleScale = sparkleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.85, 1.25],
  });
  const sparkleRotate = sparkleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["-12deg", "18deg"],
  });
  const dailyScale = dailyPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.045],
  });
  const mascotY = mascotFloat.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -7],
  });
  const mascotTilt = mascotFloat.interpolate({
    inputRange: [0, 1],
    outputRange: ["-2deg", "2deg"],
  });

  return (
    <SafeAreaView style={styles.safe} edges={["left", "right", "top"]}>
      <HomeBackdrop />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scroll}
      >
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.brand}>
            <MiniNikoIcon />
            <RainbowLogo />
          </View>
          <View style={styles.headerRight}>
            <View
              accessible
              accessibilityLabel={stars + " stars / तारे"}
              style={styles.starPill}
            >
              <GradientFill
                id="starPillGrad"
                colors={["#FFE985", "#FFC64B"]}
                radius={22}
              />
              <View style={styles.fgRow}>
                <Star
                  fill="#FFA800"
                  color="#D68700"
                  size={20}
                  strokeWidth={2.2}
                />
                <T bold size={19} color="#7A4C00">
                  {stars}
                </T>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t("Parents", "अभिभावक")}
              onPress={() => router.push("/parents")}
              style={({ pressed }) => [
                styles.lockBtn,
                pressed && styles.pressed,
              ]}
            >
              <GradientFill
                id="lockBtnGrad"
                colors={["#9768F4", "#6B3FC7"]}
                radius={16}
              />
              <View style={styles.fgCenter}>
                <Lock color="#FFFFFF" size={21} strokeWidth={2.4} />
              </View>
            </Pressable>
          </View>
        </View>

        {/* Glossy Hero Greeting Banner */}
        <RAnimated.View
          entering={FadeInDown.duration(380)}
          style={styles.heroCard}
        >
          <GradientFill
            id="heroCardGrad"
            colors={["#8F5FF2", "#6A3DC7"]}
            radius={28}
          />
          <View style={styles.heroGloss} pointerEvents="none" />
          <View style={styles.heroText}>
            <T bold color="#FFFFFF" size={28}>
              {t("Hello, little star!", "नमस्ते, नन्हे सितारे!")}
            </T>
            <T color="#F4EEFF" size={16}>
              {t("Let’s learn together.", "चलो साथ सीखें।")}
            </T>
          </View>
          <HeroRainbowBackdrop />
          <Animated.View
            style={[styles.heroRive, { transform: [{ translateY: mascotY }, { rotate: mascotTilt }] }]}
          >
            <Niko size={142} mood="wave" />
          </Animated.View>
        </RAnimated.View>

        {/* Continue / Start Pill Button */}
        <RAnimated.View entering={FadeInDown.delay(80).duration(380)}>
          <Animated.View style={{ transform: [{ scale: continueScale }] }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              (last ? t("Continue", "आगे सीखें") : t("Start", "शुरू करें")) +
              " " +
              next[lang]
            }
            onPress={() => router.push("/lesson?id=" + next.id)}
            style={({ pressed }) => [
              styles.continueBtn,
              pressed && styles.pressed,
            ]}
          >
            <GradientFill
              id="continueGrad"
              colors={["#9363F2", "#6C3EC7"]}
              radius={30}
            />
            <View style={styles.pillGloss} pointerEvents="none" />
            <View style={styles.fgRow}>
              <Animated.View style={{ transform: [{ translateY: ballBounce }] }}>
                <Picture art={next.art} size={26} />
              </Animated.View>
              <T bold size={19} color="#FFFFFF">
                {last ? t("Continue", "आगे सीखें") : t("Start", "शुरू करें")}
              </T>
              <Animated.View style={{ transform: [{ translateY: ballBounce }] }}>
                <Picture art={next.art} size={26} />
              </Animated.View>
              <T bold size={19} color="#FFFFFF">
                {next[lang]}
              </T>
            </View>
          </Pressable>
          </Animated.View>
        </RAnimated.View>

        {/* Pick a Topic Header */}
        <View style={styles.sectionHeader}>
          <T bold size={22} color="#3A2E52">
            {t("Pick a topic", "विषय चुनें")}
          </T>
          <Animated.View
            style={{
              transform: [{ scale: sparkleScale }, { rotate: sparkleRotate }],
            }}
          >
            <Svg width={20} height={20} viewBox="-12 -12 24 24">
              <Path d={SPARKLE} fill="#FFD14D" />
            </Svg>
          </Animated.View>
        </View>

        {/* 2x2 Glossy Pastel Topic Grid */}
        <View style={styles.grid}>
          {featured.map((topic, i) => {
            const theme = TOPIC_THEMES[i % TOPIC_THEMES.length];
            const art = ["🔤", "अ", "123"][i] ?? topic.items[0].art;
            const completed = topic.items.filter((a) => done.has(a.id)).length;
            const artY = cardFloats[i].interpolate({
              inputRange: [0, 1],
              outputRange: [2, -6],
            });
            const artScale = cardFloats[i].interpolate({
              inputRange: [0, 1],
              outputRange: [0.97, 1.08],
            });
            const artTilt = cardFloats[i].interpolate({
              inputRange: [0, 1],
              outputRange: [i % 2 === 0 ? "-4deg" : "4deg", i % 2 === 0 ? "4deg" : "-4deg"],
            });
            return (
              <RAnimated.View
                key={topic.id}
                entering={FadeInDown.delay(140 + i * 70).duration(380)}
                style={styles.topicCell}
              >
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={topic[lang]}
                  onPress={() => router.push("/topic?id=" + topic.id)}
                  style={({ pressed }) => [
                    styles.topicCard,
                    {
                      borderColor: theme.border,
                      borderBottomColor: theme.bottom,
                      shadowColor: theme.shadow,
                    },
                    pressed && styles.pressed,
                  ]}
                >
                  <GradientFill
                    id={`topicGrad${i}`}
                    colors={theme.bg}
                    radius={22}
                  />
                  <View style={styles.cardGloss} pointerEvents="none" />
                  <Animated.View
                    style={[
                      styles.topicArtWrap,
                      {
                        transform: [
                          { translateY: artY },
                          { scale: artScale },
                          { rotate: artTilt },
                        ],
                      },
                    ]}
                  >
                    <Picture art={art} size={62} />
                  </Animated.View>
                  <View style={styles.fgCenter}>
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

        {/* All 16 Topics Button */}
        <RAnimated.View entering={FadeInDown.delay(420).duration(380)}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("All 16 topics", "सभी 16 विषय")}
            onPress={() => router.navigate("/learn")}
            style={({ pressed }) => [
              styles.allTopicsBtn,
              pressed && styles.pressed,
            ]}
          >
            <GradientFill
              id="allTopicsGrad"
              colors={["#F6F2FF", "#E4DCFB"]}
              radius={28}
            />
            <View style={styles.fgCenter}>
              <T bold size={18} color="#5B468A">
                {t("All 16 topics  →", "सभी 16 विषय  →")}
              </T>
            </View>
          </Pressable>
        </RAnimated.View>

        {/* Daily Challenge Card */}
        <RAnimated.View
          entering={FadeInDown.delay(500).duration(380)}
          style={styles.dailyCard}
        >
          <GradientFill
            id="dailyCardGrad"
            colors={["#FFF7CF", "#FFEBA4"]}
            radius={24}
          />
          <View style={styles.cardGloss} pointerEvents="none" />
          <View style={styles.dailyLeft}>
            <View style={styles.medalCircle}>
              <Sunny size={42} clip="sunny" />
            </View>
            <T bold size={19} color="#4A3420">
              {t("Daily challenge", "आज की चुनौती")}
            </T>
          </View>
          <Animated.View style={{ transform: [{ scale: dailyScale }], zIndex: 2 }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t("Try 5 questions", "5 सवाल हल करें")}
              onPress={() => router.push("/quiz?id=daily")}
              style={({ pressed }) => [
                styles.dailyBtn,
                pressed && styles.pressed,
              ]}
            >
              <GradientFill
                id="dailyBtnGrad"
                colors={["#9363F2", "#6C3EC7"]}
                radius={24}
              />
              <View style={styles.fgCenter}>
                <T bold size={15.5} color="#FFFFFF">
                  {t("Try 5 questions", "5 सवाल हल करें")}
                </T>
              </View>
            </Pressable>
          </Animated.View>
        </RAnimated.View>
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
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  starPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: "#FFF4BE",
    borderBottomWidth: 3,
    borderBottomColor: "#E5AA2E",
    overflow: "hidden",
    shadowColor: "#E3A62A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  lockBtn: {
    width: 46,
    height: 44,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#B796F9",
    borderBottomWidth: 3,
    borderBottomColor: "#502B9E",
    overflow: "hidden",
    shadowColor: "#5C34B0",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  heroCard: {
    minHeight: 152,
    borderRadius: 28,
    paddingLeft: 20,
    paddingRight: 14,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#B794FA",
    borderBottomWidth: 4,
    borderBottomColor: "#522CA0",
    shadowColor: "#5D34B0",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 8,
  },
  heroGloss: {
    position: "absolute",
    top: 4,
    left: 16,
    right: 16,
    height: 22,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.16)",
  },
  heroText: {
    flex: 1,
    gap: 6,
    paddingRight: 112,
    zIndex: 2,
  },
  heroArt: {
    position: "absolute",
    right: -6,
    bottom: -2,
  },
  heroRive: {
    position: "absolute",
    right: 6,
    bottom: 6,
    zIndex: 2,
  },
  continueBtn: {
    minHeight: 56,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 20,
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
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
    paddingHorizontal: 2,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },
  topicCell: {
    width: "48%",
  },
  topicCard: {
    width: "100%",
    minHeight: 138,
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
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
  topicArtWrap: {
    marginBottom: 2,
    zIndex: 2,
  },
  allTopicsBtn: {
    minHeight: 50,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
    borderBottomWidth: 3.5,
    borderBottomColor: "#CBBCEB",
    overflow: "hidden",
    shadowColor: "#8E73C7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  dailyCard: {
    minHeight: 72,
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    borderWidth: 2,
    borderColor: "#FFFCE8",
    borderBottomWidth: 4,
    borderBottomColor: "#E8C868",
    overflow: "hidden",
    shadowColor: "#D9B040",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 4,
  },
  dailyLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  medalCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFF2B2",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
  },
  dailyBtn: {
    minHeight: 42,
    borderRadius: 24,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#B796F9",
    borderBottomWidth: 3,
    borderBottomColor: "#502B9E",
    overflow: "hidden",
    shadowColor: "#5C34B0",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.26,
    shadowRadius: 6,
    elevation: 4,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
  fgRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    zIndex: 2,
  },
  fgCenter: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
});
