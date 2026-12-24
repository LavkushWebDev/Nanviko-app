import { VoiceGuidanceProvider } from "@/components/audio/VoiceGuidanceProvider";
import { boot } from "@/store/progress";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import { useFonts } from "expo-font";
import { SplashScreen } from "@/components/SplashScreen";
import { loadPrefs, usePrefs } from "@/store/preferences";
import { T } from "@/components/ui";
import { Lang } from "@/types";
import { AppUpdatePrompt } from "@/components/AppUpdatePrompt";
export default function Layout() {
  const [fonts, error] = useFonts({
    Fredoka: require("@expo-google-fonts/fredoka/600SemiBold/Fredoka_600SemiBold.ttf"),
    Nunito: require("@expo-google-fonts/nunito/700Bold/Nunito_700Bold.ttf"),
    Hindi: require("@expo-google-fonts/noto-sans-devanagari/600SemiBold/NotoSansDevanagari_600SemiBold.ttf"),
  });
  const [ready, start] = useState(false),
    [animDone, setAnimDone] = useState(false),
    [failed, fail] = useState(false),
    [splashLanguageChosen, chooseSplashLanguage] = useState(false);
  const done = usePrefs((s) => s.done),
    storage = usePrefs((s) => s.error),
    soundEnabled = usePrefs((s) => s.sound),
    setPrefs = usePrefs((s) => s.set);
  const onAnimationComplete = useCallback(() => setAnimDone(true), []);
  function init() {
    fail(false);
    Promise.all([boot(), loadPrefs()])
      .then(() => start(true))
      .catch(() => fail(true));
  }
  useEffect(init, []);
  const showLanguagePicker =
    ready && animDone && !done && !splashLanguageChosen;
  if (!ready || !animDone || (!fonts && !error) || showLanguagePicker)
    return (
      <>
        <StatusBar style="dark" />
        <SplashScreen
          failed={failed}
          onRetry={init}
          fontsLoaded={Boolean(fonts)}
          onAnimationComplete={onAnimationComplete}
          showLanguagePicker={showLanguagePicker}
          soundEnabled={soundEnabled}
          onLanguageSelect={(lang: Lang) => {
            setPrefs({ lang });
            chooseSplashLanguage(true);
          }}
        />
      </>
    );
  return (
    <>
      <StatusBar style="dark" />
      {storage && <T>Could not save settings / सेटिंग सहेजी नहीं गई</T>}
      <VoiceGuidanceProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={!done}>
            <Stack.Screen name="welcome" />
          </Stack.Protected>
          <Stack.Protected guard={done}>
            {[
              "(tabs)",
              "topic",
              "lesson",
              "quiz",
              "game",
              "story",
              "parents",
              "progress",
            ].map((name) => (
              <Stack.Screen key={name} name={name} />
            ))}
          </Stack.Protected>
        </Stack>
      </VoiceGuidanceProvider>
      <AppUpdatePrompt />
    </>
  );
}
