import { useEffect } from "react";
import { useIsFocused } from "expo-router";
import Animated, {
  useReducedMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  cancelAnimation,
} from "react-native-reanimated";
import { Navi, MascotExpression } from "@/assets/mascot/Navi";
import { useVoiceStore } from "@/store/voiceStore";
export type { MascotExpression } from "@/assets/mascot/Navi";

export function AnimatedMascot({
  size = 150,
  expression = "idle",
}: {
  size?: number;
  expression?: MascotExpression;
}) {
  const focused = useIsFocused(),
    reduced = useReducedMotion(),
    talking = useVoiceStore((s) => s.speaking) && focused;
  const speaking = talking || expression === "speaking";
  const breath = useSharedValue(0),
    blink = useSharedValue(1),
    wave = useSharedValue(0),
    tilt = useSharedValue(0),
    mouth = useSharedValue(1),
    jump = useSharedValue(0);
  useEffect(() => {
    if (!focused || reduced) return;
    tilt.value = withTiming(
      expression === "thinking"
        ? -10
        : expression === "listening"
          ? 10
          : expression === "encouraging"
            ? 6
            : 0,
      { duration: 260 },
    );
    if (expression !== "sleeping") {
      blink.value = withRepeat(
        withSequence(
          withDelay(3100, withTiming(0.09, { duration: 86 })),
          withTiming(1, { duration: 112 }),
        ),
        4,
      );
      if (expression === "waving" || expression === "celebrating")
        wave.value = withRepeat(
          withSequence(
            withTiming(-18, { duration: 200 }),
            withTiming(12, { duration: 200 }),
            withTiming(0, { duration: 130 }),
          ),
          3,
        );
      if (["jumping", "celebrating", "happy"].includes(expression))
        jump.value = withRepeat(
          withSequence(
            withTiming(1, { duration: 215 }),
            withTiming(0, { duration: 260 }),
          ),
          expression === "celebrating" ? 2 : 1,
        );
    }
    breath.value = withRepeat(withTiming(1, { duration: 1450 }), 8, true);
    return () => {
      [breath, blink, wave, tilt, jump].forEach((v) => cancelAnimation(v));
      blink.value = 1;
      wave.value = 0;
      jump.value = 0;
      breath.value = 0;
    };
  }, [focused, reduced, expression]);
  useEffect(() => {
    if (speaking && !reduced && focused)
      mouth.value = withRepeat(
        withSequence(
          withTiming(0.23, { duration: 100 }),
          withTiming(1.06, { duration: 138 }),
          withTiming(0.5, { duration: 83 }),
          withTiming(0.94, { duration: 110 }),
        ),
        -1,
      );
    else mouth.value = 1;
    return () => cancelAnimation(mouth);
  }, [speaking, reduced, focused]);
  const body = useAnimatedStyle(() => ({
    transform: [
      { translateY: -size * (0.015 * breath.value + 0.08 * jump.value) },
      { scaleY: 1 + 0.018 * breath.value },
    ],
  }));
  const head = useAnimatedStyle(() => ({
    transform: [{ rotate: tilt.value + 2 * breath.value + "deg" }],
  }));
  const arm = useAnimatedStyle(() => ({
    transform: [{ rotate: wave.value + "deg" }],
  }));
  const eyes = useAnimatedStyle(() => ({
    transform: [{ scaleY: blink.value }],
  }));
  const lips = useAnimatedStyle(() => ({
    transform: [{ scaleY: mouth.value }],
  }));
  return (
    <Animated.View style={body}>
      <Navi
        size={size}
        mood={
          speaking && ["sleeping", "thinking"].includes(expression)
            ? "speaking"
            : expression
        }
        rig={{ head, arm, eyes, mouth: lips }}
      />
    </Animated.View>
  );
}
