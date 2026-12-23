# Verification

## Automated checks

- [x] TypeScript strict compilation with npm run check
- [x] npm test exercises content references, answer uniqueness, audio file presence, generated questions in both languages at ages 3 and 8, and story structure.
- [x] SQLite tests use the schema and insert SQL from services/db.ts against an in-memory Node SQLite database. They cover zero scores, retries, earned stars and reset.
- [x] Grid column and nominal tap width calculations at 320, 360, 599, 600, 800, 1024 and 1280 dp
- [x] Expo Android native prebuild

- [x] 420 static screen renders using native component mocks in both languages at 320, 800 and 1024 dp. This does not test native layout or interactions.
- [x] Expo dependency compatibility and Android autolinking exclusion for AdMob

- [x] Android Expo export with Hermes and bundled assets
- [x] All 522 MP3 files decoded with non-silent audio. Pronunciation requires human review.

## Manual release checks

Use a preview APK. Record Android version, device, orientation, text scale and any failed step. These items require a running Android build.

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



