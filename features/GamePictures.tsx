import { AnimatedMascot } from "@/components/mascot/AnimatedMascot";
import { View, StyleSheet, Pressable, useWindowDimensions } from "react-native";
import { Check, X, Sparkle } from "lucide-react-native";
import { Picture, Pop } from "@/components/Picture";
import { T } from "@/components/ui";
import { GradientFill } from "@/components/GlossySurface";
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
  const stagePalette =
    mood === "cheer"
      ? {
          bg: ["#DDFBF0", "#BFEFD9"] as [string, string],
          border: "#F2FFF9",
          bottom: "#8CD4B4",
          shadow: "#6EC49E",
        }
      : mood === "hint"
        ? {
            bg: ["#FFF6DE", "#FFE4B2"] as [string, string],
            border: "#FFFCEF",
            bottom: "#EAC47D",
            shadow: "#DDAE57",
          }
        : {
            bg: ["#F3EEFF", "#E2D7FC"] as [string, string],
            border: "#FFFFFF",
            bottom: "#C4B1EE",
            shadow: "#8E73C7",
          };
  return (
    <View
      style={[
        styles.stage,
        {
          borderColor: stagePalette.border,
          borderBottomColor: stagePalette.bottom,
          shadowColor: stagePalette.shadow,
        },
      ]}
    >
      <GradientFill
        id={`promptGrad_${mood}`}
        colors={stagePalette.bg}
        radius={26}
      />
      <View style={styles.stageGloss} pointerEvents="none" />
      <View style={styles.promptRow}>
        <AnimatedMascot
          expression={
            mood === "hint"
              ? "encouraging"
              : mood === "cheer"
                ? "happy"
                : "thinking"
          }
          size={q.art ? 95 : Math.min(width * 0.34, 148)}
        />
        <View style={styles.bubble}>
          <T center bold size={22} color="#362A4C">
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
  const size = Math.min(126, Math.floor((Math.min(width, 500) - 56) / 3) - 12);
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
        const right = chosen === q.answer && o === q.answer,
          wrong = chosen === o && !right;
        const label = artLabels.get(o)?.[lang] ?? o;
        const icon = pictures[o.split(" ")[0]];
        const colors: [string, string] = right
          ? ["#DDFBF0", "#BFEFD9"]
          : wrong
            ? ["#FFE7EC", "#FFCCD6"]
            : ["#FFFFFF", "#F4F0FF"];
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
                minHeight: inline ? size + 26 : 67,
                borderColor: right ? "#8AD8B5" : wrong ? "#F0A1B2" : "#FFFFFF",
                borderBottomColor: right
                  ? "#1AA57E"
                  : wrong
                    ? "#DE5574"
                    : "#D4C6F2",
                shadowColor: right ? "#1AA57E" : wrong ? "#DE5574" : "#9077C7",
                transform: [{ scale: pressed ? 0.94 : 1 }],
              },
            ]}
          >
            <GradientFill
              id={`choiceGrad_${label.replace(/\W/g, "")}_${right ? "r" : wrong ? "w" : "d"}`}
              colors={colors}
              radius={22}
            />
            <View style={styles.choiceGloss} pointerEvents="none" />
            <View style={styles.choiceInner}>
              <Pop celebrate={right}>
                {icon ? (
                  <Picture art={o} size={size} />
                ) : (
                  <T
                    center
                    bold
                    size={inline ? Math.min(40, size * 0.4) : 24}
                    color="#362A4C"
                  >
                    {o}
                  </T>
                )}
              </Pop>
            </View>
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
    borderRadius: 26,
    borderWidth: 2,
    borderBottomWidth: 4,
    padding: 14,
    gap: 4,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 6,
  },
  stageGloss: {
    position: "absolute",
    top: 4,
    left: 18,
    right: 18,
    height: 16,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.48)",
  },
  promptRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    justifyContent: "center",
    gap: 6,
    zIndex: 2,
  },
  bubble: {
    flexShrink: 1,
    backgroundColor: "#FFFFFF",
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderBottomLeftRadius: 6,
    borderWidth: 1.5,
    borderColor: "#EFE9FF",
    shadowColor: "#7955D9",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 3,
  },
  center: { alignItems: "center", width: "100%", gap: 3, zIndex: 2 },
  swarm: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 4,
    maxWidth: 330,
    zIndex: 2,
  },
  choice: {
    borderRadius: 24,
    borderWidth: 2,
    borderBottomWidth: 5,
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 9,
    elevation: 4,
  },
  choiceGloss: {
    position: "absolute",
    top: 3,
    left: 12,
    right: 12,
    height: 12,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.55)",
  },
  choiceInner: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  badge: {
    position: "absolute",
    right: 5,
    top: 5,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 3,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
  },
});
