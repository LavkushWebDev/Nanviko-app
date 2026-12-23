import { memo } from "react";
import { useIsFocused } from "expo-router";
import { Image, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import Sunny from "./Sunny";
export type Mood = "wave" | "hint" | "cheer";
export const Niko = memo(function Niko({
  size = 140,
  mood = "wave",
}: {
  size?: number;
  mood?: Mood;
}) {
  const reduced = useReducedMotion(),
    focused = useIsFocused();
  return (
    <View
      pointerEvents="none"
      style={{
        width: size,
        height: (size * 5) / 6,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {!focused ? null : reduced ? (
        <Image
          resizeMethod="resize"
          source={require("../assets/icon.png")}
          style={{
            width: size * 0.8,
            height: size * 0.8,
            borderRadius: size * 0.25,
          }}
        />
      ) : (
        <Sunny key={mood} size={size} clip={mood} />
      )}
    </View>
  );
});
