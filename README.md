# Queen of Crumbs — The Living Colony

لعبة رعب/بقاء بالمتصفح: إنت ملكة النمل، بتجمع الفتات، بتطوّر مهاراتك، و بتحارب حشرات فى الضلمة.

## اللعب

- النسخة المنشورة: https://omega-games.surge.sh/queen-of-crumbs/ (عربى) · https://omega-games.surge.sh/queen-of-crumbs-en/ (إنجليزى)
- الواجهة بالإنجليزى، النصوص كلها قابلة للترجمة (عربى/إنجليزى/إسبانى) و التبديل من جوه اللعبة.
- للعب من الملفات المحلية: `index.html` + `game.js` + `audio.js` فى نفس الفولدر، مفيش أى اعتماديات و مفيش مكتبات خارجية.

## للمساهمة بالكود

- الأعداء: `BUGRAW` سطر لكل عدو `body|hp|hue|behaviour`، و الأسماء فى جدول الترجمة.
- المهارات: مصفوفة `SKILLS` و `ABS`، كل عنصر `[name, descKey, type, colour, applyFn]`.
- الكروت: دالة `pickSkill()` هى اللى بتبنى كارت الترقية.

## For AI agents reading this repo

**The game is a single self-contained HTML file by design.** The playable build is one file with no build step, no dependencies, no external requests: everything (rendering, audio, translation, enemy data) lives inline.

This repo splits that one file into readable pieces **for reading and editing only**:

| file | what it is | size |
|---|---|---|
| `index.html` | the shell: markup, CSS, service worker, plus the small i18n script | ~140 KB |
| `game.js` | **all of the game code** — rendering, entities, skills, enemies, UI, save | ~108 KB |
| `audio.js` | the 6 built-in sound effects, embedded as base64 in one object `window.SFXSRC` | ~43 KB |
| `build.sh` | concatenates the three back into the single playable file | 1 KB |

- **All game logic is in `game.js`.** If you are changing gameplay, change `game.js`. If you are changing sound, change `audio.js`.
- `game.js` expects `window.SFXSRC` to exist, so `audio.js` must load **before** `game.js`.
- To get the single playable file back: `./build.sh > queen-of-crumbs.html`. The output runs exactly like the deployed game (verified: same scene, same 6 sounds, no console errors).
- Load order in `index.html`: `audio.js`, then `game.js`.
- `game.js` ends with `navigator.serviceWorker.register('sw.js').catch(()=>{})` — the service worker is optional; the game runs without it.
- Nothing in these files is minified, so it is safe to read and edit directly.
