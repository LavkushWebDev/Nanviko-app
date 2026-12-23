import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Lang } from "@/types";
type Prefs = {
  lang: Lang;
  age: number;
  sound: boolean;
  deviceVoice: boolean;
  done: boolean;
};
const defaults: Prefs = {
  lang: "en",
  age: 0,
  sound: true,
  deviceVoice: false,
  done: false,
};
export const usePrefs = create<
  Prefs & { set: (patch: Partial<Prefs>) => void; error: boolean }
>((set) => ({
  ...defaults,
  error: false,
  set: (patch) => {
    set(patch);
    const { lang, age, sound, deviceVoice, done } = usePrefs.getState();
    AsyncStorage.setItem(
      "prefs",
      JSON.stringify({ lang, age, sound, deviceVoice, done }),
    ).catch(() => set({ error: true }));
  },
}));
export async function loadPrefs() {
  const raw = await AsyncStorage.getItem("prefs");
  if (raw) usePrefs.setState(JSON.parse(raw));
}
export function useText() {
  const l = usePrefs((x) => x.lang);
  return (en: string, hi: string) => (l === "en" ? en : hi);
}
