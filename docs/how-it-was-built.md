# how helleroid.space was built

a step-by-step record of how the site grew, from her drawn front page to a world you can walk through.
every step went the same way: her voice notes and references, a branch, renders checked on a computer and a phone, a pull request, and her word "merge".
the numbers (#2, #38 …) are the pull requests on github, where every change can be read line by line.

## the way of working

1. **she speaks, sends references and her own work.** voice notes, screenshots marked by hand, renders, photos, drawings, fonts.
2. **a branch.** nothing touches the live site while it is being made. each idea gets its own branch (`world`, `world-2`, `lab-pink-gold` …).
3. **renders.** a headless chrome opens the page on a computer screen (1280×800) and a phone screen (390×844), walks through it, opens the panels, and takes pictures. the page also has to load with no errors.
4. **a pull request.** one readable description of what changed.
5. **"merge".** only her word publishes. the pull request is squashed into `main`.
6. **live.** github pages builds `main` in about a minute; the cdn can take up to ten minutes to show it everywhere.

## 29 november · the portal page comes alive

the front page is her own drawn draft, made alive: the violet pen portals float where she drew them, glazed with textures from her ceramics, with a slow fluid glowing inside every opening.

- **#2** mirrorloop: a cover room, a big play button, a smoother sound.
- **#4** liquid portals: clean cuts, chrome, glass.
- **#5** a quieter front page.

## 30 november · her handwriting

- **#6** the title in her new handwriting.
- **#7** the title glows.
- **#8** the original title, more readable.

## 1 december · rooms and the lab

- **#3** the radio room with her shows.
- **#10** rooms without pixel stripes; the story drawing turned.
- **#11** the sound space lab opens behind the bottom-right portal.
- **#12** a "test version" label on the lab.

## 2 december · the sound space lab grows, and the control panel

the lab is an architect's plan of a space you can hear: you draw sounds into a space, walk through it, and hear how the space shapes them.

- **#13 – #15** play with her track tebe nema: its samples in the sound row, volume, rhythm and pulse for each sound.
- **#16** bass intro, nature sounds and a ukrainian version.
- **#17 – #18** five kicks: dub, click, 808, digi and rumble.
- **#19** the lab becomes an app on the phone: warmer sound, effects and eq, characters with bodies, steps per line, a guide, visual worlds, chords, her palette.
- **#20** characters, polyrhythms, tempo, clearer effects.
- **#21** under water as deep dark water.
- **#22 – #23** hvl9000 becomes the girl with the violet bob.
- **#24 – #27** categories, recording, stories, clean spaces, diving, tempo from 1 to 200, heat as organic shapes, recording through a vhs camcorder or an old phone, tuning for every sound.
- **#9** the control panel at `?edit`: move objects, tune the fluid, colour, motion and sound, and save to the site from her own device.

## 3 december · languages, mental_filter, about, the world

**languages**
- **#30** english by default, ukrainian one tap away.

**mental_filter**
- **#31** the mental_filter room: the cover as a moving, grainy space, bandcamp in glass, three specimens from her art, the story and field notes, in english and ukrainian.
- **#32** the player sits in a liquid chrome form with deep water inside.

**about: a living cv**
- **#33** helleroid.space/about: a constellation of her path, the path in time, releases, mixes, moving image, mentions, work with her and impressions, editable on the page.
- **#34** in the lab, spaces fill the screen and the notes move into "about the lab".
- **#35** scanned specimens in colour, her photos, real covers, her path in her order.
- **#36** glass and grain: her pictures at different depths over a slow fluid of colour, the notes as a dark x-files page, a "love is viral" space with her drawing layers around her mission.
- **#37** a flowing pink background and a see-through map with pink blocks.

**the world: helleroid.space/world**
- **#38** a first walkable world, linked from the home menu: you walk as a small glowing orb, a g(h)ost guest. a vinyl player on a marble cube with her releases, a radio, water, a lavender field, the bass room, portals into her mixes, a phone where she explains how to walk, alien glass flowers.
- **#39** a quieter sound: the constant drone goes, and the radio becomes the sound of the world.
- **#40** round two: an eevee-like look (soft bloom, blender's agx colour, reflections, contact shadows, grain); the phone as a translucent violet handset with a pixel screen and a keypad menu; a glass table; a handmade glass dj booth; a field recorder with a blue crt folder; a space-age tv; her sketchbooks with floating drawing layers; her studio desk and guitars; a sound system with a groove in the bass room; fluid portals; a joystick on touch screens and a card on how to move.
- **#41** her selfie as a low-poly game portrait on the phone; the radio thrown into the water with a splash; fluid water without circles; soft hills far out; her mixes at the booth; a visible soundcloud player.
- **#42** in the lab, fleur becomes a pink gold ornament, as she looks.
- **#43** glasses that take you into the sound space lab (a simulation inside the simulation), and a dj simulator at the booth: two decks with loops from her sounds, tempo, eq, sync and a crossfader.
- **#44–#47** the build book and code docs; the tea ritual, the inner internet and the shadow room portals; tuning forks after ground tactics; names as faint glitching holograms in many languages; her tracks and your own track in the bass room; her ceramics as glossy models; the phone as a heavier 90s plate with a manga picture.
- **#48** her bass photo on the phone in manga pixels (the older portraits leave the site); her brown bass with a strap ornament after chernihiv embroidery; her three tracks in the bass room, heard far around it and down to the dark portal, which hums and ripples with the bass; crystal singing bowls where the tea pond was; a palm, a broad-leaf plant and big speakers at her live table, which opens her live diaries; her two tuning forks, 108 hz and 144 hz, with 999hz · ultraheaven; the booth as a small classic club setup with rotary eq knobs; lighter loading on phone data (smaller pictures, minified three.js).
- **#49** the bass room moves behind her studio, far from the tea, with the dark portal beside it; a volume slider for the sound system, remembered on your device.
- **#50** a layout and proportions pass: a smaller phone on a dark stone flower table with chrome roots; the booth bigger, in raw rock with glass speakers and two media players, beside her studio; her live table higher with a molten glass chair; a bigger brutalist sound system and a dance floor in the bass room; books & journals near the tea; a tropical grove with a spring; her reading corner behind the water (a chrome shelf, a stone chair); stone chairs behind the lavender field; a glass chair by the radio; a yoga mat with a breathing circle and shapes that sing by the portals; the guitar gets its own body; smaller name labels.
- **#51** speed: one trimmed three.js file instead of thirteen, a light pool that follows you, far things rest in the fog, a slow phone lowers glow and then sharpness; `?shiny` keeps every light, and the branch `world-shiny` saves the all-lights version for the app.
- **#53** speed, part two: fonts no longer hold up the first picture; pictures of an area load when you walk toward it; the world stays on your device after the first visit (on https).

## what is waiting

see `architecture.md` → "open ends" for the list: https on the domain, full soundcloud links, her full tracks for the decks, and the next rooms (tea ceremony corner, caves, yoga, nature).
