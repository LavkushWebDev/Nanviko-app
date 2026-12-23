import { Platform, StyleSheet, View, ViewStyle } from "react-native";
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from "react-native-svg";

const SPARKLE = "M0 -12 Q1.5 -1.5 12 0 Q1.5 1.5 0 12 Q-1.5 1.5 -12 0 Q-1.5 -1.5 0 -12 Z";

/**
 * Dreamy soft pastel sky/cream/lavender page backdrop with subtle sparkles & dots.
 */
export function HomeBackdrop() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {Platform.OS === "web" ? (
        <View
          style={[
            StyleSheet.absoluteFill,
            {
              // @ts-ignore web CSS gradient
              backgroundImage:
                "linear-gradient(180deg, #FFF6E8 0%, #FFF9F2 28%, #F4EEFF 65%, #E7F2FF 100%)",
            },
          ]}
        />
      ) : (
        <Svg
          style={StyleSheet.absoluteFill}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient id="homeBgGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#FFF6E8" />
              <Stop offset="28%" stopColor="#FFF9F2" />
              <Stop offset="65%" stopColor="#F4EEFF" />
              <Stop offset="100%" stopColor="#E7F2FF" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100" height="100" fill="url(#homeBgGrad)" />
        </Svg>
      )}
      <Svg
        style={StyleSheet.absoluteFill}
        viewBox="0 0 430 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <Path
          d={SPARKLE}
          fill="#9EDDC0"
          opacity={0.75}
          transform="translate(18, 290) scale(0.8)"
        />
        <Path
          d={SPARKLE}
          fill="#F9A8B8"
          opacity={0.75}
          transform="translate(394, 386) scale(0.75)"
        />
        <Path
          d={SPARKLE}
          fill="#F9A8B8"
          opacity={0.72}
          transform="translate(20, 725) scale(0.9)"
        />
        <Circle cx={14} cy={656} r={3.5} fill="#89C9F2" opacity={0.75} />
        <Circle cx={414} cy={740} r={3.5} fill="#89C9F2" opacity={0.75} />
        <Circle cx={392} cy={712} r={2.5} fill="#FFE07D" opacity={0.8} />
        <Circle cx={26} cy={432} r={2.6} fill="#FFE07D" opacity={0.78} />
      </Svg>
    </View>
  );
}

/**
 * Reusable glossy vertical gradient fill layer (safe on Web & Android).
 */
export function GradientFill({
  id,
  colors,
  radius = 24,
  style,
}: {
  id: string;
  colors: [string, string];
  radius?: number;
  style?: ViewStyle;
}) {
  if (Platform.OS === "web") {
    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: radius,
            // @ts-ignore web CSS gradient
            backgroundImage: `linear-gradient(180deg, ${colors[0]} 0%, ${colors[1]} 100%)`,
          },
          style,
        ]}
      />
    );
  }
  return (
    <View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        { borderRadius: radius, overflow: "hidden" },
        style,
      ]}
    >
      <Svg
        style={StyleSheet.absoluteFill}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={colors[0]} />
            <Stop offset="100%" stopColor={colors[1]} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
