# helleroid.space

music is everything. behind the interface, reality is sound.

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
