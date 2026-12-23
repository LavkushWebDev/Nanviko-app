import { boot } from "@/store/progress";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import { useFonts } from "expo-font";
import { SplashScreen } from "@/components/SplashScreen";
import { loadPrefs, usePrefs } from "@/store/preferences";
import { T } from "@/components/ui";
export default function Layout() {
  const [fonts, error] = useFonts({
    Fredoka: require("@expo-google-fonts/fredoka/600SemiBold/Fredoka_600SemiBold.ttf"),
    Nunito: require("@expo-google-fonts/nunito/700Bold/Nunito_700Bold.ttf"),
    Hindi: require("@expo-google-fonts/noto-sans-devanagari/600SemiBold/NotoSansDevanagari_600SemiBold.ttf"),
  });
  const [ready, start] = useState(false),
    [animDone, setAnimDone] = useState(false),
    [failed, fail] = useState(false);
  const done = usePrefs((s) => s.done),
    storage = usePrefs((s) => s.error);
  const onAnimationComplete = useCallback(() => setAnimDone(true), []);
  function init() {
    fail(false);
    Promise.all([boot(), loadPrefs()])
      .then(() => start(true))
      .catch(() => fail(true));
  }
  useEffect(init, []);
  if (!ready || !animDone || (!fonts && !error))
    return (
      <>
        <StatusBar style="dark" />
        <SplashScreen
          failed={failed}
          onRetry={init}
          fontsLoaded={Boolean(fonts)}
          onAnimationComplete={onAnimationComplete}
        />
      </>
    );
  return (
    <>
      <StatusBar style="dark" />
      {storage && <T>Could not save settings / सेटिंग सहेजी नहीं गई</T>}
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
    </>
  );
}
