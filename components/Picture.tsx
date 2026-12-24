import { memo, useEffect, type ReactNode } from "react";
import {
  Image,
  ImageStyle,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { pictures } from "@/data/pictures";
import { c } from "@/constants/theme";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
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
      withTiming(celebrate ? 1.16 : 1.06, { duration: 190 }),
      withTiming(1, { duration: 175 }),
    );
  }, [scale, celebrate, reduced]);
  return (
    <Animated.View style={[styles.center, style]}>{children}</Animated.View>
  );
}

// Deterministic small phase offset from art string so nearby icons animate out-of-sync
function phaseFor(art: string) {
  let sum = 0;
  for (let i = 0; i < art.length; i++) sum += art.charCodeAt(i);
  return (sum % 7) * 140;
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
  const reduced = useReducedMotion();
  const [symbol, ...rest] = art.split(" ");
  const source = pictures[symbol];
  const suffix = rest.join(" ");
  const side = suffix ? Math.round(size * 0.65) : size;
  const showPedestal = size >= 52;

  const progress = useSharedValue(0);
  const tilt = useSharedValue(0);

  useEffect(() => {
    if (!animate || reduced) {
      progress.value = 0;
      tilt.value = 0;
      return;
    }
    const delay = phaseFor(art);
    progress.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, {
            duration: 1350,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(0, {
            duration: 1350,
            easing: Easing.inOut(Easing.sin),
          }),
        ),
        2,
        false,
      ),
    );
    tilt.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, {
            duration: 1650,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(-1, {
            duration: 1650,
            easing: Easing.inOut(Easing.sin),
          }),
        ),
        2,
        true,
      ),
    );
    return () => {
      cancelAnimation(progress);
      cancelAnimation(tilt);
    };
  }, [animate, reduced, art, progress, tilt]);

  const floatStyle = useAnimatedStyle(() => {
    if (!animate || reduced) return {};
    return {
      transform: [
        { translateY: -progress.value * (size >= 60 ? 5.5 : 3) },
        { scale: 1 + progress.value * 0.05 },
        { rotate: `${tilt.value * 3.5}deg` },
      ],
    };
  });

  const shadowStyle = useAnimatedStyle(() => {
    if (!animate || reduced) return {};
    return {
      transform: [{ scaleX: 1 - progress.value * 0.16 }],
      opacity: 0.28 - progress.value * 0.08,
    };
  });

  const web3dShadow: ImageStyle | undefined =
    Platform.OS === "web" && size >= 32
      ? ({
          filter:
            size >= 64
              ? "drop-shadow(0px 7px 7px rgba(72, 48, 118, 0.24))"
              : "drop-shadow(0px 4px 4px rgba(72, 48, 118, 0.2))",
        } as unknown as ImageStyle)
      : undefined;

  const content = source ? (
    <View style={styles.center}>
      <Animated.View style={[styles.center, floatStyle]}>
        <Image
          accessible={false}
          resizeMethod="resize"
          fadeDuration={0}
          resizeMode="contain"
          source={source}
          style={[{ width: side, height: side }, web3dShadow]}
        />
        {!!suffix && (
          <Text
            style={[
              styles.text,
              styles.text3d,
              { fontSize: Math.max(20, size * 0.29) },
            ]}
          >
            {suffix}
          </Text>
        )}
      </Animated.View>
      {showPedestal && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.floorShadow,
            {
              width: side * 0.56,
              height: Math.max(6, Math.round(side * 0.1)),
              marginTop: 2,
            },
            shadowStyle,
          ]}
        />
      )}
    </View>
  ) : (
    <Animated.View style={[styles.center, floatStyle]}>
      <Text
        adjustsFontSizeToFit
        numberOfLines={1}
        style={[
          styles.text,
          styles.text3d,
          { fontSize: Math.min(size * (art.length > 2 ? 0.42 : 0.58), 68) },
        ]}
      >
        {art}
      </Text>
      {showPedestal && (
        <View
          pointerEvents="none"
          style={[
            styles.floorShadow,
            {
              width: size * 0.48,
              height: Math.max(5, Math.round(size * 0.08)),
              marginTop: 2,
              opacity: 0.18,
            },
          ]}
        />
      )}
    </Animated.View>
  );

  return animate ? <Pop key={art}>{content}</Pop> : content;
});

const styles = StyleSheet.create({
  center: { alignItems: "center", justifyContent: "center" },
  text: { textAlign: "center", color: c.ink, fontFamily: "Fredoka" },
  text3d: {
    textShadowColor: "rgba(92, 52, 176, 0.24)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 4,
  },
  floorShadow: {
    borderRadius: 99,
    backgroundColor: "#6B52A8",
    opacity: 0.22,
  },
});
