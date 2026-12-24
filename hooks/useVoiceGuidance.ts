import { useCallback, useEffect, useRef } from "react";
import { useIsFocused } from "expo-router";
import { usePrefs } from "@/store/preferences";
import { guide, stopVoice, Guidance, voiceRevision } from "@/services/voice";
import { useVoiceStore } from "@/store/voiceStore";

export function useVoiceGuidance(
  auto?: string,
  options?: { once?: string; key?: string; clip?: number; recorded?: boolean },
) {
  const owner = useRef(Symbol("screen")).current;
  const lang = usePrefs((s) => s.lang),
    sound = usePrefs((s) => s.sound);
  const focused = useIsFocused();
  const reader = useVoiceStore((s) => s.screenReader);
  const { once, key, clip, recorded } = options ?? {};
  const pending = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const say = useCallback(
    (line: string | Guidance) => {
      clearTimeout(pending.current);
      if (focused)
        void guide(
          owner,
          typeof line === "string" ? { text: line, lang } : line,
        );
    },
    [owner, lang, focused],
  );
  useEffect(() => {
    if (!focused || !sound) return;
    const revision = voiceRevision();
    if (auto && !reader)
      pending.current = setTimeout(() => {
        if (revision === voiceRevision())
          void guide(owner, { text: auto, lang, clip, recorded }, once, true);
      }, 180);
    return () => {
      clearTimeout(pending.current);
      stopVoice(owner);
    };
  }, [owner, auto, key, once, clip, recorded, focused, sound, lang, reader]);
  return say;
}
