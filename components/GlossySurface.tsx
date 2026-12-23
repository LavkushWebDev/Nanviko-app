import { Lock, Star } from "lucide-react-native";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";

export const SPARKLE_SHAPE =
  "M0 -12 Q1.5 -1.5 12 0 Q1.5 1.5 0 12 Q-1.5 1.5 -12 0 Q-1.5 -1.5 0 -12 Z";

export const TOPIC_THEMES: {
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
  {
    bg: ["#DCF0FF", "#BFE3FE"],
    border: "#F0F8FF",
    bottom: "#9AC7EA",
    shadow: "#7FB5E0",
  },
  {
    bg: ["#FFF6CB", "#FFEBA4"],
    border: "#FFFBE6",
    bottom: "#E8CE72",
    shadow: "#DFBC50",
  },
];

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
          d={SPARKLE_SHAPE}
          fill="#9EDDC0"
          opacity={0.75}
          transform="translate(18, 290) scale(0.8)"
        />
        <Path
          d={SPARKLE_SHAPE}
          fill="#F9A8B8"
          opacity={0.75}
          transform="translate(394, 386) scale(0.75)"
        />
        <Path
          d={SPARKLE_SHAPE}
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

export function MiniNikoAvatar({ idPrefix = "mini" }: { idPrefix?: string }) {
  return (
    <Svg width={40} height={42} viewBox="0 0 80 84">
      <Defs>
        <RadialGradient id={`${idPrefix}Head`} cx="50%" cy="40%" r="60%">
          <Stop offset="0%" stopColor="#FFFDF8" />
          <Stop offset="100%" stopColor="#F5E6D3" />
        </RadialGradient>
        <LinearGradient id={`${idPrefix}Ear`} x1="0" y1="0" x2="0" y2="1">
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
        fill={`url(#${idPrefix}Head)`}
        stroke="#DEC8AE"
        strokeWidth="1.5"
      />
      <Ellipse
        cx="25.5"
        cy="27"
        rx="6"
        ry="12"
        transform="rotate(-12, 25.5, 27)"
        fill={`url(#${idPrefix}Ear)`}
      />
      <Ellipse
        cx="55"
        cy="26"
        rx="11"
        ry="19"
        transform="rotate(12, 55, 26)"
        fill={`url(#${idPrefix}Head)`}
        stroke="#DEC8AE"
        strokeWidth="1.5"
      />
      <Ellipse
        cx="54.5"
        cy="27"
        rx="6"
        ry="12"
        transform="rotate(12, 54.5, 27)"
        fill={`url(#${idPrefix}Ear)`}
      />
      <Ellipse
        cx="40"
        cy="54"
        rx="28"
        ry="24"
        fill={`url(#${idPrefix}Head)`}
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

export function StarPill({ stars, id = "starPill" }: { stars: number; id?: string }) {
  return (
    <View
      accessible
      accessibilityLabel={stars + " stars / तारे"}
      style={gStyles.starPill}
    >
      <GradientFill id={id} colors={["#FFE985", "#FFC64B"]} radius={22} />
      <View style={gStyles.fgRow}>
        <Star fill="#FFA800" color="#D68700" size={20} strokeWidth={2.2} />
        <Text style={gStyles.starText}>{stars}</Text>
      </View>
    </View>
  );
}

export function LockButton({
  label,
  onPress,
  id = "lockBtn",
}: {
  label: string;
  onPress: () => void;
  id?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [gStyles.lockBtn, pressed && gStyles.pressed]}
    >
      <GradientFill id={id} colors={["#9768F4", "#6B3FC7"]} radius={16} />
      <View style={gStyles.fgCenter}>
        <Lock color="#FFFFFF" size={21} strokeWidth={2.4} />
      </View>
    </Pressable>
  );
}

const gStyles = StyleSheet.create({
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
  fgRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    zIndex: 2,
  },
  starText: {
    fontFamily: "Fredoka",
    fontSize: 19,
    color: "#7A4C00",
  },
  fgCenter: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
});
