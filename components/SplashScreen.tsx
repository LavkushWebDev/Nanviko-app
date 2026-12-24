import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { Volume2 } from "lucide-react-native";
import * as Speech from "expo-speech";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
  Text as SvgText,
} from "react-native-svg";
import { AppButton, T } from "@/components/ui";
import { Lang } from "@/types";

const RAINBOW_BANDS = [
  {
    d: "M 80 350 A 260 260 0 0 1 460 110",
    color: "#F79C9C",
    width: 17,
    length: 520,
  },
  {
    d: "M 96 354 A 244 244 0 0 1 460 126",
    color: "#FBC28E",
    width: 16,
    length: 490,
  },
  {
    d: "M 111 358 A 229 229 0 0 1 460 141",
    color: "#FAE38F",
    width: 15,
    length: 460,
  },
  {
    d: "M 125 362 A 215 215 0 0 1 460 155",
    color: "#A5DFC0",
    width: 15,
    length: 435,
  },
  {
    d: "M 139 366 A 201 201 0 0 1 460 169",
    color: "#94CEF2",
    width: 15,
    length: 410,
  },
  {
    d: "M 153 370 A 187 187 0 0 1 460 183",
    color: "#B9A3EE",
    width: 15,
    length: 385,
  },
];

// Exact points along quadratic bezier: M 28 20 Q 100 52 172 20
const RAINBOW_ORBS = [
  { color: "#F4857C", glow: "#F8ACA6", x: 34, y: 22.5 },
  { color: "#FBB469", glow: "#FCD09F", x: 60.5, y: 31 },
  { color: "#FBE16B", glow: "#FDEFA2", x: 87, y: 35.5 },
  { color: "#8ADCA2", glow: "#B8EBC7", x: 113, y: 35.5 },
  { color: "#76C8F0", glow: "#B2DDF6", x: 139.5, y: 31 },
  { color: "#9C77F2", glow: "#C4AFF7", x: 166, y: 22.5 },
];

const SPARKLE_PATH = "M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14 Z";
const STAR_PATH =
  "M0 -24 C3 -24 6 -13 8 -9 C12 -8 23 -8 24 -5 C25 -2 16 5 14 8 C15 12 18 22 15 24 C12 26 3 19 0 18 C-3 19 -12 26 -15 24 C-18 22 -15 12 -14 8 C-16 5 -25 -2 -24 -5 C-23 -8 -12 -8 -8 -9 C-6 -13 -3 -24 0 -24 Z";
const HEART_PATH =
  "M0 11 C-2 9 -14 1 -14 -7 C-14 -12 -10 -15 -6 -15 C-3 -15 -1 -13 0 -11 C1 -13 3 -15 6 -15 C10 -15 14 -12 14 -7 C14 1 2 9 0 11 Z";

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

// Puffy cloud with rounded bottom so no harsh horizontal line appears
function PuffyCloud({
  x,
  y,
  scale = 1,
  opacity = 0.96,
  fillId = "cloudGrad",
}: {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  fillId?: string;
}) {
  return (
    <G transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <Path
        d="M-90 30 C-102 12 -80 -8 -54 0 C-46 -26 -10 -34 10 -14 C28 -34 66 -26 72 0 C96 -2 112 16 100 32 C92 44 68 48 48 42 C32 52 2 52 -16 42 C-42 50 -78 46 -90 30 Z"
        fill={`url(#${fillId})`}
      />
    </G>
  );
}

// Bottom bank cloud extending smoothly downward to screen bottom
function BankCloud({
  x,
  y,
  scale = 1,
  opacity = 0.96,
  fillId = "cloudWarmGrad",
}: {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  fillId?: string;
}) {
  return (
    <G transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <Path
        d="M-95 60 C-102 18 -76 -6 -54 2 C-46 -24 -10 -32 10 -14 C26 -32 64 -26 72 0 C94 -2 112 18 102 60 Z"
        fill={`url(#${fillId})`}
      />
    </G>
  );
}

function SkyBackdrop({ id }: { id: string }) {
  if (Platform.OS === "web") {
    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            // @ts-ignore web CSS gradient for seamless rendering
            backgroundImage:
              "linear-gradient(180deg, #9EDAF9 0%, #CBEBFC 34%, #DFD3FA 56%, #EFE0F3 78%, #FFF0DD 100%)",
          },
        ]}
      />
    );
  }
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      pointerEvents="none"
    >
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#9EDAF9" />
          <Stop offset="34%" stopColor="#CBEBFC" />
          <Stop offset="56%" stopColor="#DFD3FA" />
          <Stop offset="78%" stopColor="#EFE0F3" />
          <Stop offset="100%" stopColor="#FFF0DD" />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
    </Svg>
  );
}

function AnimatedRainbow({
  width,
  height,
  onComplete,
}: {
  width: number;
  height: number;
  onComplete?: () => void;
}) {
  const [elapsed, setElapsed] = useState(0);
  const completedRef = useRef(false);

  const STAGGER = 140;
  const DRAW_MS = 1800;
  const HOLD_MS = 500;
  const TOTAL_DRAW_MS = DRAW_MS + (RAINBOW_BANDS.length - 1) * STAGGER;
  const COMPLETE_MS = TOTAL_DRAW_MS + HOLD_MS;

  useEffect(() => {
    let rafId = 0;
    const startTime = Date.now();

    const tick = () => {
      const next = Math.min(Date.now() - startTime, COMPLETE_MS);
      setElapsed(next);

      if (next >= COMPLETE_MS) {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete?.();
        }
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [COMPLETE_MS, onComplete]);

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 430 880"
      preserveAspectRatio="xMidYMid slice"
    >
      <G transform="translate(0, 6)">
        {RAINBOW_BANDS.map((band, i) => {
          const tBand = elapsed - i * STAGGER;
          let progress = 0;
          if (tBand <= 0) {
            progress = 0;
          } else if (tBand < DRAW_MS) {
            progress = easeOutCubic(tBand / DRAW_MS);
          } else {
            progress = 1;
          }

          const dashOffset = band.length * (1 - progress);
          return (
            <Path
              key={band.color}
              d={band.d}
              stroke={band.color}
              strokeWidth={band.width}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${band.length} ${band.length}`}
              strokeDashoffset={dashOffset}
              opacity={progress > 0.01 ? 1 : 0}
            />
          );
        })}
      </G>
    </Svg>
  );
}

export function SplashScreen({
  failed,
  onRetry,
  fontsLoaded,
  onAnimationComplete,
  showLanguagePicker,
  soundEnabled,
  onLanguageSelect,
}: {
  failed: boolean;
  onRetry: () => void;
  fontsLoaded: boolean;
  onAnimationComplete?: () => void;
  showLanguagePicker: boolean;
  soundEnabled: boolean;
  onLanguageSelect: (lang: Lang) => void;
}) {
  const { width, height } = useWindowDimensions();
  const isNative = Platform.OS !== "web";

  // Keep phone-app portrait proportions on desktop/wide screens
  const isWide = width > height * 0.62;
  const stageWidth = isWide ? Math.min(width, Math.round(height * 0.5)) : width;
  const stageHeight = height;

  const iconSize = Math.round(
    Math.min(stageWidth * 0.48, stageHeight * 0.25, 204),
  );
  const titleWidth = Math.round(Math.min(stageWidth * 0.82, 320));
  const titleHeight = Math.round(titleWidth * 0.26);

  // Animation values
  const floatAnim = useRef(new Animated.Value(0)).current;
  const rainbowAnim = useRef(new Animated.Value(0)).current;
  const upperCloudAnim = useRef(new Animated.Value(0)).current;
  const midCloudAnim = useRef(new Animated.Value(0)).current;
  const bottomCloudAnim = useRef(new Animated.Value(0)).current;
  const starLeftAnim = useRef(new Animated.Value(0)).current;
  const starRightAnim = useRef(new Animated.Value(0)).current;
  const heartPinkAnim = useRef(new Animated.Value(0)).current;
  const heartYellowAnim = useRef(new Animated.Value(0)).current;
  const twinkleA = useRef(new Animated.Value(0)).current;
  const twinkleB = useRef(new Animated.Value(0)).current;
  const orbAnims = useRef(
    RAINBOW_ORBS.map(() => new Animated.Value(0)),
  ).current;
  const [choosingLanguage, setChoosingLanguage] = useState<Lang | null>(null);
  const languageScales = useRef({
    en: new Animated.Value(1),
    hi: new Animated.Value(1),
  }).current;

  const chooseLanguage = (lang: Lang) => {
    if (choosingLanguage) return;
    setChoosingLanguage(lang);
    if (soundEnabled) {
      Speech.stop();
      Speech.speak(lang === "en" ? "English" : "हिन्दी", {
        language: lang === "en" ? "en-IN" : "hi-IN",
        rate: 0.88,
      });
    }
    Animated.sequence([
      Animated.spring(languageScales[lang], {
        toValue: 1.1,
        friction: 3,
        tension: 150,
        useNativeDriver: isNative,
      }),
      Animated.spring(languageScales[lang], {
        toValue: 1,
        friction: 4,
        tension: 140,
        useNativeDriver: isNative,
      }),
    ]).start(({ finished }) => {
      if (finished) onLanguageSelect(lang);
    });
  };

  useEffect(() => {
    const makeYoyo = (
      val: Animated.Value,
      duration: number,
      delay = 0,
      easing = Easing.inOut(Easing.sin),
    ) =>
      Animated.loop(
        Animated.sequence([
          ...(delay ? [Animated.delay(delay)] : []),
          Animated.timing(val, {
            toValue: 1,
            duration,
            easing,
            useNativeDriver: isNative,
          }),
          Animated.timing(val, {
            toValue: 0,
            duration,
            easing,
            useNativeDriver: isNative,
          }),
        ]),
      );

    const loops = [
      makeYoyo(floatAnim, 1900),
      makeYoyo(rainbowAnim, 2600),
      makeYoyo(upperCloudAnim, 4200),
      makeYoyo(midCloudAnim, 3800),
      makeYoyo(bottomCloudAnim, 4600),
      makeYoyo(starLeftAnim, 1600),
      makeYoyo(starRightAnim, 1900, 350),
      makeYoyo(heartPinkAnim, 1500, 150),
      makeYoyo(heartYellowAnim, 1750, 400),
      makeYoyo(twinkleA, 1150, 0, Easing.inOut(Easing.ease)),
      makeYoyo(twinkleB, 1400, 500, Easing.inOut(Easing.ease)),
      ...orbAnims.map((anim, i) =>
        Animated.loop(
          Animated.sequence([
            Animated.delay(i * 120),
            Animated.timing(anim, {
              toValue: 1,
              duration: 380,
              easing: Easing.out(Easing.ease),
              useNativeDriver: isNative,
            }),
            Animated.timing(anim, {
              toValue: 0,
              duration: 380,
              easing: Easing.in(Easing.ease),
              useNativeDriver: isNative,
            }),
            Animated.delay((RAINBOW_ORBS.length - 1 - i) * 120 + 180),
          ]),
        ),
      ),
    ];

    loops.forEach((loop) => loop.start());
    return () => {
      loops.forEach((loop) => loop.stop());
    };
  }, [
    floatAnim,
    rainbowAnim,
    upperCloudAnim,
    midCloudAnim,
    bottomCloudAnim,
    starLeftAnim,
    starRightAnim,
    heartPinkAnim,
    heartYellowAnim,
    twinkleA,
    twinkleB,
    orbAnims,
    isNative,
  ]);

  // Interpolations
  const iconTranslateY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -7],
  });

  const rainbowOpacity = rainbowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.58, 0.82],
  });
  const rainbowScale = rainbowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.99, 1.025],
  });
  const rainbowTranslateY = rainbowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [4, -4],
  });

  const upperCloudX = upperCloudAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-12, 12],
  });
  const midCloudX = midCloudAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [10, -10],
  });
  const midCloudY = midCloudAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -5],
  });
  const bottomCloudX = bottomCloudAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-7, 7],
  });
  const bottomCloudY = bottomCloudAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [4, -3],
  });

  const starLeftY = starLeftAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [4, -8],
  });
  const starLeftScale = starLeftAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.92, 1.14],
  });
  const starLeftRotate = starLeftAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["-10deg", "10deg"],
  });

  const starRightY = starRightAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-6, 6],
  });
  const starRightScale = starRightAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.9, 1.16],
  });
  const starRightRotate = starRightAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["10deg", "-10deg"],
  });

  const heartPinkY = heartPinkAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [5, -9],
  });
  const heartPinkScale = heartPinkAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.92, 1.18],
  });
  const heartPinkRotate = heartPinkAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["-6deg", "9deg"],
  });

  const heartYellowY = heartYellowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [6, -8],
  });
  const heartYellowScale = heartYellowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.92, 1.16],
  });
  const heartYellowRotate = heartYellowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["6deg", "-9deg"],
  });

  const twinkleAOpacity = twinkleA.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 1],
  });
  const twinkleAScale = twinkleA.interpolate({
    inputRange: [0, 1],
    outputRange: [0.9, 1.04],
  });

  const twinkleBOpacity = twinkleB.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.35],
  });
  const twinkleBScale = twinkleB.interpolate({
    inputRange: [0, 1],
    outputRange: [1.04, 0.9],
  });

  const fontFamily = fontsLoaded
    ? "Fredoka"
    : Platform.OS === "web"
      ? '"Fredoka", "Nunito", ui-rounded, "Arial Rounded MT Bold", sans-serif'
      : undefined;

  const layerSize = { width: stageWidth, height: stageHeight };

  return (
    <View style={styles.root}>
      {/* Full-viewport seamless pastel sky gradient */}
      <SkyBackdrop id="outerSkyGrad" />

      {/* Mobile app portrait stage (full screen on phones, centered on desktop) */}
      <View
        style={[
          styles.stage,
          layerSize,
          isWide && styles.stageFrame,
        ]}
      >
        {/* Seamless stage sky gradient */}
        <SkyBackdrop id="innerSkyGrad" />

        {/* Animated Rainbow Draw-In Layer */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.layer,
            layerSize,
            {
              opacity: rainbowOpacity,
              transform: [
                { translateY: rainbowTranslateY },
                { scale: rainbowScale },
              ],
            },
          ]}
        >
          <AnimatedRainbow
            width={stageWidth}
            height={stageHeight}
            onComplete={onAnimationComplete}
          />
        </Animated.View>

        {/* Animated Upper Clouds Layer */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.layer,
            layerSize,
            { transform: [{ translateX: upperCloudX }] },
          ]}
        >
          <Svg
            width={stageWidth}
            height={stageHeight}
            viewBox="0 0 430 880"
            preserveAspectRatio="xMidYMid slice"
          >
            <Defs>
              <LinearGradient id="upperCloudGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                <Stop offset="100%" stopColor="#E6F3FD" stopOpacity="0.9" />
              </LinearGradient>
            </Defs>
            <PuffyCloud
              x={18}
              y={96}
              scale={1.15}
              opacity={0.94}
              fillId="upperCloudGrad"
            />
            <PuffyCloud
              x={402}
              y={172}
              scale={1.18}
              opacity={0.96}
              fillId="upperCloudGrad"
            />
          </Svg>
        </Animated.View>

        {/* Animated Mid Clouds Layer */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.layer,
            layerSize,
            {
              transform: [
                { translateX: midCloudX },
                { translateY: midCloudY },
              ],
            },
          ]}
        >
          <Svg
            width={stageWidth}
            height={stageHeight}
            viewBox="0 0 430 880"
            preserveAspectRatio="xMidYMid slice"
          >
            <Defs>
              <LinearGradient id="midCloudGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </LinearGradient>
            </Defs>
            <PuffyCloud
              x={6}
              y={392}
              scale={1.25}
              opacity={0.9}
              fillId="midCloudGrad"
            />
            <PuffyCloud
              x={428}
              y={406}
              scale={1.22}
              opacity={0.92}
              fillId="midCloudGrad"
            />
          </Svg>
        </Animated.View>

        {/* Animated Bottom Cloud Bank */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.layer,
            layerSize,
            {
              transform: [
                { translateX: bottomCloudX },
                { translateY: bottomCloudY },
              ],
            },
          ]}
        >
          <Svg
            width={stageWidth}
            height={stageHeight}
            viewBox="0 0 430 880"
            preserveAspectRatio="xMidYMid slice"
          >
            <Defs>
              <LinearGradient id="cloudWarmGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.97" />
                <Stop offset="100%" stopColor="#FFF1E2" stopOpacity="0.96" />
              </LinearGradient>
            </Defs>
            <BankCloud x={28} y={802} scale={1.9} opacity={0.95} />
            <BankCloud x={210} y={850} scale={1.95} opacity={0.94} />
            <BankCloud x={404} y={806} scale={1.9} opacity={0.96} />
          </Svg>
        </Animated.View>

        {/* Static Confetti Dots & Ribbons */}
        <Svg
          style={styles.layer}
          width={stageWidth}
          height={stageHeight}
          viewBox="0 0 430 880"
          preserveAspectRatio="xMidYMid slice"
          pointerEvents="none"
        >
          <Circle cx={182} cy={72} r={3.5} fill="#F5A19A" opacity={0.85} />
          <Circle cx={272} cy={56} r={3.5} fill="#FFF8D2" opacity={0.95} />
          <Circle cx={372} cy={52} r={4.5} fill="#FFE077" opacity={0.9} />
          <Circle cx={92} cy={184} r={3.2} fill="#FFE38A" opacity={0.9} />
          <Circle cx={34} cy={312} r={4.2} fill="#FFE17D" opacity={0.9} />
          <Circle cx={292} cy={232} r={3.2} fill="#FFE17D" opacity={0.85} />
          <Circle cx={398} cy={262} r={3.2} fill="#F79E97" opacity={0.85} />
          <Circle cx={332} cy={342} r={3.2} fill="#8AD2B6" opacity={0.85} />
          <Circle cx={32} cy={486} r={4} fill="#FFE17D" opacity={0.9} />
          <Circle cx={402} cy={494} r={4} fill="#F7A098" opacity={0.85} />
          <Circle cx={184} cy={492} r={4.2} fill="#F4A09B" opacity={0.85} />
          <Circle cx={366} cy={524} r={4.5} fill="#F79E97" opacity={0.8} />
          <Circle cx={36} cy={596} r={4.2} fill="#F6A29B" opacity={0.85} />
          <Circle cx={102} cy={740} r={5} fill="#8AD0F0" opacity={0.85} />
          <Circle cx={166} cy={788} r={4.2} fill="#FFE083" opacity={0.85} />
          <Circle cx={292} cy={762} r={4.2} fill="#F5A19A" opacity={0.85} />
          <Circle cx={394} cy={684} r={4.2} fill="#89CDF2" opacity={0.85} />
          <Circle cx={312} cy={676} r={3.2} fill="#8EDCB0" opacity={0.85} />

          <Path
            d="M150 96 q6 -4 11 2"
            stroke="#92D6B6"
            strokeWidth={5}
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          />
          <Path
            d="M44 522 q6 3 9 9"
            stroke="#91D5B8"
            strokeWidth={5}
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          />
          <Path
            d="M392 522 q6 -4 11 2"
            stroke="#91D5B8"
            strokeWidth={5}
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          />
          <Path
            d="M256 822 q6 -4 11 2"
            stroke="#FBE07D"
            strokeWidth={5}
            strokeLinecap="round"
            fill="none"
            opacity={0.9}
          />
        </Svg>

        {/* Animated Twinkling Sparkles Group A */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.layer,
            layerSize,
            {
              opacity: twinkleAOpacity,
              transform: [{ scale: twinkleAScale }],
            },
          ]}
        >
          <Svg
            width={stageWidth}
            height={stageHeight}
            viewBox="0 0 430 880"
            preserveAspectRatio="xMidYMid slice"
          >
            <G transform="translate(122, 62) scale(1.0)">
              <Path d={SPARKLE_PATH} fill="#FFFBE0" />
            </G>
            <G transform="translate(82, 488) scale(1.08)">
              <Path d={SPARKLE_PATH} fill="#FFF9D6" />
            </G>
            <G transform="translate(390, 582) scale(0.76)">
              <Path d={SPARKLE_PATH} fill="#FFEFA8" />
            </G>
          </Svg>
        </Animated.View>

        {/* Animated Twinkling Sparkles Group B */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.layer,
            layerSize,
            {
              opacity: twinkleBOpacity,
              transform: [{ scale: twinkleBScale }],
            },
          ]}
        >
          <Svg
            width={stageWidth}
            height={stageHeight}
            viewBox="0 0 430 880"
            preserveAspectRatio="xMidYMid slice"
          >
            <G transform="translate(332, 266) scale(1.18)">
              <Path d={SPARKLE_PATH} fill="#FFFBE0" />
            </G>
            <G transform="translate(338, 622) scale(1.04)">
              <Path d={SPARKLE_PATH} fill="#FFF9D6" />
            </G>
          </Svg>
        </Animated.View>

        {/* Animated Upper-Left Golden Star */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.floatingItem,
            {
              left: stageWidth * 0.13 - 28,
              top: stageHeight * 0.255 - 28,
              transform: [
                { translateY: starLeftY },
                { scale: starLeftScale },
                { rotate: starLeftRotate },
              ],
            },
          ]}
        >
          <Svg width={56} height={56} viewBox="-28 -28 56 56">
            <Defs>
              <LinearGradient id="goldStarLeft" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#FFE983" />
                <Stop offset="100%" stopColor="#FFC145" />
              </LinearGradient>
            </Defs>
            <Path
              d={STAR_PATH}
              fill="url(#goldStarLeft)"
              stroke="#E9A33A"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
            <Ellipse
              cx="-6"
              cy="-7"
              rx="5"
              ry="2.5"
              fill="#FFF9CF"
              opacity={0.85}
            />
          </Svg>
        </Animated.View>

        {/* Animated Bottom-Right Golden Star */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.floatingItem,
            {
              left: stageWidth * 0.83 - 26,
              top: stageHeight * 0.84 - 26,
              transform: [
                { translateY: starRightY },
                { scale: starRightScale },
                { rotate: starRightRotate },
              ],
            },
          ]}
        >
          <Svg width={52} height={52} viewBox="-28 -28 56 56">
            <Defs>
              <LinearGradient id="goldStarRight" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#FFE983" />
                <Stop offset="100%" stopColor="#FFC145" />
              </LinearGradient>
            </Defs>
            <Path
              d={STAR_PATH}
              fill="url(#goldStarRight)"
              stroke="#E9A33A"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
            <Ellipse
              cx="-6"
              cy="-7"
              rx="5"
              ry="2.5"
              fill="#FFF9CF"
              opacity={0.85}
            />
          </Svg>
        </Animated.View>

        {/* Animated Pink Heart (right) */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.floatingItem,
            {
              left: stageWidth * 0.85 - 20,
              top: stageHeight * 0.35 - 20,
              transform: [
                { translateY: heartPinkY },
                { scale: heartPinkScale },
                { rotate: heartPinkRotate },
              ],
            },
          ]}
        >
          <Svg width={40} height={40} viewBox="-20 -20 40 40">
            <Defs>
              <LinearGradient id="pinkHeartGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#FFBCB8" />
                <Stop offset="100%" stopColor="#F59192" />
              </LinearGradient>
            </Defs>
            <Path d={HEART_PATH} fill="url(#pinkHeartGrad)" />
            <Ellipse
              cx="-5"
              cy="-7"
              rx="3"
              ry="1.8"
              fill="#FFE6E4"
              opacity={0.8}
            />
          </Svg>
        </Animated.View>

        {/* Animated Yellow Heart (bottom-left) */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.floatingItem,
            {
              left: stageWidth * 0.15 - 20,
              top: stageHeight * 0.745 - 20,
              transform: [
                { translateY: heartYellowY },
                { scale: heartYellowScale },
                { rotate: heartYellowRotate },
              ],
            },
          ]}
        >
          <Svg width={40} height={40} viewBox="-20 -20 40 40">
            <Defs>
              <LinearGradient id="yellowHeartGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#FFF09C" />
                <Stop offset="100%" stopColor="#FFD166" />
              </LinearGradient>
            </Defs>
            <Path d={HEART_PATH} fill="url(#yellowHeartGrad)" />
            <Ellipse
              cx="-5"
              cy="-7"
              rx="3"
              ry="1.8"
              fill="#FFFCE2"
              opacity={0.85}
            />
          </Svg>
        </Animated.View>

        {/* Center Content */}
        <View style={styles.center}>
          {/* Floating Glossy Purple Mascot Icon */}
          <Animated.View
            style={[
              styles.iconShadow,
              {
                width: iconSize,
                height: iconSize,
                borderRadius: Math.round(iconSize * 0.26),
                transform: [{ translateY: iconTranslateY }],
              },
            ]}
          >
            <Svg width={iconSize} height={iconSize} viewBox="0 0 240 240">
              <Defs>
                <LinearGradient id="iconBg" x1="0" y1="0" x2="0.15" y2="1">
                  <Stop offset="0%" stopColor="#925FF0" />
                  <Stop offset="55%" stopColor="#7243CD" />
                  <Stop offset="100%" stopColor="#5D33B4" />
                </LinearGradient>
                <LinearGradient id="iconGloss" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
                  <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </LinearGradient>
                <RadialGradient id="headShade" cx="48%" cy="38%" r="65%">
                  <Stop offset="0%" stopColor="#FFFDF7" />
                  <Stop offset="78%" stopColor="#FCF4E6" />
                  <Stop offset="100%" stopColor="#F0E1CC" />
                </RadialGradient>
                <LinearGradient id="earPink" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor="#FFD2D2" />
                  <Stop offset="100%" stopColor="#F9A8AE" />
                </LinearGradient>
                <LinearGradient id="foreheadStar" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor="#FFEA82" />
                  <Stop offset="100%" stopColor="#FDBB3B" />
                </LinearGradient>
              </Defs>

              {/* Outer glossy rounded square */}
              <Rect
                x="4"
                y="4"
                width="232"
                height="232"
                rx="62"
                fill="url(#iconBg)"
                stroke="#552CA8"
                strokeWidth="3"
              />
              {/* Top inner specular rim */}
              <Rect
                x="9"
                y="9"
                width="222"
                height="222"
                rx="57"
                fill="none"
                stroke="#C8B0FA"
                strokeWidth="2.5"
                opacity="0.55"
              />
              {/* Glossy arc sheen at top */}
              <Path
                d="M 32 58 Q 120 12 208 58 L 208 38 Q 208 16 184 16 L 56 16 Q 32 16 32 38 Z"
                fill="url(#iconGloss)"
              />

              {/* 4 small sparkles inside icon */}
              <G transform="translate(36, 86) scale(0.92)">
                <Path
                  d={SPARKLE_PATH}
                  fill="#FFE16A"
                  stroke="#E5A232"
                  strokeWidth="1.2"
                />
              </G>
              <G transform="translate(204, 62) scale(0.95)">
                <Path
                  d={SPARKLE_PATH}
                  fill="#FFE16A"
                  stroke="#E5A232"
                  strokeWidth="1.2"
                />
              </G>
              <G transform="translate(66, 186) scale(0.88)">
                <Path
                  d={SPARKLE_PATH}
                  fill="#FFE16A"
                  stroke="#E5A232"
                  strokeWidth="1.2"
                />
              </G>
              <G transform="translate(190, 198) scale(0.86)">
                <Path
                  d={SPARKLE_PATH}
                  fill="#FFE16A"
                  stroke="#E5A232"
                  strokeWidth="1.2"
                />
              </G>

              {/* Niko subtle head shadow */}
              <Ellipse
                cx="120"
                cy="148"
                rx="69"
                ry="58"
                fill="#462291"
                opacity="0.28"
              />

              {/* Left Ear */}
              <Ellipse
                cx="88"
                cy="76"
                rx="26"
                ry="42"
                transform="rotate(-8, 88, 76)"
                fill="url(#headShade)"
              />
              <Ellipse
                cx="89"
                cy="78"
                rx="15"
                ry="28"
                transform="rotate(-8, 89, 78)"
                fill="url(#earPink)"
              />

              {/* Right Ear */}
              <Ellipse
                cx="152"
                cy="76"
                rx="26"
                ry="42"
                transform="rotate(8, 152, 76)"
                fill="url(#headShade)"
              />
              <Ellipse
                cx="151"
                cy="78"
                rx="15"
                ry="28"
                transform="rotate(8, 151, 78)"
                fill="url(#earPink)"
              />

              {/* Niko Head */}
              <Ellipse cx="120" cy="142" rx="68" ry="56" fill="url(#headShade)" />

              {/* Forehead Star */}
              <G transform="translate(120, 88) scale(1.18)">
                <Path
                  d={STAR_PATH}
                  fill="#4C2699"
                  opacity="0.16"
                  transform="translate(0, 3)"
                />
                <Path
                  d={STAR_PATH}
                  fill="url(#foreheadStar)"
                  stroke="#EA9F30"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <Ellipse
                  cx="-6"
                  cy="-8"
                  rx="5"
                  ry="2.6"
                  fill="#FFF8CD"
                  opacity="0.85"
                />
              </G>

              {/* Rosy Cheeks */}
              <Ellipse
                cx="78"
                cy="154"
                rx="13"
                ry="7.5"
                fill="#FF9FA8"
                opacity="0.82"
              />
              <Ellipse
                cx="162"
                cy="154"
                rx="13"
                ry="7.5"
                fill="#FF9FA8"
                opacity="0.82"
              />

              {/* Left Eye */}
              <Ellipse cx="96" cy="138" rx="8.5" ry="11.5" fill="#332844" />
              <Circle cx="98.8" cy="133.5" r="3.4" fill="#FFFFFF" />

              {/* Right Eye */}
              <Ellipse cx="144" cy="138" rx="8.5" ry="11.5" fill="#332844" />
              <Circle cx="146.8" cy="133.5" r="3.4" fill="#FFFFFF" />

              {/* Nose */}
              <Ellipse cx="120" cy="149" rx="5.5" ry="3.8" fill="#B64B6C" />

              {/* Smile */}
              <Path
                d="M 106 156 Q 113 165 120 156 Q 127 165 134 156"
                stroke="#332844"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </Svg>
          </Animated.View>

          {/* Outlined "Nanviko" Wordmark */}
          <View style={styles.titleWrap}>
            <Svg
              width={titleWidth}
              height={titleHeight}
              viewBox="0 0 360 92"
              accessibilityLabel="Nanviko"
            >
              {/* Soft drop shadow */}
              <SvgText
                x="180"
                y="72"
                textAnchor="middle"
                fontFamily={fontFamily}
                fontSize="68"
                fontWeight="700"
                letterSpacing="1"
                fill="#5C32AC"
                stroke="#5C32AC"
                strokeWidth="15"
                strokeLinejoin="round"
                strokeLinecap="round"
                opacity={0.28}
              >
                Nanviko
              </SvgText>
              {/* Thick purple sticker outline */}
              <SvgText
                x="180"
                y="66"
                textAnchor="middle"
                fontFamily={fontFamily}
                fontSize="68"
                fontWeight="700"
                letterSpacing="1"
                fill="#6C3EC7"
                stroke="#6C3EC7"
                strokeWidth="15"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                Nanviko
              </SvgText>
              {/* Crisp white inner text */}
              <SvgText
                x="180"
                y="66"
                textAnchor="middle"
                fontFamily={fontFamily}
                fontSize="68"
                fontWeight="700"
                letterSpacing="1"
                fill="#FFFFFF"
              >
                Nanviko
              </SvgText>
            </Svg>
          </View>

          {/* Curved Rainbow Dots Loader or Retry Button */}
          {failed ? (
            <View style={styles.retryWrap}>
              <AppButton label="Retry / फिर कोशिश करें" onPress={onRetry} />
            </View>
          ) : (
            <View style={styles.loaderWrap}>
              <Svg width={200} height={54} viewBox="0 0 200 54">
                {/* Soft glow under track */}
                <Path
                  d="M 28 20 Q 100 52 172 20"
                  stroke="#BFA8F5"
                  strokeWidth="29"
                  strokeLinecap="round"
                  fill="none"
                  opacity={0.28}
                />
                {/* Translucent white capsule track */}
                <Path
                  d="M 28 20 Q 100 52 172 20"
                  stroke="#FFFFFF"
                  strokeWidth="24"
                  strokeLinecap="round"
                  fill="none"
                  opacity={0.86}
                />
                {/* Soft inner sheen */}
                <Path
                  d="M 28 19 Q 100 50 172 19"
                  stroke="#FFFFFF"
                  strokeWidth="15"
                  strokeLinecap="round"
                  fill="none"
                  opacity={0.48}
                />
              </Svg>

              {/* 6 Animated Glowing Rainbow Orbs */}
              {RAINBOW_ORBS.map((orb, idx) => {
                const scale = orbAnims[idx].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.92, 1.24],
                });
                const opacity = orbAnims[idx].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1],
                });
                return (
                  <Animated.View
                    key={orb.color}
                    style={[
                      styles.orb,
                      {
                        left: orb.x - 9,
                        top: orb.y - 9,
                        backgroundColor: orb.color,
                        borderColor: orb.glow,
                        opacity,
                        transform: [{ scale }],
                        shadowColor: orb.color,
                      },
                    ]}
                  >
                    <View style={styles.orbShine} />
                  </Animated.View>
                );
              })}
            </View>
          )}
          {showLanguagePicker && !failed && (
            <View style={styles.languagePicker}>
              <T center bold size={19} color="#5738A3">
                Choose a language / भाषा चुनें
              </T>
              <View style={styles.languageRow}>
                {([
                  ["en", "English"],
                  ["hi", "हिन्दी"],
                ] as const).map(([lang, label]) => (
                  <Animated.View
                    key={lang}
                    style={{ flex: 1, transform: [{ scale: languageScales[lang] }] }}
                  >
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${label}. ${soundEnabled ? "Tap to hear" : ""}`}
                      accessibilityState={{ disabled: Boolean(choosingLanguage) }}
                      disabled={Boolean(choosingLanguage)}
                      onPress={() => chooseLanguage(lang)}
                      style={({ pressed }) => [
                        styles.languageButton,
                        choosingLanguage === lang && styles.languageButtonSelected,
                        pressed && styles.languageButtonPressed,
                      ]}
                    >
                      <T center bold size={18} color="#4E3C86">{label}</T>
                      <View style={styles.languageHint}>
                        <Volume2 size={14} color="#7759BD" />
                        <T center size={11} color="#7759BD">Tap to hear</T>
                      </View>
                    </Pressable>
                  </Animated.View>
                ))}
              </View>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#CBEBFC",
    overflow: "hidden",
  },
  stage: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  layer: {
    position: "absolute",
    left: 0,
    top: 0,
  },
  stageFrame: {
    shadowColor: "#6B4BB5",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 32,
    elevation: 10,
  },
  floatingItem: {
    position: "absolute",
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  iconShadow: {
    shadowColor: "#5B34B0",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.34,
    shadowRadius: 24,
    elevation: 14,
  },
  titleWrap: {
    marginTop: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  loaderWrap: {
    marginTop: 28,
    width: 200,
    height: 54,
    position: "relative",
  },
  orb: {
    position: "absolute",
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.55,
    shadowRadius: 6,
    elevation: 4,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  orbShine: {
    width: 5,
    height: 4,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.78)",
    marginTop: 2,
    marginLeft: 3,
  },
  retryWrap: {
    marginTop: 26,
  },
  languagePicker: {
    width: "100%",
    maxWidth: 330,
    marginTop: 3,
    paddingHorizontal: 8,
    gap: 8,
  },
  languageRow: {
    flexDirection: "row",
    gap: 12,
  },
  languageButton: {
    minHeight: 62,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    borderBottomWidth: 5,
    borderBottomColor: "#B9A8E9",
    backgroundColor: "rgba(255,255,255,0.94)",
  },
  languageButtonSelected: {
    backgroundColor: "#F1EAFD",
    borderColor: "#C7B5F3",
  },
  languageButtonPressed: {
    opacity: 0.88,
  },
  languageHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});
