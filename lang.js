/* helleroid.space · english and ukrainian (and, on pages that carry them, more languages)
   visitors switch with en · uk (on the front page at the bottom, in the lab on the opening screen).
   a page can bring more languages by loading a file before this one that sets window.HS_MORE = {de: {...}, zh: {...}}
   (the sound space lab does: lab/lab-lang.js, deutsch, русский, español, italiano, 中文, 한국어).
   on pages without it, any other choice falls back to english.
   everyone starts in english. ukrainian opens when chosen (or with ?lang=uk in the link); the choice is remembered.
   to change a ukrainian text, edit it below. the ukrainian for the portals lives next to the english
   in data/portals.js, in each portal's uk: { ... }. */
(function(){
  var q = null, saved = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  try { saved = localStorage.getItem('helleroid-lang'); } catch (e) {}
  if (q === 'ua') q = 'uk';   // ua is how people say it, uk is the language code
  if (q === 'kr') q = 'ko'; if (q === 'cn') q = 'zh';
  var MORE = window.HS_MORE || {};
  var known = function(l){ return l === 'uk' || Object.prototype.hasOwnProperty.call(MORE, l); };
  var lang = q || saved || 'en';   // english first; another language when chosen
  if (!known(lang)) lang = 'en';
  if (q && known(q)) try { localStorage.setItem('helleroid-lang', lang); } catch (e) {}
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;

  var UK = {
    /* ---------- front page ---------- */
    '← step back through the portal': '← назад крізь портал',
    'helleroid on bandcamp': 'helleroid на bandcamp',
    /* ---------- about ---------- */
    '← helleroid space': '← helleroid space', 'path': 'шлях', 'releases': 'релізи', 'mixes': 'мікси', 'mentions': 'згадки', 'work with me': 'працювати зі мною', 'impressions': 'враження',
    'origin': 'звідки', 'based': 'де живе', 'name': 'ім’я', 'practice': 'практика', 'fields': 'поля', 'experiences': 'досвіди', 'the path': 'шлях', 'mixes & radio': 'мікси й радіо', 'moving image': 'рухоме зображення',
    'a non-linear map. the fields of my practice circle the source; every experience sits between the fields it touched. grow it from childhood to now, or read it in time.': 'нелінійна мапа. поля моєї практики кружляють довкола джерела; кожен досвід стоїть між полями, яких торкнувся. виростити її від дитинства до сьогодні або прочитати в часі.',
    '✶ constellation': '✶ сузір’я', '⟶ in time': '⟶ у часі', 'the source': 'джерело', 'grow': 'рости', 'stop': 'стоп', 'open': 'відкрити', 'field': 'поле', 'all': 'усе',
    'tap a star to open an experience, or a field to see what grew from it.': 'торкнись зірки, щоб відкрити досвід, або поля, щоб побачити, що з нього виросло.',
    'music on bandcamp. tap to listen and buy.': 'музика на bandcamp. торкнись, щоб слухати й купити.', 'live sets, mixes and shows.': 'живі сети, мікси й шоу.',
    'films, visualizers and visual work.': 'фільми, візуалізатори й візуальні роботи.', 'where helleroid was written about, announced or played.': 'де про helleroid писали, анонсували чи грали її музику.',
    'what i offer. write to me and we find the form together.': 'що я пропоную. напиши мені, і ми разом знайдемо форму.', 'write to helleroid': 'написати helleroid',
    'this world is in process. leave your impression: about the music, the art, the space, or what you would like to learn from me.': 'цей світ у процесі. залиш своє враження: про музику, мистецтво, простір або про те, чого хочеш у мене навчитися.',
    'your name (optional)': 'твоє ім’я (за бажанням)', 'your impression': 'твоє враження', 'send it to helleroid': 'надіслати helleroid',
    'helleroid space · test version · this page is a living cv and portfolio': 'helleroid space · тестова версія · ця сторінка — живе cv і портфоліо',
    'voice': 'голос', 'music & production': 'музика й продакшн', 'sound design': 'саунд-дизайн', 'body & movement': 'тіло й рух', 'ritual & listening': 'ритуал і слухання',
    'poetry & writing': 'поезія й письмо', 'drawing, painting, clay': 'малюнок, живопис, глина', 'architecture & space': 'архітектура й простір',
    'creative direction & film': 'креативна режисура й фільм', 'design, direction & film': 'дизайн, режисура й фільм', 'drawing, photography, clay': 'малюнок, фотографія, глина', 'fashion & style': 'мода й стиль',
    'observations': 'спостереження', 'what i see, make and live in. tap a picture to look closer.': 'що я бачу, створюю і в чому живу. торкнись картинки, щоб роздивитися ближче.', '× close': '× закрити', 'community & research': 'спільнота й дослідження', 'path, cv and work': 'шлях, cv і роботи',
    'work with helleroid': 'працювати з helleroid',
    /* ---------- mental_filter room ---------- */
    'three specimens': 'три зразки',
    'listen on bandcamp': 'слухати на bandcamp',
    'name your price · buy': 'своя ціна · купити',
    'press play in the glass. the music keeps playing while you walk through the other portals.': 'натисни ▶ у склі. музика грає далі, поки ти ходиш крізь інші портали.',
    'the cover moves with the sound': 'обкладинка рухається зі звуком',
    'field notes': 'польові нотатки',
    'cover': 'обкладинка',
    'drawing: flash 3000': 'малюнок: flash 3000',
    'render: prism': 'рендер: призма',
    'render: chrome loops': 'рендер: хромові петлі',
    'drawing: overlapping rings': 'малюнок: кола, що перетинаються',
    'play this track': 'грати цей трек',
    'filter the portals by frequency': 'фільтр порталів за частотами',
    'more': 'ще',
    'play': 'грати',
    'pause': 'пауза',
    'all': 'усі',
    'now sounding': 'зараз звучить',
    'listen on soundcloud': 'слухати на soundcloud',
    'listen and buy on bandcamp': 'слухати й купити на bandcamp',
    '▶ let it sound': '▶ нехай звучить',
    'open on soundcloud': 'відкрити на soundcloud',
    'listen on the station': 'слухати на станції',
    'drawing': 'малюнок',
    'intimate listening': 'інтимне слухання',
    'field recording': 'польові записи',
    'experimental': 'експериментальне',
    'ambient': 'ембієнт',
    'trip hop': 'тріп-хоп',
    'techno': 'техно',

    /* ---------- sound space lab ---------- */
    'back to helleroid space': 'назад до helleroid space',
    '← back to helleroid space': '← назад до helleroid space',
    'this is a test version': 'це тестова версія',
    'test': 'тест',
    'you': 'ти',
    // fx, eq, the line editor, who you are, full screen, the guide
    'fx · eq': 'fx · eq',
    'reverbs, dub delay, warmth and eq for everything': 'реверби, даб-делей, теплота й еквалайзер для всього',
    'choose who you are in the space': 'обери, ким ти є в просторі',
    'full screen': 'на весь екран', 'exit full screen': 'вийти з повного екрана',
    'rhythm, pulse and steps for this sound': 'ритм, пульс і кроки для цього звуку',
    'these shape everything you hear, on top of the space.': 'вони формують усе, що ти чуєш, поверх простору.',
    'reverb': 'реверб', 'off': 'вимк', 'deep space': 'глибокий космос', 'spring': 'пружина', 'plate': 'пластина', 'ice': 'лід',
    'amount': 'кількість', 'dub delay': 'даб-делей', 'feedback': 'повтори', 'warmth': 'теплота',
    'tape-like saturation, and the harsh top gently rolled off.': 'насичення, як на плівці, і різкий верх мʼяко прибраний.',
    'eq': 'eq', 'equaliser: drag the points': 'еквалайзер: тягни точки',
    'drag a point: left and right for the frequency, up and down to boost or cut. tap a point twice to set it flat.': 'тягни точку: ліворуч і праворуч змінює частоту, вгору й вниз підсилює чи прибирає. двічі торкнись точки, щоб вирівняти її.',
    'flat eq': 'рівний eq', 'low': 'низ', 'low mid': 'нижня середина', 'high mid': 'верхня середина', 'high': 'верх',
    'sub': 'саб', 'mid': 'середина', 'presence': 'присутність', 'air': 'повітря',
    'reverb amount': 'кількість реверба', 'delay amount': 'кількість делею', 'delay feedback': 'повтори делею',
    'rhythm': 'ритм', 'line': 'лінія', 'grid': 'сітка', 'random': 'випадково', 'steps': 'кроки', 'rhythm: steps': 'ритм: кроки',
    '16 steps make one bar. tap a step to switch it on or off.': '16 кроків складають один такт. торкнись кроку, щоб увімкнути чи вимкнути.',
    'follow the sound again': 'знову за звуком', 'remove this line': 'прибрати цю лінію', 'done': 'готово',
    'who are you': 'хто ти', 'body': 'тіло', 'resonance': 'резонанс', 'texture': 'текстура',
    'how this body colours sound, low to high': 'як це тіло забарвлює звук, від низу до верху',
    'every body hears the space in its own way: its size, its texture and what it is made of change how sound reaches you.': 'кожне тіло чує простір по-своєму: розмір, текстура й матеріал змінюють, як звук до тебе доходить.',
    'full screen, like an app': 'на весь екран, як застосунок',
    'put it on your phone': 'на телефон', 'install now': 'встановити',
    'made for phones, for now': 'поки що для телефонів', 'try it anyway': 'все одно спробувати',
    'the sound space lab is ready on phones. helleroid is still drawing the ipad version, with new graphics and sounds.': 'sound space lab уже готова на телефонах. версію для ipad helleroid ще малює, з новою графікою і звуками.',
    'iphone and ipad': 'iphone та ipad', ': tap the share button, then "add to home screen".': ': натисни «поділитися», потім «на початковий екран».',
    'android': 'android', ': open the browser menu, then "install app" or "add to home screen".': ': відкрий меню браузера, потім «встановити застосунок» або «додати на головний екран».',
    'the lab then opens from your home screen in full screen, without the browser bars, and keeps working offline.': 'тоді лабораторія відкривається з головного екрана на весь екран, без панелей браузера, і працює офлайн.',
    '1/8 t': '1/8 т', '1/4 t': '1/4 т', '3/16': '3/16', '3/8': '3/8', 'steps per bar': 'кроків у такті', 'the lines of this sound': 'лінії цього звуку',
    'tempo': 'темп', 'tune': 'висота', 'tune: higher or lower, in semitones. tap the number to go back to 0': 'висота: вище чи нижче, у півтонах. торкнись числа, щоб повернути 0', 'tune of the chosen sound in semitones': 'висота вибраного звуку в півтонах', 'tune in semitones': 'висота в півтонах', 'tempo in beats per minute': 'темп, ударів на хвилину',
    'these shape everything you hear, on top of the space. pick a reverb, add echoes, warm it up, then shape the frequencies.': 'вони формують усе, що ти чуєш, поверх простору. обери реверб, додай відлуння, зігрій звук, а тоді сформуй частоти.',
    'only the space itself': 'лише сам простір', 'a long dark bloom, about 7 seconds': 'довге темне розквітання, близько 7 секунд',
    'a drippy boing, like the spring in a guitar amp': 'краплисте «бойнг», як пружина в гітарному підсилювачі', 'smooth and dense, a classic studio plate': 'гладкий і щільний, класична студійна пластина',
    'cold and glassy, about 4 seconds': 'холодний і скляний, близько 4 секунд',
    'echoes in time with the tempo, darker with every repeat. at 0% it is off.': 'відлуння в такт із темпом, темніше з кожним повтором. на 0% вимкнено.',
    'drag a point: left and right for the frequency, up and down to boost or cut. tap a value below to set that band flat.': 'тягни точку: ліворуч і праворуч змінює частоту, вгору й вниз підсилює чи прибирає. торкнись значення нижче, щоб вирівняти цю смугу.',
    'guide': 'гід', 'this is me': 'це я', 'previous character': 'попередній персонаж', 'next character': 'наступний персонаж',
    '· tap your character to choose who you are: every body hears differently': '· торкнись свого персонажа, щоб обрати, ким ти є: кожне тіло чує по-своєму', 'skip': 'пропустити', 'next': 'далі', 'show me how it works': 'покажи, як це працює',
    // the new sounds and their groups
    '808': '808', 'low end': 'низи', 'chords': 'акорди', 'helleroid palette': 'палітра helleroid',
    'snare': 'малий', 'open hat': 'відкритий хет', 'cowbell': 'ковбел', 'tom': 'том', 'rim': 'рім',
    '808 snare': '808 малий', '808 clap': '808 клеп', '808 hat': '808 хет', '808 open hat': '808 відкритий хет', '808 cowbell': '808 ковбел', '808 tom': '808 том', '808 rim': '808 рім',
    'organ': 'орган', 'organ bass': 'органний бас', 'sub bass': 'саб-бас', 'pad': 'пед',
    'keys': 'клавіші', 'jazzy keys': 'джазові клавіші', 'dub chord': 'даб-акорд', 'aria': 'арія', 'dirty bass': 'брудний бас', 'guitar': 'гітара', 'wind': 'вітер', 'glitch': 'глітч',
    // the characters
    'hvl9000': 'hvl9000',
    'rec': 'запис', 'record a video of the space with its sound': 'записати відео простору з його звуком', 'your take': 'твій запис', 'choose a camera': 'обери камеру', 'the sound stays clean. the picture goes through the camera you pick.': 'звук лишається чистим. картинка проходить крізь камеру, яку ти обереш.', 'vhs camcorder': 'vhs-камера', 'the texture and you, tape colours, a date in the corner': 'текстура і ти, кольори плівки, дата в кутку', 'old phone': 'старий телефон', 'tiny pixels, few frames, an orange date': 'крихітні пікселі, мало кадрів, помаранчева дата', 'the whole plan': 'увесь план', 'everything on the screen, sharp': 'усе, що на екрані, чітко', 'save': 'зберегти', 'share': 'поділитися',
    'drums': 'ударні', 'melodic': 'мелодичні', 'vocals': 'вокал', 'yours': 'твої', 'sound categories': 'категорії звуків', 'bass intro': 'bass intro', 'tebe nema': 'tebe nema',
    'chops': 'шматочки', 'vocal chops': 'вокальні шматочки', 'record your voice': 'запиши свій голос', 'record your voice with the microphone': 'запиши свій голос мікрофоном',
    'sounds': 'звуки', '· drums, bass, melodic, vocals, nature, and yours': '· ударні, бас, мелодичні, вокал, природа і твої', '● record': '● запис', '· record your voice and put it in the space': '· запиши свій голос і постав його в простір',
    'every body resonates differently. every body hears something else.': 'кожне тіло резонує по-своєму. кожне тіло чує щось інше.',
    'kitten': 'кошеня', 'cry cat': 'плаксивий кіт', 'spiky': 'колючка', 'ninja': 'ніндзя', 'ufo': 'нло', 'fleur': 'лілія', 'flower': 'квітка',
    'naruto': 'нарутомакі', 'alien': 'прибулець', 'invader': 'загарбник', 'robot': 'робот', 'oni': 'оні', 'sparkle': 'іскра', 'planet': 'планета', 'phone': 'телефон',
    'the space': 'простір',
    'about the lab': 'про лабораторію',
    'the plan of the space. tap to place a sound, draw to make it travel, drag the ear to walk.': 'план простору. торкнись, щоб поставити звук, малюй, щоб він рухався, тягни вухо, щоб іти.',
    'the sound': 'звук',
    'the chosen sound': 'обраний звук',
    'volume': 'гучність',
    'volume of the chosen sound': 'гучність обраного звуку',
    'how this sound finds its rhythm: from your line, on the grid, or by chance': 'як цей звук знаходить ритм: з твоєї лінії, на сітці чи випадково',
    'how often this sound plays': 'як часто грає цей звук',
    'switch between headphones and speakers': 'перемкнути навушники й динаміки',
    'headphones': 'навушники',
    'speakers': 'динаміки',
    'wipe away lines you drew': 'стерти намальовані лінії',
    'eraser': 'гумка',
    'undo': 'назад',
    'clear': 'очистити',
    'how space shapes sound': 'як простір формує звук',
    'use a track or your voice from this device': 'взяти трек або свій голос із цього пристрою',
    '+ your sound': '+ твій звук',
    'helleroid is adding new sounds right now · which of her tracks would you love to play with? tell her on': 'helleroid зараз додає нові звуки · з якими її треками тобі хотілося б погратися? напиши їй в',
    'rhythm: line': 'ритм: лінія',
    'rhythm: grid': 'ритм: сітка',
    'rhythm: random': 'ритм: випадковий',
    'pulse': 'пульс',
    '1 bar': '1 такт',
    'nature': 'природа',
    'synth': 'синтезатор',
    // the sounds
    'kick': 'бочка', 'dub': 'даб', 'click': 'клік', 'rumble': 'гул',
    'kick dub': 'бочка даб', 'kick click': 'бочка клік', 'kick 808': 'бочка 808', 'kick digi': 'бочка digi', 'kick rumble': 'бочка гул',
    'hat': 'хет', 'clap': 'клеп', 'bass': 'бас', 'voice': 'голос', 'atmo': 'атмо',
    'long': 'довгий', 'short': 'короткий', 'deep': 'глибокий', 'slide': 'слайд', 'soft': 'мʼякий',
    'bass long': 'бас довгий', 'bass short': 'бас короткий', 'bass deep': 'бас глибокий', 'bass slide': 'бас слайд', 'bass soft': 'бас мʼякий',
    'bell': 'дзвін', 'drop': 'крапля', 'glass': 'скло', 'breath': 'подих', 'string': 'струна',
    'birds': 'птахи', 'wood': 'дерево', 'water': 'вода',
    // the spaces and their walls
    'clean': 'чистий', 'nothing added': 'нічого зайвого',
    'studio': 'студія', 'white cube': 'білий куб', 'concert hall': 'концертна зала', 'treated wood': 'оброблене дерево', 'white plaster': 'біла штукатурка', 'wood and velvet': 'дерево й оксамит',
    'chamber': 'камерна зала', 'hall': 'зала', 'cathedral': 'собор', 'tunnel': 'тунель', 'open field': 'відкрите поле',
    'dome': 'купол', 'silo': 'силосна вежа', 'cave': 'печера', 'canyon': 'каньйон', 'anechoic': 'безлунна камера', 'under water': 'під водою',
    'stone': 'камінь', 'metal': 'метал', 'no walls': 'без стін', 'stone dome': 'камʼяний купол', 'concrete': 'бетон',
    'rock': 'скеля', 'cliffs': 'скелі', 'foam wedges': 'поролонові клини',
    // opening screen
    'by helleroid · test version': 'від helleroid · тестова версія',
    'helleroid studied dance, architecture and music. this lab is where the three meet: the body draws, the space shapes, the sound unfolds.': 'helleroid вивчала танець, архітектуру й музику. у цій лабораторії вони зустрічаються: тіло малює, простір формує, звук розгортається.',
    'kicks': 'бочки',
    '· five kicks: dub, click, 808, digi and rumble': '· пʼять бочок: даб, клік, 808, digi і гул',
    "· hats, claps, bass, voice and atmosphere cut from helleroid's track, all in time at 136 bpm": '· хети, клепи, бас, голос і атмосфера, вирізані з треку helleroid, усе в такт на 136 bpm',
    "· long, short, deep, sliding and soft bass notes from helleroid's bass intro": '· довгі, короткі, глибокі, ковзні й мʼякі басові ноти з bass intro від helleroid',
    '· birds, wood and water, made live in your browser': '· птахи, дерево й вода, створені наживо у твоєму браузері',
    'tap': 'торкнись',
    '· place a sound somewhere in the space': '· постав звук будь-де в просторі',
    'draw': 'малюй',
    '· the sound travels along your gesture, at the speed you drew it': '· звук мандрує вздовж твого жесту з тією ж швидкістю',
    'drag the ear': 'тягни вухо',
    '· walk through the space and listen': '· іди крізь простір і слухай',
    'volume, rhythm, pulse': 'гучність, ритм, пульс',
    '· for each sound: how loud, whether it follows your line, the grid or chance, and how often it plays': '· для кожного звуку: наскільки гучно, чи йде він за твоєю лінією, сіткою чи випадком, і як часто грає',
    '· wipe away a line you drew': '· зітри намальовану лінію',
    '· bring a track or your voice and hear it in every space': '· принеси трек або свій голос і послухай його в кожному просторі',
    'change the space': 'зміни простір',
    '· hear how architecture changes sound': '· почуй, як архітектура змінює звук',
    '· start clean, then hear how architecture changes sound': '· почни з чистого звуку, а тоді почуй, як архітектура його змінює',
    'enter with headphones': 'увійти з навушниками',
    'enter with speakers': 'увійти з динаміками',
    'headphones make the space real: left, right, near and far. no sound? turn the volume up.': 'навушники роблять простір справжнім: ліворуч, праворуч, близько й далеко. немає звуку? додай гучності.',
    // about the lab
    'playing is how we learn, adults too. a well designed game lets you hear how sound grows in space and time, and from there, how to make your own music.': 'граючи, ми вчимося, і дорослі теж. добре продумана гра дає почути, як звук росте в просторі й часі, а звідти і як творити власну музику.',
    'helleroid believes creative practice is a way to explore ourselves, express ourselves and discover ourselves and the world. this is the seed of a creative interdisciplinary lab:': 'helleroid вірить, що творча практика допомагає досліджувати себе, виражати себе і відкривати себе та світ. з цього зерна росте творча міждисциплінарна лабораторія:',
    'performances where the audience plays the space': 'перформанси, де глядачі грають простором',
    'classes and workshops where people play their way into sound, alone and together': 'заняття й воркшопи, де люди через гру входять у звук, самі й разом',
    'partnerships with studios, music and tech companies who build the tools': 'партнерства зі студіями, музичними й технологічними компаніями, які створюють інструменти',
    'a test version, still growing. everything here is made live in your browser.': 'тестова версія, яка ще росте. усе тут створюється наживо у твоєму браузері.',
    'back to the space': 'назад до простору',
    // how space shapes sound
    'distance': 'відстань',
    ': further away, a sound gets quieter and darker, because air swallows the high tones first.': ': що далі, то звук тихіший і темніший, бо повітря першими ковтає високі тони.',
    'time': 'час',
    ': sound travels about 343 metres a second, so a far sound arrives later. move a sound quickly and its pitch bends as it comes and goes.': ': звук летить приблизно 343 метри за секунду, тож далекий звук приходить пізніше. рухай звук швидко, і його висота вигинається, коли він наближається й віддаляється.',
    'echo': 'відлуння',
    ': walls throw the sound back. close sounds are mostly direct, far ones are mostly echo.': ': стіни відкидають звук назад. близькі звуки здебільшого прямі, далекі здебільшого відлуння.',
    'size': 'розмір',
    ': the bigger the space, the longer the tail. a chamber rings for half a second, a cathedral for six.': ': що більший простір, то довше звук тягнеться. камерна зала звучить пів секунди, собор шість.',
    'walls': 'стіни',
    ': wood and fabric soften the echo, stone and metal keep it bright. a long narrow tunnel answers with fast repeats.': ': дерево й тканина помʼякшують відлуння, камінь і метал тримають його яскравим. довгий вузький тунель відповідає швидкими повторами.',
    'your ears': 'твої вуха',
    ': a sound on the left reaches the left ear a little sooner and louder. with headphones you hear the direction.': ': звук ліворуч доходить до лівого вуха трохи раніше й гучніше. у навушниках ти чуєш напрямок.',
    'round spaces': 'круглі простори',
    ': a curved wall gathers the sound back towards the middle, so a dome answers with echoes that return to the centre. in some round halls a whisper along the wall travels all the way around.': ': вигнута стіна збирає звук назад до середини, тож купол відповідає відлунням, що повертається в центр. у деяких круглих залах шепіт уздовж стіни обходить усе коло.',
    'a silo': 'силосна вежа',
    ': a hard concrete cylinder rings at its own tones and holds a sound for many seconds.': ': твердий бетонний циліндр дзвенить власними тонами й тримає звук багато секунд.',
    'a cave': 'печера',
    ': uneven rock scatters the sound into scattered, darker echoes.': ': нерівна скеля розсипає звук на розкидані, темніші відлуння.',
    'a canyon': 'каньйон',
    ': distant cliffs send back separate echoes you can count, more than a third of a second later.': ': далекі скелі повертають окремі відлуння, які можна порахувати, більш ніж за третину секунди.',
    ': foam wedges on every wall swallow almost all echo. what is left is only the sound itself, close and strange.': ': поролонові клини на кожній стіні ковтають майже все відлуння. лишається тільки сам звук, близький і дивний.',
    ': sound travels about 1,480 metres a second, more than four times faster than in air, and arrives muffled.': ': звук летить приблизно 1480 метрів за секунду, більш ніж учетверо швидше, ніж у повітрі, і приходить приглушеним.',
    'the rings on the plan show the sound spreading, slowed down so you can see it.': 'кола на плані показують, як звук розходиться, сповільнено, щоб його було видно.',
    // messages
    'loading the sounds of tebe nema…': 'завантажую звуки tebe nema…',
    'tebe nema is ready: tap to place a sound, draw to make it play in time along your line': 'tebe nema готова: торкнись, щоб поставити звук, малюй, щоб він грав у такт уздовж твоєї лінії',
    'the tebe nema sounds could not load. the synth sounds still work.': 'звуки tebe nema не завантажились. синтезатор працює.',
    'this file could not be opened. try an mp3, m4a or wav.': 'цей файл не відкривається. спробуй mp3, m4a або wav.',
    'sound could not start in this browser.': 'звук не запускається в цьому браузері.',
    'tap to place a sound, draw to make it travel, drag the ear to walk': 'торкнись, щоб поставити звук, малюй, щоб він рухався, тягни вухо, щоб іти'
  };

  var D = lang === 'uk' ? UK : (MORE[lang] || {});
  var has = function(k){ return Object.prototype.hasOwnProperty.call(D, k); };
  window.LANG = lang;
  window.tr = function(s){ return lang !== 'en' && has(s) ? D[s] : s; };
  window.setLang = function(l){
    try { localStorage.setItem('helleroid-lang', l); } catch (e) {}
    var u = new URL(location.href); u.searchParams.set('lang', l); location.replace(u.href);
  };
  // the portals: each one may carry uk: { title, when, by, line, text, links, episodes }
  window.ukPortals = function(list){
    if (lang !== 'uk') return;
    (list || []).forEach(function(p){
      var u = p.uk; if (!u) return;
      ['title', 'when', 'by', 'line', 'text', 'story', 'notes'].forEach(function(k){ if (u[k] != null) p[k] = u[k]; });
      ['links', 'episodes'].forEach(function(k){ if (u[k] && p[k]) u[k].forEach(function(x, i){ if (p[k][i]) for (var f in x) p[k][i][f] = x[f]; }); });
    });
  };
  if (lang === 'en') return;

  // every text and label on the page whose english is in the list above turns into the chosen language, also when it appears later
  var ATTR = ['title', 'aria-label', 'alt', 'placeholder'];
  function el(n){
    for (var i = 0; i < ATTR.length; i++){ var v = n.getAttribute(ATTR[i]); if (v && has(v.trim()) && D[v.trim()] !== v) n.setAttribute(ATTR[i], D[v.trim()]); }
  }
  function walk(n){
    if (n.nodeType === 3){ var v = n.nodeValue, k = v.trim(); if (k && has(k)){ var nv = v.replace(k, D[k]); if (nv !== v) n.nodeValue = nv; } return; }   // writing the same text again would wake the observer forever
    if (n.nodeType !== 1 || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
    el(n); for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  document.addEventListener('DOMContentLoaded', function(){
    walk(document.body);
    new MutationObserver(function(ms){
      ms.forEach(function(m){
        if (m.type === 'childList') m.addedNodes.forEach(walk);
        else if (m.type === 'characterData') walk(m.target);
        else if (m.target.nodeType === 1) el(m.target);
      });
    }).observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR});
  });
})();
