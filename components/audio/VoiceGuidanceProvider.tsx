import { PropsWithChildren, useEffect } from "react";
import { AccessibilityInfo, AppState, Platform } from "react-native";
import { interruptVoice as stopVoice } from "@/services/voice";
import { usePrefs } from "@/store/preferences";
import { useVoiceStore } from "@/store/voiceStore";
export function VoiceGuidanceProvider({ children }: PropsWithChildren) {
  const sound = usePrefs((s) => s.sound);
  useEffect(() => {
    if (!sound) stopVoice();
  }, [sound]);
  useEffect(() => {
    let mounted = true;
    const change = (screenReader: boolean) => {
      if (mounted) useVoiceStore.setState({ screenReader });
    };
    // React Native Web reports true unconditionally and has no reader events.
    if (Platform.OS !== "web")
      void AccessibilityInfo.isScreenReaderEnabled()
        .then(change)
        .catch(() => {});
    const reader =
      Platform.OS !== "web"
        ? AccessibilityInfo.addEventListener("screenReaderChanged", change)
        : undefined;
    const state = AppState.addEventListener("change", (s) => {
      if (s !== "active") stopVoice();
    });
    return () => {
      mounted = false;
      reader?.remove();
      state.remove();
      stopVoice();
    };
  }, []);
  return children;
}
