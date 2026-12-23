import { Niko } from "@/components/Niko";
import { View, StyleSheet, Pressable, useWindowDimensions } from "react-native";
import { Check, X, Sparkle } from "lucide-react-native";
import { Picture, Pop } from "@/components/Picture";
import { T } from "@/components/ui";
import { c } from "@/constants/theme";
import { pictures } from "@/data/pictures";
import { usePrefs } from "@/store/preferences";
import { artLabels } from "@/utils/content";
import type { Question } from "./Round";

export function Prompt({
  q,
  mood,
}: {
  q: Question;
  mood: "cheer" | "wave" | "hint";
}) {
  const { width, height } = useWindowDimensions();
  const size = Math.min(width * 0.39, height < 650 ? 104 : 155);
  const bees = q.art?.match(/🐝/gu)?.length ?? 0;
  return (
    <View
      style={[
        styles.stage,
        {
          backgroundColor:
            mood === "cheer"
              ? "#D8F8E8"
              : mood === "hint"
                ? "#FFF0D5"
                : c.lilac,
        },
      ]}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          width: "100%",
          justifyContent: "center",
          gap: 6,
        }}
      >
        <Niko mood={mood} size={q.art ? 95 : Math.min(width * 0.34, 155)} />
        <View
          style={{
            flexShrink: 1,
            backgroundColor: "white",
            paddingVertical: 10,
            paddingHorizontal: 14,
            borderRadius: 20,
            borderBottomLeftRadius: 4,
          }}
        >
          <T center bold size={24}>
            {q.prompt}
          </T>
        </View>
      </View>
      {!!q.art &&
        (bees > 1 ? (
          <View style={styles.swarm}>
            {Array.from({ length: bees }, (_, i) => (
              <Picture
                key={i}
                art="🐝"
                size={Math.min(74, (width - 95) / 4)}
                animate
              />
            ))}
          </View>
        ) : (
          <View style={styles.center}>
            <Sparkle
              size={24}
              fill="#FFC951"
              strokeWidth={0}
              style={{ position: "absolute", left: "12%", top: "15%" }}
            />
            <Sparkle
              size={17}
              fill="#A78BF4"
              strokeWidth={0}
              style={{ position: "absolute", right: "13%", bottom: "27%" }}
            />
            <Picture art={q.art} size={size} animate />
            <View
              style={{
                width: size * 0.57,
                height: 9,
                borderRadius: 30,
                backgroundColor: "#D9CDFB",
              }}
            />
          </View>
        ))}
    </View>
  );
}
export function Choices({
  q,
  chosen,
  choose,
}: {
  q: Question;
  chosen: string;
  choose: (value: string) => void;
}) {
  const { width } = useWindowDimensions(),
    lang = usePrefs((s) => s.lang);
  const size = Math.min(143, Math.floor((Math.min(width, 960) - 56) / 3) - 18);
  const inline = q.options.every(
    (o) => pictures[o.split(" ")[0]] || o.length < 4,
  );
  return (
    <View
      style={{
        flexDirection: inline ? "row" : "column",
        gap: 10,
        justifyContent: "center",
      }}
    >
      {q.options.map((o) => {
        const right = !!chosen && o === q.answer,
          wrong = chosen === o && !right;
        const label = artLabels.get(o)?.[lang] ?? o;
        const icon = pictures[o.split(" ")[0]];
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ selected: chosen === o }}
            disabled={!!chosen}
            key={o}
            onPress={() => choose(o)}
            style={({ pressed }) => [
              styles.choice,
              inline && { flex: 1, maxWidth: 205 },
              {
                minHeight: inline ? size + 23 : 67,
                backgroundColor: right
                  ? "#D9F9EA"
                  : wrong
                    ? "#FFE6EA"
                    : "#FFFFFF",
                borderColor: right ? "#18A580" : wrong ? "#E95B79" : "#E7DEF9",
                transform: [{ scale: pressed ? 0.94 : 1 }],
              },
            ]}
          >
            <Pop celebrate={right}>
              {icon ? (
                <Picture art={o} size={size} />
              ) : (
                <T center bold size={inline ? Math.min(40, size * 0.4) : 24}>
                  {o}
                </T>
              )}
            </Pop>
            {(right || wrong) && (
              <View
                style={[
                  styles.badge,
                  { backgroundColor: right ? "#118362" : "#D93D5F" },
                ]}
              >
                {right ? (
                  <Check color="white" strokeWidth={3} size={18} />
                ) : (
                  <X color="white" size={18} />
                )}
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  stage: {
    alignItems: "center",
    backgroundColor: c.lilac,
    borderRadius: 26,
    padding: 14,
    gap: 4,
  },
  center: { alignItems: "center", width: "100%", gap: 3 },
  swarm: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 4,
    maxWidth: 330,
  },
  choice: {
    borderRadius: 22,
    borderWidth: 2,
    borderBottomWidth: 5,
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
  },
  badge: {
    position: "absolute",
    right: 3,
    top: 3,
    width: 25,
    height: 25,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
});
