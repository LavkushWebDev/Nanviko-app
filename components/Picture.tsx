import { memo } from "react";
import { Image, View, Text, StyleSheet } from "react-native";
import { pictures } from "@/data/pictures";
import { c } from "@/constants/theme";
import { useEffect, type ReactNode } from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
  useReducedMotion,
} from "react-native-reanimated";

export function Pop({
  children,
  celebrate = false,
}: {
  children: ReactNode;
  celebrate?: boolean;
}) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(reduced ? 1 : 0.78);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  useEffect(() => {
    if (reduced) {
      scale.value = 1;
      return;
    }
    scale.value = withSequence(
      withTiming(celebrate ? 1.14 : 1.04, { duration: 190 }),
      withTiming(1, { duration: 175 }),
    );
  }, [scale, celebrate, reduced]);
  return (
    <Animated.View style={[styles.center, style]}>{children}</Animated.View>
  );
}

export const Picture = memo(function Picture({
  art,
  size,
  animate = false,
}: {
  art: string;
  size: number;
  animate?: boolean;
}) {
  const [symbol, ...rest] = art.split(" ");
  const source = pictures[symbol];
  const suffix = rest.join(" ");
  const side = suffix ? Math.round(size * 0.65) : size;
  const content = source ? (
    <View style={styles.center}>
      <Image
        accessible={false}
        resizeMethod="resize"
        fadeDuration={0}
        resizeMode="contain"
        source={source}
        style={{ width: side, height: side }}
      />
      {!!suffix && (
        <Text style={[styles.text, { fontSize: Math.max(20, size * 0.29) }]}>
          {suffix}
        </Text>
      )}
    </View>
  ) : (
    <Text
      adjustsFontSizeToFit
      numberOfLines={1}
      style={[
        styles.text,
        { fontSize: Math.min(size * (art.length > 2 ? 0.42 : 0.58), 68) },
      ]}
    >
      {art}
    </Text>
  );
  return animate ? <Pop key={art}>{content}</Pop> : content;
});
const styles = StyleSheet.create({
  center: { alignItems: "center", justifyContent: "center" },
  text: { textAlign: "center", color: c.ink, fontFamily: "Fredoka" },
});
