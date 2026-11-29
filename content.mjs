import { vocabulary, grids } from './course-data.mjs?v=4';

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
  wordSolved: ['Solved','Đã giải','ตอบถูกแล้ว','Selesai','Sudah terjawab','Resuelto','せいかいずみ'],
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

const fourByFourEntries = [
  ["すきやき", "four-0", ["Sukiyaki: thin beef and vegetables cooked in a sweet soy sauce broth", "Món bò và rau nấu với nước tương ngọt", "สุกี้ยากี้ญี่ปุ่น เนื้อวัวและผักต้มในน้ำซอสรสหวาน", "Hidangan daging lembu dan sayur dalam kuah kicap manis", "Hidangan daging sapi dan sayur dalam kuah kecap manis", "Carne de vacuno fina y verduras cocinadas con salsa de soja dulce", "うすい ぎゅうにくや やさいを あまからく にる なべりょうり"]],
  ["こんきょ", "four-1", ["Evidence or a reason that supports what you say", "Căn cứ để chứng minh điều mình nói", "หลักฐานหรือเหตุผลที่รองรับสิ่งที่พูด", "Bukti atau alasan yang menyokong sesuatu kenyataan", "Bukti atau alasan yang mendukung pernyataan", "Prueba o razón que respalda lo que dices", "そう いえる りゆうや しょうこ"]],
  ["やりとり", "four-2", ["An exchange, such as sending messages back and forth", "Sự trao đổi qua lại, chẳng hạn bằng tin nhắn", "การโต้ตอบไปมา เช่น การส่งข้อความ", "Pertukaran seperti menghantar mesej berbalas", "Pertukaran seperti berkirim pesan bolak-balik", "Intercambio, por ejemplo de mensajes de ida y vuelta", "メッセージなどを たがいに おくったり うけとったり すること"]],
  ["かんり", "four-3", ["Managing something, such as money or a schedule", "Việc quản lý tiền bạc hoặc lịch trình", "การจัดการ เช่น จัดการเงินหรือตารางเวลา", "Mengurus sesuatu seperti wang atau jadual", "Mengelola sesuatu, seperti uang atau jadwal", "Gestionar algo, como el dinero o un horario", "おかねや よていなどを きちんと まとめて あつかうこと"]],
  ["すこやか", "four-4", ["Healthy, as in a child growing up healthy", "Khỏe mạnh, như một đứa trẻ lớn lên khỏe mạnh", "แข็งแรง เช่น เด็กที่เติบโตอย่างแข็งแรง", "Sihat, seperti kanak-kanak yang membesar dengan sihat", "Sehat, seperti anak yang tumbuh sehat", "Sano, como un niño que crece con buena salud", "からだや こころが げんきな ようす"]],
  ["きんりん", "four-5", ["The area close by, such as the area around your house", "Khu vực lân cận, như xung quanh nhà", "บริเวณใกล้เคียง เช่น รอบบ้าน", "Kawasan berdekatan, seperti sekitar rumah", "Daerah sekitar, seperti sekitar rumah", "Zona cercana, por ejemplo alrededor de tu casa", "いえなどの まわりに ある、ちかい ばしょ"]],
  ["やきとり", "four-6", ["Pieces of chicken grilled on skewers", "Thịt gà xiên nướng", "ไก่เสียบไม้ย่าง", "Ayam yang dipanggang pada lidi", "Ayam yang dipanggang dengan tusuk", "Brochetas de pollo a la parrilla", "とりの にくを くしに さして やいた たべもの"]],
  ["きょり", "four-7", ["How far apart two places are", "Khoảng cách giữa hai nơi", "ระยะห่างระหว่างสองสถานที่", "Jarak antara dua tempat", "Jarak antara dua tempat", "Distancia entre dos lugares", "ふたつの ばしょが どのくらい はなれているか"]],
  ["ときどき", "four-8", ["Sometimes, on some occasions", "Đôi khi", "บางครั้ง", "Kadang-kadang", "Kadang-kadang", "A veces", "いつも ではなく、たまに"]],
  ["しんじゅ", "four-9", ["A shiny round gem made inside an oyster", "Viên ngọc sáng tròn hình thành trong con trai", "ไข่มุกกลมแวววาวที่เกิดในหอย", "Mutiara bulat berkilau yang terbentuk dalam tiram", "Mutiara bulat berkilau yang terbentuk dalam tiram", "Perla redonda y brillante que se forma en una ostra", "かいの なかで できる、まるくて ひかる たま"]],
  ["よじょう", "four-10", ["Left over, such as food prepared in excess", "Phần dư, như đồ ăn làm nhiều hơn mức cần", "ส่วนที่เหลือเกิน เช่น อาหารที่ทำเกินจำเป็น", "Lebihan, seperti makanan yang disediakan melebihi keperluan", "Kelebihan, seperti makanan yang dibuat melebihi kebutuhan", "Excedente, como comida preparada de más", "ひつような ぶんより おおくて、あまった ぶん"]],
  ["りょうり", "four-11", ["Cooking, or a dish prepared to eat", "Việc nấu ăn hoặc món ăn đã chế biến", "การทำอาหาร หรืออาหารที่ทำเสร็จแล้ว", "Memasak atau hidangan yang sudah disediakan", "Memasak atau hidangan yang sudah dibuat", "Cocinar o un plato ya preparado", "たべものを つくることや、つくった たべもの"]],
  ["としより", "four-12", ["An elderly person", "Người cao tuổi", "ผู้สูงอายุ", "Orang yang sudah lanjut usia", "Orang lanjut usia", "Una persona mayor", "ねんれいが たかい ひと"]],
  ["きんじょ", "four-13", ["The neighborhood close to where you live", "Khu phố gần nơi bạn sống", "ละแวกใกล้บ้าน", "Kawasan berhampiran tempat tinggal", "Lingkungan dekat tempat tinggal", "El vecindario cerca de donde vives", "じぶんの いえの すぐ ちかく"]],
  ["どじょう", "four-14", ["A small freshwater fish with whiskers that lives in muddy water", "Cá chạch nhỏ có râu sống ở vùng nước bùn", "ปลาน้ำจืดตัวเล็กมีหนวดที่อาศัยในน้ำโคลน", "Ikan air tawar kecil bermisai yang hidup di air berlumpur", "Ikan air tawar kecil berkumis yang hidup di air berlumpur", "Locha: pez pequeño de agua dulce con barbas que vive en agua fangosa", "たんぼなどの どろに すむ、ひげの ある ちいさな さかな"]],
  ["まいとし", "four-15", ["Every year", "Mỗi năm", "ทุกปี", "Setiap tahun", "Setiap tahun", "Cada año", "いちねんに いちどずつ、なんねんも"]],
  ["えんりょ", "four-16", ["Holding back out of politeness, as when refusing an extra serving", "Giữ ý vì lịch sự, chẳng hạn từ chối phần ăn thêm", "เกรงใจ เช่น ปฏิเสธอาหารเพิ่มอย่างสุภาพ", "Menahan diri kerana sopan, seperti menolak hidangan tambahan", "Menahan diri demi sopan santun, seperti menolak porsi tambahan", "Contenerse por cortesía, como al rechazar otra ración", "あいてに きを つかって、じぶんの したいことを ひかえること"]],
  ["むしょう", "four-17", ["Free of charge, with no payment required", "Miễn phí, không cần trả tiền", "ฟรี ไม่ต้องจ่ายเงิน", "Percuma, tidak perlu membayar", "Gratis, tidak perlu membayar", "Gratuito, sin pagar nada", "おかねを はらわなくて よいこと"]],
  ["まえむき", "four-18", ["Positive and ready to try, even after a setback", "Tích cực và sẵn sàng thử lại dù gặp thất bại", "คิดบวกและพร้อมลองแม้จะเจอความล้มเหลว", "Bersikap positif dan sedia mencuba walaupun pernah gagal", "Bersikap positif dan siap mencoba walaupun pernah gagal", "Positivo y dispuesto a intentarlo pese a un revés", "うまく いかなくても、つぎに むけて がんばろうと する ようす"]],
  ["いんしゅ", "four-19", ["Drinking alcohol", "Việc uống đồ có cồn", "การดื่มเครื่องดื่มแอลกอฮอล์", "Meminum minuman beralkohol", "Meminum minuman beralkohol", "Consumo de bebidas alcohólicas", "おさけを のむこと"]],
  ["とりょう", "four-20", ["Paint used to cover a wall or other surface", "Sơn phủ lên tường hoặc bề mặt khác", "สีสำหรับทาผนังหรือพื้นผิว", "Cat untuk menyalut dinding atau permukaan", "Cat untuk melapisi dinding atau permukaan", "Pintura para recubrir una pared u otra superficie", "かべなどに ぬって、いろを つける ざいりょう"]],
  ["しょうり", "four-21", ["Victory in a game or competition", "Chiến thắng trong trò chơi hoặc cuộc thi", "ชัยชนะในการเล่นหรือการแข่งขัน", "Kemenangan dalam permainan atau pertandingan", "Kemenangan dalam permainan atau perlombaan", "Victoria en un juego o competición", "しあいや ゲームで かつこと"]],
];
const fourByFourGrids = [
  { across: ['すきやき', 'こんきょ', 'やりとり', 'かんり'], down: ['すこやか', 'きんりん', 'やきとり', 'きょり'] },
  { across: ['ときどき', 'しんじゅ', 'よじょう', 'りょうり'], down: ['としより', 'きんじょ', 'どじょう', 'きゅうり'] },
  { across: ['まいとし', 'えんりょ', 'むしょう', 'きゅうり'], down: ['まえむき', 'いんしゅ', 'とりょう', 'しょうり'] }
];

const fiveByFiveEntries = [
  ["おそろしい", "five-01", ["Terrifying", "Đáng sợ", "น่ากลัวมาก", "Amat menakutkan", "Sangat menakutkan", "Aterrador", "とても こわい"]],
  ["もうじゅう", "five-02", ["A fierce wild animal, such as a lion", "Thú dữ, như sư tử", "สัตว์ป่าดุร้าย เช่น สิงโต", "Binatang buas seperti singa", "Binatang buas seperti singa", "Fiera, como un león", "ライオンの ような、つよくて あぶない どうぶつ"]],
  ["いりょう", "five-03", ["Medical care for illness or injury", "Chăm sóc y tế khi bị bệnh hoặc bị thương", "การดูแลรักษาเมื่อเจ็บป่วยหรือบาดเจ็บ", "Penjagaan perubatan untuk penyakit atau kecederaan", "Perawatan medis untuk penyakit atau cedera", "Atención médica por enfermedad o lesión", "びょうきや けがを なおす ための しごと"]],
  ["きょういく", "five-04", ["Education, such as what children receive at school", "Giáo dục, chẳng hạn như ở trường học", "การศึกษา เช่น ที่เด็กได้รับในโรงเรียน", "Pendidikan, seperti di sekolah", "Pendidikan, seperti di sekolah", "Educación, como la que se recibe en la escuela", "がっこうなどで こどもに いろいろな ことを おしえること"]],
  ["りく", "five-05", ["Dry land, as opposed to the sea", "Đất liền, trái với biển", "พื้นดิน ตรงข้ามกับทะเล", "Daratan, lawan laut", "Daratan, kebalikan dari laut", "Tierra firme, frente al mar", "うみに たいして、じめんが ある ところ"]],
  ["つき", "five-06", ["The moon, which is full about once a month", "Mặt trăng, tròn khoảng mỗi tháng một lần", "ดวงจันทร์ที่เต็มดวงประมาณเดือนละครั้ง", "Bulan yang mengambang penuh kira-kira sekali sebulan", "Bulan yang purnama sekitar sebulan sekali", "La luna, que se llena aproximadamente una vez al mes", "よるの そらに みえて、まるい ひも ある"]],
  ["おもいきり", "five-07", ["With all your strength, as when kicking a ball", "Hết sức, như khi sút bóng thật mạnh", "อย่างสุดแรง เช่น ตอนเตะลูกบอล", "Dengan sekuat tenaga, seperti ketika menendang bola", "Sekuat tenaga, seperti saat menendang bola", "Con todas tus fuerzas, como al patear una pelota", "ボールを ける ときなどに、ちからを ぜんぶ だす ようす"]],
  ["そうりょく", "five-08", ["The combined strength of everyone in a team", "Toàn bộ sức lực của cả đội", "กำลังทั้งหมดของคนทั้งทีม", "Seluruh kekuatan yang digabungkan oleh satu pasukan", "Seluruh kekuatan yang digabungkan oleh satu tim", "Todas las fuerzas de un equipo juntas", "チームの みんなの ちからを あわせた もの"]],
  ["ろじょう", "five-09", ["On the street or road itself", "Ngay trên đường phố", "บนถนน", "Di atas jalan itu sendiri", "Di jalan itu sendiri", "En la propia calle o calzada", "やねの したや たてものの なか ではなく、みちの うえ"]],
  ["しゅういつ", "five-10", ["Outstanding, as in an especially fine work", "Xuất sắc, chẳng hạn một tác phẩm đặc biệt hay", "ยอดเยี่ยมโดดเด่น เช่น ผลงานที่ดีเป็นพิเศษ", "Cemerlang dan menonjol, misalnya sebuah karya yang sangat baik", "Sangat unggul, misalnya sebuah karya yang istimewa", "Sobresaliente, como una obra especialmente lograda", "たくさんの さくひんの なかで、とくに すぐれて いること"]],
  ["いう", "five-11", ["To say something aloud", "Nói thành lời", "พูดออกมาเป็นคำ", "Mengucapkan sesuatu", "Mengucapkan sesuatu", "Decir algo en voz alta", "ことばを こえに だす"]],
  ["くき", "five-12", ["The stem of a plant that holds up leaves and flowers", "Thân cây đỡ lá và hoa", "ลำต้นของพืชที่รองรับใบและดอก", "Batang tumbuhan yang menyokong daun dan bunga", "Batang tumbuhan yang menyangga daun dan bunga", "Tallo de una planta que sostiene las hojas y las flores", "はなや はっぱを ささえる、しょくぶつの ほそい ぶぶん"]],
  ["ない", "five-25", ["Absent or nonexistent", "Không có", "ไม่มี", "Tiada", "Tidak ada", "No hay", "ある の はんたい"]],
  ["かんきょう", "five-26", ["The surroundings in which people or animals live", "Môi trường sống của người hoặc động vật", "สภาพแวดล้อมที่คนหรือสัตว์อาศัยอยู่", "Persekitaran tempat manusia atau haiwan hidup", "Lingkungan tempat manusia atau hewan hidup", "Entorno en el que viven las personas o los animales", "ひとや どうぶつが くらす まわりの ようす"]],
  ["しょうご", "five-27", ["Exactly twelve noon", "Đúng mười hai giờ trưa", "เวลาเที่ยงตรง", "Tepat pukul dua belas tengah hari", "Tepat pukul dua belas siang", "Las doce del mediodía en punto", "ひるの １２じ ちょうど"]],
  ["ひょうげん", "five-28", ["Showing a feeling or idea in words, pictures, or gestures", "Thể hiện cảm xúc hoặc ý tưởng bằng lời, hình ảnh hay cử chỉ", "การสื่อความรู้สึกหรือความคิดด้วยคำพูด ภาพ หรือท่าทาง", "Menyampaikan perasaan atau idea dengan kata-kata, gambar atau gerak isyarat", "Mengungkapkan perasaan atau gagasan dengan kata, gambar, atau gerakan", "Expresar un sentimiento o una idea con palabras, imágenes o gestos", "きもちや かんがえを ことばや えで あらわす こと"]],
  ["とうぶん", "five-29", ["The sugar in a food or drink", "Lượng đường trong thức ăn hoặc đồ uống", "น้ำตาลที่อยู่ในอาหารหรือเครื่องดื่ม", "Kandungan gula dalam makanan atau minuman", "Kandungan gula dalam makanan atau minuman", "El azúcar presente en un alimento o una bebida", "たべものや のみものに はいって いる さとう など"]],
  ["いんしょう", "five-30", ["The feeling or image something leaves in your mind", "Ấn tượng mà một điều gì đó để lại", "ความรู้สึกที่สิ่งหนึ่งทิ้งไว้ในใจ", "Tanggapan yang ditinggalkan oleh sesuatu", "Kesan yang ditinggalkan oleh sesuatu", "Impresión que algo deja en tu mente", "ひとに あった ときなど、こころに のこる かんじ"]],
  ["きょうぶ", "five-31", ["The chest area of the body", "Vùng ngực của cơ thể", "บริเวณหน้าอกของร่างกาย", "Bahagian dada pada tubuh", "Bagian dada pada tubuh", "Zona del pecho", "からだの むねの ぶぶん。びょういん などで つかう ことば"]],
  ["しょうげん", "five-32", ["A statement about what you saw or heard, given as evidence", "Lời khai về điều mình đã thấy hoặc nghe", "คำให้การเกี่ยวกับสิ่งที่เห็นหรือได้ยิน", "Keterangan tentang apa yang dilihat atau didengar sebagai bukti", "Kesaksian tentang apa yang dilihat atau didengar", "Testimonio sobre lo que viste u oíste", "じけんで みたり きいたり した ことを、しょうこ として はなす こと"]],
  ["おうごん", "five-33", ["Gold, the bright yellow precious metal", "Vàng, kim loại quý màu vàng sáng", "ทองคำ โลหะมีค่าสีเหลืองเงา", "Emas, logam berharga berwarna kuning berkilat", "Emas, logam berharga berwarna kuning berkilau", "Oro, el metal precioso amarillo y brillante", "きいろく ひかる たかい きんぞく。４もじの ことば"]],
  ["こいしい", "five-34", ["Missing someone or somewhere you love", "Nhớ da diết một người hay một nơi mình yêu quý", "คิดถึงคนหรือสถานที่ที่รัก", "Merindui seseorang atau tempat yang disayangi", "Merindukan seseorang atau tempat yang disayangi", "Echar de menos a una persona o un lugar querido", "はなれた ひとや ばしょに、また あいたいと おもう"]],
  ["おうきゅう", "five-35", ["An immediate, temporary measure in an emergency", "Biện pháp tạm thời khi có việc khẩn cấp", "การรับมือชั่วคราวทันทีในเหตุฉุกเฉิน", "Tindakan sementara yang segera ketika kecemasan", "Tindakan sementara yang segera saat darurat", "Medida inmediata y provisional ante una urgencia", "きゅうな ことに、とりあえず すぐに たいおう する こと"]],
  ["おはなし", "five-36", ["A story told to someone", "Câu chuyện kể cho ai đó", "เรื่องเล่าที่เล่าให้คนอื่นฟัง", "Cerita yang dikisahkan kepada seseorang", "Cerita yang dikisahkan kepada seseorang", "Un cuento que le cuentas a alguien", "だれかが きかせて くれる ものがたり。さいしょに「お」が つく"]],
  ["きんりょく", "five-37", ["The strength of your muscles", "Sức mạnh của cơ bắp", "ความแข็งแรงของกล้ามเนื้อ", "Kekuatan otot", "Kekuatan otot", "Fuerza muscular", "おもい ものを もちあげる ときに つかう、きんにくの ちから"]],
  ["うま", "five-38", ["An animal people can ride, with a mane and hooves", "Con ngựa, động vật có bờm và móng guốc", "ม้า สัตว์มีแผงคอและกีบที่คนขี่ได้", "Kuda, haiwan berjambul dan berkuku yang boleh ditunggang", "Kuda, hewan bersurai dan berkuku yang bisa ditunggangi", "Caballo, animal con crin y cascos que se puede montar", "たてがみが あり、ひとが せなかに のれる どうぶつ"]],
  ["おおきな", "five-39", ["Big, as in “a big house”", "To lớn, như trong “ngôi nhà lớn”", "ใหญ่ เช่น ในคำว่า “บ้านหลังใหญ่”", "Besar, seperti dalam “rumah besar”", "Besar, seperti dalam “rumah besar”", "Grande, como en «una casa grande»", "「＿＿＿＿ いえ」のように、ものの おおきさを あらわす ４もじ"]],
  ["こうはんい", "five-40", ["A wide area or broad range", "Khu vực rộng hoặc phạm vi rộng", "พื้นที่หรือขอบเขตที่กว้าง", "Kawasan atau lingkungan yang luas", "Wilayah atau cakupan yang luas", "Zona extensa o alcance amplio", "ひろい はんい。たとえば、いくつもの まちに ひろがる こと"]],
  ["いきなり", "five-41", ["Suddenly, without warning", "Đột ngột, không báo trước", "จู่ ๆ โดยไม่มีสัญญาณเตือน", "Tiba-tiba tanpa amaran", "Tiba-tiba tanpa peringatan", "De repente, sin previo aviso", "まえぶれが なく、とつぜん"]],
  ["しゅしょう", "five-42", ["The prime minister, who leads the government", "Thủ tướng, người đứng đầu chính phủ", "นายกรัฐมนตรี ผู้เป็นหัวหน้ารัฐบาล", "Perdana menteri, ketua kerajaan", "Perdana menteri, pemimpin pemerintahan", "Primer ministro o primera ministra", "ないかくの いちばん うえの ひと"]],
  ["くま", "five-43", ["A large furry animal like a brown bear", "Con gấu, động vật lớn có lông dày", "หมี สัตว์ตัวใหญ่ที่มีขนหนา", "Beruang, haiwan besar yang berbulu", "Beruang, hewan besar berbulu", "Oso, animal grande de pelaje espeso", "やまなどに すむ、おおきくて けの おおい どうぶつ"]],
  ["あとおし", "five-44", ["Support that encourages someone to take a step forward", "Sự động viên giúp ai đó tiến thêm một bước", "การสนับสนุนให้ใครบางคนกล้าก้าวต่อไป", "Sokongan yang mendorong seseorang untuk melangkah ke hadapan", "Dukungan yang mendorong seseorang untuk melangkah maju", "Apoyo que anima a alguien a dar un paso adelante", "ひとが いっぽ ふみだせる ように、せなかを おす ような おうえん"]],
  ["たいしかん", "five-45", ["An embassy, where a country officially represents itself abroad", "Đại sứ quán, nơi đại diện chính thức của một nước ở nước ngoài", "สถานทูต สำนักงานตัวแทนของประเทศหนึ่งในต่างประเทศ", "Kedutaan yang mewakili sesebuah negara di negara lain", "Kedutaan yang mewakili suatu negara di negara lain", "Embajada, representación oficial de un país en otro", "ほかの くにで、じぶんの くにを だいひょう する しせつ"]],
  ["ある", "five-46", ["To exist, said of a thing rather than a person or animal", "Có hoặc tồn tại, dùng cho đồ vật", "มีหรืออยู่ ใช้กับสิ่งของ", "Ada atau wujud, digunakan untuk benda", "Ada atau terdapat, digunakan untuk benda", "Haber o existir, dicho de una cosa", "「つくえの うえに ほんが ＿＿」に はいる ことば"]],
  ["しょうさい", "five-47", ["Small details of a plan or event", "Chi tiết cụ thể của một kế hoạch hoặc sự kiện", "รายละเอียดของแผนหรือเหตุการณ์", "Butiran terperinci tentang rancangan atau acara", "Rincian sebuah rencana atau peristiwa", "Detalles de un plan o acontecimiento", "よていなどの、こまかい ところまでの じょうほう"]],
  ["つうしん", "five-48", ["Sending or receiving information over a distance", "Truyền hoặc nhận thông tin từ xa", "การส่งหรือรับข้อมูลจากระยะไกล", "Penghantaran atau penerimaan maklumat dari jauh", "Pengiriman atau penerimaan informasi dari jarak jauh", "Envío o recepción de información a distancia", "はなれた ところへ じょうほうを おくったり、うけとったり すること"]],
  ["たいしつ", "five-49", ["How a person's body naturally tends to react, for example to cold", "Cơ địa, cách cơ thể thường phản ứng, chẳng hạn với cái lạnh", "ลักษณะเฉพาะของร่างกาย เช่น การตอบสนองต่อความหนาว", "Sifat tubuh seseorang, misalnya tindak balas terhadap sejuk", "Karakter tubuh seseorang, misalnya reaksinya terhadap dingin", "Constitución física, por ejemplo cómo reacciona el cuerpo al frío", "さむさに よわい など、その ひとの からだの せいしつ"]],
  ["あいしょう", "five-50", ["How well people or things go together", "Mức độ hợp nhau giữa người hoặc vật", "ความเข้ากันได้ของคนหรือสิ่งของ", "Keserasian antara orang atau benda", "Kecocokan antara orang atau benda", "Compatibilidad entre personas o cosas", "ひとと ひと、または ものと ものの くみあわせの よしあし"]],
  ["とし", "five-51", ["Age, as when asking how old someone is", "Tuổi, như khi hỏi ai đó bao nhiêu tuổi", "อายุ เช่น เวลาถามว่าใครอายุเท่าไร", "Umur, seperti ketika bertanya berapa umur seseorang", "Umur, seperti saat bertanya usia seseorang", "Edad, como cuando preguntas cuántos años tiene alguien", "ひとが うまれてからの ねんすう。２もじの ことば"]],
  ["うし", "five-52", ["A farm animal that moos and gives milk", "Con bò, loài vật nuôi kêu ò ò và cho sữa", "วัว สัตว์เลี้ยงในฟาร์มที่ร้องและให้นม", "Lembu, haiwan ternakan yang menguak dan menghasilkan susu", "Sapi, hewan ternak yang melenguh dan menghasilkan susu", "Vaca, animal de granja que muge y da leche", "「モー」と なく、ちちを だす どうぶつ"]],
  ["おかあさん", "five-53", ["A common way to address your mother", "Cách gọi mẹ thường dùng", "คำเรียกแม่ที่ใช้ทั่วไป", "Panggilan biasa untuk ibu", "Panggilan umum untuk ibu", "Forma habitual de llamar a tu madre", "じぶんの ははを よぶ ときの ことば"]],
  ["しんるい", "five-54", ["Relatives, such as cousins, aunts, and uncles", "Họ hàng, như anh chị em họ, cô dì và chú bác", "ญาติ เช่น ลูกพี่ลูกน้อง ป้า น้า หรืออา", "Saudara-mara seperti sepupu, ibu saudara dan bapa saudara", "Kerabat seperti sepupu, bibi, dan paman", "Parientes, como primos, tías y tíos", "いとこや おじ、おば など。かぞくで つながって いる ひと"]],
];

const fiveByFiveGrid = [
  ["おそろしい", 0],
  ["もうじゅう", 5],
  ["いりょう", 10],
  ["きょういく", 15],
  ["りく", 20],
  ["つき", 23],
  ["おもいきり", 0, true],
  ["そうりょく", 1, true],
  ["ろじょう", 2, true],
  ["しゅういつ", 3, true],
  ["いう", 4, true],
  ["くき", 19, true],
];

const secondFiveByFiveGrid = [
  ["あとおし", 1],
  ["たいしかん", 5],
  ["いし", 10],
  ["ある", 13],
  ["しょうさい", 15],
  ["つうしん", 20],
  ["たいしつ", 5, true],
  ["あいしょう", 1, true],
  ["とし", 2, true],
  ["うし", 17, true],
  ["おかあさん", 3, true],
  ["しんるい", 4, true],
];

const additionalFiveByFiveGrids = [
  [
    ["ない", 0],
    ["しお", 3],
    ["かんきょう", 5],
    ["しょうご", 11],
    ["ひょうげん", 15],
    ["とうぶん", 20],
    ["なか", 0, true],
    ["ひと", 15, true],
    ["いんしょう", 1, true],
    ["きょうぶ", 7, true],
    ["しょうげん", 3, true],
    ["おうごん", 4, true],
  ],
  [
    ["こいしい", 1],
    ["おうきゅう", 5],
    ["おはなし", 10],
    ["きんりょく", 15],
    ["ない", 20],
    ["うま", 23],
    ["おおきな", 5, true],
    ["こうはんい", 1, true],
    ["いきなり", 2, true],
    ["しゅしょう", 3, true],
    ["いう", 4, true],
    ["くま", 19, true],
  ],
];

const beginnerWords = new Map([
  ...vocabulary.map(([answer, ...clues], index) => [answer, { answer, clues, voiceId: 'vocab-' + index }]),
  ...[...beginnerEntries, ...fourByFourEntries, ...fiveByFiveEntries].map(([answer, voiceId, clues]) => [answer, { answer, clues, voiceId: 'beginner-' + voiceId }])
]);

const cucumber = openingStages[1].words.find(word => word.answer === 'きゅうり');
beginnerWords.set(cucumber.answer, { answer: cucumber.answer, clues: cucumber.clues, icon: cucumber.icon, voiceId: '1-v2-3' });

const starterGrid = [['さくら', 0], ['いるい', 3], ['とまと', 6], ['さいと', 0, true], ['くるま', 1, true], ['らいと', 2, true]];

const beginnerGrids = [
  [['あな', 1], ['くるま', 3], ['つくえ', 6], ['あるく', 1, true], ['なまえ', 2, true], ['くつ', 3, true]],
  [['あき', 1], ['はしる', 3], ['した', 6], ['はし', 3, true], ['あした', 1, true], ['きる', 2, true]],
  [['かお', 0], ['みなみ', 3], ['かぎ', 7], ['かみ', 0, true], ['おなか', 1, true], ['みぎ', 5, true]]
];

function checkedPuzzle(entries, size) {
  return entries.map(([answer, start, vertical]) => ({
    ...beginnerWords.get(answer), direction: vertical ? 'down' : 'across',
    cells: [...answer].map((_, index) => start + index * (vertical ? size : 1))
  }));
}

const revisedLayouts = new Set([
  '10x10-1', '12x12-1', '12x12-3', '12x12-4', '13x13-4',
  '14x14-2', '14x14-3', '14x14-4', '15x15-1', '15x15-2', '15x15-3', '15x15-4',
  '16x16-1', '16x16-2', '16x16-3', '16x16-4'
]);

export const stages = themes.flatMap(([theme, color], index) => {
  const size = index + 3;
  if (size === 5) {
    return [fiveByFiveGrid, secondFiveByFiveGrid, ...additionalFiveByFiveGrids].map((grid, index) => ({
      size, theme, color, id: '5x5-' + (index + 1), revision: index === 0 ? 3 : 4, words: checkedPuzzle(grid, size)
    }));
  }
  const opening = openingStages[index];
  const firstAdded = opening ? 2 : 1;
  const added = grids[size].slice(0, 5 - firstAdded).map((entries, puzzleIndex) => {
    const id = size + 'x' + size + '-' + (puzzleIndex + firstAdded);
    const revision = revisedLayouts.has(id) ? 4 : size >= 5 ? 3 : 2;
    const words = size === 3 ? checkedPuzzle(beginnerGrids[puzzleIndex], size)
      : size === 4 ? checkedPuzzle([
        ...fourByFourGrids[puzzleIndex].across.map((word, row) => [word, row * size]),
        ...fourByFourGrids[puzzleIndex].down.map((word, col) => [word, col, true])
      ], size) : entries.map(([wordIndex, start, vertical]) => {
      const [answer, ...clues] = vocabulary[wordIndex];
      return { answer, clues, direction: vertical ? 'down' : 'across', voiceId: 'vocab-' + wordIndex,
        cells: [...answer].map((_, index) => start + index * (vertical ? size : 1)) };
    });
    return { size, theme, color, revision, id, words };
  });
  if (size === 3) return [{ ...opening, color, revision: 2, id: '3x3-1', words: checkedPuzzle(starterGrid, size) }, ...added];
  return opening ? [{ ...opening, color, id: size + 'x' + size + '-1' }, ...added] : added;
});

Object.assign(copy, {
  bravo: ['Nice work!','Làm tốt lắm!','ทำได้ดีมาก!','Syabas!','Kerja bagus!','¡Muy bien!','よく できました！'],
  victory: ['All puzzles cleared!','Bạn đã giải hết các ô chữ!','ไขปริศนาครบทุกด่านแล้ว!','Semua teka silang kata selesai!','Semua teka-teki selesai!','¡Resolviste todos los crucigramas!','ぜんもん クリア！'],
  learned: ['Listen to the words you solved.','Nghe lại những từ bạn đã giải.','ฟังคำศัพท์ที่คุณตอบถูกอีกครั้ง','Dengar semula perkataan yang anda selesaikan.','Dengarkan kembali kata yang kamu pecahkan.','Escucha las palabras que resolviste.','といた ことばを きいてみよう。']
});


Object.assign(copy, {
  stagePoints: ['Stage score','Điểm màn','คะแนนด่าน','Skor peringkat','Skor tahap','Puntos del nivel','ステージ とくてん'],
  totalPoints: ['Total score','Tổng điểm','คะแนนรวม','Jumlah skor','Skor total','Puntuación total','ごうけい とくてん'],
  scoreRules: ['100 per word · −10 per mistake · +50 for clearing without reveals',
    '100 mỗi từ · −10 khi sai · +50 khi hoàn thành không cần trợ giúp',
    '100 ต่อคำ · −10 เมื่อตอบผิด · +50 เมื่อผ่านโดยไม่เปิดตัวอักษร',
    '100 setiap perkataan · −10 jika salah · +50 jika tamat tanpa bantuan',
    '100 per kata · −10 jika salah · +50 jika selesai tanpa bantuan',
    '100 por palabra · −10 por error · +50 por completar sin revelar letras',
    '1ことば 100てん・まちがい −10・ヒントなしで クリア +50']
});


Object.assign(copy, {
  topScores: ['Top 3 scores','3 điểm cao nhất','คะแนนสูงสุด 3 อันดับ','3 skor tertinggi','3 skor tertinggi','Las 3 mejores puntuaciones','とくてん TOP 3'],
  localScores: ['On this browser','Trên trình duyệt này','ในเบราว์เซอร์นี้','Dalam pelayar ini','Di peramban ini','En este navegador','この ブラウザーの きろく'],
  noScores: ['Clear a puzzle to set the first score.','Giải một ô chữ để ghi điểm đầu tiên.','ไขปริศนาเพื่อบันทึกคะแนนแรก','Selesaikan teka silang kata untuk mencatat skor pertama.','Selesaikan teka-teki untuk mencatat skor pertama.','Resuelve un crucigrama para registrar la primera puntuación.','パズルを クリアして、さいしょの きろくを つくろう。']
});

Object.assign(copy, {
  retryTitle: ['Try again!','Thử lại nhé!','ลองใหม่!','Cuba lagi!','Coba lagi!','¡Inténtalo de nuevo!','ざんねん！'],
  retryDesc: ['−10 points · Try the incorrect word again.','−10 điểm · Hãy thử lại từ vừa điền sai.',
    '−10 คะแนน · ลองเติมคำที่ผิดใหม่','−10 mata · Cuba semula perkataan yang salah.',
    '−10 poin · Coba isi kembali kata yang salah.','−10 puntos · Vuelve a intentar la palabra incorrecta.',
    '−10てん。まちがえた ことばだけ やりなおします。'],
  retryPlay: ['Try now','Thử ngay','เริ่มใหม่เลย','Cuba sekarang','Coba sekarang','Volver a jugar','すぐに やりなおす']
});
