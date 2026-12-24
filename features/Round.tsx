import { usePrefs } from "@/store/preferences";
import { messages } from "@/constants/voiceMessages";
import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
import { VoiceButton } from "@/components/audio/VoiceButton";
import { Confetti } from "@/components/Confetti";
import { Prompt, Choices } from "./GamePictures";
import { RewardStar } from "@/components/RewardStar";
import { Pop } from "@/components/Picture";
import { View } from "react-native";
import { useState } from "react";
import { Page, ProgressBar, ScreenHeader, T, AppButton } from "@/components/ui";
import { useText } from "@/store/preferences";
import { record } from "@/store/progress";
import { ResultModal } from "@/components/ResultModal";
import { c } from "@/constants/theme";
export type Question = {
  prompt: string;
  answer: string;
  options: string[];
  art?: string;
};
export function Round({
  title,
  generate,
  code,
  game = false,
}: {
  title: string;
  generate: () => Question[];
  code: string;
  game?: boolean;
}) {
  const [qs, set] = useState(generate),
    [index, go] = useState(0),
    [score, points] = useState(0),
    [chosen, choose] = useState(""),
    [result, finish] = useState(""),
    [busy, wait] = useState(false),
    t = useText();
  const q = qs[index],
    correct = chosen === q.answer;
  const lang = usePrefs((s) => s.lang);
  const instruction =
    (index === 0 ? messages.quiz[lang] + " " : "") +
    q.prompt
      .replace(" • ", ", ")
      .replace(" − ", t(" minus ", " घटा "))
      .replace(" + ", t(" plus ", " जोड़ "));
  const narration = result
    ? messages.finish[lang]
    : chosen
      ? (correct ? messages.correct : messages.retry)[lang]
      : instruction;
  const say = useVoiceGuidance(narration, { key: code + index });
  function restart() {
    set(generate());
    go(0);
    points(0);
    choose("");
    finish("");
  }
  async function next() {
    const count = score + Number(correct);
    if (index === qs.length - 1) {
      wait(true);
      const n = await record(code, game ? "game" : "quiz", count, qs.length);
      wait(false);
      if (n >= 0) finish(count + " / " + qs.length + "   +" + n + " ⭐");
    } else {
      points(count);
      go(index + 1);
      choose("");
    }
  }
  return (
    <Page>
      <ScreenHeader
        title={title}
        right={
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <RewardStar key={index} size={54} />
            <T bold color={c.purple}>
              {index + 1} / {qs.length}
            </T>
          </View>
        }
      />
      <ProgressBar value={(index + 1) / qs.length} />
      <View style={{ gap: 16, position: "relative" }}>
        <Prompt
          mood={!chosen ? "wave" : correct ? "cheer" : "hint"}
          key={"prompt" + index + q.prompt + q.art}
          q={q}
        />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flex: 1 }}>
            <T bold>{messages.quiz[lang]}</T>
          </View>
          <VoiceButton label={q.prompt} onPress={() => say(instruction)} />
        </View>
        <Choices
          key={"choice" + index + q.options.join()}
          q={q}
          chosen={chosen}
          choose={choose}
        />
        {!!chosen && (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {correct && <RewardStar size={64} />}
              <View style={{ flexShrink: 1 }}>
                <Pop celebrate={correct}>
                  <View accessibilityLiveRegion="polite">
                    <T
                      bold
                      center
                      color={correct ? "#087858" : c.purple}
                      size={21}
                    >
                      {correct ? messages.correct[lang] : messages.retry[lang]}
                    </T>
                  </View>
                </Pop>
              </View>
            </View>
            <View style={{ flex: 1, gap: 8 }}>
              {!correct && (
                <AppButton
                  bg={c.lilac}
                  label={t("Try again", "फिर कोशिश करें")}
                  onPress={() => choose("")}
                />
              )}
              <AppButton
                disabled={busy}
                label={t("Next →", "आगे →")}
                onPress={next}
              />
            </View>
          </View>
        )}
        {!chosen && (
          <AppButton
            disabled={busy}
            bg={c.lilac}
            label={t("Restart", "फिर शुरू करें")}
            onPress={restart}
          />
        )}
        {correct && <Confetti />}
      </View>
      <ResultModal result={result} restart={restart} />
    </Page>
  );
}
