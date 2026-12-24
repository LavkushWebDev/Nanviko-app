# Verification

## Automated checks

- [x] In isolated Chrome sessions, opened all 261 lessons via the topic grid and Next, checked both labels on every card and completed one lesson per topic. Progress showed 16 completed lessons. Finished a five-question round in each of the 16 topics, plus the daily quiz. This exercises the flow rather than every randomized question.
- [x] Completed all ten games including memory pairs and drawing with Undo. Finished all three stories and checked reward replay and progress. Walked through first launch, age selection, incorrect and correct parent answers, settings, reset cancellation, switching to Hindi and reloading. These are web preview results.

- [x] Reproduced the web reward failure by blocking `/rive.wasm` on `/lesson?id=animals2`. With the inline Sunny SVG, Chrome showed the star beside Navi on the Tiger and next lesson rewards without a WASM request or console error.

- [x] Expo Doctor completed all 20 checks for the Navi upgrade.
- [x] `npm.cmd test` includes `scripts/voice.cjs`. Mocked speech and audio events check duplicate suppression, callback cleanup, language switching, the session greeting, missing voices, failed speech, mute and delayed voice lookups.
- [x] Chrome web preview at 320 and 390 pixels recorded the media play sequence A for Apple, सेब, B for Ball after pressing English during autoplay, then Hindi and Next. The repeated English tap did not restart the word.
- [x] Reviewed the rendered English and Hindi home, lesson and first star screens in Chrome. These browser checks do not exercise Android speech services.
- [x] With a simulated browser speech engine in English and Hindi, the first home visit requested one greeting, switching tabs stopped it, returning did not repeat it, and tapping the bubble replayed it. Mute suppressed prompts. A separate quiz run covered an incorrect answer, retry, correct feedback and Next.
- [x] Listened to the final 26 English and 19 replacement Hindi ABC clips. Seven Hindi words keep their earlier fallback. Review those on a phone with Hindi speech installed and again without it.

- [x] TypeScript strict compilation with npm run check
- [x] npm test exercises content references, answer uniqueness, audio file presence, generated questions in both languages at ages 3 and 8, and story structure.
- [x] SQLite tests use the schema and insert SQL from services/db.ts against an in-memory Node SQLite database. They cover zero scores, retries, earned stars and reset.
- [x] Grid column and nominal tap width calculations at 320, 360, 599, 600, 800, 1024 and 1280 dp
- [x] Expo Android native prebuild

- [x] 420 static screen renders using native component mocks in both languages at 320, 800 and 1024 dp. This does not test native layout or interactions.
- [x] Expo dependency compatibility and Android autolinking exclusion for AdMob

- [x] Android Expo export with Hermes and bundled assets
- [x] The Navi preview APK passed ZIP integrity checks. Its binary manifest identifies `com.nanviko.learning` and requests INTERNET, ACCESS_NETWORK_STATE and the app's DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION. No microphone or advertising ID permission was present. All 522 MP3 files matched the source hashes. This is an archive inspection, not an Android runtime test.
- [x] Chrome decoded all 522 MP3 files and measured non-silent audio. This does not verify pronunciation.
- [x] With bundled audio enabled in two fresh Chrome sessions, played A–Z in English first and Hindi first. For each card, tapped the active language during playback and the other language after completion. The browser reported exactly 104 starts and 104 completions in the expected order with no duplicate starts or playback errors.

## Manual release checks

Use a preview APK. Record Android version, device, orientation, text scale and any failed step. These items require a running Android build.

- [ ] In each language, check the greeting once per session and replay from the bubble. Navigate away during playback, background the app and change language while browsing. Check that old speech stops.
- [ ] Run D through I with rapid Next, Previous and replay taps. Verify E for Elephant, G for Grapes, हाथी, अंगूर and घर. Compare the phone voice with the bundled clips.
- [ ] Turn on TalkBack and confirm manual replay works without automatic narration. Under reduced motion check that Navi and reward art remain visible. Confirm mouth movement stops when a clip ends or is interrupted.
- [ ] Try a wrong answer, retry the same question and complete the round. Check that each question contributes at most one point and a completed activity cannot earn the same reward twice.

- [ ] Install on a small phone and a tablet. Check safe areas, large text, dark system theme, emoji coverage, long Hindi labels, scrolling and rotation.
- [ ] Start offline with cleared data. Complete onboarding in both languages, use hardware Back, relaunch and check saved choices.
- [ ] Visit all five tabs. Resume a lesson, reach the first and last item in each topic, and test all previous, next and back paths.
- [ ] Review lesson accuracy with a Hindi and English educator. Listen to each clip, especially isolated letters. Try rapid replay, missing device voices and sound off.
- [ ] Finish a quiz with zero, partial and full scores. Replay, change local day, and verify unique awards and badge thresholds.
- [ ] Complete all ten games, play mismatched memory pairs, draw, color, undo and restart. Verify no interaction with ads.
- [ ] Finish and reopen each story. Verify parent history, quiz totals and stars after process death.
- [ ] Enter incorrect and correct parent answers. Background the app and confirm the gate returns. Cancel reset, then confirm and check progress after restart.
- [ ] Check TalkBack, contrast, 48 dp touch areas, animation behavior and long sessions on low-memory devices.
- [ ] Inspect merged permissions, SDK inventory and network traffic. Verify no advertising IDs, microphone access, analytics or ad requests.
- [ ] Test signed APK installation and AAB through Play internal testing. Complete privacy, age targeting and store reviews before publication.



