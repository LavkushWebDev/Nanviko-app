import { Pressable, View, useWindowDimensions } from "react-native";
import { router } from "expo-router";
import Animated, {
  FadeInDown,
  useReducedMotion,
} from "react-native-reanimated";
import { CategoryArt } from "./CategoryArt";
import { VoiceButton } from "./audio/VoiceButton";
import { T } from "./ui";
import { Topic } from "@/types";
import { useProgress } from "@/store/progress";
import { usePrefs } from "@/store/preferences";
import { topicMessage } from "@/constants/voiceMessages";
import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
import { pastel } from "@/constants/theme";

export function AnimatedCategoryCard({
  topic,
  index,
}: {
  topic: Topic;
  index: number;
}) {
  const lang = usePrefs((s) => s.lang),
    say = useVoiceGuidance(),
    reduce = useReducedMotion();
  const count = useProgress(
    (s) => topic.items.filter((item) => s.done.has(item.id)).length,
  );
  const { width } = useWindowDimensions();
  return (
    <Animated.View
      entering={
        reduce
          ? undefined
          : FadeInDown.delay(Math.min(index * 55, 260)).duration(300)
      }
      style={{
        width: width >= 720 ? "25%" : width >= 550 ? "33.333%" : "50%",
        padding: 6,
      }}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: pastel[index % 6],
          borderRadius: 24,
          borderBottomWidth: 4,
          borderColor: [
            "#F3BF83",
            "#A4DFD0",
            "#CAB5F6",
            "#F2B5CC",
            "#B7D8F7",
            "#EED592",
          ][index % 6],
          paddingBottom: 6,
        }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            topic[lang] + ", " + count + " / " + topic.items.length
          }
          onPress={() => router.push("/topic?id=" + topic.id)}
          style={({ pressed }) => ({
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            padding: 8,
            gap: 3,
            transform: [{ scale: pressed && !reduce ? 0.93 : 1 }],
          })}
        >
          <CategoryArt id={topic.id} />
          <T center bold size={19}>
            {topic[lang]}
          </T>
        </Pressable>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-evenly",
            flexWrap: "wrap",
          }}
        >
          <T bold size={15} color="#51416A">
            {count}/{topic.items.length}
          </T>
          <VoiceButton
            label={topic[lang]}
            onPress={() => say(topicMessage(topic)[lang])}
          />
        </View>
      </View>
    </Animated.View>
  );
}
