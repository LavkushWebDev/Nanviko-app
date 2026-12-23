import { boot } from "@/store/progress";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { View, Image } from "react-native";
import { useFonts } from "expo-font";
import LottieView from "@/components/LaunchAnimation";
import { loadPrefs, usePrefs } from "@/store/preferences";
import { T, s, AppButton } from "@/components/ui";
export default function Layout() {
  const [fonts, error] = useFonts({
    Fredoka: require("@expo-google-fonts/fredoka/600SemiBold/Fredoka_600SemiBold.ttf"),
    Nunito: require("@expo-google-fonts/nunito/700Bold/Nunito_700Bold.ttf"),
    Hindi: require("@expo-google-fonts/noto-sans-devanagari/600SemiBold/NotoSansDevanagari_600SemiBold.ttf"),
  });
  const [ready, start] = useState(false),
    [failed, fail] = useState(false);
  const done = usePrefs((s) => s.done),
    storage = usePrefs((s) => s.error);
  function init() {
    fail(false);
    Promise.all([boot(), loadPrefs(), new Promise((r) => setTimeout(r, 1300))])
      .then(() => start(true))
      .catch(() => fail(true));
  }
  useEffect(init, []);
  if (!ready || (!fonts && !error))
    return (
      <View
        style={[
          s.fill,
          { alignItems: "center", justifyContent: "center", gap: 14 },
        ]}
      >
        <Image
          resizeMethod="resize"
          source={require("../assets/icon.png")}
          style={{ width: 150, height: 150, borderRadius: 48 }}
        />
        <T bold size={40}>
          Nanviko
        </T>
        <T>Little Minds, Big Dreams</T>
        {failed ? (
          <AppButton label="Retry / फिर कोशिश करें" onPress={init} />
        ) : (
          <LottieView
            autoPlay
            loop
            source={require("../assets/bounce.json")}
            style={{ width: 160, height: 60 }}
          />
        )}
      </View>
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
