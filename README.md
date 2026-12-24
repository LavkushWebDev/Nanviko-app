# Nanviko
Little Minds, Big Dreams

An Android learning app for ages 3–8. The package is `com.nanviko.learning`. The project uses Expo SDK 55, React Native 0.83, Expo Router, strict TypeScript and local storage. No account, subscription or backend is required.

See [START-HERE.md](START-HERE.md) for a new Windows laptop and browser preview.

## Run on Android

Use Node 22.13 or later in the 22.x series, npm, JDK 17 and Android Studio with Android SDK Platform 36, platform tools and a configured emulator or USB debugging device. Set ANDROID_HOME and JAVA_HOME and put platform-tools on PATH. Use a development build because this project uses native packages.

```powershell
# Open PowerShell in the extracted Nanviko folder
npm.cmd ci
npm.cmd run check
npm.cmd test
npm.cmd run android
```

For subsequent Metro sessions run `npm.cmd start -- --dev-client`. Development uses Metro. Install a preview APK to test a cold start without a network. If the machine still has Node 20.10, switch to Node 22 first. The existing node_modules can be reused on this workspace.

## Build

`npm.cmd run bundle` creates an Android JavaScript and asset export in .expo/preview-export. This output alone cannot be installed. Expo generates the native android folder from app.json with `npx.cmd expo prebuild --platform android --no-install`. Keep configuration in app.json because generated native directories are ignored.

The supplied eas.json uses local app versioning. For signed builds, use an Expo account and a signing key. The following commands upload project sources to EAS. Run them only when ready to use cloud builds.

```powershell
npx.cmd eas-cli login
npx.cmd eas-cli init
npx.cmd eas-cli build --platform android --profile development
npx.cmd eas-cli build --platform android --profile preview
npx.cmd eas-cli build --platform android --profile production
```

Development builds include the development client. Preview produces an APK for sideloading. Production produces an AAB for Play Console. Save signing credentials securely and increment android.versionCode for each store release. For a local debug APK use `android\gradlew.bat -p android assembleDebug` after prebuild. Never distribute a debug-signed release.

## Feature checklist

- [x] Animated launch, bilingual onboarding, age selection, five tabs, home recommendations, daily questions and resume
- [x] 16 topics, 261 lessons, 261 local quiz prompts, 522 offline MP3 clips
- [x] Eight question games plus memory pairs and a freehand coloring canvas, restart, results and three original bilingual stories
- [x] SQLite activity log, one-time awards, six badges, progress and parent reporting
- [x] Adult math gate, language, sound, voice source, reset confirmation, About and privacy information
- [x] Disabled test advertising configuration and APK/AAB build profiles
- [ ] Physical device and emulator verification, educator review and release signing
- [ ] Any future live advertising requires a separate policy and privacy review

## Implementation notes

The route files live in app. Reusable UI and art live in components. Shared interactions are in features, design tokens in constants, content in data and progress in store and services. AsyncStorage saves age, language, onboarding and audio choices. SQLite records attempts. One completed lesson, story or game earns one star per unique activity. A quiz earns three on its first nonzero result per topic. The daily quiz uses the device date as its key. The unique partial index protects against double awards. Reset clears attempts and stars and retains preferences. Android application data clearing also deletes preferences.

## Navi and voice guidance

The home greeting plays on the first home visit in a session. Tap the bubble or speaker to repeat it. Topic cards have separate open and listen buttons. Lessons play only the chosen language once. The English and हिन्दी buttons switch or replay the word. A tap during the same utterance is ignored. The existing parent settings control sound and the preference for device speech on lessons without a reviewed teacher clip.

`services/voice.ts` owns a single active utterance or audio player. The focus hook in `hooks/useVoiceGuidance.ts` cancels pending announcements and releases playback on navigation. `components/audio/VoiceGuidanceProvider.tsx` handles mute, backgrounding and native screen readers. TalkBack users can choose replay manually. Text remains visible with sound off or when an offline voice is missing. Quiz prompts, feedback, stories, games and rewards use the selected device language. The selector filters voices marked online or remote and prefers female or enhanced voices when identified. Availability and offline behavior depend on the device speech engine.

The ABC cards use new synthetic teacher recordings for all English names and 19 Hindi words. For गेंद, अंगूर, रानी, खरगोश, बाघ, छाता and घड़ी, the app prefers the phone voice and retains the previous MP3 for offline fallback. All 261 lessons keep both bundled clips. No microphone is used. No drawing is written to disk. The gate is designed to discourage accidental access by young children. It does not authenticate adults.

## Assets and maintenance

Navi is an original purple baby dinosaur. The layered vector lives in `assets/mascot/Navi.tsx`. The launcher uses `navi-icon.png` rendered from the same design. `components/mascot/AnimatedMascot.tsx` drives ten poses with Reanimated, including a mouth animation linked to playback. Idle movement is finite and pauses off screen. Reduced motion keeps poses static. `CategoryArt`, `WordArt` and `LessonArt` provide vector illustrations and combine them with the existing picture library. The 125 bundled 3D pictures in assets/pictures come from [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) under the [MIT license](licenses/fluent-emoji.txt). Small inline symbols may vary with the device. Fonts are bundled from @expo-google-fonts packages under their included font licenses. Keep notices with distributions.

The reviewed ABC clips were made with Sound, separated at pauses and normalized. Keep their IDs stable. The legacy audio script skips ABC to protect these recordings. When changing lesson IDs update data/questions.json and rerun tests. Keep existing IDs stable so saved progress remains valid.

## Advertising and privacy

There is no ad placement or startup call. The AdMob package is excluded from Expo autolinking in package.json. The AdMob config plugin is absent. The sample ID is kept only in the inactive service. services/ads.ts is disabled and development-only, with child-directed treatment, G content rating, a test banner ID and non-personalized requests. No production ID is provided. Do not ship an enabled integration until the exact SDK version, placement, privacy disclosures, consent requirements and data safety declarations have been reviewed. Keep ads out of activities. Verify the merged release manifest, network behavior and dependencies before distribution.

Review [Google Play Families policies](https://support.google.com/googleplay/android-developer/answer/9893335) and the [Families self-certified ads SDK program](https://support.google.com/googleplay/android-developer/answer/12955712) before any change. Prepare a public privacy policy and provider contact details before submission.

See [TESTING.md](TESTING.md) for verification scope.


## Reward animation

Sunny, the original reward star, uses the embedded Rive animation on Android. The web preview uses an inline animated SVG so the star can appear even if the server cannot deliver a WebAssembly file. Celebrations combine Sunny with Navi and a short confetti burst. Tap the star in Rewards to replay. The reward component uses static art when reduced motion is enabled. Rebuild the Android development client after native changes. Expo Go cannot load the Rive and Nitro dependencies.


