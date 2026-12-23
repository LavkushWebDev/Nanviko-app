// Intentionally not imported by any screen. Keep the SDK excluded until reviewed.
export const adsEnabled = false;
// Google's sample Android app ID. No ads config plugin is active in these builds.
export const testAndroidAppId = "ca-app-pub-3940256099942544~3347511713";
export async function configureTestAds() {
  if (!adsEnabled || !__DEV__) return null;
  try {
    const {
      default: mobileAds,
      MaxAdContentRating,
      TestIds,
    } = await import("react-native-google-mobile-ads");
    await mobileAds().setRequestConfiguration({
      tagForChildDirectedTreatment: true,
      maxAdContentRating: MaxAdContentRating.G,
    });
    await mobileAds().initialize();
    return {
      unitId: TestIds.BANNER,
      requestOptions: { requestNonPersonalizedAdsOnly: true },
    };
  } catch {
    return null;
  }
}
