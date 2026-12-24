import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Lang } from "@/types";
type Prefs = {
  lang: Lang;
  age: number;
  sound: boolean;
  deviceVoice: boolean;
  voiceChoiceVersion: number;
  done: boolean;
};
const defaults: Prefs = {
  lang: "en",
  age: 0,
  sound: true,
  deviceVoice: true,
  voiceChoiceVersion: 1,
  done: false,
};
export const usePrefs = create<
  Prefs & { set: (patch: Partial<Prefs>) => void; error: boolean }
>((set) => ({
  ...defaults,
  error: false,
  set: (patch) => {
    set((current) => ({
      ...patch,
      voiceChoiceVersion:
        patch.deviceVoice === undefined ? current.voiceChoiceVersion : 1,
    }));
    const { lang, age, sound, deviceVoice, voiceChoiceVersion, done } =
      usePrefs.getState();
    AsyncStorage.setItem(
      "prefs",
      JSON.stringify({ lang, age, sound, deviceVoice, voiceChoiceVersion, done }),
    ).catch(() => set({ error: true }));
  },
}));
export async function loadPrefs() {
  const raw = await AsyncStorage.getItem("prefs");
  if (raw) {
    const saved = JSON.parse(raw);
    if (saved.voiceChoiceVersion !== 1) {
      saved.deviceVoice = true;
      saved.voiceChoiceVersion = 1;
    }
    usePrefs.setState(saved);
  }
}
export function useText() {
  const l = usePrefs((x) => x.lang);
  return (en: string, hi: string) => (l === "en" ? en : hi);
}
