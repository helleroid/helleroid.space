/* helleroid.space · pause
   until UNTIL every page sends visitors to /pause.html, a quiet cover ("opens at 11:00").
   after that moment this file does nothing; it can stay or be removed.
   ?preview once on any address lets this device in anyway (for her), ?preview=off undoes it. */
(function () {
  var UNTIL = Date.parse('2026-12-07T10:00:00Z');   // monday 7 december 2026, 11:00 berlin time
  var q = location.search;
  try { if (/[?&]preview=off\b/.test(q)) localStorage.removeItem('hs_preview'); else if (/[?&]preview\b/.test(q)) localStorage.setItem('hs_preview', '1'); } catch (e) {}
  var me = false; try { me = !!localStorage.getItem('hs_preview'); } catch (e) {}
  if (me || Date.now() >= UNTIL) return;
  location.replace('/pause.html?from=' + encodeURIComponent(location.pathname + location.search));
})();
