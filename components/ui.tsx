import { Niko } from "@/components/Niko";
import { Picture } from "@/components/Picture";
import React, { ReactNode } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Star, Volume2 } from "lucide-react-native";
import { router } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";
import { c, pad, radius } from "@/constants/theme";
import { useColumns } from "@/hooks/useColumns";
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
      <ScrollView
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
  return <View style={[s.card, { backgroundColor: bg }]}>{children}</View>;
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
          backgroundColor: bg,
          opacity: disabled ? 0.4 : pressed ? 0.78 : 1,
          transform: [{ scale: pressed ? 0.96 : 1 }],
        },
      ]}
    >
      {children ?? (
        <T center bold size={19} color={bg === c.purple ? "white" : c.ink}>
          {label}
        </T>
      )}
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
          <ChevronLeft color={c.purple} />
        </AppButton>
      )}
      <View style={{ flex: 1 }}>
        <View accessible accessibilityRole="header">
          <T bold size={27}>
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
      style={[
        s.row,
        { backgroundColor: "#FFF2C8", borderRadius: 24, padding: 10 },
      ]}
    >
      <Star fill={c.sun} color="#EC9B00" size={20} />
      <T bold>{n}</T>
    </View>
  );
}
export function AudioButton({ label, onPress }: Action) {
  return (
    <AppButton {...{ label, onPress }} bg={c.lilac}>
      <View style={s.row}>
        <Volume2 color={c.purple} />
        <T bold>{label}</T>
      </View>
    </AppButton>
  );
}
export function ProgressBar({ value }: { value: number }) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Progress / प्रगति"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
      style={{ height: 10, borderRadius: 8, backgroundColor: "#DDD5F4" }}
    >
      <View
        style={{
          height: 10,
          borderRadius: 8,
          width: `${100 * value}%`,
          backgroundColor: c.mint,
        }}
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
    <Animated.View
      entering={FadeInDown.duration(400)}
      style={[s.row, s.card, { backgroundColor: c.purple }]}
    >
      <View style={{ flex: 1 }}>
        <T bold color="white" size={26}>
          {title}
        </T>
        <T color="white">{subtitle}</T>
      </View>
      <Niko size={148} />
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
      <Picture art={art} size={84} />
      <T center bold size={20}>
        {label}
      </T>
      {detail && (
        <T center size={14}>
          {detail}
        </T>
      )}
    </AppButton>
  );
}
export const LessonCard = CategoryCard;
export const QuizOption = AppButton;
export const s = StyleSheet.create({
  fill: { flex: 1, backgroundColor: c.paper },
  body: {
    width: "100%",
    maxWidth: 960,
    alignSelf: "center",
    padding: pad,
    gap: 16,
    paddingBottom: 32,
    flexGrow: 1,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  card: { padding: pad, borderRadius: radius, gap: 12 },
  btn: {
    borderRadius: radius,
    minWidth: 48,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    gap: 6,
  },
});
