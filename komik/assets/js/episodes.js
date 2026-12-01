const ATLAS_PDF = 'https://app.baktimulya400.sch.id/uploads/topics/cmuur7j4x04sk2vkocgy7ddnx/1791778283651-8kp1r2.pdf';

const ATLAS_EPISODES = [
  {
    title: 'Benih yang Diam', topic: 'Ciri makhluk hidup', minutes: 5, pages: '20', page: 20,
    place: 'Rumah kaca', color: 'lime', alt: 'Bibit hijau dan atlas mekanis di rumah kaca.',
    objective: 'Kenali ciri makhluk hidup, bahkan ketika tidak tampak bergerak.',
    scenes: [
      ['Sebuah atlas kosong', 'Di rumah kaca, Nara dan Bimo menemukan atlas milik penjaga kebun. Enam halamannya kosong. Di halaman pertama terselip sebutir benih.', 'Bimo', 'Benihnya diam saja. Apa mungkin ini hidup?'],
      ['Tujuh petunjuk', 'Beberapa hari kemudian, akar muncul. Nara mencatat tujuh proses kehidupan: bergerak, respirasi, peka terhadap rangsang, tumbuh, berkembang biak, ekskresi, dan nutrisi.', 'Nara', 'Kita tidak perlu melihat semuanya sekaligus. Coba bandingkan benih itu dari hari ke hari!'],
      ['Uji di ambang jendela', 'Pucuk tumbuh ke arah cahaya. Itu contoh respons terhadap rangsang. Kecambah juga memakai energi dari cadangan makanan melalui respirasi. Respirasi melepaskan energi di dalam sel; bernapas saja bukan penjelasan lengkapnya.', 'Bimo', 'Kalau tumbuhan diam di pot, itu bukan berarti ia tidak melakukan apa-apa.'],
      ['Jejak pertama muncul', 'Nara menggambar pucuk di atlas. Cap pertama muncul dan membuka petunjuk menuju arsip. Ekskresi membuang zat sisa dari proses tubuh. Nutrisi menyediakan bahan dan sumber energi. Berkembang biak memungkinkan adanya keturunan, meski tidak semua individu melakukannya.', 'Nara', 'Benda bisa bergerak tanpa hidup. Cari beberapa petunjuk, bukan hanya satu.'],
    ],
    activity: {
      frame: 2,
      prompt: 'Pucuk yang membelok ke arah jendela menunjukkan respons terhadap apa?',
      options: ['Suara', 'Cahaya', 'Sentuhan'], answer: 1,
      explanation: 'Arah cahaya dari jendela menjadi rangsang bagi tumbuhan.',
    },
    recap: ['Gerak bukan satu-satunya ciri kehidupan.', 'Pertumbuhan dan respons terhadap rangsang dapat diamati dari waktu ke waktu.'],
    quiz: [
      ['Sebuah mainan berjalan karena baterai. Mengapa gerak saja tidak membuktikan bahwa mainan itu hidup?', ['Gerak juga bisa terjadi pada benda tak hidup.', 'Makhluk hidup tidak pernah bergerak.', 'Benda hidup tidak membutuhkan energi.'], 0, 'Mainan bergerak dengan mesin, tetapi tidak menjalankan proses kehidupan seperti tumbuh atau bereproduksi.'],
      ['Zat sisa dari proses di dalam tubuh dibuang melalui proses apa?', ['Nutrisi', 'Pertumbuhan', 'Ekskresi'], 2, 'Ekskresi ialah pembuangan zat sisa yang dihasilkan oleh proses tubuh.'],
    ],
  },
  {
    title: 'Label yang Menipu', topic: 'Taksonomi', minutes: 6, pages: '3–12', page: 3,
    place: 'Arsip satwa', color: 'peach', alt: 'Koala dan kartu pengelompokan di sebuah arsip satwa.',
    objective: 'Urutkan tingkat klasifikasi dan baca nama ilmiah dengan benar.',
    scenes: [
      ['Awas, beruang?', 'Di arsip, laci beruang terbuka. Kartu koala terselip di dalamnya. Bimo menunjuk tulisan “koala bear” pada label lama.', 'Bimo', 'Kalau namanya “beruang koala”, masa kartunya salah laci?'],
      ['Dari rak besar ke kartu kecil', 'Taksonomi adalah cara mengenali, menamai, dan mengelompokkan makhluk hidup. Bayangkan perpustakaan dengan laci yang makin khusus: kingdom → filum/divisi → kelas → ordo → famili → genus → spesies.', 'Nara', 'Kingdom itu seperti rak besar. Spesies itu seperti satu kartu yang sangat khusus.'],
      ['Baca nama dua bagian', 'Nama ilmiah koala adalah <i>Phascolarctos cinereus</i>. Bagian pertama adalah genus dan diawali huruf besar. Bagian kedua, penunjuk spesies, ditulis huruf kecil. Keduanya dicetak miring atau digarisbawahi saat ditulis tangan.', 'Bimo', 'Jadi kita bisa tahu hewan mana yang dimaksud, walaupun nama sehari-harinya berbeda.'],
      ['Kartu kembali ke lacinya', 'Nara memindahkan kartu koala. Koala adalah mamalia berkantung, bukan beruang. Panda merah dan panda raksasa juga berbeda famili. Nama sehari-hari tidak selalu menunjukkan kekerabatan.', 'Nara', 'Cocokkan ciri dan kelompoknya. Jangan langsung percaya pada julukannya.'],
    ],
    activity: {
      frame: 2,
      prompt: 'Pilih cara penulisan nama ilmiah koala yang tepat.',
      options: ['<i>phascolarctos Cinereus</i>', '<i>Phascolarctos Cinereus</i>', '<i>Phascolarctos cinereus</i>'], answer: 2,
      explanation: 'Genus diawali huruf besar; penunjuk spesies ditulis huruf kecil. Keduanya dicetak miring.',
    },
    recap: ['Klasifikasi bergerak dari kelompok luas ke kelompok yang lebih khusus.', 'Nama ilmiah dua bagian membantu menghindari kebingungan dari nama sehari-hari.'],
    quiz: [
      ['Setelah famili, tingkat mana yang lebih khusus?', ['Genus', 'Ordo', 'Kelas'], 0, 'Urutannya dari luas ke khusus adalah kingdom, filum/divisi, kelas, ordo, famili, genus, lalu spesies.'],
      ['Mengapa label “koala bear” tidak cukup untuk mengelompokkan koala?', ['Karena nama sehari-hari selalu menunjukkan genus.', 'Karena koala sebenarnya tidak punya kelompok.', 'Karena nama sehari-hari bisa menyesatkan; koala adalah mamalia berkantung.'], 2, 'Koala bukan beruang. Ciri dan klasifikasi memberi informasi yang lebih jelas daripada julukan.'],
    ],
  },
  {
    title: 'Jalur Bercabang', topic: 'Kunci dikotomi', minutes: 6, pages: '13–15', page: 13,
    place: 'Kebun penanda', color: 'sand', alt: 'Daun berbentuk kipas dan kaca pembesar di percabangan kebun.',
    objective: 'Gunakan dua pilihan berlawanan pada setiap langkah untuk mengenali contoh spesimen.',
    scenes: [
      ['Peta tanpa nama', 'Di kebun penanda, mereka menemukan satu daun pipih berbentuk kipas. Atlas meminta mereka memilih satu dari tiga kartu: pinus, ginkgo, atau mangga.', 'Bimo', 'Kalau aku menebak dari warnanya saja, ketiganya bisa hijau.'],
      ['Selalu dua jalan', 'Kunci dikotomi adalah serangkaian pilihan berpasangan yang saling berlawanan. Pada tiap langkah, amati satu ciri lalu pilih deskripsi yang cocok. Itu membawamu ke langkah berikutnya atau langsung ke nama.', 'Nara', 'Mulai dari hal yang terlihat jelas. Apakah daunnya seperti jarum, atau tidak seperti jarum?'],
      ['Ikuti cirinya', 'Dalam kunci mini ini, daun seperti jarum mengarah ke pinus. Jika tidak seperti jarum, periksa bentuk kipas: berbentuk kipas mengarah ke ginkgo; tidak berbentuk kipas mengarah ke mangga.', 'Bimo', 'Jangan melompati pertanyaan. Ayo cocokkan dengan daun kipas kita!'],
      ['Peta kembali terbaca', 'Di balik kartu yang tepat ada simbol mikroskop. Kunci mini ini hanya dirancang untuk tiga spesimen yang tersedia, bukan untuk semua daun di dunia.', 'Nara', 'Kunci membantu mengenali spesimen. Bentuk daun saja tidak membuktikan dua tumbuhan berkerabat dekat.'],
    ],
    activity: {
      frame: 2, prompt: 'Daun misteri berbentuk kipas dan tidak berbentuk jarum. Ikuti kuncinya.',
      options: ['Daun seperti jarum', 'Daun tidak seperti jarum'], answer: 1,
      explanation: 'Karena daun bukan berbentuk jarum, lanjutkan ke pasangan kedua.',
      branch: {
        prompt: 'Langkah 2: sekarang lihat bentuk daunnya.',
        options: ['Berbentuk kipas', 'Tidak berbentuk kipas'], answer: 0,
        explanation: 'Ketemu! Pada kunci ini, daun berbentuk kipas mengarah ke ginkgo.',
      },
    },
    recap: ['Satu langkah punya dua pilihan yang berlawanan.', 'Pilih berdasarkan ciri yang bisa kamu amati, bukan tebakan.'],
    quiz: [
      ['Manakah pasangan pilihan yang cocok untuk sebuah langkah kunci dikotomi?', ['Berdaun hijau / berbatang tinggi', 'Berbentuk kipas / tidak berbentuk kipas', 'Warnanya indah / terlihat menarik'], 1, 'Kedua pilihan menguji satu ciri yang sama dan saling berlawanan.'],
      ['Dalam kunci mini tadi, daun tidak seperti jarum dan tidak berbentuk kipas. Ke mana kunci mengarah?', ['Pinus', 'Ginkgo', 'Mangga'], 2, 'Bukan jarum berarti lanjut ke langkah kedua; bukan kipas berarti mangga dalam kunci ini.'],
    ],
  },
  {
    title: 'Tiga Dunia Sel', topic: 'Tiga domain kehidupan', minutes: 6, pages: '16–19', page: 16,
    place: 'Ruang mikroskop', color: 'aqua', alt: 'Mikroskop dan ilustrasi sederhana tiga jenis sel.',
    objective: 'Bandingkan Bacteria, Archaea, dan Eukarya dari ciri selnya.',
    scenes: [
      ['Pintu di balik lensa', 'Mikroskop menyala dan atlas menggambar tiga pintu. Untuk membukanya, mereka perlu mengelompokkan gambar sel. Semua gambar pada layar adalah model, bukan sampel asli.', 'Bimo', 'Sel sekecil ini bisa punya kelompok yang berbeda?'],
      ['Lihat inti sel', 'Domain lebih luas daripada kingdom. Bacteria dan Archaea adalah prokariota: selnya tidak punya inti bermembran. Eukarya punya inti bermembran. Hewan, tumbuhan, dan jamur termasuk Eukarya, begitu juga beberapa organisme bersel satu seperti ameba.', 'Nara', 'Bersel satu tidak otomatis berarti bakteri. Ameba hanya punya satu sel, tapi selnya punya inti.'],
      ['Bahan dinding sel', 'Dinding sel bakteri umumnya mengandung peptidoglikan. Dinding sel Archaea tidak mengandung peptidoglikan. Sebagian Archaea hidup di lingkungan ekstrem, tetapi ada juga di tanah dan laut.', 'Bimo', 'Jadi tempat tinggal saja tidak cukup untuk mengenali domainnya.'],
      ['Tiga pintu, satu atlas', 'Bimo memasang ketiga lambang: Bacteria, Archaea, Eukarya. Atlas menampilkan peta dengan garis bercabang. Mereka bersiap membaca perjalanan garis itu.', 'Nara', 'Cari inti sel dulu. Jika tidak ada, ciri lain seperti bahan dinding sel bisa membantu membedakan.'],
    ],
    activity: {
      frame: 1, prompt: 'Model menunjukkan organisme bersel satu dengan inti bermembran. Masuk pintu mana?',
      options: ['Bacteria', 'Eukarya', 'Archaea'], answer: 1,
      explanation: 'Ciri kuncinya adalah inti bermembran, bukan jumlah sel.',
    },
    recap: ['Eukarya memiliki inti bermembran; Bacteria dan Archaea tidak.', 'Peptidoglikan membantu membedakan dinding sel bakteri dari dinding sel Archaea.'],
    quiz: [
      ['Kelompok mana yang mencakup tumbuhan dan ameba?', ['Archaea', 'Bacteria', 'Eukarya'], 2, 'Tumbuhan dan ameba sama-sama termasuk Eukarya karena selnya punya inti bermembran.'],
      ['Dinding sel pada model mengandung peptidoglikan. Itu petunjuk untuk domain mana?', ['Bacteria', 'Archaea', 'Eukarya'], 0, 'Peptidoglikan merupakan ciri khas dinding sel bakteri; dinding sel Archaea tidak mengandungnya.'],
    ],
  },
  {
    title: 'Pohon Keluarga Raksasa', topic: 'Kladogram', minutes: 7, pages: '21–33', page: 21,
    place: 'Pohon arsip', color: 'lime', alt: 'Pohon bercabang dengan ilustrasi katak, kadal, dan burung.',
    objective: 'Baca percabangan, leluhur bersama, dan klad tanpa terkecoh posisi ujungnya.',
    scenes: [
      ['Pertanyaan di pangkal pohon', 'Di luar arsip, peta bercabang diproyeksikan di batang pohon. Ada kartu katak, kadal, dan burung. Bimo bergerak mendekati dua kartu yang terlihat bersebelahan.', 'Bimo', 'Kalau dua kartu paling dekat di kertas, berarti merekalah kerabat terdekat?'],
      ['Telusuri cabang, bukan jaraknya', 'Kladogram menggambarkan dugaan kekerabatan. Akar mewakili leluhur bersama semua kelompok yang ditampilkan. Simpul adalah titik percabangan yang mewakili leluhur bersama. Satu klad mencakup satu leluhur dan semua keturunannya.', 'Nara', 'Jangan ukur jarak antarujung. Ikuti garisnya kembali sampai bertemu di simpul.'],
      ['Tiga kartu, dua simpul', 'Pada diagram sederhana ini, kadal dan burung berbagi leluhur bersama yang lebih baru daripada dengan katak. Telur amniotik (dengan selaput pelindung embrio) adalah contoh ciri turunan bersama pada cabang kadal dan burung. Empat tungkai adalah ciri leluhur bersama ketiga garis, termasuk sayap burung yang merupakan tungkai depan.', 'Bimo', 'Katak jadi kelompok pembanding untuk kelompok kadal dan burung.'],
      ['Putar cabangnya', 'Nara menukar posisi ujung kadal dan burung tanpa memutus garis. Hubungannya tidak berubah. Pada kladogram ini, panjang garis bukan ukuran waktu. Pada pohon evolusi yang dikalibrasi dalam waktu, skala atau legenda menunjukkan artinya.', 'Nara', 'Kekerabatan dibaca dari simpul, bukan dari atas-bawah atau panjang garis.'],
    ],
    activity: {
      frame: 2, prompt: 'Dua ujung mana yang bertemu pada simpul yang lebih baru?',
      options: ['Kadal dan burung', 'Katak dan kadal', 'Katak dan burung'], answer: 0,
      explanation: 'Kadal dan burung bergabung dulu pada simpul yang sama sebelum cabangnya bertemu garis katak.',
      diagram: true,
    },
    recap: ['Kerabat yang lebih dekat berbagi leluhur bersama yang lebih baru.', 'Memutar percabangan tidak mengubah kekerabatan.', 'Panjang cabang hanya dibaca menurut skala atau legenda yang diberikan.'],
    quiz: [
      ['Apa yang termasuk dalam satu klad lengkap?', ['Dua organisme yang terlihat mirip saja.', 'Satu leluhur dan semua keturunannya.', 'Leluhur tanpa keturunan.'], 1, 'Klad mencakup leluhur bersama serta semua cabang keturunannya.'],
      ['Pada diagram tadi, cabang burung dan kadal diputar sehingga ujungnya bertukar tempat. Apa yang berubah?', ['Letak label saja.', 'Katak menjadi leluhur kadal.', 'Kadal dan burung berhenti berkerabat.'], 0, 'Selama simpul dan hubungan cabangnya sama, kekerabatan tidak berubah.'],
    ],
  },
  {
    title: 'Mirip Belum Tentu Saudara', topic: 'Bukti kekerabatan', minutes: 7, pages: '34–39', page: 34,
    place: 'Jendela laut', color: 'aqua', alt: 'Lumba-lumba dan hiu sedang berenang di laut.',
    objective: 'Jelaskan evolusi konvergen dan kenali kegunaan bukti molekuler.',
    scenes: [
      ['Dua bayangan di laut', 'Halaman terakhir meminta mereka membandingkan dua bayangan di akuarium. Keduanya punya sirip punggung dan bentuk tubuh yang memperlancar gerak dalam air.', 'Bimo', 'Yang satu hiu, yang satu lumba-lumba. Kalau bentuknya mirip, apakah mereka kerabat dekat?'],
      ['Mirip karena tantangan yang sama', 'Hiu adalah ikan bertulang rawan yang bernapas dengan insang. Lumba-lumba adalah mamalia yang bernapas dengan paru-paru. Bentuk tubuh yang mirip bisa berkembang secara terpisah sebagai penyesuaian terhadap lingkungan yang mirip. Itu disebut evolusi konvergen.', 'Nara', 'Mirip untuk berenang tidak berarti mereka berada pada cabang keluarga yang paling dekat.'],
      ['Baca petunjuk yang tak terlihat', 'Peneliti juga membandingkan bagian DNA atau protein yang sepadan. Kemiripan pada banyak bagian dapat mendukung dugaan kekerabatan. Jam molekuler memakai laju perubahan genetik yang diperkirakan untuk memperkirakan kapan dua garis keturunan berpisah; hasilnya bukan tanggal pasti.', 'Bimo', 'Jadi kita perlu beberapa jenis bukti, bukan satu kemiripan saja.'],
      ['Atlas lengkap', 'Nara dan Bimo menyandingkan gambar sirip, insang, dan paru-paru. Halaman terakhir terisi. Di sampul, atlas memunculkan pesan penjaga kebun: peta terbaik lahir dari pertanyaan yang bisa diuji.', 'Nara', 'Besok, pilih dua hewan yang kelihatan mirip. Apa persamaannya? Apa bedanya?'],
    ],
    activity: {
      frame: 1, prompt: 'Keduanya jago berenang. Ciri mana yang membantu membedakan mereka?',
      options: ['Keduanya hidup di air.', 'Keduanya punya sirip punggung.', 'Hiu memakai insang; lumba-lumba memakai paru-paru.'], answer: 2,
      explanation: 'Alat pernapasan menunjukkan perbedaan penting yang tidak tampak dari siluet tubuhnya.',
    },
    recap: ['Kesamaan bentuk dapat muncul secara terpisah karena tantangan lingkungan yang mirip.', 'Data DNA atau protein yang sepadan dapat membantu menguji dugaan kekerabatan.'],
    quiz: [
      ['Hiu dan lumba-lumba sama-sama bertubuh ramping untuk berenang. Apa penjelasan terbaik?', ['Bentuk ramping saja membuktikan keduanya satu famili.', 'Bentuk serupa dapat berkembang secara terpisah (evolusi konvergen).', 'Lumba-lumba berubah menjadi ikan saat berenang.'], 1, 'Bentuk yang membantu bergerak di air dapat berkembang pada garis keturunan yang berbeda.'],
      ['Informasi apa yang diperkirakan dengan jam molekuler?', ['Waktu dua garis keturunan berpisah.', 'Jumlah sirip yang dimiliki hewan.', 'Usia seekor hewan hari ini.'], 0, 'Jam molekuler memperkirakan waktu pemisahan garis keturunan menggunakan laju perubahan genetik.'],
    ],
  },
];
