/* helleroid.space · the languages of the synthesizers (existenza, elementa) and their test page (/synths/)
   english is where every text starts. the other seven live here, one row per phrase:
       'english': ['deutsch', 'русский', 'українська', 'español', 'italiano', '中文', '한국어'],
   to change a translation, change it in its row. to add a phrase, add a row (the english must match the page exactly).
   sound names and room names (glass orbit, red room, embers…) stay as they are, like track titles.
   the choice is remembered (the same key as the rest of the site) and can be given in a link: ?lang=de, ?lang=ua, ?lang=zh…
   first written by claude on 2 jan 2027. native speakers, please check and correct. */
(function () {
  var L = ['en', 'de', 'ru', 'uk', 'es', 'it', 'zh', 'ko'];
  var LABEL = {en: 'en', de: 'de', ru: 'ru', uk: 'ua', es: 'es', it: 'it', zh: '中文', ko: '한국어'};
  var NAME = {en: 'english', de: 'deutsch', ru: 'русский', uk: 'українська', es: 'español', it: 'italiano', zh: '中文', ko: '한국어'};

  var T = {
    /* ---------- the two synthesizers: intro ---------- */
    'a synthesizer of the elements. each one has its own body, its own room and its own breath, and it moves with what you play.': [
      'ein synthesizer der elemente. jedes hat seinen eigenen körper, seinen eigenen raum und seinen eigenen atem, und es bewegt sich mit dem, was du spielst.',
      'синтезатор стихий. у каждой своё тело, своя комната и своё дыхание, и она движется вместе с тем, что ты играешь.',
      'синтезатор стихій. кожна має своє тіло, свою кімнату і свій подих, і вона рухається разом із тим, що ти граєш.',
      'un sintetizador de los elementos. cada uno tiene su propio cuerpo, su propia sala y su propio aliento, y se mueve con lo que tocas.',
      'un sintetizzatore degli elementi. ognuno ha il suo corpo, la sua stanza e il suo respiro, e si muove con quello che suoni.',
      '元素的合成器。每一种元素都有自己的身体、自己的房间和自己的呼吸，并随着你的演奏而律动。',
      '원소의 신시사이저. 원소마다 자기만의 몸과 방과 숨이 있고, 연주하는 대로 움직여요.'],
    'a synthesizer you can see through. the sound falls from the source into the room, and you can touch every layer it passes.': [
      'ein synthesizer, durch den du hindurchsehen kannst. der klang fällt von der quelle in den raum, und du kannst jede schicht berühren, durch die er fällt.',
      'синтезатор, сквозь который видно. звук падает из источника в комнату, и ты можешь коснуться каждого слоя, через который он проходит.',
      'синтезатор, крізь який видно. звук падає з джерела в кімнату, і ти можеш торкнутися кожного шару, крізь який він проходить.',
      'un sintetizador a través del cual puedes ver. el sonido cae de la fuente a la sala, y puedes tocar cada capa por la que pasa.',
      'un sintetizzatore attraverso cui puoi vedere. il suono cade dalla sorgente nella stanza, e puoi toccare ogni strato che attraversa.',
      '一台可以看透的合成器。声音从源头落入房间，你可以触碰它经过的每一层。',
      '속이 들여다보이는 신시사이저. 소리는 근원에서 방으로 떨어지고, 지나가는 모든 층을 만질 수 있어요.'],
    'strings': ['saiten', 'струны', 'струни', 'cuerdas', 'corde', '琴弦', '현'],
    '· touch, slide, higher is brighter': ['· berühren, gleiten, höher ist heller', '· касайся, скользи, выше — ярче', '· торкайся, ковзай, вище — яскравіше', '· toca, desliza, más arriba es más brillante', '· tocca, scivola, più in alto è più luminoso', '· 触碰，滑动，越高越亮', '· 터치, 슬라이드, 위로 갈수록 밝게'],
    'small pixels': ['kleine pixel', 'маленькие пиксели', 'маленькі пікселі', 'píxeles pequeños', 'piccoli pixel', '小像素', '작은 픽셀'],
    '· fire, water, earth, air, aether': ['· feuer, wasser, erde, luft, äther', '· огонь, вода, земля, воздух, эфир', '· вогонь, вода, земля, повітря, ефір', '· fuego, agua, tierra, aire, éter', '· fuoco, acqua, terra, aria, etere', '· 火、水、土、风、以太', '· 불, 물, 흙, 공기, 에테르'],
    'the word beside them': ['das wort daneben', 'слово рядом с ними', 'слово поруч із ними', 'la palabra a su lado', 'la parola accanto', '旁边的词', '옆의 단어'],
    '· the background': ['· der hintergrund', '· фон', '· тло', '· el fondo', '· lo sfondo', '· 背景', '· 배경'],
    'the creature': ['das wesen', 'существо', 'істота', 'la criatura', 'la creatura', '生灵', '생명체'],
    '· drag to shape the sound, tap to change it': ['· ziehen formt den klang, tippen verwandelt es', '· тяни, чтобы лепить звук, коснись, чтобы сменить его', '· тягни, щоб ліпити звук, торкнись, щоб змінити її', '· arrastra para dar forma al sonido, toca para cambiarla', '· trascina per dare forma al suono, tocca per cambiarla', '· 拖动来塑造声音，轻点来变换它', '· 드래그해서 소리를 빚고, 탭해서 바꾸기'],
    'hold': ['halten', 'удержать', 'тримати', 'sostener', 'tieni', '保持', '홀드'],
    '· keeps the notes': ['· hält die töne', '· держит ноты', '· тримає ноти', '· mantiene las notas', '· tiene le note', '· 让音符留住', '· 음을 붙잡아 둬요'],
    'big round pixel': ['großes rundes pixel', 'большой круглый пиксель', 'великий круглий піксель', 'píxel grande y redondo', 'grande pixel rotondo', '大圆像素', '큰 둥근 픽셀'],
    '· every knob': ['· jeder regler', '· каждая ручка', '· кожна ручка', '· cada perilla', '· ogni manopola', '· 每一个旋钮', '· 모든 노브'],
    'layers': ['schichten', 'слои', 'шари', 'capas', 'strati', '层', '레이어'],
    '· drag sideways, up and down': ['· seitwärts, hoch und runter ziehen', '· тяни в стороны, вверх и вниз', '· тягни вбік, угору й униз', '· arrastra de lado, arriba y abajo', '· trascina di lato, su e giù', '· 左右、上下拖动', '· 옆으로, 위아래로 드래그'],
    'rhythm': ['rhythmus', 'ритм', 'ритм', 'ritmo', 'ritmo', '节奏', '리듬'],
    '· from cold wave to psytrance': ['· von cold wave bis psytrance', '· от cold wave до psytrance', '· від cold wave до psytrance', '· de cold wave a psytrance', '· dalla cold wave alla psytrance', '· 从 cold wave 到 psytrance', '· cold wave에서 psytrance까지'],
    '+ your sound': ['+ dein klang', '+ твой звук', '+ твій звук', '+ tu sonido', '+ il tuo suono', '+ 你的声音', '+ 내 소리'],
    '· becomes the terrain': ['· wird zum gelände', '· становится рельефом', '· стає рельєфом', '· se vuelve terreno', '· diventa il terreno', '· 变成地形', '· 지형이 돼요'],
    'record': ['aufnehmen', 'запись', 'запис', 'grabar', 'registra', '录制', '녹화'],
    '· a film of the layers, and the sound': ['· ein film der schichten, und der klang', '· фильм слоёв и звук', '· фільм шарів і звук', '· una película de las capas, y el sonido', '· un film degli strati, e il suono', '· 层的影片，还有声音', '· 레이어의 영상과 소리'],
    '· a film of the creature, and the sound': ['· ein film des wesens, und der klang', '· фильм существа и звук', '· фільм істоти і звук', '· una película de la criatura, y el sonido', '· un film della creatura, e il suono', '· 生灵的影片，还有声音', '· 생명체의 영상과 소리'],
    'round pixel': ['rundes pixel', 'круглый пиксель', 'круглий піксель', 'píxel redondo', 'pixel rotondo', '圆像素', '둥근 픽셀'],
    'put it on your phone': ['aufs handy holen', 'на телефон', 'на телефон', 'llévalo a tu teléfono', 'mettilo sul telefono', '放到你的手机上', '휴대폰에 담기'],
    'start the sound': ['klang starten', 'включить звук', 'увімкнути звук', 'empezar el sonido', 'avvia il suono', '开始发声', '소리 시작'],

    /* ---------- as an app ---------- */
    'as an app': ['als app', 'как приложение', 'як застосунок', 'como app', 'come app', '作为应用', '앱으로'],
    'iphone and ipad': ['iphone und ipad', 'iphone и ipad', 'iphone і ipad', 'iphone y ipad', 'iphone e ipad', 'iphone 和 ipad', 'iphone과 ipad'],
    '· open this page in safari, tap the share button, then "add to home screen".': [
      '· öffne diese seite in safari, tippe auf teilen, dann „zum home-bildschirm“.',
      '· открой эту страницу в safari, нажми «поделиться», затем «на экран „домой“».',
      '· відкрий цю сторінку в safari, натисни «поширити», потім «на початковий екран».',
      '· abre esta página en safari, toca el botón compartir y luego "añadir a pantalla de inicio".',
      '· apri questa pagina in safari, tocca il pulsante condividi, poi "aggiungi alla schermata home".',
      '· 在 safari 中打开此页，点分享按钮，再选“添加到主屏幕”。',
      '· 이 페이지를 safari에서 열고 공유 버튼을 누른 뒤 "홈 화면에 추가"를 고르세요.'],
    '· open the browser menu, then "install app" or "add to home screen".': [
      '· öffne das browsermenü, dann „app installieren“ oder „zum startbildschirm hinzufügen“.',
      '· открой меню браузера, затем «установить приложение» или «добавить на главный экран».',
      '· відкрий меню браузера, потім «встановити застосунок» або «додати на головний екран».',
      '· abre el menú del navegador y luego "instalar app" o "añadir a la pantalla de inicio".',
      '· apri il menu del browser, poi "installa app" o "aggiungi a schermata home".',
      '· 打开浏览器菜单，再选“安装应用”或“添加到主屏幕”。',
      '· 브라우저 메뉴를 열고 "앱 설치" 또는 "홈 화면에 추가"를 고르세요.'],
    'it then opens from its own icon, full screen, and also works offline.': [
      'dann öffnet es sich mit eigenem symbol, im vollbild, und funktioniert auch offline.',
      'потом оно открывается со своей иконки, на весь экран, и работает без интернета.',
      'потім він відкривається зі своєї іконки, на весь екран, і працює без інтернету.',
      'luego se abre desde su propio icono, a pantalla completa, y también funciona sin conexión.',
      'poi si apre dalla sua icona, a schermo intero, e funziona anche offline.',
      '之后它会从自己的图标全屏打开，也能离线使用。',
      '그러면 자기 아이콘으로 전체 화면에서 열리고, 오프라인에서도 돼요.'],
    'install now': ['jetzt installieren', 'установить', 'встановити', 'instalar ahora', 'installa ora', '立即安装', '지금 설치'],
    'back': ['zurück', 'назад', 'назад', 'volver', 'indietro', '返回', '뒤로'],

    /* ---------- panels ---------- */
    'knobs': ['regler', 'ручки', 'ручки', 'perillas', 'manopole', '旋钮', '노브'],
    'back to playing': ['zurück zum spielen', 'назад к игре', 'назад до гри', 'volver a tocar', 'torna a suonare', '回去演奏', '연주로 돌아가기'],
    'our letters': ['unsere schrift', 'наши буквы', 'наші літери', 'nuestras letras', 'le nostre lettere', '我们的字体', '우리 글자'],
    'hang your own photo there': ['dein eigenes foto aufhängen', 'повесить туда своё фото', 'повісити туди своє фото', 'cuelga ahí tu propia foto', 'appendi lì una tua foto', '挂上你自己的照片', '내 사진 걸기'],
    'letters': ['schrift', 'буквы', 'літери', 'letras', 'lettere', '字体', '글자'],
    'sounds': ['klänge', 'звуки', 'звуки', 'sonidos', 'suoni', '音色', '사운드'],
    'choose a sound': ['klang wählen', 'выбрать звук', 'обрати звук', 'elige un sonido', 'scegli un suono', '选择音色', '사운드 고르기'],
    'sounds to start from': ['klänge zum anfangen', 'звуки для начала', 'звуки для початку', 'sonidos para empezar', 'suoni da cui partire', '起步的音色', '시작할 사운드'],
    'next sound': ['nächster klang', 'следующий звук', 'наступний звук', 'siguiente sonido', 'suono successivo', '下一个音色', '다음 사운드'],
    'sound before': ['klang davor', 'предыдущий звук', 'попередній звук', 'sonido anterior', 'suono precedente', '上一个音色', '이전 사운드'],
    'root and scale': ['grundton und skala', 'тоника и лад', 'тоніка і лад', 'tónica y escala', 'tonica e scala', '主音与音阶', '근음과 스케일'],
    'root note and scale': ['grundton und skala', 'тоника и лад', 'тоніка і лад', 'tónica y escala', 'tonica e scala', '主音与音阶', '근음과 스케일'],
    'root note': ['grundton', 'тоника', 'тоніка', 'tónica', 'tonica', '主音', '근음'],
    'scale': ['skala', 'лад', 'лад', 'escala', 'scala', '音阶', '스케일'],
    'minor': ['moll', 'минор', 'мінор', 'menor', 'minore', '小调', '단음계'],
    'natural minor': ['natürliches moll', 'натуральный минор', 'натуральний мінор', 'menor natural', 'minore naturale', '自然小调', '자연 단음계'],
    'major': ['dur', 'мажор', 'мажор', 'mayor', 'maggiore', '大调', '장음계'],
    'minor pentatonic': ['moll-pentatonik', 'минорная пентатоника', 'мінорна пентатоніка', 'pentatónica menor', 'pentatonica minore', '小调五声', '단조 펜타토닉'],
    'dorian': ['dorisch', 'дорийский', 'дорійський', 'dórico', 'dorica', '多利亚', '도리안'],
    'phrygian': ['phrygisch', 'фригийский', 'фригійський', 'frigio', 'frigia', '弗里几亚', '프리지안'],
    'whole tone': ['ganzton', 'целотонный', 'цілотоновий', 'tonos enteros', 'esatonale', '全音阶', '온음음계'],

    /* ---------- recording ---------- */
    'your recording': ['deine aufnahme', 'твоя запись', 'твій запис', 'tu grabación', 'la tua registrazione', '你的录音', '내 녹음'],
    'save the film': ['film speichern', 'сохранить фильм', 'зберегти фільм', 'guardar la película', 'salva il film', '保存影片', '영상 저장'],
    'save the sound': ['klang speichern', 'сохранить звук', 'зберегти звук', 'guardar el sonido', 'salva il suono', '保存声音', '소리 저장'],
    'back to the instrument': ['zurück zum instrument', 'назад к инструменту', 'назад до інструмента', 'volver al instrumento', 'torna allo strumento', '回到乐器', '악기로 돌아가기'],
    'stop': ['stopp', 'стоп', 'стоп', 'parar', 'stop', '停止', '정지'],
    'stop recording': ['aufnahme stoppen', 'остановить запись', 'зупинити запис', 'parar la grabación', 'ferma la registrazione', '停止录制', '녹화 멈추기'],
    'recording': ['aufnahme', 'запись', 'запис', 'grabando', 'registrazione', '录制中', '녹화 중'],
    'format of the recording': ['format der aufnahme', 'формат записи', 'формат запису', 'formato de la grabación', 'formato della registrazione', '录制格式', '녹화 형식'],
    'film': ['film', 'фильм', 'фільм', 'película', 'film', '影片', '영상'],
    'sound': ['klang', 'звук', 'звук', 'sonido', 'suono', '声音', '소리'],
    'done': ['fertig', 'готово', 'готово', 'listo', 'fatto', '完成', '완료'],
    'not saved yet. your recording is still here.': ['noch nicht gespeichert. deine aufnahme ist noch da.', 'ещё не сохранено. твоя запись всё ещё здесь.', 'ще не збережено. твій запис досі тут.', 'aún no se ha guardado. tu grabación sigue aquí.', 'non ancora salvato. la tua registrazione è ancora qui.', '还没有保存。你的录音还在这里。', '아직 저장되지 않았어요. 녹음은 여기 그대로 있어요.'],
    'recording did not start in this browser': ['die aufnahme hat in diesem browser nicht begonnen', 'запись не началась в этом браузере', 'запис не почався в цьому браузері', 'la grabación no empezó en este navegador', 'la registrazione non è partita in questo browser', '录制无法在这个浏览器中开始', '이 브라우저에서는 녹화가 시작되지 않았어요'],
    'saving did not work. please try once more.': ['speichern hat nicht geklappt. bitte versuch es noch einmal.', 'сохранить не получилось. попробуй ещё раз.', 'зберегти не вдалося. спробуй ще раз.', 'no se pudo guardar. inténtalo otra vez.', 'il salvataggio non è riuscito. riprova.', '保存没有成功。请再试一次。', '저장하지 못했어요. 한 번 더 해 보세요.'],
    'sound could not start in this browser.': ['der klang konnte in diesem browser nicht starten.', 'звук не смог включиться в этом браузере.', 'звук не зміг увімкнутися в цьому браузері.', 'el sonido no pudo empezar en este navegador.', 'il suono non è riuscito a partire in questo browser.', '声音无法在这个浏览器中启动。', '이 브라우저에서는 소리를 시작할 수 없었어요.'],
    'this app cannot save files. open the page in a browser.': ['diese app kann keine dateien speichern. öffne die seite in einem browser.', 'это приложение не может сохранять файлы. открой страницу в браузере.', 'цей застосунок не може зберігати файли. відкрий сторінку в браузері.', 'esta app no puede guardar archivos. abre la página en un navegador.', 'questa app non può salvare file. apri la pagina in un browser.', '这个应用不能保存文件。请在浏览器中打开这个页面。', '이 앱은 파일을 저장할 수 없어요. 브라우저에서 페이지를 열어 주세요.'],
    'this file could not be opened. try an mp3, m4a or wav.': ['diese datei ließ sich nicht öffnen. versuch mp3, m4a oder wav.', 'этот файл не открылся. попробуй mp3, m4a или wav.', 'цей файл не відкрився. спробуй mp3, m4a або wav.', 'este archivo no se pudo abrir. prueba un mp3, m4a o wav.', 'questo file non si è aperto. prova un mp3, m4a o wav.', '这个文件打不开。试试 mp3、m4a 或 wav。', '이 파일을 열 수 없어요. mp3, m4a, wav를 써 보세요.'],
    'this picture could not be opened': ['dieses bild ließ sich nicht öffnen', 'эта картинка не открылась', 'ця картинка не відкрилася', 'esta imagen no se pudo abrir', 'questa immagine non si è aperta', '这张图片打不开', '이 사진을 열 수 없어요'],

    /* ---------- the bar and the rhythm ---------- */
    'one octave down': ['eine oktave runter', 'на октаву ниже', 'на октаву нижче', 'una octava abajo', "un'ottava giù", '降低一个八度', '한 옥타브 아래'],
    'one octave up': ['eine oktave hoch', 'на октаву выше', 'на октаву вище', 'una octava arriba', "un'ottava su", '升高一个八度', '한 옥타브 위'],
    'load your own sound': ['eigenen klang laden', 'загрузить свой звук', 'завантажити свій звук', 'carga tu propio sonido', 'carica un tuo suono', '载入你自己的声音', '내 소리 불러오기'],
    'play the rhythm': ['rhythmus spielen', 'играть ритм', 'грати ритм', 'tocar el ritmo', 'suona il ritmo', '播放节奏', '리듬 재생'],
    'stop the rhythm': ['rhythmus stoppen', 'остановить ритм', 'зупинити ритм', 'parar el ritmo', 'ferma il ritmo', '停止节奏', '리듬 멈추기'],
    'clear': ['leeren', 'очистить', 'очистити', 'borrar', 'cancella', '清除', '지우기'],
    'tempo': ['tempo', 'темп', 'темп', 'tempo', 'tempo', '拍速', '템포'],
    'blend': ['mischung', 'смесь', 'суміш', 'mezcla', 'miscela', '混合', '블렌드'],
    'paint the steps': ['schritte malen', 'рисовать шаги', 'малювати кроки', 'pintar los pasos', 'dipingi i passi', '绘制步进', '스텝 그리기'],
    'undo the steps you drew': ['gemalte schritte zurücknehmen', 'отменить нарисованные шаги', 'скасувати намальовані кроки', 'deshacer los pasos que dibujaste', 'annulla i passi disegnati', '撤销画出的步进', '그린 스텝 되돌리기'],
    'sixteen steps for kick, bass, snare and hat. tap or paint to switch steps.': [
      'sechzehn schritte für kick, bass, snare und hi-hat. tippen oder malen schaltet sie um.',
      'шестнадцать шагов для бочки, баса, малого барабана и хэта. нажимай или рисуй, чтобы переключать шаги.',
      'шістнадцять кроків для бочки, басу, малого барабана і хету. натискай або малюй, щоб перемикати кроки.',
      'dieciséis pasos para bombo, bajo, caja y hi-hat. toca o pinta para cambiar los pasos.',
      'sedici passi per cassa, basso, rullante e hi-hat. tocca o dipingi per cambiare i passi.',
      '底鼓、贝斯、军鼓和踩镲的十六个步进。轻点或涂画来切换。',
      '킥, 베이스, 스네어, 하이햇을 위한 열여섯 스텝. 탭하거나 그려서 바꾸세요.'],
    'kick': ['kick', 'бочка', 'бочка', 'bombo', 'cassa', '底鼓', '킥'],
    'bass': ['bass', 'бас', 'бас', 'bajo', 'basso', '贝斯', '베이스'],
    'snare': ['snare', 'малый', 'малий', 'caja', 'rullante', '军鼓', '스네어'],
    'hat': ['hi-hat', 'хэт', 'хет', 'hi-hat', 'hi-hat', '踩镲', '하이햇'],
    'your': ['dein', 'твой', 'твій', 'tu', 'il tuo', '你的', '내'],

    /* ---------- the picture and its layers ---------- */
    'source': ['quelle', 'источник', 'джерело', 'fuente', 'sorgente', '源头', '근원'],
    'spectrum': ['spektrum', 'спектр', 'спектр', 'espectro', 'spettro', '频谱', '스펙트럼'],
    'terrain': ['gelände', 'рельеф', 'рельєф', 'terreno', 'terreno', '地形', '지형'],
    'weather': ['wetter', 'погода', 'погода', 'clima', 'meteo', '天气', '날씨'],
    'room': ['raum', 'комната', 'кімната', 'sala', 'stanza', '房间', '방'],
    'overtones': ['obertöne', 'обертоны', 'обертони', 'armónicos', 'armonici', '泛音', '배음'],
    'grains': ['körner', 'зёрна', 'зерна', 'granos', 'grani', '颗粒', '그레인'],
    'drag a layer': ['zieh eine schicht', 'потяни слой', 'потягни шар', 'arrastra una capa', 'trascina uno strato', '拖动一层', '레이어를 드래그'],
    'five layers of the sound. drag a layer sideways or up and down to shape it. every value is also a slider under the round symbol.': [
      'fünf schichten des klangs. zieh eine schicht seitwärts oder hoch und runter, um sie zu formen. jeder wert ist auch ein schieberegler unter dem runden symbol.',
      'пять слоёв звука. тяни слой в стороны или вверх и вниз, чтобы лепить его. каждое значение есть и ползунком под круглым символом.',
      'п’ять шарів звуку. тягни шар убік або вгору й униз, щоб ліпити його. кожне значення є й повзунком під круглим символом.',
      'cinco capas del sonido. arrastra una capa de lado o arriba y abajo para darle forma. cada valor también es un deslizador bajo el símbolo redondo.',
      'cinque strati del suono. trascina uno strato di lato o su e giù per dargli forma. ogni valore è anche un cursore sotto il simbolo rotondo.',
      '声音的五层。左右或上下拖动一层来塑造它。每个数值也是圆形符号下的滑块。',
      '소리의 다섯 레이어. 레이어를 옆으로 또는 위아래로 드래그해 모양을 만드세요. 모든 값은 둥근 기호 아래 슬라이더로도 있어요.'],
    'the shape of every note. drag the left handle for the fade in, the line in the middle for the loudness, the right handle for the fade out. all three are also sliders under the round symbol.': [
      'die form jedes tons. zieh den linken griff für das einblenden, die linie in der mitte für die lautstärke, den rechten griff für das ausklingen. alle drei sind auch schieberegler unter dem runden symbol.',
      'форма каждой ноты. левая ручка — нарастание, линия посередине — громкость, правая ручка — затухание. все три есть и ползунками под круглым символом.',
      'форма кожної ноти. ліва ручка — наростання, лінія посередині — гучність, права ручка — згасання. усі три є й повзунками під круглим символом.',
      'la forma de cada nota. arrastra el asa izquierda para la entrada, la línea del medio para el volumen, el asa derecha para la salida. las tres también son deslizadores bajo el símbolo redondo.',
      "la forma di ogni nota. trascina la maniglia sinistra per l'attacco, la linea al centro per il volume, la maniglia destra per la coda. tutti e tre sono anche cursori sotto il simbolo rotondo.",
      '每个音的形状。拖左边的把手调渐入，中间的线调响度，右边的把手调渐出。三者也都是圆形符号下的滑块。',
      '모든 음의 모양. 왼쪽 손잡이는 페이드 인, 가운데 선은 음량, 오른쪽 손잡이는 페이드 아웃. 셋 다 둥근 기호 아래 슬라이더로도 있어요.'],
    'the strings. touch to play, slide to glide, higher on the string is brighter. on a computer: keys a to l.': [
      'die saiten. berühren spielt, gleiten zieht den ton, weiter oben auf der saite ist heller. am computer: tasten a bis l.',
      'струны. касайся, чтобы играть, скользи, чтобы вести звук, выше на струне — ярче. на компьютере: клавиши от a до l.',
      'струни. торкайся, щоб грати, ковзай, щоб вести звук, вище на струні — яскравіше. на комп’ютері: клавіші від a до l.',
      'las cuerdas. toca para sonar, desliza para ligar, más arriba en la cuerda es más brillante. con teclado: teclas de la a a la l.',
      'le corde. tocca per suonare, scivola per legare, più in alto sulla corda è più luminoso. con la tastiera: tasti dalla a alla l.',
      '琴弦。触碰即弹奏，滑动即滑音，弦上越高越亮。在电脑上：键盘 a 到 l。',
      '현. 터치하면 연주, 미끄러지면 글라이드, 현의 위쪽일수록 밝아요. 컴퓨터에서는 a부터 l까지의 키.'],

    /* ---------- elementa: elements, creatures, the note's shape ---------- */
    'element': ['element', 'стихия', 'стихія', 'elemento', 'elemento', '元素', '원소'],
    'its body': ['sein körper', 'её тело', 'її тіло', 'su cuerpo', 'il suo corpo', '它的身体', '그 몸'],
    'its breath': ['sein atem', 'её дыхание', 'її подих', 'su aliento', 'il suo respiro', '它的呼吸', '그 숨'],
    'place': ['ort', 'место', 'місце', 'lugar', 'luogo', '地点', '장소'],
    'rooms of the elements': ['räume der elemente', 'комнаты стихий', 'кімнати стихій', 'salas de los elementos', 'stanze degli elementi', '元素的房间', '원소의 방들'],
    'next background': ['nächster hintergrund', 'следующий фон', 'наступне тло', 'siguiente fondo', 'sfondo successivo', '下一个背景', '다음 배경'],
    'background': ['hintergrund', 'фон', 'тло', 'fondo', 'sfondo', '背景', '배경'],
    'your photo': ['dein foto', 'твоё фото', 'твоє фото', 'tu foto', 'la tua foto', '你的照片', '내 사진'],
    'fade in': ['einblenden', 'нарастание', 'наростання', 'entrada', 'attacco', '渐入', '페이드 인'],
    'fade out': ['ausklingen', 'затухание', 'згасання', 'salida', 'coda', '渐出', '페이드 아웃'],
    'volume': ['lautstärke', 'громкость', 'гучність', 'volumen', 'volume', '音量', '볼륨'],
    'fire': ['feuer', 'огонь', 'вогонь', 'fuego', 'fuoco', '火', '불'],
    'water': ['wasser', 'вода', 'вода', 'agua', 'acqua', '水', '물'],
    'earth': ['erde', 'земля', 'земля', 'tierra', 'terra', '土', '흙'],
    'air': ['luft', 'воздух', 'повітря', 'aire', 'aria', '风', '공기'],
    'aether': ['äther', 'эфир', 'ефір', 'éter', 'etere', '以太', '에테르'],
    'light': ['licht', 'свет', 'світло', 'luz', 'luce', '光', '빛'],
    'snake': ['schlange', 'змея', 'змія', 'serpiente', 'serpente', '蛇', '뱀'],
    'fish': ['fisch', 'рыба', 'риба', 'pez', 'pesce', '鱼', '물고기'],
    'moth': ['motte', 'мотылёк', 'нічний метелик', 'polilla', 'falena', '蛾', '나방'],
    'mushroom': ['pilz', 'гриб', 'гриб', 'hongo', 'fungo', '蘑菇', '버섯'],
    'mussel': ['muschel', 'мидия', 'мідія', 'mejillón', 'cozza', '贻贝', '홍합'],
    'ember': ['glut', 'уголёк', 'жаринка', 'brasa', 'brace', '余烬', '불씨'],
    'a made-up choir': ['ein erfundener chor', 'выдуманный хор', 'вигаданий хор', 'un coro inventado', 'un coro inventato', '一个虚构的合唱团', '지어낸 합창'],

    /* ---------- knobs ---------- */
    'bend': ['biegung', 'изгиб', 'вигин', 'curva', 'piega', '弯曲', '벤드'],
    'blur': ['unschärfe', 'размытие', 'розмиття', 'desenfoque', 'sfocatura', '模糊', '블러'],
    'camera': ['kamera', 'камера', 'камера', 'cámara', 'inquadratura', '镜头', '카메라'],
    'caustics': ['kaustik', 'каустика', 'каустика', 'cáusticas', 'caustiche', '焦散', '커스틱'],
    'dark': ['dunkel', 'тьма', 'темрява', 'oscuridad', 'buio', '暗', '어둠'],
    'depth': ['tiefe', 'глубина', 'глибина', 'profundidad', 'profondità', '深度', '깊이'],
    'every note': ['jeder ton', 'каждая нота', 'кожна нота', 'cada nota', 'ogni nota', '每个音', '모든 음'],
    'gate': ['gate', 'гейт', 'гейт', 'gate', 'gate', '门限', '게이트'],
    'glide': ['gleiten', 'глайд', 'глайд', 'glide', 'glide', '滑音', '글라이드'],
    'grain size': ['korngröße', 'размер зерна', 'розмір зерна', 'tamaño del grano', 'dimensione dei grani', '颗粒大小', '그레인 크기'],
    'how far': ['wie weit', 'как далеко', 'як далеко', 'qué tan lejos', 'quanto lontano', '多远', '거리'],
    'movement': ['bewegung', 'движение', 'рух', 'movimiento', 'movimento', '运动', '움직임'],
    'opens to': ['öffnet sich bis', 'открывается до', 'відкривається до', 'se abre hasta', 'si apre fino a', '开到', '열리는 정도'],
    'pump': ['pumpen', 'пульсация', 'пульсація', 'bombeo', 'pompa', '泵动', '펌프'],
    'resonance': ['resonanz', 'резонанс', 'резонанс', 'resonancia', 'risonanza', '共振', '레조넌스'],
    'rings': ['ringe', 'кольца', 'кільця', 'anillos', 'anelli', '环', '고리'],
    'shape': ['form', 'форма', 'форма', 'forma', 'forma', '形状', '모양'],
    'signal': ['signal', 'сигнал', 'сигнал', 'señal', 'segnale', '信号', '신호'],
    'size': ['größe', 'размер', 'розмір', 'tamaño', 'dimensione', '大小', '크기'],
    'skin': ['haut', 'кожа', 'шкіра', 'piel', 'pelle', '皮肤', '피부'],
    'speed': ['geschwindigkeit', 'скорость', 'швидкість', 'velocidad', 'velocità', '速度', '속도'],
    'width': ['breite', 'ширина', 'ширина', 'anchura', 'ampiezza', '宽度', '폭'],
    'dome': ['kuppel', 'купол', 'купол', 'cúpula', 'cupola', '穹顶', '돔'],
    'hall': ['halle', 'зал', 'зала', 'salón', 'sala', '大厅', '홀'],
    'chamber': ['kammer', 'малый зал', 'мала зала', 'sala pequeña', 'camera', '小室', '챔버'],
    'cave': ['höhle', 'пещера', 'печера', 'cueva', 'grotta', '洞穴', '동굴'],
    'cathedral': ['kathedrale', 'собор', 'собор', 'catedral', 'cattedrale', '大教堂', '대성당'],
    'tunnel': ['tunnel', 'туннель', 'тунель', 'túnel', 'tunnel', '隧道', '터널'],

    /* ---------- the test page (/synths/) ---------- */
    'three instruments to test': ['drei instrumente zum testen', 'три инструмента на пробу', 'три інструменти на пробу', 'tres instrumentos para probar', 'tre strumenti da provare', '三件待测试的乐器', '테스트할 세 가지 악기'],
    'the sound space lab, existenza and elementa are still growing. play them, record something if you like, and tell me what happened. everything you notice helps, also what felt wrong.': [
      'das sound space lab, existenza und elementa wachsen noch. spiel sie, nimm etwas auf, wenn du magst, und erzähl mir, was passiert ist. alles, was dir auffällt, hilft, auch was sich falsch angefühlt hat.',
      'sound space lab, existenza и elementa ещё растут. поиграй на них, запиши что-нибудь, если хочешь, и расскажи мне, что произошло. помогает всё, что ты заметишь, и то, что показалось неправильным.',
      'sound space lab, existenza і elementa ще ростуть. пограй на них, запиши щось, якщо хочеш, і розкажи мені, що сталося. допомагає все, що ти помітиш, і те, що здалося неправильним.',
      'el sound space lab, existenza y elementa todavía están creciendo. tócalos, graba algo si quieres, y cuéntame qué pasó. todo lo que notes ayuda, también lo que se sintió mal.',
      'il sound space lab, existenza ed elementa stanno ancora crescendo. suonali, registra qualcosa se ti va, e raccontami cosa è successo. tutto quello che noti aiuta, anche quello che ti è sembrato sbagliato.',
      'sound space lab、existenza 和 elementa 还在生长。弹一弹，想的话录点什么，然后告诉我发生了什么。你注意到的一切都有帮助，包括感觉不对的地方。',
      'sound space lab, existenza, elementa는 아직 자라는 중이에요. 연주해 보고, 원하면 녹화도 해 보고, 어땠는지 알려 주세요. 눈에 띈 모든 것이 도움이 돼요. 이상하게 느껴진 것도요.'],
    'a space where you tap and draw sounds, and hear how architecture shapes them. made for phones for now.': [
      'ein raum, in dem du klänge tippst und zeichnest und hörst, wie architektur sie formt. vorerst fürs handy gemacht.',
      'пространство, где ты ставишь и рисуешь звуки и слышишь, как архитектура их меняет. пока сделано для телефонов.',
      'простір, де ти ставиш і малюєш звуки та чуєш, як архітектура їх змінює. поки що зроблено для телефонів.',
      'un espacio donde tocas y dibujas sonidos y oyes cómo la arquitectura les da forma. hecho para teléfonos, por ahora.',
      "uno spazio dove tocchi e disegni suoni e senti come l'architettura li plasma. per ora fatto per i telefoni.",
      '一个空间：你在里面点下、画出声音，听建筑如何塑造它们。目前为手机而做。',
      '소리를 탭하고 그리면서 건축이 소리를 어떻게 바꾸는지 듣는 공간. 지금은 휴대폰용이에요.'],
    'open the sound space lab': ['sound space lab öffnen', 'открыть sound space lab', 'відкрити sound space lab', 'abrir el sound space lab', 'apri il sound space lab', '打开 sound space lab', 'sound space lab 열기'],
    'open one and start the sound. in the synths, play the strings at the bottom; in the lab, tap and draw in the space.': [
      'öffne eins und starte den klang. in den synths spielst du die saiten unten, im lab tippst und zeichnest du im raum.',
      'открой один и включи звук. в синтезаторах играй на струнах внизу, в лаборатории ставь и рисуй звуки в пространстве.',
      'відкрий один і увімкни звук. у синтезаторах грай на струнах унизу, у лабораторії став і малюй звуки в просторі.',
      'abre uno y empieza el sonido. en los sintetizadores, toca las cuerdas de abajo; en el lab, toca y dibuja en el espacio.',
      'aprine uno e avvia il suono. nei sintetizzatori suona le corde in basso; nel lab tocca e disegna nello spazio.',
      '打开一个，开始发声。在合成器里弹下方的琴弦；在 lab 里，在空间中点按和绘画。',
      '하나를 열고 소리를 시작하세요. 신시사이저에서는 아래의 현을 연주하고, lab에서는 공간에 탭하고 그려 보세요.'],
    'two synthesizers to test': ['zwei synthesizer zum testen', 'два синтезатора на пробу', 'два синтезатори на пробу', 'dos sintetizadores para probar', 'due sintetizzatori da provare', '两台待测试的合成器', '테스트할 두 신시사이저'],
    'existenza and elementa are still growing. play them on your phone, tablet or computer, record something if you like, and tell me what happened. everything you notice helps, also what felt wrong.': [
      'existenza und elementa wachsen noch. spiel sie auf deinem handy, tablet oder computer, nimm etwas auf, wenn du magst, und erzähl mir, was passiert ist. alles, was dir auffällt, hilft, auch was sich falsch angefühlt hat.',
      'existenza и elementa ещё растут. поиграй на них на телефоне, планшете или компьютере, запиши что-нибудь, если хочешь, и расскажи мне, что произошло. помогает всё, что ты заметишь, и то, что показалось неправильным.',
      'existenza і elementa ще ростуть. пограй на них на телефоні, планшеті чи комп’ютері, запиши щось, якщо хочеш, і розкажи мені, що сталося. допомагає все, що ти помітиш, і те, що здалося неправильним.',
      'existenza y elementa todavía están creciendo. tócalos en tu teléfono, tableta u ordenador, graba algo si quieres, y cuéntame qué pasó. todo lo que notes ayuda, también lo que se sintió mal.',
      'existenza ed elementa stanno ancora crescendo. suonali sul telefono, sul tablet o sul computer, registra qualcosa se ti va, e raccontami cosa è successo. tutto quello che noti aiuta, anche quello che ti è sembrato sbagliato.',
      'existenza 和 elementa 还在生长。在手机、平板或电脑上弹一弹，想的话录点什么，然后告诉我发生了什么。你注意到的一切都有帮助，包括感觉不对的地方。',
      'existenza와 elementa는 아직 자라는 중이에요. 휴대폰, 태블릿, 컴퓨터에서 연주해 보고, 원하면 녹화도 해 보고, 어땠는지 알려 주세요. 눈에 띈 모든 것이 도움이 돼요. 이상하게 느껴진 것도요.'],
    'from the inner internet sound space lab': ['aus dem inner internet sound space lab', 'из лаборатории inner internet sound space lab', 'з лабораторії inner internet sound space lab', 'del inner internet sound space lab', "dall'inner internet sound space lab", '来自 inner internet sound space lab', 'inner internet sound space lab에서'],
    'a synthesizer you can see through. the sound falls through five layers, and the rhythm slides from cold wave to psytrance.': [
      'ein synthesizer, durch den du hindurchsehen kannst. der klang fällt durch fünf schichten, und der rhythmus gleitet von cold wave zu psytrance.',
      'синтезатор, сквозь который видно. звук падает через пять слоёв, а ритм скользит от cold wave к psytrance.',
      'синтезатор, крізь який видно. звук падає крізь п’ять шарів, а ритм ковзає від cold wave до psytrance.',
      'un sintetizador a través del cual puedes ver. el sonido cae por cinco capas, y el ritmo se desliza de cold wave a psytrance.',
      'un sintetizzatore attraverso cui puoi vedere. il suono cade attraverso cinque strati, e il ritmo scivola dalla cold wave alla psytrance.',
      '一台可以看透的合成器。声音穿过五层落下，节奏从 cold wave 滑向 psytrance。',
      '속이 들여다보이는 신시사이저. 소리는 다섯 레이어를 지나 떨어지고, 리듬은 cold wave에서 psytrance로 미끄러져요.'],
    'a synthesizer of the elements. fire, water, earth, air and aether, each with its own creature, room and breath.': [
      'ein synthesizer der elemente. feuer, wasser, erde, luft und äther, jedes mit seinem eigenen wesen, raum und atem.',
      'синтезатор стихий. огонь, вода, земля, воздух и эфир, у каждой своё существо, своя комната и своё дыхание.',
      'синтезатор стихій. вогонь, вода, земля, повітря й ефір, у кожної своя істота, своя кімната і свій подих.',
      'un sintetizador de los elementos. fuego, agua, tierra, aire y éter, cada uno con su propia criatura, sala y aliento.',
      'un sintetizzatore degli elementi. fuoco, acqua, terra, aria ed etere, ognuno con la sua creatura, la sua stanza e il suo respiro.',
      '元素的合成器。火、水、土、风和以太，各有自己的生灵、房间和呼吸。',
      '원소의 신시사이저. 불, 물, 흙, 공기, 에테르, 저마다 자기 생명체와 방과 숨이 있어요.'],
    'open existenza': ['existenza öffnen', 'открыть existenza', 'відкрити existenza', 'abrir existenza', 'apri existenza', '打开 existenza', 'existenza 열기'],
    'open elementa': ['elementa öffnen', 'открыть elementa', 'відкрити elementa', 'abrir elementa', 'apri elementa', '打开 elementa', 'elementa 열기'],
    'how to test': ['so testest du', 'как тестировать', 'як тестувати', 'cómo probar', 'come provare', '怎么测试', '테스트하는 법'],
    'put on headphones, or play through good speakers.': ['setz kopfhörer auf oder spiel über gute lautsprecher.', 'надень наушники или играй через хорошие колонки.', 'вдягни навушники або грай через добрі колонки.', 'ponte auriculares, o toca con buenos altavoces.', 'metti le cuffie, o suona con buone casse.', '戴上耳机，或者用好的音箱播放。', '헤드폰을 쓰거나 좋은 스피커로 들어 보세요.'],
    'open one, tap start the sound, and play the strings at the bottom.': ['öffne einen, tippe auf klang starten und spiel die saiten unten.', 'открой один, нажми «включить звук» и играй на струнах внизу.', 'відкрий один, натисни «увімкнути звук» і грай на струнах унизу.', 'abre uno, toca empezar el sonido y toca las cuerdas de abajo.', 'aprine uno, tocca avvia il suono e suona le corde in basso.', '打开一台，点“开始发声”，然后弹下方的琴弦。', '하나를 열고 소리 시작을 누른 뒤 아래의 현을 연주해 보세요.'],
    'try the rhythm, the knobs, your own sound, and record.': ['probier den rhythmus, die regler, deinen eigenen klang und die aufnahme.', 'попробуй ритм, ручки, свой звук и запись.', 'спробуй ритм, ручки, свій звук і запис.', 'prueba el ritmo, las perillas, tu propio sonido y la grabación.', 'prova il ritmo, le manopole, un tuo suono e la registrazione.', '试试节奏、旋钮、你自己的声音，还有录制。', '리듬, 노브, 내 소리, 녹화를 써 보세요.'],
    'come back here and tell me how it was.': ['komm hierher zurück und erzähl mir, wie es war.', 'вернись сюда и расскажи, как это было.', 'повернися сюди й розкажи, як це було.', 'vuelve aquí y cuéntame cómo fue.', 'torna qui e raccontami com’è andata.', '回到这里，告诉我感觉如何。', '여기로 돌아와서 어땠는지 알려 주세요.'],
    'tell me': ['erzähl mir', 'расскажи мне', 'розкажи мені', 'cuéntame', 'raccontami', '告诉我', '알려 주세요'],
    'what did you play?': ['was hast du gespielt?', 'на чём ты играл(а)?', 'на чому ти грав(ла)?', '¿qué tocaste?', 'cosa hai suonato?', '你弹了哪一台？', '무엇을 연주했나요?'],
    'on what?': ['worauf?', 'на чём?', 'на чому?', '¿en qué?', 'su cosa?', '用什么设备？', '어디에서요?'],
    'phone': ['handy', 'телефон', 'телефон', 'teléfono', 'telefono', '手机', '휴대폰'],
    'tablet': ['tablet', 'планшет', 'планшет', 'tableta', 'tablet', '平板', '태블릿'],
    'computer': ['computer', 'компьютер', 'комп’ютер', 'ordenador', 'computer', '电脑', '컴퓨터'],
    'which device and browser? (if you know)': ['welches gerät und welcher browser? (wenn du es weißt)', 'какое устройство и браузер? (если знаешь)', 'який пристрій і браузер? (якщо знаєш)', '¿qué dispositivo y navegador? (si lo sabes)', 'quale dispositivo e browser? (se lo sai)', '哪台设备和浏览器？（如果你知道）', '어떤 기기와 브라우저인가요? (알면)'],
    'what did you feel? what did you like?': ['was hast du gefühlt? was mochtest du?', 'что ты почувствовал(а)? что понравилось?', 'що ти відчув(ла)? що сподобалося?', '¿qué sentiste? ¿qué te gustó?', 'cosa hai sentito? cosa ti è piaciuto?', '你感受到了什么？喜欢什么？', '어떤 느낌이었나요? 무엇이 좋았나요?'],
    'what did not work, or felt wrong?': ['was hat nicht funktioniert oder sich falsch angefühlt?', 'что не работало или казалось неправильным?', 'що не працювало або здавалося неправильним?', '¿qué no funcionó, o se sintió mal?', 'cosa non ha funzionato, o ti è sembrato sbagliato?', '什么没有用，或感觉不对？', '무엇이 안 됐거나 이상했나요?'],
    'would you play it again?': ['würdest du wieder spielen?', 'сыграл(а) бы ещё раз?', 'зіграв(ла) б ще раз?', '¿volverías a tocarlo?', 'ci suoneresti di nuovo?', '你还会再弹吗？', '다시 연주하고 싶나요?'],
    'yes': ['ja', 'да', 'так', 'sí', 'sì', '会', '네'],
    'maybe': ['vielleicht', 'может быть', 'можливо', 'quizás', 'forse', '也许', '아마도'],
    'no': ['nein', 'нет', 'ні', 'no', 'no', '不会', '아니요'],
    'your email, if i may answer you': ['deine email, wenn ich dir antworten darf', 'твой email, если мне можно тебе ответить', 'твій email, якщо мені можна тобі відповісти', 'tu email, si puedo responderte', 'la tua email, se posso risponderti', '你的邮箱，如果我可以回复你', '답장해도 된다면 이메일'],
    'your name (not needed)': ['dein name (nicht nötig)', 'твоё имя (не обязательно)', 'твоє ім’я (не обов’язково)', 'tu nombre (no hace falta)', 'il tuo nome (non serve)', '你的名字（可不填）', '이름 (안 써도 돼요)'],
    'send it to helleroid': ['an helleroid schicken', 'отправить helleroid', 'надіслати helleroid', 'enviar a helleroid', 'invia a helleroid', '发给 helleroid', 'helleroid에게 보내기'],
    'sending…': ['wird gesendet…', 'отправляю…', 'надсилаю…', 'enviando…', 'invio…', '发送中…', '보내는 중…'],
    'write a few words in one of the two fields.': ['schreib ein paar worte in eines der beiden felder.', 'напиши пару слов в одно из двух полей.', 'напиши кілька слів в одне з двох полів.', 'escribe unas palabras en uno de los dos campos.', 'scrivi qualche parola in uno dei due campi.', '在两个栏中的一个里写几句话。', '두 칸 중 하나에 몇 마디 써 주세요.'],
    'it did not go through. try again in a moment, or': ['es ist nicht angekommen. versuch es gleich noch einmal, oder', 'не дошло. попробуй ещё раз чуть позже, или', 'не дійшло. спробуй ще раз трохи згодом, або', 'no llegó. inténtalo de nuevo en un momento, o', 'non è arrivato. riprova tra un momento, oppure', '没有发送成功。稍后再试一次，或者', '전송되지 않았어요. 잠시 후 다시 해 보거나,'],
    'send me an email': ['schreib mir eine email', 'напиши мне письмо', 'напиши мені листа', 'envíame un email', "mandami un'email", '给我发邮件', '이메일을 보내 주세요'],
    'thank you. it arrived.': ['danke. es ist angekommen.', 'спасибо. дошло.', 'дякую. дійшло.', 'gracias. ha llegado.', 'grazie. è arrivato.', '谢谢。已经收到。', '고마워요. 잘 도착했어요.'],
    'i read everything myself. if you left your email, i may write back.': ['ich lese alles selbst. wenn du deine email dagelassen hast, schreibe ich vielleicht zurück.', 'я читаю всё сама. если ты оставил(а) email, я, может быть, отвечу.', 'я читаю все сама. якщо ти залишив(ла) email, я, можливо, відповім.', 'leo todo yo misma. si dejaste tu email, puede que te responda.', 'leggo tutto io. se hai lasciato la tua email, forse ti risponderò.', '我会亲自读每一条。如果你留了邮箱，我也许会回信。', '전부 제가 직접 읽어요. 이메일을 남겼다면 답장할지도 몰라요.'],
    'what happens with what you write': ['was mit deinen worten passiert', 'что происходит с тем, что ты пишешь', 'що відбувається з тим, що ти пишеш', 'qué pasa con lo que escribes', 'cosa succede con quello che scrivi', '你写的内容会怎样', '쓴 내용은 어떻게 되나요'],
    'i am helleroid, an artist in berlin. i read what you write to make the synthesizers better. your name and email are not needed; if you give your email, i use it only to answer you, and nobody else gets it.': [
      'ich bin helleroid, eine künstlerin in berlin. ich lese, was du schreibst, um die synthesizer besser zu machen. name und email sind nicht nötig; wenn du deine email angibst, nutze ich sie nur, um dir zu antworten, und niemand sonst bekommt sie.',
      'я helleroid, художница в берлине. я читаю то, что ты пишешь, чтобы сделать синтезаторы лучше. имя и email не обязательны; если ты оставишь email, я использую его только чтобы ответить тебе, и никто другой его не получит.',
      'я helleroid, мисткиня в берліні. я читаю те, що ти пишеш, щоб зробити синтезатори кращими. ім’я та email не обов’язкові; якщо ти залишиш email, я використаю його лише щоб відповісти тобі, і ніхто інший його не отримає.',
      'soy helleroid, una artista en berlín. leo lo que escribes para mejorar los sintetizadores. tu nombre y tu email no hacen falta; si das tu email, lo uso solo para responderte, y nadie más lo recibe.',
      "sono helleroid, un'artista a berlino. leggo quello che scrivi per rendere migliori i sintetizzatori. nome ed email non servono; se mi dai la tua email, la uso solo per risponderti, e nessun altro la riceve.",
      '我是 helleroid，一位在柏林的艺术家。我读你写的内容，是为了让合成器变得更好。名字和邮箱都不是必填的；如果你留下邮箱，我只用它来回复你，不会给任何其他人。',
      '저는 베를린의 아티스트 helleroid예요. 신시사이저를 더 좋게 만들려고 여러분이 쓴 것을 읽어요. 이름과 이메일은 필요 없어요. 이메일을 남기면 답장할 때만 쓰고, 다른 누구에게도 주지 않아요.'],
    'the form is sent to my mailbox by the service web3forms, which can also store technical details such as your ip address and browser. it keeps entries for up to three years. my mailbox is with google.': [
      'das formular wird über den dienst web3forms in mein postfach geschickt; er kann auch technische angaben wie deine ip-adresse und deinen browser speichern. er bewahrt einträge bis zu drei jahre auf. mein postfach liegt bei google.',
      'форма приходит ко мне на почту через сервис web3forms, который может хранить и технические данные, например твой ip-адрес и браузер. он хранит записи до трёх лет. моя почта — у google.',
      'форма надходить мені на пошту через сервіс web3forms, який може зберігати й технічні дані, наприклад твою ip-адресу та браузер. він зберігає записи до трьох років. моя пошта — у google.',
      'el formulario llega a mi correo a través del servicio web3forms, que también puede guardar datos técnicos como tu dirección ip y tu navegador. guarda las entradas hasta tres años. mi correo está en google.',
      'il modulo arriva nella mia casella tramite il servizio web3forms, che può anche conservare dati tecnici come il tuo indirizzo ip e il browser. conserva i messaggi fino a tre anni. la mia casella è su google.',
      '表单通过 web3forms 服务发送到我的邮箱，它也可能保存技术信息，比如你的 ip 地址和浏览器。记录最多保留三年。我的邮箱在 google。',
      '양식은 web3forms 서비스를 통해 제 메일함으로 와요. 이 서비스는 ip 주소나 브라우저 같은 기술 정보도 저장할 수 있고, 최대 3년 동안 보관해요. 제 메일함은 google에 있어요.'],
    'with your words the form sends which browser and screen size you used, so i can find what broke.': [
      'mit deinen worten schickt das formular, welchen browser und welche bildschirmgröße du benutzt hast, damit ich finde, was kaputtging.',
      'вместе с твоими словами форма отправляет, какой браузер и размер экрана ты использовал(а), чтобы я нашла, что сломалось.',
      'разом із твоїми словами форма надсилає, який браузер і розмір екрана ти використовував(ла), щоб я знайшла, що зламалося.',
      'junto con tus palabras, el formulario envía qué navegador y qué tamaño de pantalla usaste, para que encuentre lo que falló.',
      'insieme alle tue parole il modulo invia quale browser e quale dimensione dello schermo hai usato, così trovo cosa si è rotto.',
      '表单会连同你的文字一起发送你使用的浏览器和屏幕尺寸，方便我找到出问题的地方。',
      '양식은 여러분의 글과 함께 어떤 브라우저와 화면 크기를 썼는지도 보내요. 무엇이 고장 났는지 찾을 수 있게요.'],
    'to have what you sent deleted, write to': ['damit ich löschen kann, was du geschickt hast, schreib an', 'чтобы я удалила то, что ты прислал(а), напиши на', 'щоб я видалила те, що ти надіслав(ла), напиши на', 'para que borre lo que enviaste, escribe a', 'per far cancellare quello che hai inviato, scrivi a', '如需删除你发送的内容，请写信到', '보낸 내용을 지우려면 이곳으로 써 주세요:'],
    'the waiting list': ['die warteliste', 'лист ожидания', 'список очікування', 'la lista de espera', "la lista d'attesa", '等候名单', '대기 명단'],
    'a test version. things may break, and that is what it is for.': ['eine testversion. es kann etwas kaputtgehen, und genau dafür ist sie da.', 'тестовая версия. что-то может сломаться, для этого она и нужна.', 'тестова версія. щось може зламатися, для цього вона й потрібна.', 'una versión de prueba. algo puede romperse, y para eso está.', 'una versione di prova. qualcosa può rompersi, ed è a questo che serve.', '测试版。可能会出问题，这正是它的用途。', '테스트 버전이에요. 뭔가 고장 날 수 있고, 그게 이 버전의 목적이에요.'],
    'developer view': ['entwickleransicht', 'режим разработчика', 'режим розробника', 'vista de desarrollo', 'vista sviluppatore', '开发者视图', '개발자 보기'],
    'with': ['mit', 'с', 'з', 'con', 'con', '带', '함께'],
    'shows what the app is doing underneath: speed, sound, memory, version. if something breaks, a photo of it helps me a lot.': [
      'zeigt, was die app darunter tut: tempo, klang, speicher, version. wenn etwas kaputtgeht, hilft mir ein foto davon sehr.',
      'показывает, что приложение делает внутри: скорость, звук, память, версию. если что-то ломается, фото этого очень мне поможет.',
      'показує, що застосунок робить усередині: швидкість, звук, пам’ять, версію. якщо щось ламається, фото цього дуже мені допоможе.',
      'muestra lo que hace la app por dentro: velocidad, sonido, memoria, versión. si algo se rompe, una foto de eso me ayuda mucho.',
      "mostra cosa fa l'app sotto: velocità, suono, memoria, versione. se qualcosa si rompe, una foto mi aiuta molto.",
      '显示应用在底层做什么：速度、声音、内存、版本。如果出了问题，截一张图会很有帮助。',
      '앱이 안에서 무엇을 하는지 보여 줘요: 속도, 소리, 메모리, 버전. 뭔가 고장 나면 그 사진이 큰 도움이 돼요.']
  };

  /* phrases that carry a number or a name: the number stays, the words change */
  var P = [
    [/^(\d+) overtones$/, function (m, t) { return m[1] + ' ' + t('overtones'); }],
    [/^(\d+%) grains$/, function (m, t) { return m[1] + ' ' + t('grains'); }],
    [/^([a-g]#?) (.+)$/, function (m, t, has) { return has(m[2]) ? m[1] + ' ' + t(m[2]) : null; }],
    [/^loud (\d+%)$/, function (m, t) { return t('volume') + ' ' + m[1]; }],
    [/^in ([\d.]+ m?s)$/, function (m, t) { return t('fade in') + ' ' + m[1]; }],
    [/^out ([\d.]+ m?s)$/, function (m, t) { return t('fade out') + ' ' + m[1]; }],
    [/^(.+) ›$/, function (m, t, has) { return has(m[1]) ? t(m[1]) + ' ›' : null; }],
    [/^(.+) is on its way to your downloads$/, function (m) { return [m[1] + ' ist auf dem weg in deine downloads', m[1] + ' уже летит в твои загрузки', m[1] + ' вже летить у твої завантаження', m[1] + ' va camino a tus descargas', m[1] + ' sta arrivando nei tuoi download', m[1] + ' 正在下载', m[1] + ' 다운로드 중이에요'][I - 1]; }],
    [/^(.+) is saved$/, function (m) { return [m[1] + ' ist gespeichert', m[1] + ' сохранено', m[1] + ' збережено', m[1] + ' está guardado', m[1] + ' è salvato', m[1] + ' 已保存', m[1] + ' 저장됨'][I - 1]; }]
  ];

  var q = null, saved = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  try { saved = localStorage.getItem('helleroid-lang'); } catch (e) {}
  if (q === 'ua') q = 'uk'; if (q === 'kr') q = 'ko'; if (q === 'cn') q = 'zh';
  var lang = L.indexOf(q) >= 0 ? q : L.indexOf(saved) >= 0 ? saved : 'en';
  if (q && L.indexOf(q) >= 0) try { localStorage.setItem('helleroid-lang', lang); } catch (e) {}
  var I = L.indexOf(lang);

  var has = function (k) { return !!T[k]; };
  var word = function (k) { var r = T[k]; return (r && r[I - 1]) || k; };
  var tr = function (s) {
    if (!I) return s;
    var r = T[s]; if (r && r[I - 1]) return r[I - 1];
    for (var i = 0; i < P.length; i++) { var m = s.match(P[i][0]); if (m) { var o = P[i][1](m, word, has); if (o != null) return o; } }
    return s;
  };

  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|CODE)$/;
  var keep = function (el) { return !el || (el.closest && el.closest('.langs,[data-keep],#dev')); };
  var SRC = typeof WeakMap === 'function' ? new WeakMap() : null;
  function text(n) {
    var p = n.parentNode; if (!p || SKIP.test(p.nodeName) || keep(p)) return;
    var cur = n.nodeValue, s = SRC && SRC.get(n);
    if (!s || cur !== s.out) s = {en: cur};          // the page wrote something new: that is english
    var m = s.en.match(/^(\s*)([\s\S]*?)(\s*)$/);
    s.out = m[2] ? m[1] + tr(m[2]) + m[3] : s.en;
    if (SRC) SRC.set(n, s);
    if (cur !== s.out) n.nodeValue = s.out;
  }
  var ATTRS = ['aria-label', 'title', 'placeholder'];
  function attr(el, a) {
    if (keep(el)) return;
    var v = el.getAttribute(a); if (v == null) return;
    var k = '__en_' + a, o = el[k];
    if (!o || v !== o.out) o = {en: v};
    o.out = tr(o.en.trim()); el[k] = o;
    if (v !== o.out) el.setAttribute(a, o.out);
  }
  function walk(root) {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) text(n);
    ATTRS.forEach(function (a) { if (root.hasAttribute && root.hasAttribute(a)) attr(root, a); root.querySelectorAll('[' + a + ']').forEach(function (el) { attr(el, a); }); });
  }
  var watching = false;
  function watch() {
    if (watching || !window.MutationObserver) return; watching = true;
    new MutationObserver(function (rs) {
      rs.forEach(function (r) {
        if (r.type === 'characterData') text(r.target);
        else if (r.type === 'attributes') attr(r.target, r.attributeName);
        else r.addedNodes.forEach(walk);
      });
    }).observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS});
  }

  /* the row of languages: every element with class "langs" gets it */
  function row() {
    document.querySelectorAll('.langs').forEach(function (box) {
      if (!box.children.length) L.forEach(function (l) {
        var b = document.createElement('button'); b.type = 'button'; b.dataset.l = l; b.textContent = LABEL[l]; b.lang = l; b.title = NAME[l];
        b.onclick = function () { set(l); }; box.appendChild(b);
      });
      box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === lang); });
    });
  }
  function set(l) {
    if (L.indexOf(l) < 0) return;
    lang = l; I = L.indexOf(l);
    try { localStorage.setItem('helleroid-lang', l); } catch (e) {}
    document.documentElement.lang = l === 'zh' ? 'zh-Hans' : l;
    if (I) watch();
    walk(document.body); row();
    try { dispatchEvent(new CustomEvent('helleroid-lang', {detail: l})); } catch (e) {}
  }
  window.HELLEROID_LANG = {get lang() { return lang; }, set: set, t: tr, langs: L};
  function start() { set(lang); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
