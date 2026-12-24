import { createAudioPlayer } from "expo-audio";

export function playLesson(clip: number, start: () => void, end: () => void) {
  const player = createAudioPlayer(clip);
  const subscription = player.addListener("playbackStatusUpdate", (status) => {
    if (status.didJustFinish || status.playbackState === "error") end();
    else if (status.playing) start();
  });
  const release = () => {
    subscription.remove();
    player.pause();
    player.remove();
    player.release();
  };
  try {
    player.play();
  } catch (error) {
    release();
    throw error;
  }
  return release;
}
