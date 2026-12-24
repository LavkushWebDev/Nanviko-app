import { useAudioPlayer } from "expo-audio";
import * as Speech from "expo-speech";
import { useCallback, useEffect, useRef } from "react";
import { Alert } from "react-native";
import { usePrefs } from "@/store/preferences";
import { clips } from "@/data/clips";
import { Item, Lang } from "@/types";
export function useVoice(id: string) {
  const player = useAudioPlayer(null),
    token = useRef(0);
  useEffect(
    () => () => {
      token.current++;
      void Speech.stop().catch(() => {});
      try {
        player.pause();
      } catch {}
    },
    [id, player],
  );
  return useCallback(async (item: Item, lang: Lang) => {
    if (!usePrefs.getState().sound) return;
    const n = ++token.current;
    const fallback = () => {
      if (n === token.current) {
        player.replace(clips[item.id + lang]);
        player.play();
      }
    };
    try {
      player.pause();
      if (!usePrefs.getState().deviceVoice) return fallback();
      await Speech.stop();
      const voices = await Speech.getAvailableVoicesAsync();
      if (n !== token.current) return;
      const voice = voices.find(
        (v) =>
          v.language.startsWith(lang) && !/network|online/i.test(v.identifier),
      );
      if (!voice) return fallback();
      Speech.speak(item[lang], {
        language: voice.language,
        voice: voice.identifier,
        rate: 0.72,
        onError: fallback,
      });
    } catch {
      try {
        fallback();
      } catch {
        Alert.alert("Audio unavailable / आवाज़ उपलब्ध नहीं है");
      }
    }
  }, [player]);
}
