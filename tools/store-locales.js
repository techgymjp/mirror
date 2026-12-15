// Google Play のスクリーンショットに入れるキャプション（15 言語）
// 1 枚につき 1 文。ゲームに実在する遊び・特徴だけを書く（価格・「No.1」・AI には触れない）
// 日本語・韓国語・中国語・タイ語は語の途中で折り返さないよう、\n で改行位置を決めている
// shot: docs/store/<ja|en>-<shot>.png のうち、どの場面か（並び順＝表示順）
'use strict';

const SHOTS = ['2-mirrors', '4-bonk', '3-warp', '5-dark', '1-title', '6-clear'];

const LOCALES = {
  'ja-JP': [
    '壁はぜんぶ鏡。\nどこを見ても自分が映る！',
    '曲がり忘れたら、\n鏡にゴン！',
    '本物の出口は一つだけ。\nほかはワープの扉！',
    '真っ暗な迷路では、\n稲妻の光が頼り',
    'らせん、暗闇、左右反転…\n全10ステージ',
    '左右フリックだけで、\n迷路を脱出！',
  ],
  'en-US': [
    'Every wall is a mirror — your reflection is everywhere!',
    'Miss a turn and BONK into a mirror!',
    'Only one exit is real. The rest are warp doors!',
    'In the dark maze, lightning shows the way',
    '10 stages: spirals, darkness, a flipped world…',
    'Escape the maze with just a flick!',
  ],
  'es-419': [
    'Cada pared es un espejo: ¡tu reflejo está en todas partes!',
    'Si no giras a tiempo, ¡chocas con el espejo!',
    'Solo una salida es real. ¡Las demás te teletransportan!',
    'En el laberinto oscuro, los relámpagos iluminan el camino',
    '10 niveles: espirales, oscuridad, un mundo al revés…',
    '¡Escapa del laberinto con solo deslizar el dedo!',
  ],
  'pt-BR': [
    'Toda parede é um espelho: seu reflexo está em todo lugar!',
    'Perdeu a curva? Bateu no espelho!',
    'Só uma saída é real. As outras teletransportam você!',
    'No labirinto escuro, os relâmpagos mostram o caminho',
    '10 fases: espirais, escuridão, um mundo invertido…',
    'Escape do labirinto só deslizando o dedo!',
  ],
  'de-DE': [
    'Jede Wand ist ein Spiegel – überall siehst du dich selbst!',
    'Kurve verpasst? Bumm – gegen den Spiegel!',
    'Nur ein Ausgang ist echt – die anderen sind Warp-Türen!',
    'Im dunklen Labyrinth zeigen Blitze den Weg',
    '10 Level: Spiralen, Dunkelheit, eine gespiegelte Welt …',
    'Entkomme dem Labyrinth mit nur einem Wisch!',
  ],
  'fr-FR': [
    'Chaque mur est un miroir : ton reflet est partout !',
    'Rate un virage et bam, dans le miroir !',
    'Une seule sortie est la vraie, les autres te téléportent !',
    'Dans le labyrinthe sombre, les éclairs montrent le chemin',
    '10 niveaux : spirales, obscurité, monde inversé…',
    'Échappe-toi du labyrinthe d’un simple glissement !',
  ],
  'it-IT': [
    'Ogni muro è uno specchio: il tuo riflesso è ovunque!',
    'Manchi la curva? Bum, contro lo specchio!',
    'Solo un’uscita è vera: le altre ti teletrasportano!',
    'Nel labirinto buio, i lampi mostrano la strada',
    '10 livelli: spirali, buio, un mondo capovolto…',
    'Esci dal labirinto con un semplice swipe!',
  ],
  'ko-KR': [
    '모든 벽이 거울!\n어디를 봐도 내가 비친다',
    '회전을 놓치면\n거울에 쾅!',
    '진짜 출구는 단 하나!\n나머지는 워프 문',
    '캄캄한 미로에서는\n번개가 길을 비춘다',
    '나선, 어둠, 좌우 반전…\n총 10스테이지',
    '좌우 스와이프만으로\n미로 탈출!',
  ],
  'zh-TW': [
    '每面牆都是鏡子，\n到處都映著自己！',
    '忘了轉彎，\n就會撞上鏡子！',
    '真正的出口只有一個，\n其他都是傳送門！',
    '漆黑的迷宮裡，\n靠閃電照亮前路',
    '螺旋、黑暗、左右顛倒…\n共10關',
    '只要左右滑動，\n就能逃出迷宮！',
  ],
  'id': [
    'Setiap dinding adalah cermin, bayanganmu ada di mana-mana!',
    'Telat belok? Duk, menabrak cermin!',
    'Hanya satu pintu keluar yang asli, sisanya pintu warp!',
    'Di labirin gelap, kilat menerangi jalan',
    '10 level: spiral, kegelapan, dunia terbalik…',
    'Kabur dari labirin cukup dengan usapan jari!',
  ],
  'ru-RU': [
    'Каждая стена — зеркало, и всюду твоё отражение!',
    'Пропустил поворот — бум в зеркало!',
    'Настоящий выход только один, остальные телепортируют!',
    'В тёмном лабиринте путь освещают молнии',
    '10 уровней: спирали, темнота, зеркальный мир…',
    'Выберись из лабиринта одним свайпом!',
  ],
  'vi': [
    'Mọi bức tường đều là gương, đâu cũng thấy chính mình!',
    'Quên rẽ là đâm sầm vào gương!',
    'Chỉ có một lối ra thật,\ncòn lại là cửa dịch chuyển!',
    'Trong mê cung tối, tia chớp soi đường',
    '10 màn: xoắn ốc,\nbóng tối, thế giới đảo ngược…',
    'Thoát mê cung chỉ bằng một cái vuốt!',
  ],
  'tr-TR': [
    'Her duvar bir ayna, yansıman her yerde!',
    'Dönüşü kaçırırsan aynaya çarparsın!',
    'Tek bir çıkış gerçek, diğerleri ışınlanma kapısı!',
    'Karanlık labirentte yolu şimşekler aydınlatır',
    '10 bölüm: spiraller, karanlık, ters dünya…',
    'Sadece kaydırarak labirentten kaç!',
  ],
  'th': [
    'ทุกกำแพงคือกระจก\nเห็นตัวเองไปทุกที่!',
    'เลี้ยวไม่ทัน\nชนกระจกโป๊ก!',
    'ทางออกจริงมีแค่ทางเดียว\nที่เหลือคือประตูวาร์ป!',
    'ในเขาวงกตมืดมิด\nสายฟ้าช่วยส่องทาง',
    '10 ด่าน: วงก้นหอย\nความมืด โลกกลับด้าน…',
    'แค่ปัดซ้ายขวา\nก็หนีออกจากเขาวงกตได้!',
  ],
  'ar': [
    'كل جدار مرآة، وانعكاسك في كل مكان!',
    'إذا فاتك المنعطف، ستصطدم بالمرآة!',
    'مخرج واحد فقط حقيقي، والباقي أبواب انتقال!',
    'في المتاهة المظلمة، يضيء البرق الطريق',
    '10 مراحل: حلزونات، ظلام، وعالم معكوس…',
    'اهرب من المتاهة بتمريرة إصبع فقط!',
  ],
};

// 言語ごとのフォントと文字の向き
const FONTS = {
  'ja-JP': ['"Noto Sans CJK JP"', 'ja'],
  'ko-KR': ['"Noto Sans CJK KR"', 'ko'],
  'zh-TW': ['"Noto Sans CJK TC"', 'zh-Hant-TW'],
  'th': ['"Noto Sans Thai"', 'th'],
  'ar': ['"Noto Sans Arabic"', 'ar'],
};
function fontFor(locale) {
  const [family, lang] = FONTS[locale] || ['"Noto Sans"', locale];
  return { family: family + ', "Noto Sans", "Noto Sans CJK JP", sans-serif', lang, dir: locale === 'ar' ? 'rtl' : 'ltr' };
}

// ゲーム画面：その言語のゲーム画面を使う（ゲームは 15 言語すべてに対応）
// Google Play の言語コード → ゲームの言語コード（docs/store/<code>-*.png）
const GAME_LANG = {
  'ja-JP': 'ja', 'en-US': 'en', 'es-419': 'es', 'pt-BR': 'pt', 'de-DE': 'de', 'fr-FR': 'fr', 'it-IT': 'it',
  'ko-KR': 'ko', 'zh-TW': 'zh-TW', 'id': 'id', 'ru-RU': 'ru', 'vi': 'vi', 'tr-TR': 'tr', 'th': 'th', 'ar': 'ar',
};
const gameLang = locale => GAME_LANG[locale] || 'en';

module.exports = { SHOTS, LOCALES, fontFor, gameLang };
