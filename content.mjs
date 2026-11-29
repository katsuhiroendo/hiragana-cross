import { vocabulary, grids } from './course-data.mjs?v=2';

export const languages = [
  ['en','🇬🇧','English'], ['vi','🇻🇳','Tiếng Việt'], ['th','🇹🇭','ไทย'],
  ['ms','🇲🇾','Bahasa Melayu'], ['id','🇮🇩','Bahasa Indonesia'], ['es','🇪🇸','Español'], ['ja','🇯🇵','日本語']
];

export const copy = {
  garden: ['Spring garden','Vườn mùa xuân','สวนฤดูใบไม้ผลิ','Taman musim bunga','Taman musim semi','Jardín de primavera','はるの にわ'],
  intro: ['Read the clue and fill the tiles in hiragana.','Đọc gợi ý và điền hiragana.','อ่านคำใบ้แล้วเติมฮิรางานะ','Baca petunjuk dan isi petak dengan hiragana.','Baca petunjuk dan isi kotak dengan hiragana.','Lee la pista y rellena las casillas en hiragana.','ヒントを よんで、ひらがなを いれよう。'],
  start: ['Start','Bắt đầu','เริ่ม','Mula','Mulai','Empezar','はじめから'],
  resume: ['Continue','Tiếp tục','เล่นต่อ','Sambung','Lanjutkan','Continuar','つづきから'],
  exit: ['Save & exit','Lưu và thoát','บันทึกและออก','Simpan & keluar','Simpan & keluar','Guardar y salir','セーブして おわる'],
  home: ['Title screen','Màn hình chính','หน้าหลัก','Skrin utama','Layar utama','Inicio','タイトルへ'],
  stage: ['Stage','Màn','ด่าน','Peringkat','Tahap','Nivel','ステージ'],
  across: ['Across','Ngang','แนวนอน','Melintang','Mendatar','Horizontal','よこ'],
  down: ['Down','Dọc','แนวตั้ง','Menegak','Menurun','Vertical','たて'],
  reveal: ['Reveal one letter','Hiện một chữ','เฉลยหนึ่งตัว','Tunjukkan satu huruf','Tampilkan satu huruf','Mostrar una letra','1もじ みる'],
  listen: ['Listen','Nghe','ฟัง','Dengar','Dengarkan','Escuchar','きく'],
  delete: ['Delete letter','Xóa chữ','ลบตัวอักษร','Padam huruf','Hapus huruf','Borrar letra','1もじ けす'],
  typing: ['Type in Japanese','Nhập tiếng Nhật','พิมพ์ภาษาญี่ปุ่น','Taip dalam bahasa Jepun','Ketik dalam bahasa Jepang','Escribir en japonés','にほんごで にゅうりょく'],
  clear: ['Stage clear!','Đã qua màn!','ผ่านด่านแล้ว!','Peringkat selesai!','Tahap selesai!','¡Nivel completado!','ステージ クリア！'],
  failed: ['Could not save. Please try again.','Không thể lưu. Hãy thử lại.','บันทึกไม่ได้ โปรดลองอีกครั้ง','Gagal menyimpan. Cuba lagi.','Gagal menyimpan. Coba lagi.','No se pudo guardar. Inténtalo de nuevo.','セーブできませんでした。もういちど おためしください。'],
  restart: ['Replace the saved puzzle?','Thay ván đã lưu?','แทนที่เกมที่บันทึกไว้หรือไม่','Gantikan permainan tersimpan?','Ganti permainan tersimpan?','¿Reemplazar la partida guardada?','セーブした データを うわがきしますか？'],
  jlsRequired: ['Access restricted', 'Truy cập bị hạn chế', 'จำกัดการเข้าถึง', 'Akses terhad', 'Akses dibatasi', 'Acceso restringido', '利用制限'],
  jlsRequiredDesc: [
    'Please launch this tool from Japanese Learning Studio (JLS) after signing in.',
    'Vui lòng mở công cụ này từ Japanese Learning Studio (JLS) sau khi đăng nhập.',
    'กรุณาเปิดเครื่องมือนี้จาก Japanese Learning Studio (JLS) หลังจากเข้าสู่ระบบ',
    'Sila buka alat ini daripada Japanese Learning Studio (JLS) selepas log masuk.',
    'Silakan buka alat ini dari Japanese Learning Studio (JLS) setelah masuk.',
    'Abre esta herramienta desde Japanese Learning Studio (JLS) después de iniciar sesión.',
    'ログイン後に Japanese Learning Studio (JLS) から起動してください。'
  ],
  openJls: ['Open JLS', 'Mở JLS', 'เปิด JLS', 'Buka JLS', 'Buka JLS', 'Abrir JLS', 'JLSを開く']
};

const openingStages = [
  { size: 3, theme: 'garden' },
  { size: 4, revision: 2, theme: 'lunch', words: [
    { direction: 'across', answer: 'ひとたち', cells: [0,1,2,3], icon: '👥',
      clues: ['Several people, spoken of as a group.','Nhiều người được nói đến như một nhóm.','คนหลายคนที่กล่าวถึงเป็นกลุ่ม','Beberapa orang yang disebut sebagai satu kumpulan.','Beberapa orang yang disebut sebagai satu kelompok.','Varias personas mencionadas como grupo.','「あのひと」は ひとり。「あの＿＿＿＿」は なんにんか。'] },
    { direction: 'across', answer: 'とうしょ', cells: [4,5,6,7],
      clues: ['At the very beginning of a plan or event.','Vào lúc đầu của một kế hoạch hoặc sự kiện.','ช่วงแรกเริ่มของแผนหรือเหตุการณ์','Pada awal sesuatu rancangan atau acara.','Pada awal suatu rencana atau acara.','Al comienzo de un plan o acontecimiento.','けいかくや できごとの いちばん はじめ。'] },
    { direction: 'across', answer: 'いしょう', cells: [8,9,10,11], icon: '👘',
      clues: ['An outfit worn by a performer on stage.','Trang phục của người biểu diễn trên sân khấu.','ชุดที่นักแสดงสวมบนเวที','Pakaian yang dipakai oleh pelakon di pentas.','Pakaian yang dikenakan pemain di panggung.','Ropa que lleva un artista en el escenario.','ぶたいで おどったり えんぎを したり するときの ふく。'] },
    { direction: 'across', answer: 'きゅうり', cells: [12,13,14,15], icon: '🥒',
      clues: ['A long green vegetable with pale flesh, often eaten raw.','Rau quả dài màu xanh, ruột nhạt màu, thường ăn sống.','ผักสีเขียวทรงยาว เนื้อสีอ่อน มักกินสด','Sayur hijau panjang berisi pucat yang sering dimakan mentah.','Sayur hijau panjang berdaging pucat yang sering dimakan mentah.','Verdura verde y alargada, de pulpa clara, que suele comerse cruda.','ほそながい みどりの やさい。なまで たべることが おおい。'] },
    { direction: 'down', answer: 'ひといき', cells: [0,4,8,12],
      clues: ['One breath. In Japanese, taking one also means taking a short rest.','Một hơi thở. Trong tiếng Nhật, lấy một hơi cũng có nghĩa là nghỉ một lát.','หนึ่งลมหายใจ ในภาษาญี่ปุ่นยังใช้สื่อถึงการพักสั้น ๆ','Satu nafas. Dalam bahasa Jepun, mengambilnya juga bererti berehat sebentar.','Satu tarikan napas. Dalam bahasa Jepang, mengambilnya juga berarti beristirahat sebentar.','Una respiración. En japonés, tomarla también significa descansar un momento.','いきを ひとつ。「＿＿＿＿ つく」は、すこし やすむ という いみ。'] },
    { direction: 'down', answer: 'とうしゅ', cells: [1,5,9,13], icon: '⚾',
      clues: ['The baseball player who throws the ball to the batter.','Cầu thủ bóng chày ném bóng cho người đánh bóng.','ผู้เล่นเบสบอลที่ขว้างลูกให้ผู้ตี','Pemain besbol yang membaling bola kepada pemukul.','Pemain bisbol yang melempar bola ke pemukul.','Jugador de béisbol que lanza la pelota al bateador.','やきゅうで バッターに ボールを なげる ひと。'] },
    { direction: 'down', answer: 'たしょう', cells: [2,6,10,14],
      clues: ['Somewhat or to some extent, as in “somewhat different.”','Hơi hoặc ở mức độ nào đó, như “hơi khác”.','ค่อนข้างหรือในระดับหนึ่ง เช่น “ต่างกันเล็กน้อย”','Agak atau sedikit, seperti dalam “agak berbeza”.','Agak atau sedikit, seperti dalam “agak berbeda”.','Algo o en cierta medida, como en «algo diferente».','「すこし」と おなじ いみ。「＿＿＿＿ ちがう」と いえる。'] },
    { direction: 'down', answer: 'ちょうり', cells: [3,7,11,15], icon: '🍳',
      clues: ['Preparing ingredients to make food, for example by cutting and heating them.','Chế biến nguyên liệu thành món ăn, ví dụ bằng cách cắt và đun nóng.','การเตรียมวัตถุดิบให้เป็นอาหาร เช่น การหั่นและให้ความร้อน','Menyediakan bahan menjadi makanan, misalnya dengan memotong dan memanaskannya.','Mengolah bahan menjadi makanan, misalnya dengan memotong dan memanaskannya.','Preparar alimentos a partir de ingredientes, por ejemplo, cortándolos y calentándolos.','ざいりょうを きったり、ひを とおしたり して、たべものを つくること。'] }
  ]}
];
Object.assign(copy, {
  lunch: ['Bento shop','Tiệm cơm hộp','ร้านเบนโตะ','Kedai bento','Kedai bento','Tienda de bentō','おべんとうや'],
  next: ['Next stage','Màn tiếp theo','ด่านถัดไป','Peringkat seterusnya','Tahap berikutnya','Siguiente nivel','つぎの ステージへ'],
  sound: ['Sound','Âm thanh','เสียง','Bunyi','Suara','Sonido','おと']
});

Object.assign(copy, {
  music: ['Music','Nhạc nền','เพลงประกอบ','Muzik','Musik','Música','BGM'],
  musicVolume: ['Music volume','Âm lượng nhạc','ระดับเสียงเพลง','Kelantangan muzik','Volume musik','Volumen de la música','BGMの おんりょう'],
  effectVolume: ['Effects volume','Âm lượng hiệu ứng','ระดับเสียงเอฟเฟกต์','Kelantangan kesan','Volume efek','Volumen de los efectos','こうかおんの おんりょう'],
  off: ['Off','Tắt','ปิด','Tutup','Mati','Desactivada','なし']
});

copy.puzzleUpdated = ['This puzzle has changed. Continue to start its new grid.', 'Ô chữ này đã thay đổi. Hãy tiếp tục để bắt đầu bảng mới.', 'ปริศนานี้เปลี่ยนแล้ว กดเล่นต่อเพื่อเริ่มตารางใหม่', 'Teka silang kata ini telah berubah. Sambung untuk memulakan petak baharu.', 'Teka-teki ini sudah berubah. Lanjutkan untuk mulai papan baru.', 'Este crucigrama ha cambiado. Pulsa Continuar para empezar el nuevo tablero.', 'この もんだいが あたらしく なりました。「つづきから」で あたらしい マスを はじめます。'];


const themes = [
  ['garden', '#234969'], ['lunch', '#8f5440'], ['school', '#386657'], ['shops', '#784b67'],
  ['festival', '#973d49'], ['seaside', '#196782'], ['hills', '#507141'], ['rail', '#48646f'],
  ['moon', '#49416f'], ['maple', '#9b492d'], ['harbor', '#166d69'], ['snow', '#486c89'],
  ['shrine', '#9a353b'], ['sunrise', '#784c79']
];

// In the opening boards, every playable square belongs to a word in both directions.
const beginnerEntries = [
  ['いるい', 'clothing',
    ['Clothing as a category, such as shirts and trousers.','Quần áo nói chung, như áo và quần.','เครื่องแต่งกายโดยรวม เช่น เสื้อและกางเกง','Pakaian secara umum, seperti baju dan seluar.','Pakaian secara umum, seperti baju dan celana.','La ropa en general, como camisas y pantalones.','シャツや ズボンなどの ふくを まとめて いう ことば。']],
  ['とまと', 'tomato',
    ['A round, usually red fruit used in salads and pasta sauce.','Quả tròn thường màu đỏ, dùng trong salad và sốt mì Ý.','ผลกลมมักมีสีแดง ใช้ทำสลัดและซอสพาสต้า','Buah bulat biasanya merah yang digunakan dalam salad dan sos pasta.','Buah bulat biasanya merah untuk salad dan saus pasta.','Fruto redondo, normalmente rojo, usado en ensaladas y salsas para pasta.','サラダや パスタの ソースに つかう、まるくて あかい もの。']],
  ['さいと', 'website',
    ['A collection of pages you can open in a web browser.','Tập hợp các trang có thể mở bằng trình duyệt web.','ชุดหน้าเว็บที่เปิดได้ในเบราว์เซอร์','Kumpulan halaman yang boleh dibuka dalam pelayar web.','Kumpulan halaman yang bisa dibuka di peramban web.','Conjunto de páginas que puedes abrir en un navegador.','インターネットで ひらいて みる、ページの あつまり。']],
  ['らいと', 'light',
    ['A small lamp used to light up a dark place, for example on a bicycle.','Đèn nhỏ soi chỗ tối, chẳng hạn đèn xe đạp.','ไฟขนาดเล็กไว้ส่องที่มืด เช่น ไฟจักรยาน','Lampu kecil untuk menerangi tempat gelap, seperti pada basikal.','Lampu kecil untuk menerangi tempat gelap, seperti pada sepeda.','Lámpara pequeña para iluminar un lugar oscuro, como la de una bicicleta.','じてんしゃの まえなどに つけて、くらい みちを てらす もの。']],
  ['あるく', 'walk',
    ['To walk, moving forward on foot.','Đi bộ, di chuyển bằng chân.','เดินไปข้างหน้าด้วยเท้า','Berjalan kaki ke hadapan.','Berjalan kaki ke depan.','Caminar, desplazarse a pie.','あしを つかって、はしらずに すすむ。']],
  ['はしる', 'run',
    ['To run, moving faster than when you walk.','Chạy, di chuyển nhanh hơn đi bộ.','วิ่ง เคลื่อนที่เร็วกว่าเดิน','Berlari, bergerak lebih pantas daripada berjalan.','Berlari, bergerak lebih cepat daripada berjalan.','Correr, moverse más rápido que al caminar.','あしを つかって、あるくより はやく すすむ。']],
  ['みなみ', 'south',
    ['South, the direction opposite north.','Hướng nam, đối diện hướng bắc.','ทิศใต้ ตรงข้ามกับทิศเหนือ','Selatan, arah yang bertentangan dengan utara.','Selatan, arah yang berlawanan dengan utara.','Sur, la dirección opuesta al norte.','きたの はんたいの ほうがく。']]
];

const beginnerWords = new Map([
  ...vocabulary.map(([answer, ...clues], index) => [answer, { answer, clues, voiceId: 'vocab-' + index }]),
  ...beginnerEntries.map(([answer, voiceId, clues]) => [answer, { answer, clues, voiceId: 'beginner-' + voiceId }])
]);

const starterGrid = [['さくら', 0], ['いるい', 3], ['とまと', 6], ['さいと', 0, true], ['くるま', 1, true], ['らいと', 2, true]];

const beginnerGrids = [
  [['あな', 1], ['くるま', 3], ['つくえ', 6], ['あるく', 1, true], ['なまえ', 2, true], ['くつ', 3, true]],
  [['あき', 1], ['はしる', 3], ['した', 6], ['はし', 3, true], ['あした', 1, true], ['きる', 2, true]],
  [['かお', 0], ['みなみ', 3], ['かぎ', 7], ['かみ', 0, true], ['おなか', 1, true], ['みぎ', 5, true]]
];

function beginnerPuzzle(entries) {
  return entries.map(([answer, start, vertical]) => ({
    ...beginnerWords.get(answer), direction: vertical ? 'down' : 'across',
    cells: [...answer].map((_, index) => start + index * (vertical ? 3 : 1))
  }));
}

export const stages = themes.flatMap(([theme, color], index) => {
  const size = index + 3;
  const opening = openingStages[index];
  const added = grids[size].slice(0, opening ? 3 : 4).map((entries, puzzleIndex) => ({
    size, theme, color, ...(size >= 5 ? { barred: true, revision: 2 } : {}), ...(size === 3 ? { revision: 2 } : {}), id: size + 'x' + size + '-' + (puzzleIndex + (opening ? 2 : 1)),
    words: size === 3 ? beginnerPuzzle(beginnerGrids[puzzleIndex]) : entries.map(([wordIndex, start, vertical]) => {
      const [answer, ...clues] = vocabulary[wordIndex];
      return { answer, clues, direction: vertical ? 'down' : 'across', voiceId: 'vocab-' + wordIndex,
        cells: [...answer].map((_, index) => start + index * (vertical ? size : 1)) };
    })
  }));
  if (size === 3) return [{ ...opening, color, revision: 2, id: '3x3-1', words: beginnerPuzzle(starterGrid) }, ...added];
  return opening ? [{ ...opening, color, id: size + 'x' + size + '-1' }, ...added] : added;
});

Object.assign(copy, {
  bravo: ['Nice work!','Làm tốt lắm!','ทำได้ดีมาก!','Syabas!','Kerja bagus!','¡Muy bien!','よく できました！'],
  victory: ['All puzzles cleared!','Bạn đã giải hết các ô chữ!','ไขปริศนาครบทุกด่านแล้ว!','Semua teka silang kata selesai!','Semua teka-teki selesai!','¡Resolviste todos los crucigramas!','ぜんもん クリア！'],
  learned: ['Listen to the words you solved.','Nghe lại những từ bạn đã giải.','ฟังคำศัพท์ที่คุณตอบถูกอีกครั้ง','Dengar semula perkataan yang anda selesaikan.','Dengarkan kembali kata yang kamu pecahkan.','Escucha las palabras que resolviste.','といた ことばを きいてみよう。']
});

copy.bars = ['Thick lines separate words.','Đường đậm ngăn cách các từ.','เส้นหนาคั่นระหว่างคำ','Garis tebal memisahkan perkataan.','Garis tebal memisahkan kata.','Las líneas gruesas separan palabras.','ふとい せんで ことばが わかれます。'];

Object.assign(copy, {
  stagePoints: ['Stage score','Điểm màn','คะแนนด่าน','Skor peringkat','Skor tahap','Puntos del nivel','ステージ とくてん'],
  totalPoints: ['Total score','Tổng điểm','คะแนนรวม','Jumlah skor','Skor total','Puntuación total','ごうけい とくてん'],
  scoreRules: ['100 per word · −10 per mistake · −25 per reveal · +50 for clearing without reveals',
    '100 mỗi từ · −10 khi sai · −25 khi hiện chữ · +50 khi hoàn thành không cần trợ giúp',
    '100 ต่อคำ · −10 เมื่อตอบผิด · −25 เมื่อเปิดตัวอักษร · +50 เมื่อผ่านโดยไม่เปิดตัวอักษร',
    '100 setiap perkataan · −10 jika salah · −25 setiap huruf bantuan · +50 jika tamat tanpa bantuan',
    '100 per kata · −10 jika salah · −25 per huruf bantuan · +50 jika selesai tanpa bantuan',
    '100 por palabra · −10 por error · −25 por letra revelada · +50 por completar sin revelar letras',
    '1ことば 100てん・まちがい −10・1もじ みる −25・ヒントなしで クリア +50']
});
