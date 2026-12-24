import { create } from "zustand";

export const useVoiceStore = create<{
  speaking: boolean;
  caption: string;
  screenReader: boolean;
}>(() => ({ speaking: false, caption: "", screenReader: false }));
