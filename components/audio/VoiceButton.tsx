import { Pressable, View } from "react-native";
import { Volume2 } from "lucide-react-native";
import { usePrefs, useText } from "@/store/preferences";
import { T } from "@/components/ui";
export function VoiceButton({
  label,
  onPress,
  showLabel = false,
}: {
  label: string;
  onPress: () => void;
  showLabel?: boolean;
}) {
  const sound = usePrefs((s) => s.sound),
    t = useText();
  if (!sound) return null;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t("Listen: ", "सुनो: ") + label}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 48,
        minWidth: 48,
        borderRadius: 24,
        backgroundColor: pressed ? "#DBCDFF" : "#F0EAFF",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: showLabel ? 14 : 0,
      })}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        <Volume2 color="#6135BE" size={23} />
        {showLabel && (
          <T bold color="#53339B">
            {label}
          </T>
        )}
      </View>
    </Pressable>
  );
}
