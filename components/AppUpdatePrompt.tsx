import { nativeApplicationVersion, nativeBuildVersion } from "expo-application";
import { useEffect, useState } from "react";
import {
  AppState,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { usePrefs } from "@/store/preferences";

const endpoint = "https://portfolio-api-flax.vercel.app/api/app-version";
const packageName = "com.nanviko.learning";

type Update = {
  code: number;
  version: string;
  url: string;
  notes: string;
  required: boolean;
};

export function readAppUpdate(body: unknown, installed: number): Update | null {
  const response = body as {
    success?: number;
    data?: {
      package_name?: string;
      update_available?: boolean;
      force_update?: boolean;
      release?: {
        version_code?: number;
        version_name?: string;
        apk_url?: string;
        release_notes?: string;
      };
    };
  } | null;
  const data = response?.data;
  const release = data?.release;
  if (
    response?.success !== 1 ||
    data?.package_name !== packageName ||
    data.update_available !== true ||
    !release ||
    typeof release.version_code !== "number" ||
    !Number.isSafeInteger(release.version_code) ||
    release.version_code <= installed ||
    typeof release.version_name !== "string" ||
    typeof release.apk_url !== "string"
  )
    return null;

  // React Native's URL constructor can append a slash to an APK path.
  const apkLink = /^https:\/\/[^/?#@\s\\]+\/[^?#\s\\]*\.apk(?:\?[^#\s\\]*)?$/i;
  if (!apkLink.test(release.apk_url)) return null;

  return {
    code: release.version_code,
    version: release.version_name,
    url: release.apk_url,
    notes:
      typeof release.release_notes === "string" ? release.release_notes : "",
    required: data.force_update === true,
  };
}

export function AppUpdatePrompt() {
  const hindi = usePrefs((prefs) => prefs.lang === "hi");
  const [update, setUpdate] = useState<Update | null>(null);
  const [dismissed, setDismissed] = useState<number>();
  const [downloadError, setDownloadError] = useState(false);

  useEffect(() => {
    const installed = Number(nativeBuildVersion);
    if (
      Platform.OS !== "android" ||
      !nativeApplicationVersion ||
      !Number.isSafeInteger(installed) ||
      installed < 1
    )
      return;

    let active = true;
    let request: AbortController | undefined;
    async function check() {
      if (request) return;
      const controller = new AbortController();
      request = controller;
      const timeout = setTimeout(() => controller.abort(), 6000);
      try {
        const response = await fetch(
          `${endpoint}?package_name=${packageName}&version_code=${installed}`,
          { signal: controller.signal },
        );
        if (response.ok) {
          const body = await response.json();
          if (active && !controller.signal.aborted)
            setUpdate(readAppUpdate(body, installed));
        }
      } catch {
        // Lessons are available offline.
      } finally {
        clearTimeout(timeout);
        request = undefined;
      }
    }

    void check();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") void check();
    });
    return () => {
      active = false;
      request?.abort();
      subscription.remove();
    };
  }, []);

  if (!update || (!update.required && dismissed === update.code)) return null;

  function later() {
    if (update && !update.required) setDismissed(update.code);
  }

  async function download() {
    if (!update) return;
    setDownloadError(false);
    try {
      await Linking.openURL(update.url);
    } catch {
      setDownloadError(true);
    }
  }

  const title = update.required
    ? hindi
      ? "अपडेट करना ज़रूरी है"
      : "Update required"
    : hindi
      ? "नया अपडेट उपलब्ध है"
      : "New update available";

  return (
    <Modal animationType="fade" transparent onRequestClose={later}>
      <View style={styles.backdrop}>
        <View accessibilityViewIsModal style={styles.card}>
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          <Text style={styles.body}>
            {hindi ? "नैनविको संस्करण" : "Nanviko version"} {update.version}
          </Text>
          {update.notes ? (
            <ScrollView style={styles.notes}>
              <Text style={styles.body}>{update.notes}</Text>
            </ScrollView>
          ) : null}
          {downloadError && (
            <Text accessibilityRole="alert" style={styles.error}>
              {hindi
                ? "डाउनलोड नहीं खुला। फिर कोशिश करें।"
                : "Could not open the download. Try again."}
            </Text>
          )}
          <Pressable
            accessibilityRole="button"
            style={styles.primary}
            onPress={download}
          >
            <Text style={styles.primaryLabel}>
              {hindi ? "APK डाउनलोड करें" : "Download APK"}
            </Text>
          </Pressable>
          {!update.required && (
            <Pressable
              accessibilityRole="button"
              style={styles.secondary}
              onPress={later}
            >
              <Text style={styles.secondaryLabel}>
                {hindi ? "बाद में" : "Later"}
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#25174499",
  },
  card: {
    width: "100%",
    maxWidth: 390,
    padding: 24,
    borderRadius: 26,
    backgroundColor: "#FFF9EE",
    gap: 12,
  },
  title: { fontSize: 24, fontWeight: "800", color: "#382368" },
  body: { fontSize: 16, color: "#43395A" },
  notes: { maxHeight: 140 },
  error: { color: "#9B243A", fontSize: 15 },
  primary: {
    backgroundColor: "#693BC4",
    borderRadius: 15,
    padding: 14,
    alignItems: "center",
  },
  primaryLabel: { color: "#FFFFFF", fontWeight: "800", fontSize: 16 },
  secondary: { padding: 10, alignItems: "center", minHeight: 44 },
  secondaryLabel: { color: "#56339A", fontWeight: "700", fontSize: 16 },
});
