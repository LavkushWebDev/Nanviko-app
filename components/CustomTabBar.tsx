import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import {
  House,
  BookOpen,
  Gamepad2,
  LibraryBig,
  Trophy,
} from "lucide-react-native";
import { Pressable, View } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { c } from "@/constants/theme";
import { T } from "./ui";
import { usePrefs } from "@/store/preferences";
const tabs = [
  [House, "Home", "होम"],
  [BookOpen, "Learn", "सीखें"],
  [Gamepad2, "Play", "खेलें"],
  [LibraryBig, "Stories", "कहानी"],
  [Trophy, "Rewards", "इनाम"],
] as const;
export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const inset = useSafeAreaInsets(),
    lang = usePrefs((x) => x.lang);
  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: "white",
        paddingBottom: inset.bottom + 5,
        paddingTop: 6,
        paddingHorizontal: Math.max(inset.left, inset.right, 4),
      }}
    >
      {state.routes.map((r, i) => {
        const [Icon, en, hi] = tabs[i],
          active = i === state.index,
          color = active ? c.purple : c.muted;
        return (
          <Pressable
            accessibilityRole="tab"
            accessibilityLabel={lang === "en" ? en : hi}
            accessibilityState={{ selected: active }}
            key={r.key}
            onPress={() => navigation.navigate(r.name)}
            style={{
              flex: 1,
              minHeight: 56,
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: active ? c.lilac : "white",
            }}
          >
            <Animated.View
              key={String(active)}
              entering={active ? ZoomIn.duration(200) : undefined}
            >
              <Icon size={23} color={color} />
            </Animated.View>
            <T bold center size={13} color={color}>
              {lang === "en" ? en : hi}
            </T>
          </Pressable>
        );
      })}
    </View>
  );
}
