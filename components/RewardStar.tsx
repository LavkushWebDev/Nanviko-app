import { memo } from "react";
import { useIsFocused } from "expo-router";
import { useReducedMotion } from "react-native-reanimated";
import { View } from "react-native";
import Sunny from "./Sunny";
import { Picture } from "./Picture";
export const RewardStar = memo(function RewardStar({
  size = 144,
}: {
  size?: number;
}) {
  const reduced = useReducedMotion(),
    focused = useIsFocused();
  return (
    <View
      pointerEvents="none"
      style={{
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: (size * 5) / 6,
        alignSelf: "center",
      }}
    >
      {!focused ? null : reduced ? (
        <Picture art="🌟" size={size * 0.76} />
      ) : (
        <Sunny size={size} />
      )}
    </View>
  );
});
