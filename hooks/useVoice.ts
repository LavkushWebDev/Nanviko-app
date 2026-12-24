import { clips } from "@/data/clips";
import { Item, Lang } from "@/types";
import { useVoiceGuidance } from "./useVoiceGuidance";

// Keep device speech for words whose new Hindi takes were unclear.
const hindiDevice = new Set([
  "abc1",
  "abc6",
  "abc16",
  "abc17",
  "abc19",
  "abc20",
  "abc22",
]);
export function pronunciation(item: Item, lang: Lang) {
  return {
    text: item[lang].replace(" • ", ", "),
    lang,
    clip: clips[item.id + lang],
    recorded:
      item.id.startsWith("abc") && (lang === "en" || !hindiDevice.has(item.id)),
  };
}
export function useVoice(item: Item, lang: Lang) {
  const line = pronunciation(item, lang);
  const say = useVoiceGuidance(line.text, { ...line, key: item.id });
  return (language: Lang) => say(pronunciation(item, language));
}
