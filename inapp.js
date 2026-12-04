/* helleroid.space · in-app browsers
   instagram, telegram, facebook, tiktok and others open links in their own small browser.
   there the world is heavy and some things (microphone, sound, memory) are cut short.
   this file notices that, asks the visitor to open the page in their real browser,
   and sets window.HS_INAPP so the pages can run lighter. add ?inapp to any address to test it. */
(function () {
  var ua = navigator.userAgent || '', Q = location.search;
  var app = /Instagram/i.test(ua) ? 'instagram'
    : /FBAN|FBAV|FB_IAB|FBIOS|FB4A/i.test(ua) ? 'facebook'
    : (window.TelegramWebviewProxy || /Telegram/i.test(ua)) ? 'telegram'
    : /BytedanceWebview|musical_ly|TikTok/i.test(ua) ? 'tiktok'
    : /LinkedInApp/i.test(ua) ? 'linkedin'
    : /Snapchat/i.test(ua) ? 'snapchat'
    : /\bLine\//.test(ua) ? 'line'
    : /Twitter/i.test(ua) ? 'x'
    : /[?&]inapp\b/.test(Q) ? 'this app' : '';
  if (!app) return;
  window.HS_INAPP = app;
  document.documentElement.classList.add('inapp');
  var android = /Android/i.test(ua), ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function show() {
    try { if (sessionStorage.getItem('hs_inapp_ok')) return; } catch (e) {}
    var uk = window.LANG === 'uk', name = app === 'this app' ? (uk ? 'цього застосунку' : 'this app') : app;
    var T = uk ? {
      say: 'ти у вбудованому браузері ' + name + '. щоб усе працювало повністю, відкрий helleroid.space у браузері телефона.',
      how: ios ? 'натисни ••• вгорі праворуч і обери «відкрити в зовнішньому браузері».' : 'натисни ••• вгорі праворуч і обери «відкрити в браузері».',
      chrome: 'відкрити в chrome', copy: 'скопіювати посилання', copied: 'скопійовано', close: 'закрити'
    } : {
      say: 'you are in the ' + name + ' browser. for the full experience, open helleroid.space in your phone’s browser.',
      how: ios ? 'tap ••• at the top right, then “open in external browser”.' : 'tap ••• at the top right, then “open in browser”.',
      chrome: 'open in chrome', copy: 'copy link', copied: 'copied', close: 'close'
    };
    var url = location.href.replace(/([?&])inapp\b&?/, '$1').replace(/[?&]$/, '');
    var css = document.createElement('style');
    css.textContent = '.hs-inapp{font:15px/1.4 "Cormorant Garamond",Georgia,serif;color:#ece6f4;background:rgba(18,10,26,.92);border:1px solid rgba(220,214,240,.32);border-radius:16px;padding:14px 16px;box-shadow:0 10px 40px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);text-align:left}'
      + '.hs-inapp.bar{position:fixed;left:10px;right:10px;top:calc(10px + env(safe-area-inset-top));z-index:99999;max-width:560px;margin:0 auto}'
      + '.hs-inapp.card{margin:14px auto 4px;max-width:440px}'
      + '.hs-inapp p{margin:0 0 6px}.hs-inapp small{display:block;opacity:.75;margin-bottom:10px}'
      + '.hs-inapp .b{display:flex;gap:8px;flex-wrap:wrap}.hs-inapp a,.hs-inapp button{font:inherit;font-size:15px;color:#ece6f4;background:none;border:1px solid rgba(220,214,240,.5);border-radius:999px;padding:7px 14px;min-height:40px;text-decoration:none;cursor:pointer}'
      + '.hs-inapp a.go{background:#e8f27c;color:#120a18;border-color:#e8f27c}.hs-inapp .x{margin-left:auto;border-color:transparent;opacity:.7}';
    document.head.appendChild(css);
    var box = document.createElement('div'), enter = document.getElementById('enter');
    box.className = 'hs-inapp ' + (enter ? 'card' : 'bar'); box.setAttribute('role', 'note');
    var h = '<p>' + T.say + '</p><small>' + T.how + '</small><div class="b">';
    if (android) h += '<a class="go" href="intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(url) + ';end">' + T.chrome + '</a>';
    h += '<button type="button" class="cp">' + T.copy + '</button><button type="button" class="x" aria-label="' + T.close + '">×</button></div>';
    box.innerHTML = h;
    box.querySelector('.cp').onclick = function () {
      var b = this, done = function () { b.textContent = T.copied; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fallback); else fallback();
      function fallback() { var i = document.createElement('input'); i.value = url; document.body.appendChild(i); i.select(); try { document.execCommand('copy'); done(); } catch (e) {} i.remove(); }
    };
    box.querySelector('.x').onclick = function () { box.remove(); try { sessionStorage.setItem('hs_inapp_ok', '1'); } catch (e) {} };
    if (enter) { var row = enter.querySelector('.row'); enter.insertBefore(box, row || null); } else document.body.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
