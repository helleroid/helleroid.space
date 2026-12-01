/* helleroid.space · the portals
   this is the only file you need to edit to add music or change the texts.
   every entry becomes a portal on the enter page.

   kind      "release" (music, filtered by frequency) or "direction" (story, research, works, collaborate)
   shape     which portal from the front page draft it lives in:
             crescent, crystal, quad, oval, square, ring, tile. empty = a small text link in the corner
   draw      which red/orange drawing frames it inside its room: arch, frame, creature, watcher, liquid, friend
   flip      true mirrors the drawing
   tags      frequencies with a weight from 0 to 1. the filter is built from these automatically,
             so a new tag appears as a new filter the moment you use it
   soundcloud  a soundcloud track or playlist link. when it is there, the portal plays through the player bar
   audio     a self-hosted mp3 link (later, from r2 or bunny). when it is there, the fluid listens to the music
   bandcamp  album id + link, for listening and buying
   with      collaborators on this release (names), ready for shared portals later
   href      a portal that leads straight to its own page (the sound space lab: "lab/")
   episodes  for radio: a list of shows, each with a title, who it was for and its soundcloud link
             (no soundcloud link yet? give it a link to the station page instead)
   theme     optional: the room takes the look of the cover (cover image link, palette "chrome" or "ceramic", accent colour, background, a recoloured room drawing)
*/
window.HELLEROID = {
  entrance: {
    // the sound that starts when someone steps through the first portal (a soundcloud link)
    soundcloud: ""
  },
  portals: [
    {
      id: "mirrorloop", kind: "release", shape: "crescent", draw: "arch",
      title: "mirrorloop", when: "2 june 2025", by: "self-released ep",
      line: "why cant we just love each other?",
      text: [
        "recursive emotional structures and mirrored sound states.",
        "tempelhofer cloud was recorded in motion, through berlin’s airfields and unseen corridors."
      ],
      tags: { "intimate listening": 0.9, "field recording": 0.8, "experimental": 0.7 },
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: { album: 33132963, url: "https://helleroid.bandcamp.com/album/mirrorloop" },
      // the room wears the cover: blue light, chrome lines
      theme: { cover: "https://f4.bcbits.com/img/a1433792909_10.jpg", palette: "chrome", accent: "#8fe3ff", bg: "rgba(3,12,22,.92)", draw: "arch-chrome" },
      with: []
    },
    {
      id: "mental-filter", kind: "release", shape: "crystal", draw: "frame",
      title: "mental_filter", when: "17 december 2023", by: "inner_inter",
      line: "scream to whisper, growing love within",
      text: [
        "a genre-fluid guided journey through dark ambience, massive beat and floating harmonies, from trip hop to techno, scream to whisper, growing love within."
      ],
      tags: { "ambient": 0.8, "trip hop": 0.8, "techno": 0.6, "experimental": 0.6 },
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: { album: 112079782, url: "https://innerinter.bandcamp.com/album/mental-filter" },
      with: []
    },
    {
      id: "free-transmission", kind: "release", shape: "quad", draw: "frame", flip: true,
      title: "free transmission", when: "may 2024", by: "mystictrax",
      line: "sound fragmentation and psychodynamics",
      text: [
        "a multi-genre exploration of sound fragmentation and psychodynamics."
      ],
      tags: { "experimental": 1.0 },
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: { album: 2290233678, url: "" },
      with: []
    },
    {
      id: "sound-space-lab", kind: "direction", shape: "oval", draw: "arch", flip: true, href: "lab/",
      title: "sound space lab", by: "helleroid",
      line: "test version · tap and draw sounds, hear how space shapes them",
      text: [
        "a sound space lab: tap and draw sounds into a space, walk through it, and hear how architecture changes what you hear."
      ],
      tags: {},
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: null,
      with: []
    },
    {
      id: "story", kind: "direction", shape: "square", draw: "creature",
      title: "story", line: "create, observe, make beauty, explore love",
      text: [
        "i hear the sound around me and turn it into sequences, songs and images. for about twenty years music has been the centre: live performance, experimental electronic music, sound design and voice. around it grow video, drawing, ceramics, writing and poetry. it is one practice.",
        "i’m here to create, to observe, to make beauty and to explore love."
      ]
    },
    {
      id: "research", kind: "direction", shape: "ring", draw: "watcher",
      title: "research", line: "artistic and scientific listening",
      text: [
        "emotional architecture: how sound, frequency and space shape what we feel and perceive.",
        "intelligent drama: building atmosphere around intense feeling, so a listener can move through extreme states safely.",
        "the collective research space lives at innerinter.net."
      ],
      links: [{ label: "innerinter.net", url: "https://innerinter.net" }]
    },
    {
      id: "works", kind: "direction", shape: "tile", draw: "liquid",
      title: "visual works", line: "drawings, liquid motion, portals",
      text: [
        "drawings from the sketchbook, liquid animation and video. the gallery grows here, piece by piece."
      ],
      gallery: ["red-flow", "paper-creature", "crescents", "priestess", "ribs", "two-dots", "goggles"]
    },
    {
      id: "radio", kind: "direction", shape: "", draw: "frame", flip: true,
      title: "radio", line: "shows, mixes and transmissions",
      text: [
        "radio shows and mixes by helleroid. every episode plays through the player bar, so you can keep wandering through the portals while it runs."
      ],
      // add a show: copy one line, paste its soundcloud link
      episodes: [
        { title: "entering the inner", by: "wave channel ep. 17 · dream channel", soundcloud: "https://soundcloud.com/dreamchannel-music/wave-channel-ep-17-helleroid-entering-the-inner" },
        { title: "rhythms & rituals", by: "inner_inter · the first mix of inner:inter space", soundcloud: "https://soundcloud.com/innerinter/mix-hel-logo" },
        // no direct recording link yet: the button opens the show page on hkcr. paste a soundcloud link into soundcloud to play it here
        { title: "zeros + ones w/ helleroid", by: "senaida's show on hkcr, hong kong community radio", note: "electronic music by women and new techno cultures", soundcloud: "", link: "https://hkcr.live/residents/senaida", linkLabel: "listen on hkcr" }
      ]
    },
    {
      id: "collaborate", kind: "direction", shape: "", draw: "friend",
      title: "collaborate", line: "this space is built to open",
      text: [
        "artists, labels, platforms and researchers can step in here: shared releases, guest portals, listening sessions, research together.",
        "for now you can find and write to helleroid on bandcamp."
      ],
      links: [{ label: "helleroid on bandcamp", url: "https://helleroid.bandcamp.com" }]
    }
  ]
};
