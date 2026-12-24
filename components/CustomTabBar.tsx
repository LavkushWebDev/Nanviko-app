import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import {
  House,
  BookOpen,
  Gamepad2,
  LibraryBig,
  Trophy,
} from "lucide-react-native";
import { useEffect, useRef } from "react";
import {
  Animated as NativeAnimated,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import Animated, { ZoomIn, useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { c } from "@/constants/theme";
import { T } from "./ui";
import { usePrefs } from "@/store/preferences";

const tabs = [
  [House, "Home", "होम", "#7955D9"],
  [BookOpen, "Learn", "सीखें", "#7C6CE0"],
  [Gamepad2, "Play", "खेलें", "#8E6FD8"],
  [LibraryBig, "Stories", "कहानी", "#8B6FC2"],
  [Trophy, "Rewards", "इनाम", "#E5A020"],
] as const;

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const reduced = useReducedMotion();
  const inset = useSafeAreaInsets(),
    lang = usePrefs((x) => x.lang);
  const iconMotion = useRef(
    tabs.map(() => new NativeAnimated.Value(1)),
  ).current;

  useEffect(() => {
    iconMotion.forEach((motion, index) => {
      if (reduced || index !== state.index) {
        motion.setValue(1);
        return;
      }
      motion.setValue(0.72);
      NativeAnimated.sequence([
        NativeAnimated.spring(motion, {
          toValue: 1.22,
          friction: 3,
          tension: 180,
          useNativeDriver: true,
        }),
        NativeAnimated.spring(motion, {
          toValue: 1,
          friction: 4,
          tension: 150,
          useNativeDriver: true,
        }),
      ]).start();
    });
    return () => iconMotion.forEach((v) => v.stopAnimation());
  }, [iconMotion, state.index, reduced]);

  return (
    <View style={styles.outer}>
      <View
        style={[
          styles.bar,
          {
            paddingBottom: Math.max(inset.bottom, 8),
            paddingHorizontal: Math.max(inset.left, inset.right, 10),
          },
        ]}
      >
        {state.routes.map((r, i) => {
          const [Icon, en, hi, accent] = tabs[i],
            active = i === state.index,
            color = active ? c.purple : "#7F7793";
          return (
            <Pressable
              accessibilityRole="tab"
              accessibilityLabel={lang === "en" ? en : hi}
              accessibilityState={{ selected: active }}
              key={r.key}
              onPress={() => navigation.navigate(r.name)}
              style={({ pressed }) => [
                styles.tab,
                active && styles.tabActive,
                { opacity: pressed ? 0.8 : 1 },
              ]}
            >
              <Animated.View
                key={String(active)}
                entering={active && !reduced ? ZoomIn.duration(200) : undefined}
                style={styles.iconWrap}
              >
                <NativeAnimated.View
                  style={{ transform: [{ scale: iconMotion[i] }] }}
                >
                  <Icon
                    size={24}
                    color={accent}
                    strokeWidth={active ? 2.4 : 2}
                  />
                </NativeAnimated.View>
              </Animated.View>
              <T bold center size={12.5} color={color}>
                {lang === "en" ? en : hi}
              </T>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "#E7F2FF",
  },
  bar: {
    width: "100%",
    maxWidth: 500,
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#EFE9FF",
    paddingTop: 8,
    shadowColor: "#6B4BB5",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 10,
  },
  tab: {
    flex: 1,
    minHeight: 58,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    gap: 2,
  },
  tabActive: {
    backgroundColor: "#ECE4FF",
  },
  iconWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
});
