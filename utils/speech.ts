import * as Speech from "expo-speech";
import { Lang } from "@/types";

export async function preferredVoice(lang: Lang) {
  const voices = await Speech.getAvailableVoicesAsync();
  const local = voices.filter(
    (voice) =>
      voice.language.toLowerCase().split(/[-_]/)[0] === lang &&
      (!("localService" in voice) || voice.localService !== false) &&
      !/network|online/i.test(`${voice.identifier} ${voice.name}`),
  );
  local.sort(
    (a, b) =>
      Number(/[-_]IN$/i.test(b.language)) - Number(/[-_]IN$/i.test(a.language)),
  );
  const female = local.find((voice) =>
    /female|feminine|woman|girl/i.test(`${voice.identifier} ${voice.name}`),
  );
  return (
    female ?? local.find((voice) => voice.quality === "Enhanced") ?? local[0]
  );
}

export function speakChildFriendly(
  text: string,
  lang: Lang,
  voice?: { identifier: string; language: string },
  callbacks?: Pick<
    Speech.SpeechOptions,
    "onStart" | "onDone" | "onStopped" | "onError"
  >,
) {
  Speech.speak(text, {
    language: voice?.language ?? (lang === "en" ? "en-IN" : "hi-IN"),
    voice: voice?.identifier,
    rate: 0.72,
    pitch: 1.08,
    volume: 1,
    ...callbacks,
  });
}
