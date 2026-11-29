export const languages = [
  ['en','🇬🇧','English'], ['vi','🇻🇳','Tiếng Việt'], ['th','🇹🇭','ไทย'],
  ['ms','🇲🇾','Bahasa Melayu'], ['id','🇮🇩','Bahasa Indonesia'], ['es','🇪🇸','Español'], ['ja','🇯🇵','日本語']
];

export const words = [
  { direction: 'across', answer: 'さくら', cells: [0,1,2], icon: '🌸',
    clues: ['Pink blossoms you can see in spring.','Hoa màu hồng nở vào mùa xuân.','ดอกไม้สีชมพูที่บานในฤดูใบไม้ผลิ','Bunga merah jambu yang mekar pada musim bunga.','Bunga merah muda yang mekar pada musim semi.','Flores rosadas que florecen en primavera.','はるに さく ピンクの はな。'] },
  { direction: 'down', answer: 'さかな', cells: [0,3,6], image: 'assets/fish.webp',
    clues: ['It swims and has fins.','Con vật biết bơi và có vây.','สัตว์ที่ว่ายน้ำได้และมีครีบ','Haiwan yang berenang dan mempunyai sirip.','Hewan yang berenang dan memiliki sirip.','Nada y tiene aletas.','ひれが あって、みずの なかを およぐ。'] },
  { direction: 'down', answer: 'らくだ', cells: [2,5,8], icon: '🐪',
    clues: ['A desert animal with a hump.','Động vật sa mạc có bướu.','สัตว์ทะเลทรายที่มีโหนก','Haiwan gurun yang mempunyai bonggol.','Hewan gurun yang memiliki punuk.','Un animal del desierto con joroba.','せなかに こぶが ある さばくの どうぶつ。'] },
  { direction: 'across', answer: 'なみだ', cells: [6,7,8], icon: '💧',
    clues: ['Drops that fall from your eyes when you cry.','Những giọt chảy ra từ mắt khi bạn khóc.','หยดที่ไหลจากตาเมื่อร้องไห้','Titisan yang jatuh dari mata ketika menangis.','Tetesan dari mata saat menangis.','Gotas que caen de los ojos al llorar.','なくと ひとみから こぼれる しずく。'] }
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
  restart: ['Replace the saved puzzle?','Thay ván đã lưu?','แทนที่เกมที่บันทึกไว้หรือไม่','Gantikan permainan tersimpan?','Ganti permainan tersimpan?','¿Reemplazar la partida guardada?','セーブした データを うわがきしますか？']
};

export const stages = [
  { size: 3, theme: 'garden', words },
  { size: 4, theme: 'lunch', words: [
    { direction: 'across', answer: 'おにぎり', cells: [0,1,2,3], icon: '🍙',
      clues: ['A rice ball you can hold in one hand.','Cơm nắm có thể cầm bằng một tay.','ข้าวปั้นที่ถือได้ด้วยมือข้างเดียว','Nasi kepal yang boleh dipegang dengan sebelah tangan.','Nasi kepal yang bisa dipegang dengan satu tangan.','Bola de arroz que se come con la mano.','かたてで もてる ごはんの おだんご。'] },
    { direction: 'down', answer: 'おしるこ', cells: [0,4,8,12], icon: '🥣',
      clues: ['Sweet red bean soup, often served with mochi.','Chè đậu đỏ ngọt thường ăn cùng bánh mochi.','ซุปถั่วแดงหวาน มักเสิร์ฟพร้อมโมจิ','Sup kacang merah manis, biasanya dihidang dengan mochi.','Sup kacang merah manis, biasanya disajikan dengan mochi.','Sopa dulce de judías rojas, a menudo con mochi.','おもちを いれる、あずきの あまい スープ。'] },
    { direction: 'down', answer: 'りんご', cells: [3,7,11], icon: '🍎',
      clues: ['A crisp fruit that is often red or green.','Quả giòn thường có màu đỏ hoặc xanh.','ผลไม้กรอบที่มักมีสีแดงหรือเขียว','Buah rangup yang biasanya merah atau hijau.','Buah renyah yang biasanya berwarna merah atau hijau.','Fruta crujiente, normalmente roja o verde.','あかや みどりの いろが ある、しゃきしゃきした くだもの。'] },
    { direction: 'across', answer: 'こむぎ', cells: [12,13,14], icon: '🌾',
      clues: ['The grain ground into flour for bread.','Loại hạt được xay thành bột để làm bánh mì.','ธัญพืชที่นำมาบดเป็นแป้งทำขนมปัง','Bijirin yang dikisar menjadi tepung untuk membuat roti.','Biji-bijian yang digiling menjadi tepung untuk membuat roti.','Cereal que se muele para hacer harina de pan.','こなに すると パンが つくれる つぶ。'] }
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
