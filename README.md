# helleroid.space

music is everything. behind the interface, reality is sound.

## the pages

- `/` the first page: a slow walk through her world with a door into it, and under it the portal page, her drawn front page made alive, with rooms and the player bar
- `/about/` a living cv and portfolio
- `/lab/` the sound space lab: draw sounds into a space and hear it shape them
- `/existenza/` a synthesizer you can see through, with a rhythm between cold wave and psytrance
- `/world/` a world you walk through as a small glowing orb, with her artifacts

## the documentation

- `docs/how-it-was-built.md`: the site step by step, day by day, with every pull request
- `docs/architecture.md`: how it works: pages, data, assets, fonts, music, the world, editing, publishing, house rules, open ends

## what is here

- `index.html`: the portal page. the front page from helleroid's draft → rooms, the player bar and the fluid
- `data/portals.js`: every portal and every text. the only file to edit when new music comes
- `assets/front/`: the front page portals (cut from the pen draft and glazed with helleroid's ceramics) and the handwritten title
- `assets/ceramic/`: glaze textures from the ceramics, used for the liquid inside the portals and the room titles
- `assets/draw/`: the red-orange drawings inside the rooms, as boiling-line sprites (three frames side by side)
- `assets/works/`: the drawings in the visual works room
- `previous/index.html`: the old front page, kept as it was
- `docs/portal-protocol.pdf`: the full protocol with the drawings

## add a release

1. open `data/portals.js` and copy one release block
2. change `id`, `title`, `when`, `by`, `line`, `text`
3. set frequencies with weights from 0 to 1, for example `{ "techno": 0.8, "ambient": 0.3 }`. new tags become filter buttons by themselves
4. paste a soundcloud link into `soundcloud`. the portal then plays through the player bar
5. choose where it lives: `shape` is the front page portal (crescent, crystal, quad, oval, square, ring, tile), `draw` is the red drawing inside its room (`arch` or `frame`, with `flip: true` for the mirrored version)

## publish safely

github pages publishes the `main` branch straight away. work on a branch (for example `portals`), look at it, then merge into `main`.

## control panel

open helleroid.space/?edit (visitors never load it).

- **move objects:** drag portals, the title, the filter and the corner links, and resize them. desktop and phone layouts are separate; "phone layout" previews the phone version on a computer.
- **fluid & colour:** speed, detail, warp, brightness, glow, ceramic glaze, veins and pointer swirl, plus five colours with presets.
- **motion & currents:** wobble speed, drift, grain, hover glow, and the lines and pulses between portals.
- **sound:** effects on your own tracks (drive, filter, delay, reverb, speed, volume, and how much the fluid follows the sound). you can test a file from your device or give a portal its own track.
- **save to site:** writes `data/settings.js` (and any new tracks to `assets/audio/`) straight to main with a github key kept on your device. the site updates about a minute later.
