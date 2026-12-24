import { Asset } from "expo-asset";

// On web, play() can reject when a new card interrupts a pending audio load.
export function playLesson(clip: number, start: () => void, end: () => void) {
  const source = typeof clip === "string" ? clip : Asset.fromModule(clip).uri;
  const audio = new Audio(source);
  let active = true;
  audio.onplaying = start;
  audio.onended = end;
  audio.onerror = end;
  void audio.play().catch(() => {
    if (active) end();
  });
  return () => {
    active = false;
    audio.onplaying = audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  };
}
