import { View, Pressable } from "react-native";
import { T } from "@/components/ui";
import { VoiceButton } from "@/components/audio/VoiceButton";
import { usePrefs } from "@/store/preferences";
export function MascotSpeechBubble({
  text,
  replay,
}: {
  text: string;
  replay: () => void;
}) {
  const enabled = usePrefs((s) => s.sound);
  return (
    <View
      style={{
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: "auto",
        padding: 12,
        borderRadius: 23,
        borderBottomLeftRadius: 6,
        backgroundColor: "white",
        borderBottomWidth: 3,
        borderColor: "#DACDF6",
        gap: 4,
        alignItems: "flex-start",
      }}
    >
      <Pressable
        disabled={!enabled}
        accessibilityRole={enabled ? "button" : "text"}
        onPress={replay}
        style={{ minHeight: 48, justifyContent: "center" }}
      >
        <T bold size={18}>
          {text}
        </T>
      </Pressable>
      <VoiceButton label={text} onPress={replay} />
    </View>
  );
}
