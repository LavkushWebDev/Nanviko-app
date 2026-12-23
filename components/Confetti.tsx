import { useIsFocused } from "expo-router";
import { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  useReducedMotion,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import { Star } from "lucide-react-native";
const colors = [
  "#F64F8A",
  "#7D52EC",
  "#FFC118",
  "#00B79D",
  "#238FF6",
  "#FF8238",
];
// A single clock drives the whole burst. Each piece has a different arc and spin.
function Piece({
  i,
  w,
  h,
  clock,
}: {
  i: number;
  w: number;
  h: number;
  clock: SharedValue<number>;
}) {
  const side = i % 2 ? 1 : -1;
  const delay = (i % 7) * 0.034;
  const distance = 0.12 + ((i * 37) % 71) * 0.01;
  const peak = 0.29 + ((i * 13) % 34) / 100;
  const isStar = i % 5 === 0;
  const style = useAnimatedStyle(() => {
    const t = Math.max(0, Math.min(1, (clock.value - delay) / 0.77));
    const x =
      (side === 1 ? 0 : w - 20) +
      side * (w - 26) * distance * (1 - (1 - t) * (1 - t));
    const y = h * (0.62 - 4 * peak * t * (1 - t) + 0.49 * t * t);
    return {
      opacity: Math.min(1, t * 14, (1 - t) * 6),
      transform: [
        { translateX: x },
        { translateY: y },
        { rotate: side * (i * 29 + t * (isStar ? 260 : 790)) + "deg" },
        { scaleX: isStar ? 1 : 0.24 + 0.76 * Math.abs(Math.cos(t * 13 + i)) },
      ],
    };
  });
  return (
    <Animated.View style={[styles.piece, style]}>
      {isStar ? (
        <Star size={24} color="#F69800" fill="#FFDA29" strokeWidth={1.6} />
      ) : (
        <View
          style={{
            width: i % 3 ? 10 : 14,
            height: i % 3 ? 20 : 14,
            borderRadius: i % 3 ? 3 : 10,
            backgroundColor: colors[(i + Math.floor(i / 6)) % 6],
          }}
        />
      )}
    </Animated.View>
  );
}
export function Confetti() {
  const active = useIsFocused();
  const reduced = useReducedMotion(),
    clock = useSharedValue(0);
  const [box, measure] = useState({ width: 0, height: 0 });
  const [done, finish] = useState(false);
  useEffect(() => {
    if (!active || !box.width || reduced || done) return;
    clock.value = 0;
    clock.value = withTiming(1, { duration: 2800, easing: Easing.linear });
    const timer = setTimeout(() => finish(true), 2900);
    return () => {
      clearTimeout(timer);
      cancelAnimation(clock);
    };
  }, [box.width, clock, reduced, active, done]);
  if (!active || reduced || done) return null;
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.layer}
      onLayout={(e) => measure(e.nativeEvent.layout)}
    >
      {box.width > 0 &&
        Array.from({ length: 40 }, (_, i) => (
          <Piece key={i} i={i} w={box.width} h={box.height} clock={clock} />
        ))}
    </View>
  );
}
const styles = StyleSheet.create({
  layer: { ...StyleSheet.absoluteFillObject, zIndex: 30, overflow: "hidden" },
  piece: { position: "absolute", top: 0, left: 0 },
});
