import { playLesson } from "./lessonPlayer";
import * as Speech from "expo-speech";
import { useVoiceStore } from "@/store/voiceStore";
import { usePrefs } from "@/store/preferences";
import { preferredVoice, speakChildFriendly } from "@/utils/speech";
import type { Lang } from "@/types";

export type Guidance = {
  text: string;
  lang: Lang;
  clip?: number;
  recorded?: boolean;
};
type Request = { owner: symbol; key: string; release?: () => void };
let current: Request | undefined;
const announced = new Set<string>();
let interruption = 0;
export const voiceRevision = () => interruption;
export function interruptVoice() {
  interruption++;
  stopVoice();
}

export function stopVoice(owner?: symbol) {
  if (!current || (owner && current.owner !== owner)) return;
  const previous = current;
  current = undefined;
  try {
    previous.release?.();
  } finally {
    useVoiceStore.setState({ speaking: false, caption: "" });
  }
}

export async function guide(
  owner: symbol,
  line: Guidance,
  once?: string,
  automatic = false,
) {
  if (!automatic) interruption++;
  const { sound, deviceVoice } = usePrefs.getState();
  const { text, lang, clip } = line;
  const key = lang + ":" + text + ":" + clip;
  if (
    !sound ||
    !text ||
    (once && announced.has(once)) ||
    (current?.key === key && current.owner === owner)
  )
    return;
  if (once) announced.add(once);
  stopVoice();
  const req: Request = { owner, key };
  current = req;
  useVoiceStore.setState({ caption: text });
  const start = () => {
    if (current === req && !useVoiceStore.getState().speaking)
      useVoiceStore.setState({ speaking: true });
  };
  const end = () => {
    if (current === req) stopVoice(owner);
  };
  const play = () => {
    if (current !== req) return;
    if (!clip) return end();
    try {
      const release = playLesson(clip, start, end);
      if (current !== req) return release();
      const timeout = setTimeout(end, 12000);
      req.release = () => {
        clearTimeout(timeout);
        release();
      };
    } catch {
      end();
    }
  };
  if (clip && (line.recorded || !deviceVoice)) return play();
  let began = false;
  let timer: ReturnType<typeof setTimeout>;
  const failed = () => {
    if (current !== req || began) return end();
    req.release?.();
    req.release = undefined;
    play();
  };
  let waiting = true;
  const unavailable = () => {
    if (!waiting || current !== req) return;
    waiting = false;
    failed();
  };
  timer = setTimeout(unavailable, 3000);
  req.release = () => {
    clearTimeout(timer);
    void Speech.stop().catch(() => {});
  };
  try {
    const voice = await preferredVoice(lang);
    if (current !== req || !waiting) return;
    if (!voice) return unavailable();
    speakChildFriendly(text, lang, voice, {
      onStart: () => {
        if (current !== req || !waiting) return;
        began = true;
        clearTimeout(timer);
        timer = setTimeout(end, 30000);
        start();
      },
      onDone: () => {
        if (waiting) end();
      },
      onStopped: () => {
        if (waiting) end();
      },
      onError: unavailable,
    });
  } catch {
    unavailable();
  }
}
