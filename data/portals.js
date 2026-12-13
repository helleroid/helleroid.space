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
   uk        the ukrainian version of the texts (title, when, by, line, text, links, episodes). what is left out stays in english
   in        which door it sits behind on the front page (listen, see, enter, read, hire). entries with "in" open from that door's room
   rooms     for a door: the entries behind it, in order
   images    a list of image links shown as pages in the room (a presentation, a series)
   theme     optional: the room takes the look of the cover (cover image link, palette "chrome" or "ceramic", accent colour, background, a recoloured room drawing)
*/
window.HELLEROID = {
  entrance: {
    // the sound that starts when someone steps through the first portal (a soundcloud link)
    soundcloud: ""
  },
  portals: [
    // the five doors on the front page. each opens a room that lists what is behind it ("rooms").
    { id: "listen", kind: "door", shape: "crescent", draw: "arch", title: "listen", line: "releases · radio · mixes",
      rooms: ["mirrorloop", "mental-filter", "free-transmission", "radio"],
      links: [{ label: "all music on bandcamp", url: "https://helleroid.bandcamp.com" }],
      uk: { title: "слухати", line: "релізи · радіо · мікси" } },
    { id: "hire", kind: "door", shape: "crystal", draw: "friend", title: "work with me", line: "commissions · sessions · collaborations",
      rooms: ["work", "collaborate"],
      links: [{ label: "write to her", url: "mailto:helleroid@gmail.com" }],
      uk: { title: "працювати зі мною", line: "замовлення · сесії · співпраця" } },
    { id: "enter", kind: "door", shape: "oval", draw: "liquid", flip: true, title: "enter", line: "walk her world · play the sound lab",
      rooms: ["world", "green-spaces", "chernihiv", "sound-space-lab", "audio-notes"],
      uk: { title: "увійти", line: "пройтися її світом · грати в звуковій лабораторії" } },
    { id: "see", kind: "door", shape: "quad", draw: "frame", title: "see", line: "visual works · design",
      rooms: ["works", "design"],
      uk: { title: "дивитися", line: "візуальні роботи · дизайн" } },
    { id: "read", kind: "door", shape: "tile", draw: "watcher", title: "read", line: "her story · research",
      rooms: ["story", "research"],
      uk: { title: "читати", line: "її історія · дослідження" } },
    {
      id: "mirrorloop", kind: "release", in: "listen", shape: "", draw: "arch",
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
      uk: { when: "2 червня 2025", by: "ep, власний реліз", line: "чому ми просто не можемо любити одне одного?",
        text: ["рекурсивні емоційні структури й віддзеркалені стани звуку.", "tempelhofer cloud записано в русі, крізь берлінські летовища й непомічені коридори."] },
      theme: { cover: "https://f4.bcbits.com/img/a1433792909_10.jpg", palette: "chrome", accent: "#8fe3ff", bg: "rgba(3,12,22,.92)", draw: "arch-chrome" },
      with: []
    },
    {
      id: "mental-filter", kind: "release", in: "listen", shape: "", draw: "frame",
      title: "mental_filter", when: "17 december 2023", by: "inner_inter",
      line: "scream to whisper, growing love within",
      text: [
        "a genre-fluid guided journey through dark ambience, massive beat and floating harmonies, from trip hop to techno, scream to whisper, growing love within."
      ],
      tags: { "ambient": 0.8, "trip hop": 0.8, "techno": 0.6, "experimental": 0.6 },
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: { album: 112079782, url: "https://innerinter.bandcamp.com/album/mental-filter", look: "glass" },
      /* this release opens as its own designed room: her art in assets/mental-filter/ */
      layout: "specimen",
      theme: { cover: "assets/mental-filter/space-cover.webp", palette: "glass", accent: "#c2b8ff", bg: "rgba(6,5,12,.9)" },
      tracks: [
        { title: "dramatix", dur: "4:18", art: "flash", fig: "flash_3000" },
        { title: "mental filter", dur: "4:45", art: "crystal", fig: "prism" },
        { title: "digital träumen", dur: "4:24", art: "loops", fig: "chrome loops" }
      ],
      story: [
        "mental_filter is my first ep made in germany. i released it myself, on my own label inner_inter, in my second year here.",
        "that year i was reading karl jaspers, die schuldfrage (the question of german guilt). he writes about metaphysical guilt: as a human among humans you carry a share of every wrong in the world, especially the wrongs you know about.",
        "the three tracks hold that question together with another idea: collaboration instead of competition, and sharing space.",
        "in sound it is a blend of hip hop, breakbeat and techno with textures, dark ambience and floating harmonies, from a scream to a whisper."
      ],
      notes: ["ep · 3 tracks · 13:27", "self-released on inner_inter", "year two in germany", "reading: karl jaspers, die schuldfrage (1946)", "hip hop · breakbeat · techno · textures"],
      code: ["private const space = shared;", "select love from within", "  where scream -> whisper;", "competition = null;", "collaboration += 1;"],
      uk: { when: "17 грудня 2023", line: "від крику до шепоту, любов, що росте всередині",
        text: ["жанрово-плинна подорож із провідником крізь темний ембієнт, потужний біт і пливучі гармонії, від тріп-хопу до техно, від крику до шепоту, любов, що росте всередині."],
        story: [
          "mental_filter — мій перший ep, створений у німеччині. я випустила його сама, на власному лейблі inner_inter, на другий рік життя тут.",
          "того року я читала карла ясперса, «питання про вину» (die schuldfrage). він пише про метафізичну вину: як людина серед людей, ти несеш частку кожного зла у світі, особливо того, про яке знаєш.",
          "три треки тримають це питання разом з іншою ідеєю: співпраця замість конкуренції і простір, який ми ділимо.",
          "у звуці це суміш хіп-хопу, брейкбіту й техно з текстурами, темним ембієнтом і пливучими гармоніями, від крику до шепоту."
        ],
        notes: ["ep · 3 треки · 13:27", "власний реліз на inner_inter", "другий рік у німеччині", "читаю: карл ясперс, die schuldfrage (1946)", "хіп-хоп · брейкбіт · техно · текстури"] },
      with: []
    },
    {
      id: "free-transmission", kind: "release", in: "listen", shape: "", draw: "frame", flip: true,
      title: "free transmission", when: "may 2024", by: "mystictrax",
      line: "sound fragmentation and psychodynamics",
      text: [
        "a multi-genre exploration of sound fragmentation and psychodynamics."
      ],
      tags: { "experimental": 1.0 },
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: { album: 2290233678, url: "" },
      uk: { when: "травень 2024", line: "фрагментація звуку й психодинаміка", text: ["мультижанрове дослідження фрагментації звуку та психодинаміки."] },
      with: []
    },
    {
      id: "sound-space-lab", kind: "direction", in: "enter", shape: "", draw: "arch", flip: true, href: "lab/",
      title: "sound space lab", by: "helleroid",
      line: "test version · tap and draw sounds, hear how space shapes them",
      text: [
        "a sound space lab: tap and draw sounds into a space, walk through it, and hear how architecture changes what you hear."
      ],
      uk: { line: "тестова версія · торкайся й малюй звуки, слухай, як простір їх формує",
        text: ["лабораторія звукового простору: торкайся й малюй звуки в просторі, ходи крізь нього і слухай, як архітектура змінює те, що ти чуєш."] },
      tags: {},
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: null,
      with: []
    },
    {
      id: "story", kind: "direction", in: "read", shape: "", draw: "creature", href: "about/",
      title: "story", line: "path, cv and work",
      text: [
        "i hear the sound around me and turn it into sequences, songs and images. for about twenty years music has been the centre: live performance, experimental electronic music, sound design and voice. around it grow video, drawing, ceramics, writing and poetry. it is one practice.",
        "i’m here to create, to observe, to make beauty and to explore love."
      ],
      uk: { title: "історія", line: "шлях, cv і роботи",
        text: ["я чую звук довкола і перетворюю його на послідовності, пісні й образи. уже близько двадцяти років музика в центрі: живі виступи, експериментальна електронна музика, саунд-дизайн і голос. навколо неї ростуть відео, малюнок, кераміка, письмо й поезія. це одна практика.",
               "я тут, щоб творити, спостерігати, робити красу і досліджувати любов."] }
    },
    {
      id: "research", kind: "direction", in: "read", shape: "", draw: "watcher",
      title: "research", line: "artistic and scientific listening",
      text: [
        "emotional architecture: how sound, frequency and space shape what we feel and perceive.",
        "intelligent drama: building atmosphere around intense feeling, so a listener can move through extreme states safely.",
        "the collective research space lives at innerinter.net."
      ],
      links: [{ label: "innerinter.net", url: "https://innerinter.net" }],
      uk: { title: "дослідження", line: "мистецьке й наукове слухання",
        text: ["емоційна архітектура: як звук, частота й простір формують те, що ми відчуваємо і сприймаємо.",
               "інтелектуальна драма: атмосфера навколо сильних почуттів, щоб слухач міг безпечно пройти крізь крайні стани.",
               "колективний дослідницький простір живе на innerinter.net."] }
    },
    {
      id: "works", kind: "direction", in: "see", shape: "", draw: "liquid",
      title: "visual works", line: "drawings, liquid motion, portals",
      text: [
        "drawings from the sketchbook, liquid animation and video. the gallery grows here, piece by piece."
      ],
      uk: { title: "візуальні роботи", line: "малюнки, рідкий рух, портали", text: ["малюнки зі скетчбука, рідка анімація й відео. галерея росте тут, робота за роботою."] },
      gallery: ["red-flow", "paper-creature", "crescents", "priestess", "ribs", "two-dots", "goggles"]
    },
    {
      id: "design", kind: "direction", in: "see", shape: "", draw: "frame",
      title: "design", line: "identities · covers · posters · print",
      text: ["raum 33: business card concepts for a ceramics, jewelry and textiles studio, november 2026. twelve options on four papers and full colour, with print notes."],
      images: ["assets/design/raum33/01.webp", "assets/design/raum33/02.webp", "assets/design/raum33/03.webp", "assets/design/raum33/04.webp", "assets/design/raum33/05.webp", "assets/design/raum33/06.webp", "assets/design/raum33/07.webp", "assets/design/raum33/08.webp", "assets/design/raum33/09.webp", "assets/design/raum33/10.webp", "assets/design/raum33/11.webp", "assets/design/raum33/12.webp", "assets/design/raum33/13.webp", "assets/design/raum33/14.webp"],
      links: [{ label: "music design on behance", url: "https://www.behance.net/oanawhoama" }, { label: "hire her for design", url: "mailto:helleroid@gmail.com?subject=design%20commission" }, { label: "her design folder in the world", url: "world/" }],
      uk: { title: "дизайн", line: "айдентика · обкладинки · постери · друк" }
    },
    {
      id: "audio-notes", kind: "direction", in: "enter", shape: "", href: "notes/",
      title: "audio notes", by: "helleroid",
      line: "test version · bring in a sound or record a note, shape it, save it lighter",
      text: [
        "a small room for sound: open a file or record a voice note, trim it, slow it down, add space or go underwater, and save it as wav or as a smaller file. everything happens on your device; nothing is uploaded."
      ],
      uk: { title: "аудіонотатки", line: "тестова версія · принеси звук або запиши нотатку, зміни його, збережи легшим",
        text: ["маленька кімната для звуку: відкрий файл або запиши голосову нотатку, обріж, сповільни, додай простору чи занур під воду, і збережи як wav або менший файл. усе відбувається на твоєму пристрої; нічого не завантажується."] },
      tags: {},
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: null,
      with: []
    },
    {
      id: "chernihiv", kind: "direction", in: "enter", shape: "", href: "world/chernihiv/",
      title: "чернігів · winter", by: "from my mom's balcony",
      when: "",
      line: "a blackout night behind old wooden windows",
      text: [
        "the view from my mom's balcony in чернігів: snow, bare trees, five-storey blocks with almost every window dark, a candle on the sill.",
        "her words on the fogged glass. you can draw on it too; the fog comes back."
      ],
      uk: { title: "чернігів · зима", line: "ніч блекауту за старими дерев'яними вікнами" },
      tags: {},
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: null,
      with: []
    },
    {
      id: "green-spaces", kind: "direction", in: "enter", shape: "", href: "world/green-spaces/",
      title: "green spaces", by: "genezarethkirche · neukölln",
      when: "thu 10.12.26 · 18:00",
      line: "a night greenhouse inside the church",
      text: [
        "a portal for the evening at genezarethkirche: mist, hanging plants, liquid chrome, green against orange and violet.",
        "18:00 Niklas · 19:00 Javier Marimon & Romi · 21:00 Margaux Gazur · 22:00 inbuilt obsolescence & Corey Schneider. scenography Corey Schneider & Niklas."
      ],
      uk: { title: "green spaces", line: "нічна оранжерея всередині церкви" },
      tags: {},
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: null,
      with: []
    },
    {
      id: "world", kind: "direction", in: "enter", shape: "", href: "world/",
      title: "world", by: "helleroid",
      line: "test version · walk through it as a spirit",
      text: [
        "a world you walk through as a spirit: tea and vinyl, a record player on a marble cube with her records, a radio you can drop in the water, a lavender field, the bass room, portals into ambient mixes, and a phone with instructions."
      ],
      uk: { title: "світ", line: "тестова версія · ходи крізь нього як дух",
        text: ["світ, крізь який ходиш як дух: студія з програвачем на мармуровому кубі, радіо, яке можна кинути у воду, лавандове поле, кімната басу, портали в ембієнт-мікси і телефон з інструкцією."] },
      tags: {},
      soundcloud: "", audio: "", bpm: 0,
      bandcamp: null,
      with: []
    },
    {
      id: "radio", kind: "direction", in: "listen", shape: "", draw: "frame", flip: true,
      title: "radio", line: "shows, mixes and transmissions",
      text: [
        "radio shows and mixes by helleroid. every episode plays through the player bar, so you can keep wandering through the portals while it runs."
      ],
      uk: { title: "радіо", line: "шоу, мікси й трансляції",
        text: ["радіошоу й мікси від helleroid. кожен випуск грає через панель плеєра, тож можна блукати порталами, поки він звучить."],
        episodes: [{}, { by: "inner_inter · перший мікс простору inner:inter" },
                   { by: "шоу senaida на hkcr, hong kong community radio", note: "електронна музика жінок і нові техно-культури", linkLabel: "слухати на hkcr" }] },
      // add a show: copy one line, paste its soundcloud link
      episodes: [
        { title: "entering the inner", by: "wave channel ep. 17 · dream channel", soundcloud: "https://soundcloud.com/dreamchannel-music/wave-channel-ep-17-helleroid-entering-the-inner" },
        { title: "rhythms & rituals", by: "inner_inter · the first mix of inner:inter space", soundcloud: "https://soundcloud.com/innerinter/mix-hel-logo" },
        // no direct recording link yet: the button opens the show page on hkcr. paste a soundcloud link into soundcloud to play it here
        { title: "zeros + ones w/ helleroid", by: "senaida's show on hkcr, hong kong community radio", note: "electronic music by women and new techno cultures", soundcloud: "", link: "https://hkcr.live/residents/senaida", linkLabel: "listen on hkcr" }
      ]
    },
    {
      id: "collaborate", kind: "direction", in: "hire", shape: "", draw: "friend",
      title: "collaborate", line: "this space is built to open",
      text: [
        "artists, labels, platforms and researchers can step in here: shared releases, guest portals, listening sessions, research together.",
        "write to helleroid, or see what she offers."
      ],
      links: [{ label: "work with helleroid", url: "about/#work" }, { label: "helleroid on bandcamp", url: "https://helleroid.bandcamp.com" }],
      uk: { title: "співпраця", line: "цей простір збудований, щоб відкриватися",
        text: ["артисти, лейбли, платформи й дослідники можуть увійти сюди: спільні релізи, гостьові портали, сесії слухання, спільні дослідження.",
               "напиши helleroid або подивись, що вона пропонує."],
        links: [{ label: "працювати з helleroid" }, { label: "helleroid на bandcamp" }] }
    },
    {
      id: "work", kind: "direction", in: "hire", shape: "", href: "work/",
      title: "work with me", line: "commissions, collaborations and sessions",
      text: [
        "immersive worlds and creative technology: walkable web worlds, installations and interactive spaces with sound, built with ai under her direction. the world on this site is one of them.",
        "sound design for film, games, apps, installations and brands.",
        "music: production, vocals, scores and live sets.",
        "visual and creative direction for artists, releases and brands.",
        "art: drawings, ceramics and commissions.",
        "sessions: creative consultations, jams, rituals and workshops.",
        "prices on request. write with a few words about your project."
      ],
      links: [{ label: "write to helleroid@gmail.com", url: "mailto:helleroid@gmail.com?subject=work%20with%20helleroid" }, { label: "walk through the world", url: "world/" }],
      uk: { title: "працювати зі мною", line: "замовлення, колаборації та сесії",
        text: ["іммерсивні світи й креативні технології: вебсвіти, якими можна ходити, інсталяції та інтерактивні простори зі звуком, створені з ai під її режисурою. світ на цьому сайті — один із них.",
               "саунд-дизайн для кіно, ігор, застосунків, інсталяцій і брендів.",
               "музика: продакшн, вокал, саундтреки та лайв-сети.",
               "візуальна й креативна режисура для артистів, релізів і брендів.",
               "мистецтво: малюнки, кераміка, замовлення.",
               "сесії: творчі консультації, джеми, ритуали та воркшопи.",
               "ціна за запитом. напишіть кілька слів про свій проєкт."] }
    }
  ]
};
