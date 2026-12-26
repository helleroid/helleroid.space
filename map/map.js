/* helleroid.space · the map
   the layers of the world, from top to bottom. change words, dates and links here.
   message = the words in digital gothic at the side of the map, names of her music.
   s = "" means open now. any other word is shown as it is (a date, "being built"). u = where it leads. */
window.WORLD_MAP = {
  title: "the map",
  line: "this world is building",
  message: "not yet remembered architecture",
  layers: [
    { name: "inner internet", line: "the chamber and the library", message: "we change the frequency", places: [
      { n: "the chamber of synchronization", s: "soon", u: "https://innerinter.net" },
      { n: "the library, seven studies", s: "soon", u: "" },
      { n: "meetings in berlin", s: "soon", u: "" } ] },
    { name: "five doors", line: "helleroid.space", message: "free transmission", places: [
      { n: "listen", s: "", u: "https://helleroid.space/" }, { n: "work with me", s: "", u: "https://helleroid.space/work/" }, { n: "enter", s: "", u: "https://helleroid.space/" }, { n: "see", s: "", u: "https://helleroid.space/" }, { n: "read", s: "", u: "https://helleroid.space/about/" } ] },
    { name: "the world", line: "you walk as a small light", message: "time space us", places: [
      { n: "the booth and the broadcast", s: "", u: "https://helleroid.space/world/" }, { n: "the tea ritual", s: "", u: "https://helleroid.space/world/" }, { n: "tuning forks and crystal stairs", s: "", u: "https://helleroid.space/world/" }, { n: "her studio, in production", s: "", u: "https://helleroid.space/world/" }, { n: "the gallery", s: "veiled", u: "https://helleroid.space/world/" } ] },
    { name: "rooms", line: "behind the portals", message: "mirrorloop", places: [
      { n: "tempelhofer feld, mirrorloop", s: "", u: "https://helleroid.space/world/feld/" }, { n: "the darkness and its library", s: "", u: "https://helleroid.space/world/darkness/" }, { n: "the harbour", s: "", u: "https://helleroid.space/world/outside/" }, { n: "the loudest night", s: "29 december", u: "" }, { n: "five sealed doors", s: "being built", u: "" } ] },
    { name: "instruments", line: "to play, on your phone", message: "eye contact", places: [
      { n: "sound space lab", s: "", u: "https://helleroid.space/lab/" }, { n: "existenza", s: "", u: "https://helleroid.space/existenza/" }, { n: "elementa", s: "being built", u: "" }, { n: "the waiting list", s: "", u: "https://helleroid.space/list/" }, { n: "slow portal", s: "being built", u: "" } ] }
  ]
};
