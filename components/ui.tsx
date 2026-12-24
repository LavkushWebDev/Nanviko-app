import {AnimatedMascot} from "@/components/mascot/AnimatedMascot";
import { Picture } from "@/components/Picture";
import { GradientFill, HomeBackdrop } from "@/components/GlossySurface";
import React, { ReactNode } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Star, Volume2 } from "lucide-react-native";
import { router } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { c, pad } from "@/constants/theme";
import { useColumns } from "@/hooks/useColumns";

type Palette = {
  bg: [string, string];
  border: string;
  bottom: string;
  shadow: string;
  darkText: boolean;
};

const PALETTES: Record<string, Palette> = {
  [c.purple]: {
    bg: ["#9363F2", "#6C3EC7"],
    border: "#B796F9",
    bottom: "#502B9E",
    shadow: "#5C34B0",
    darkText: false,
  },
  [c.lilac]: {
    bg: ["#F6F2FF", "#E4DCFB"],
    border: "#FFFFFF",
    bottom: "#CBBCEB",
    shadow: "#8E73C7",
    darkText: true,
  },
  "#FFE7CB": {
    bg: ["#FFE7CC", "#FFD5B0"],
    border: "#FFF4E8",
    bottom: "#F1BC93",
    shadow: "#E8A878",
    darkText: true,
  },
  "#DBF5EF": {
    bg: ["#DCF8EE", "#BFEFE0"],
    border: "#F0FDF8",
    bottom: "#9DD9C6",
    shadow: "#7EC9B2",
    darkText: true,
  },
  "#D9F6ED": {
    bg: ["#DCF8EE", "#BFEFE0"],
    border: "#F0FDF8",
    bottom: "#9DD9C6",
    shadow: "#7EC9B2",
    darkText: true,
  },
  "#EAE4FF": {
    bg: ["#EDE4FF", "#D9CCFC"],
    border: "#F7F3FF",
    bottom: "#BDA9F0",
    shadow: "#A38CE2",
    darkText: true,
  },
  "#FFDFEB": {
    bg: ["#FFE2EC", "#FFCADB"],
    border: "#FFF2F6",
    bottom: "#EBA8BE",
    shadow: "#E28CA8",
    darkText: true,
  },
  "#FFE1E6": {
    bg: ["#FFE2EC", "#FFCADB"],
    border: "#FFF2F6",
    bottom: "#EBA8BE",
    shadow: "#E28CA8",
    darkText: true,
  },
  "#DBEFFF": {
    bg: ["#DCF0FF", "#BFE3FE"],
    border: "#F0F8FF",
    bottom: "#9AC7EA",
    shadow: "#7FB5E0",
    darkText: true,
  },
  "#FFF1BB": {
    bg: ["#FFF6CB", "#FFEBA4"],
    border: "#FFFBE6",
    bottom: "#E8CE72",
    shadow: "#DFBC50",
    darkText: true,
  },
  "#FFF0BF": {
    bg: ["#FFF6CB", "#FFEBA4"],
    border: "#FFFBE6",
    bottom: "#E8CE72",
    shadow: "#DFBC50",
    darkText: true,
  },
  white: {
    bg: ["#FFFFFF", "#F8F4FF"],
    border: "#FFFFFF",
    bottom: "#DED6F2",
    shadow: "#8E73C7",
    darkText: true,
  },
  [c.paper]: {
    bg: ["#FFFFFF", "#F7F2FF"],
    border: "#FFFFFF",
    bottom: "#DAD1F0",
    shadow: "#8E73C7",
    darkText: true,
  },
};

function paletteFor(bg: string): Palette {
  return (
    PALETTES[bg] ?? {
      bg: [bg, bg],
      border: "rgba(255,255,255,0.85)",
      bottom: "rgba(80,60,120,0.18)",
      shadow: "#8E73C7",
      darkText: bg !== c.purple,
    }
  );
}

let uidCounter = 0;
function gradId(prefix: string, bg: string) {
  return `${prefix}_${bg.replace("#", "")}_${(uidCounter++ % 9999)}`;
}

export function T({
  children,
  size = 17,
  color = c.ink,
  bold = false,
  center = false,
}: {
  children: ReactNode;
  size?: number;
  color?: string;
  bold?: boolean;
  center?: boolean;
}) {
  const hindi = /[\u0900-\u097F]/.test(
    React.Children.toArray(children).join(""),
  );
  return (
    <Text
      style={{
        fontFamily: hindi ? "Hindi" : bold ? "Fredoka" : "Nunito",
        fontSize: size,
        color,
        textAlign: center ? "center" : "left",
      }}
    >
      {children}
    </Text>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={s.fill} edges={["left", "right", "top", "bottom"]}>
      <HomeBackdrop />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={s.body}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Box({
  children,
  bg = "white",
}: {
  children: ReactNode;
  bg?: string;
}) {
  const p = paletteFor(bg);
  return (
    <View
      style={[
        s.card,
        {
          borderColor: p.border,
          borderBottomColor: p.bottom,
          shadowColor: p.shadow,
        },
      ]}
    >
      <GradientFill id={gradId("box", bg)} colors={p.bg} radius={24} />
      <View style={s.gloss} pointerEvents="none" />
      <View style={s.cardInner}>{children}</View>
    </View>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  const cols = useColumns();
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", margin: -6 }}>
      {React.Children.map(children, (x) => (
        <View style={{ width: `${100 / cols}%`, padding: 6 }}>{x}</View>
      ))}
    </View>
  );
}

type Action = {
  label: string;
  onPress: () => void;
  bg?: string;
  disabled?: boolean;
  children?: ReactNode;
};

export function AppButton({
  label,
  onPress,
  bg = c.purple,
  disabled,
  children,
}: Action) {
  const p = paletteFor(bg);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        {
          borderColor: p.border,
          borderBottomColor: p.bottom,
          shadowColor: p.shadow,
          opacity: disabled ? 0.45 : pressed ? 0.88 : 1,
          transform: [{ scale: pressed ? 0.96 : 1 }],
        },
      ]}
    >
      <GradientFill id={gradId("btn", bg)} colors={p.bg} radius={24} />
      <View
        style={[
          s.glossBtn,
          {
            backgroundColor: p.darkText
              ? "rgba(255,255,255,0.44)"
              : "rgba(255,255,255,0.18)",
          },
        ]}
        pointerEvents="none"
      />
      <View style={s.btnInner}>
        {children ?? (
          <T center bold size={18.5} color={p.darkText ? "#362A4C" : "white"}>
            {label}
          </T>
        )}
      </View>
    </Pressable>
  );
}

export function ScreenHeader({
  title,
  right,
  back = true,
}: {
  title: string;
  right?: ReactNode;
  back?: boolean;
}) {
  return (
    <View style={s.row}>
      {back && (
        <AppButton
          label="Back / वापस"
          bg={c.lilac}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/")
          }
        >
          <ChevronLeft color={c.purple} size={24} strokeWidth={2.6} />
        </AppButton>
      )}
      <View style={{ flex: 1 }}>
        <View accessible accessibilityRole="header">
          <T bold size={25} color="#4A2E87">
            {title}
          </T>
        </View>
      </View>
      {right}
    </View>
  );
}

export function StarBadge({ n }: { n: number }) {
  return (
    <View
      accessible
      accessibilityLabel={n + " stars / तारे"}
      style={s.starBadge}
    >
      <GradientFill
        id="uiStarBadgeGrad"
        colors={["#FFE985", "#FFC64B"]}
        radius={22}
      />
      <View style={s.starInner}>
        <Star fill="#FFA800" color="#D68700" size={20} strokeWidth={2.2} />
        <T bold size={18} color="#7A4C00">
          {n}
        </T>
      </View>
    </View>
  );
}

export function AudioButton({ label, onPress }: Action) {
  return (
    <AppButton {...{ label, onPress }} bg={c.lilac}>
      <View style={s.row}>
        <Volume2 color={c.purple} size={22} />
        <T bold color="#4A2E87">
          {label}
        </T>
      </View>
    </AppButton>
  );
}

export function ProgressBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(1, value));
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Progress / प्रगति"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct * 100) }}
      style={s.track}
    >
      <View
        style={[
          s.trackFill,
          { width: `${Math.max(pct * 100, pct > 0 ? 5 : 0)}%` },
        ]}
      />
    </View>
  );
}

export function MascotCard({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <Animated.View entering={FadeInDown.duration(380)} style={s.heroCard}>
      <GradientFill
        id="uiMascotHeroGrad"
        colors={["#8F5FF2", "#6A3DC7"]}
        radius={28}
      />
      <View style={s.heroGloss} pointerEvents="none" />
      <Svg
        pointerEvents="none"
        width={190}
        height={146}
        viewBox="0 0 190 146"
        style={s.heroBgArt}
      >
        <Path
          d="M 10 140 A 90 90 0 0 1 186 82"
          stroke="#F89EA0"
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
          opacity={0.72}
        />
        <Path
          d="M 22 142 A 78 78 0 0 1 186 94"
          stroke="#FAE38F"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
          opacity={0.72}
        />
        <Path
          d="M 34 144 A 66 66 0 0 1 186 106"
          stroke="#A5DFC0"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
          opacity={0.72}
        />
        <Path
          d="M-6 146 C-6 124 18 116 34 124 C42 108 66 110 72 128 C84 126 96 134 96 146 Z"
          fill="#E5DCF9"
          opacity={0.9}
        />
        <Path
          d="M126 146 C128 130 148 122 164 130 C172 118 188 118 194 146 Z"
          fill="#E5DCF9"
          opacity={0.88}
        />
      </Svg>
      <View style={s.heroText}>
        <T bold color="white" size={26}>
          {title}
        </T>
        <T color="#F4EEFF" size={16}>
          {subtitle}
        </T>
      </View>
      <View style={{ zIndex: 2 }}>
        <AnimatedMascot expression="waving" size={142} />
      </View>
    </Animated.View>
  );
}

export function CategoryCard({
  art,
  label,
  onPress,
  bg,
  detail,
}: { art: string; detail?: string } & Action) {
  return (
    <AppButton {...{ label, onPress, bg }}>
      <Picture art={art} size={74} />
      <T center bold size={19} color="#362A4C">
        {label}
      </T>
      {detail && (
        <T center size={13.5} color="#6E6482">
          {detail}
        </T>
      )}
    </AppButton>
  );
}

export const LessonCard = CategoryCard;
export const QuizOption = AppButton;

export const s = StyleSheet.create({
  fill: { flex: 1, backgroundColor: "#FFF6E8" },
  body: {
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
    padding: pad,
    gap: 14,
    paddingBottom: 32,
    flexGrow: 1,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  card: {
    padding: pad,
    borderRadius: 24,
    borderWidth: 2,
    borderBottomWidth: 4,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.24,
    shadowRadius: 10,
    elevation: 5,
  },
  cardInner: {
    gap: 12,
    zIndex: 2,
  },
  gloss: {
    position: "absolute",
    top: 3,
    left: 16,
    right: 16,
    height: 14,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  btn: {
    borderRadius: 24,
    minWidth: 50,
    minHeight: 54,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderBottomWidth: 4,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.24,
    shadowRadius: 10,
    elevation: 5,
  },
  btnInner: {
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    zIndex: 2,
    width: "100%",
  },
  glossBtn: {
    position: "absolute",
    top: 3,
    left: 16,
    right: 16,
    height: 13,
    borderRadius: 10,
  },
  starBadge: {
    borderRadius: 22,
    paddingHorizontal: 13,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#FFF4BE",
    borderBottomWidth: 3,
    borderBottomColor: "#E5AA2E",
    overflow: "hidden",
    shadowColor: "#E3A62A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.26,
    shadowRadius: 8,
    elevation: 4,
  },
  starInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    zIndex: 2,
  },
  track: {
    height: 12,
    borderRadius: 8,
    backgroundColor: "rgba(120, 108, 148, 0.16)",
    overflow: "hidden",
  },
  trackFill: {
    height: 12,
    borderRadius: 8,
    backgroundColor: "#28C4AD",
  },
  heroCard: {
    minHeight: 148,
    borderRadius: 28,
    paddingLeft: 18,
    paddingRight: 10,
    paddingVertical: 14,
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
    height: 20,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.16)",
  },
  heroBgArt: {
    position: "absolute",
    right: -4,
    bottom: -2,
  },
  heroText: {
    flex: 1,
    gap: 4,
    zIndex: 2,
  },
});
