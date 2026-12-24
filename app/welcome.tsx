import { useState } from "react";
import { usePrefs, useText } from "@/store/preferences";
import {
  Page,
  MascotCard,
  AppButton,
  T,
  Grid,
  ProgressBar,
} from "@/components/ui";
import { pastel } from "@/constants/theme";
import { BackHandler } from "react-native";
import { useEffect } from "react";
export default function Welcome() {
  const [step, go] = useState(1),
    set = usePrefs((s) => s.set),
    t = useText();
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (step <= 1) return false;
      go(step - 1);
      return true;
    });
    return () => sub.remove();
  }, [step]);
  return (
    <Page>
      <T center bold size={36}>
        Nanviko
      </T>
      <ProgressBar value={step / 3} />
      <MascotCard
        title={t("Hi, I’m Navi!", "मैं नावी हूँ!")}
        subtitle={t("Little Minds, Big Dreams", "नन्हे मन, बड़े सपने")}
      />
      {step === 3 ? (
        <>
          <T center bold size={26}>
            {t("How old are you?", "आप कितने साल के हैं?")}
          </T>
          <Grid>
            {[3, 4, 5, 6, 7, 8].map((age, i) => (
              <AppButton
                key={age}
                bg={pastel[i]}
                label={String(age)}
                onPress={() => set({ age, done: true })}
              />
            ))}
          </Grid>
        </>
      ) : (
        <>
          <T center size={68}>
            {step === 1 ? "📖 🐣" : "🎨 ⭐"}
          </T>
          <T bold center size={25}>
            {step === 1
              ? t("Tap a picture. Hear its name!", "चित्र दबाएँ और नाम सुनें!")
              : t("Play, draw and collect stars!", "खेलें, चित्र बनाएँ और तारे पाएँ!")}
          </T>
          <AppButton label={t("Next", "आगे")} onPress={() => go(step + 1)} />
        </>
      )}
      {step > 1 && (
        <AppButton
          bg={pastel[2]}
          label={t("Back", "पीछे")}
          onPress={() => go(step - 1)}
        />
      )}
    </Page>
  );
}
