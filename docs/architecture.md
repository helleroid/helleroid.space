# helleroid.space · how the site works

## the short version

- **a static site.** plain html, css and javascript. no framework, no build step, no server, no database.
- **hosted on github pages** from the `main` branch of `helleroid/helleroid.space`. the `CNAME` file points the domain helleroid.space at it.
- **one page = one file.** each page keeps its markup, styles and script in its own `index.html`. the words and lists live in `data/`.
- **light code, rich look.** pictures are drawn live with webgl shaders and three.js, and sound is made live with the web audio api. so the pages stay small enough for a phone.

## the pages

| address | file | what it is | made with |
|---|---|---|---|
| `/` | `index.html` | the portal page: her drawn front page made alive, rooms that open over it, the player bar | webgl fluid, svg, soundcloud widget |
| `/?edit` | `editor.js` | the control panel for the portal page (only loads with `?edit`) | github contents api |
| `/about/` | `about/index.html` | the living cv: her path as a constellation and in time, releases, mixes, photos, notes, love is viral | webgl pink fluid, svg map |
| `/about/?edit` | inside `about/index.html` | edit the cv on the page and save it to the site | github contents api |
| `/lab/` | `lab/index.html` | the sound space lab: draw sounds into a space and hear it shape them; installable as an app | canvas, webgl light, web audio |
| `/existenza/` | `existenza/index.html` | existenza: a synthesizer drawn as five floating layers, with strings and a rhythm that slides from cold wave to psytrance; records a film and a wav; installable as an app. built from her claude artifact by `tools/make_synth_app.py` | webgl points and glow, web audio |
| `/elementa/` | `elementa/index.html` | elementa: the synthesizer of the elements (fire, water, earth, air, aether), each with its creature, room and breath; records a film and a wav; installable as an app. built the same way | webgl, web audio |
| `/synths/` | `synths/index.html` | the test space to send people: both doors, four steps, the developer view, a feedback form to her email (web3forms). written by `tools/make_synths_page.py` | html, the waiting list's film |
| `/list/` | `list/index.html` | the waiting list for existenza, elementa and everything new from the lab; every entry comes to her email through web3forms (key in `data/contact.js`). it leaves out `inapp.js` on purpose, because people arrive from instagram | html, a short film made with the two synths |
| `/world/` | `world/index.html` | the walkable world with her artifacts | three.js, web audio, soundcloud widget |
| `/previous/` | `previous/index.html` | the old front page, kept as it was | |

## the data files

- `data/updates.js`: the checkpoint station (until 5 dec called the construction log) on the glass plate beside the phone in the world; its panel shows the feedback form first, then the updates (today's plan, what is coming, what was added, the next update date, which also shows on the way in).
- `data/contact.js`: where visitors' notes go. with a web3forms access key in it, the "leave her a note" form emails each note to her; without one, it opens the visitor's own email app.
- `data/portals.js`: every portal and room on the front page, with its texts in english and ukrainian, its frequency tags (they become the filter buttons), its soundcloud link, and where it lives (`shape` on the front page, `draw` inside its room). the README explains how to add a release.
  since 4 dec 2026 the front page has five doors (`kind: "door"`): listen, work with me, enter, see, read. a door lists what is behind it in `rooms`; every other entry names its door with `in` and opens from that door's room (the back arrow returns to the door). `images` shows a list of pictures as pages (the raum 33 presentation in "design"). the frequency filter hides while no release sits on the stage.
- `data/about.js`: everything on the about page: name, roles, statement, fields, the entries of her path (with pictures), photos, releases with covers, mixes with covers, moving image, mentions, services, contact, love is viral. the world also reads her releases and mixes from here.
- `data/settings.js`: written by the control panel (positions, fluid, colours, motion, sound).
- `lang.js`: the switch between english and ukrainian.

## the assets

- `assets/front/`: the front page portals cut from her pen draft, and her handwritten title.
- `assets/ceramic/`: glaze textures from her ceramics (lilac, teal, speckle, marble).
- `assets/draw/`: the red-orange drawings inside the rooms.
- `assets/works/`: drawings in the visual works room.
- `assets/mental-filter/`: the mental_filter room.
- `assets/about/`: the about page: portfolio photos (`live/`), photos (`photos/`), drawing layers (`love/`), mix covers (`mixes/`), the pink background, the totem, the figure.
- `lab/sounds/`: her samples for the lab and the decks: `tebe-nema/`, `bass-intro/`, `kicks/`.
- `work/`: the work with me page, a warm dark diagram: her photo under the ivy tower (`work/her.webp`), seven modules (worlds, sound, music, vision, artifacts, ritual, education), each with an ask button to her email. the home menu's sun link and key 6 on the world's phone lead here.
- `world/img/`: the phone picture (`lcd-bass.png`, her with the bass in manga pixels), her ceramic glazes, and `tx/`: small copies of her pictures sized for the 3d world (the panels still open the full pictures).
- `world/audio/`: her tracks for the bass room, mp3. the bass room is quiet until a visitor picks a track in its panel; then it streams, fades with distance, and falls silent again once you leave its reach.
- `world/lib/`: three.js (release r188dev) and its post-processing add-ons, copied into the site so it never depends on another server. the world loads one trimmed file, `three.lite.js`: only the parts it uses, bundled and minified with esbuild (about 160 kb over the network). to rebuild it after the world starts using a new three.js class, list every `THREE.Something` the world uses plus the five post-processing passes in an entry file that re-exports them from `three.module.js` and the add-ons, then run `esbuild entry.js --bundle --minify --format=esm --outfile=world/lib/three.lite.js`.
- speed on phones: a small pool of real lights (3 on phones, 5 on computers) follows you and takes the place of the nearest lights of the world; things hidden in the fog are not drawn; a slow phone first loses the glow, then a little sharpness.
- `?shiny` at the end of the world's address turns every light on, at full sharpness. the branch `world-shiny` keeps the version from 4 dec 2026 with all lights, for the offline app.

## fonts

loaded from google fonts: jacquard 24 (names), jacquarda bastarda 9 (labels and menus), cormorant garamond (her words; also the ukrainian fallback), pirata one (what she believes), martian mono, silkscreen and vt323 (screens and devices).
the dirtyline font stays off the site until it has a paid webfont licence.

## music on the site

- **soundcloud:** the front page player bar and the player at the top of the world use soundcloud's own widget (`w.soundcloud.com/player/api.js`). on iphone and ipad the first play needs one tap on the widget's own ▶. it needs the site on https (see open ends).
- **bandcamp:** releases link to bandcamp.
- **her own files:** samples in `lab/sounds/`; tracks added through the control panel go to `assets/audio/`. the world's dj decks build their loops from `lab/sounds/` in the browser.

## the world in detail

`world/index.html` builds everything in code with three.js.

**the look.** a dark violet room that is also the end of space. post-processing with bloom, blender's agx colour, a moving grain and a vignette. an environment of soft violet, pink and blue light boxes gives chrome and glass something to reflect. contact shadows sit under the objects. the floor is a shader of dark veined stone with water light and a violet grid; soft hills rise far out.

**walking.** tap the ground, tap a thing to float in front of it, arrow keys, or the joystick on touch screens; double tap or space to jump. near a thing, a glowing button opens it; the camera leans in. `☎ call her` opens the phone from anywhere.

**the artifacts** (name · where · what opens):

| artifact | place (x, z) | opens |
|---|---|---|
| the phone | the glass table, 1.4, −3.4 | the translucent violet handset: her portrait, how to walk, who she is, the catalog of everything, the lab, field recordings |
| the booth | −8.4, −11.2 | the decks: two players for her own pieces (waveform, cue, tempo, nudge, beat sync, eq, filter, faders, crossfader, a safety limiter) and her mixes |
| in production | −12.4, −13.65, floating over her live table | the screen with what she is making now (made / edited in berlin days), the shelf of demos, a way onto the decks |
| the glasses | −4.4, −2.2 | the dive into the sound space lab |
| the radio | on a stone by the water | tune between her shows; throw it into the water |
| the water | −3, −17 | the pool with discs under the surface |
| the grove | −22, 24 | up in the hills on its own flat terrace (`TERR` in `HILL`), past the tea; palms, big leaves and a spring; above the spring her chrome swirl turns (procedural ribbons after her own 3d render, no file) |
| the crate | −13, 7.9 | tea and vinyl: a record player at real size on a marble cube beside the tea; her releases stand on the shelf under it as sleeves (tap one to open it in the crate) |
| the tv | −4.6, −8.4 | her pictures on a curved screen; her visual portfolio on behance |
| her sketchbooks | −17, −4 | a black sketchbook with her drawings; a page viewer |
| her studio | −14.6, −12.6 | the desk with the drum machine, synth, sampler and monitors |
| the guitars | −12, −15.6 | her bass and the black and red guitar (guitar records to come) |
| field recorder | 9.2, −15 | the blue crt folder for field recordings |
| lavender field | 15, −9 | a soft pad and a mix to walk with |
| the bass room | −15, 13 | a sound system of stone, graphite and metal, and a groove |
| portals | 12, 8 · 17, 2 · 8, 12 | her mixes "entering the inner" and "rhythms & rituals", and studio and objects |
| the far portal | 0, −32 | back to the portal page |

**adding an artifact.** build a `THREE.Group`, then
`add(group, x, z, {name: 'the thing', act: 'what the button says', open: openThing, front: 1.9})`
and write `function openThing(){ show('<h2 id="ptitle">…</h2>…'); }`. the name appears as a label, in the phone's catalog, and in the top bar when you are near.

**her studio.** `data/studio.js` is the one list of her own pieces: status `now` (in production; `pending` while the sound is not up yet), `loop`, `demo` or `track`, with takes (versions). the screen, the bass room and the decks all read it. a new recording from her phone: `python3 tools/studio_add.py IN.mp4 --id name [--bpm 140]` pulls the audio out, softens the edges, writes `world/audio/name.mp3` and prints the analysis (bpm, first beat, loudness, peak, a two-colour waveform) to paste as a take. the decks stream the files (no decoding into memory), meet every piece at about −14 lufs, and sync holds the beat by nudging the playback rate. `--loop 16` cuts a loop instead: whole bars at the smoothest seam, the seam crossfaded inside the file; the decks decode loops once and play them sample-exact round and round (a media element would leave a gap). publishing a piece needs her yes.

**sound.** everything runs through one web audio graph: the radio's hiss from where it stands, the splash, the lavender pad, the bass room groove, the dj decks. "sound on / off" mutes all of it.

**phones.** lower pixel ratio, a softer half-size bloom, and if a phone is slow in the first seconds the bloom switches itself off. no zoom on double tap.

**test hooks.** `?hq` skips the how-to card and the slow-phone check; `window.__go(x, z)` places the orb; `window.__decks()` reports the decks (piece, time, rate, sync, beat phase).

## loading on phones
pictures in the world load when you walk within 24 m (phones) or 32 m (computers) of the place they hang; the first visit stays light on mobile data. `world/sw.js` keeps the world on the device after the first visit: the page always asks the network first, pictures, fonts and the 3d library come from the device and refresh quietly; tracks are never stored. `?nocache` skips it, `?shiny` loads every picture at once. fonts load without holding the page back. `tools/build_three.py` rebuilds the trimmed three.js file from the names the world uses.

## in-app browsers (instagram, telegram, facebook, tiktok)
`inapp.js`, loaded on every page, notices when the site opens inside an app's own browser. it shows a note in the opening (in the world: on the entry screen; elsewhere: a bar at the top) asking to open the page in the phone's browser, with "open in chrome" on android, the ••• instruction on iphone (instagram blocks the old safari tricks there) and "copy link". it sets `window.HS_INAPP`; the world then runs lite (no glow pass, pixel ratio 1, two real lights, a shorter view distance) and the front page's liquid runs at 70%. `?inapp` on any address shows the note for testing, `?lite` runs the world lite. if a phone takes the graphics memory back, the world shows a note with "open it again".

the android button follows the page's own protocol (http until https is enforced), and a small sign in the top right corner points at the app's menu, where "open in browser" lives. on the world pages the enter screen scrolls on short screens instead of cutting off the title.

`rest.js`, loaded by the three world pages (world, darkness, feld), keeps the phone cool and the visit short. a hidden tab draws nothing and its sound sleeps; on phones and tablets the picture draws about 30 frames a second unless the visitor chose full on the way in (and during a climb); with no touch for 45 seconds the picture drops to about ten frames a second; after four quiet minutes the world pauses behind a "come back" cover. a day has a soft limit, counted per device and per berlin day in localStorage `hs_time`: a note at 40 minutes, rest at 60, "10 more minutes" once. the numbers sit at the top of the file. pages tell it what they are doing: `HS_REST.enter()`, `HS_REST.audio(ctx)`, `HS_REST.keep` (2 while something moves on its own, 1 while music plays) and `HS_REST.frame(now)` at the top of each frame. `?rest=off` switches the limit off on one device (for building and filming), `?rest=on` back, `?rest=test` runs it all in seconds. behind the world's opaque enter screen nothing is drawn after a few warm-up frames. the same file puts a **picture** choice under the way in on all three pages: light (no glow, pixel ratio 1, about 30 frames a second), balanced (the automatic default, which steps down on a slow phone) and full (every light, pixel ratio up to 2, no stepping down). the choice is kept in localStorage `hs_quality`; `?q=light` or `?q=full` tries one for a visit.

in the world, far things rest, counted in metres from the soul. `things` (everything made with `add`) hide when all of them is beyond `CULL` (15 m phones, 16 m lite, 54 m desktop; each thing knows its size, `t.rr`). loose pieces set straight into the scene (lamps, stones, small objects, under 9 m across, nothing that shines through the mist) are collected once into `LOOSE` and step out of the scene beyond the same distance, coming back as you near them. on phones the mist is linear (`HAZE`): clear around the soul, whole at the resting distance, and the sky takes the mist's colour, so things dissolve into a soft shining haze instead of popping; the floor shader follows through `uF`. `BEACON` is one small light above every place, always seen through the mist (one draw call), so you know where to go. before you enter, every object's shader is built once (`WARM`), so walking never stops to build one. on phones, while a panel is open, the world behind it draws about 11 frames a second. `window.__info()`, `window.__loose()` and `window.__snd()` help measure.

sound on phones: the three world pages run their audio at 32 khz with a bigger buffer; in the world, beds that have been silent for a while (`S.sleepers`) are unplugged so nothing behind them is computed, and `ramp` plugs them back the moment they rise. `HS_REST.audio(ctx, master)` lets rest.js fade the master out before the sound sleeps or a link takes you away (no sharp click) and fade it back in. tempelhofer feld is 30 db quieter by default, with a small slider on the right edge (`hs_feld_vol`, 0 silent to 100 the old level) and no reverb on phones.

`data/gallery.js` veils her works until the opening: with `veil: true` the portal page and the gallery in the world show soft previews from `assets/works/veil/` (made from the originals, about a ninth of the size, blurred) with the `opens` label, and the sharp files are not loaded. `veil: false` shows everything sharp again.

## editing without code

- open `helleroid.space/?edit` (portal page) or `helleroid.space/about/?edit` (about page) on any device.
- the first time, paste a github key; it stays on that device only. "forget" removes it.
- saving writes straight to `main`; the site updates about a minute later.

## publishing code changes

1. make a branch from `main`.
2. change the files; open the page locally (`python3 -m http.server` in the folder, then `localhost:8000`).
3. check it on a computer size and a phone size.
4. open a pull request; merge (squash) when it is right.
5. github pages publishes in about a minute.

## house rules

- all text in lowercase, plain and present.
- references from other artists, games and films set a mood only. no copied characters, no brand names or logos on objects.
- her tracks, samples and recordings go public only when she chooses them.
- no private documents or personal data on the site.
- renders by others stay off the site until their ownership is clear.

## open ends

- **https:** in the repository settings → pages, turn on "enforce https" for helleroid.space. the soundcloud players need it.
- **full soundcloud links** for warming, live set and live / hybrid / mixes (the short links may not play in the widget).
- **her full tracks** as audio files for the dj decks.
- the planet x tv render; references for the tea ceremony corner, caves and architecture.
- the next rooms: the tea ceremony corner with her ceramics, yoga, nature, samples; her avatar in the studio; caves; then sound design per zone and a movement ground.
- buttons and spacing: a pass to make every control comfortable on phone and ipad.

## spaces outside the world (since 4 dec 2026)
- `world/outside/` is the first space outside the world: the harbour (beta), a foggy winter dock on dark water after her photos at tempelhofer hafen. it is its own light page with its own scene, so phones only load it when someone steps outside.
- it uses the same trimmed three.js bundle as the world (`world/lib/three.lite.js`). `tools/build_three.py` collects the three.js names from both pages; run it again after using a new three.js class in either page.
- the way in: a dark arched door with warm mist and a small clock, behind the far portal in the world ("outside · beta").
- the harbour's sound: water, a far city hum, and one of her tracks (`world/audio/why-sad-32.mp3` for now) through a low-pass and an echo, clearer near the railing. the track is the `TRACK` line in `world/outside/index.html`.
- one clock in the sky keeps berlin time, the other runs slowly backwards.
- next spaces join the same way: a page under `world/`, a door in the world or in another space.

- `world/darkness/` (since 5 dec 2026): the room inside the portal into the darkness (the shadow room in the world links to it). a black stepped pyramid in four layers with white light at the top; climbing it plays rising fourths (108 → 256 hz). at the top a choice: dissolve into the whole (the screen turns white, begin again) or come back with the new self (down the far side, tones falling, to the library of the dark: six books with short research notes, and her statement above them). coming back is remembered in the browser (`hs.newself`), so the statement stays lit on the next visit. the same three.js bundle; `tools/build_three.py` scans this page too.

- `world/feld/` (since 6 dec 2026): mirrorloop · tempelhofer feld, the first listening room for one of her releases. first person on her road bike (hands on the hoods) across the field in fog; a random light each visit (sunset in the fog, sunrise in the fog, blue hour). 'ride' (hold pedal, drag to steer) or 'just listen' (the bike rides a lap along both runways). get off to walk the grass and find flowers, stones and her notes. the ep plays from the bandcamp player. entered from the chrome wheel beside her music table in the world.

## apps on the home screen (since 25 dec 2026)
the lab and existenza open from their own icon, full screen, and work offline. no app store, no account, no fee: the page itself is the app. it needs https.

**to make another page an app**, give it its own folder and add:
1. `manifest.webmanifest`: name, short name, colours, `display`, `start_url` and `scope` as `./`, and the icons.
2. icons: `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (the drawing inside the middle 80%, android cuts the edges) and `apple-touch-icon.png` (180 px).
3. `sw.js`, copied from `existenza/sw.js`. change the prefix in the first line and the list of files. **every app keeps its own prefix and clears only its own old caches**, because all apps share one address; without that, one app's update erases the others offline.
4. in the head: the manifest link, `theme-color`, the `apple-mobile-web-app` lines, `viewport-fit=cover`; in the css, padding with `env(safe-area-inset-…)` for the notch and the home bar.
5. a short how-to on the page: iphone and ipad, safari → share → add to home screen; android, browser menu → install app.
6. test it: open once with internet, switch to flight mode, open again from the icon.

raise the number in `V` in `sw.js` when icons or other stored pictures change. text and code update by themselves at the next visit with internet.

### the two synthesizers: from artifact to app

existenza and elementa are made as claude artifacts first (one html file each). to bring a new version onto the site, save the artifact's html and run
`python3 tools/make_synth_app.py existenza existenza.html <artifact version>` (or `elementa`). the script adds the app parts (manifest, offline, icons, install how-to, the way back, visit counter), the eight languages and the developer view, and leaves the instrument itself untouched. `manifest.webmanifest`, `sw.js` and the icons sit next to each `index.html`.

**languages.** `assets/synth-lang.js` holds english, deutsch, русский, українська, español, italiano, 中文 and 한국어 for both synths and for `/synths/`, one row per phrase. it swaps the words in place as the page writes them, so the instrument's code stays english. sound and room names stay as they are. a link can choose: `?lang=de`, `?lang=ua`, `?lang=zh`, `?lang=ko`… the choice is remembered (same key as the rest of the site). the translations were first written by claude on 2 jan 2027: native speakers should check them.

**the sound space lab's languages.** english and ukrainian live in `lang.js` as before. six more (deutsch, русский, español, italiano, 中文, 한국어) live in `lab/lab-lang.js`, which loads before `lang.js` and hands it `window.HS_MORE`; pages without that file stay english / ukrainian. the translations are kept in `tools/lab_lang_table.py` (one row per phrase) and `python3 tools/make_lab_lang.py` writes `lab-lang.js`; it stops if a phrase of the lab has no row yet. the lab's start screen and about panel carry the row of eight. links: `/lab/?lang=de`, `?lang=ua`, `?lang=zh`, `?lang=ko`.

**developer view.** add `?dev` to a synth's address (e.g. `/elementa/?dev`): a small panel shows frames per second, the slowest frame, the graphics chip, the sound state, sample rate, latency and engine, offline status and kept files, screen, memory, language, errors, and the build stamp. "more" opens every line, "copy report" puts it all on the clipboard for a message or the form. it stays on in that browser until `?dev=0`. it only reads, it never changes the instrument.

existenza keeps its font (nyra, a pixel typeface, a placeholder until her own type comes), its logotype and its sounds inside the one html file, so it needs nothing from other servers. a slow device loses the glow by itself after a few seconds; `?q=light` runs it without the glow, `?q=full` never drops it.

## visits

every page loads goatcounter (`https://helleroid.goatcounter.com`, script from `gc.zgo.at`): no cookies, no unique identifiers, nothing personal, only how many come, when, from where and on which page. moments are counted as events with `gcount(path, title)`, never who did them: `enter-world`, `open/<panel title>` (from `show`, once a minute per panel), `play/<track>`, `note-sent`, `news-signup`, `feld-ride` / `feld-listen`, `darkness-enter`. her own visits stop counting on a browser after she opens `helleroid.space/#toggle-goatcounter` once. the future CSP must allow `gc.zgo.at` and `helleroid.goatcounter.com`, and the privacy page names the counter.
