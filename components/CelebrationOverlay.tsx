import { View } from "react-native";
import { RewardStar } from "./RewardStar";
import { Confetti } from "./Confetti";
import { T } from "./ui";
import { AnimatedMascot } from "./mascot/AnimatedMascot";
export function CelebrationOverlay({ message }: { message: string }) {
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{
        alignItems: "center",
        backgroundColor: "#FFF2BF",
        padding: 10,
        borderRadius: 24,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <AnimatedMascot size={108} expression="celebrating" />
        <RewardStar size={72} />
      </View>
      <T bold center size={21}>
        {message}
      </T>
      <Confetti />
    </View>
  );
}
