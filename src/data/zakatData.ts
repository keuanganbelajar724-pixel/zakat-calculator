import { AsnafRecipient, FiqihFaq, ReferencePrices, ZakatDoa } from '../types';

export const DEFAULT_REFERENCE_PRICES: ReferencePrices = {
  emasPerGram: 1200000,
  perakPerGram: 15000,
  berasPerKg: 18000,
  gabahPerKg: 7500,
};

export const ASNAF_RECIPIENTS: AsnafRecipient[] = [
  {
    id: 'fakir',
    name: 'Fakir',
    arabic: 'الفُقَرَاء',
    description: 'Orang yang tidak memiliki harta dan mata pencaharian sama sekali untuk memenuhi kebutuhan dasar hidupnya.',
    examples: 'Lansia sebatang kara, orang cacat total yang tak mampu bekerja, anak yatim tak berpenghasilan.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'miskin',
    name: 'Miskin',
    arabic: 'المَسَاكِين',
    description: 'Orang yang memiliki mata pencaharian tetapi hasilnya tidak cukup untuk memenuhi kebutuhan pokok bulanan.',
    examples: 'Pekerja harian berpenghasilan tidak menentu yang kesulitan memenuhi kebutuhan pangan/kesehatan keluarga.',
    iconName: 'UserX',
  },
  {
    id: 'amil',
    name: 'Amil Zakat',
    arabic: 'العَامِلِين عَلَيْهَا',
    description: 'Petugas atau lembaga resmi yang diangkat untuk mengumpulkan, mencatat, memelihara, dan mendistribusikan zakat.',
    examples: 'Pengurus BAZNAS, LAZ terverifikasi, panitia zakat resmi masjid.',
    iconName: 'Users',
  },
  {
    id: 'mualaf',
    name: 'Mualaf',
    arabic: 'المُؤَلَّفَةِ قُلُوبُهُم',
    description: 'Orang yang baru masuk Islam untuk menguatkan hatinya atau yang diharapkan komitmennya pada kebaikan Islam.',
    examples: 'Saudara muslim yang baru mengikrarkan syahadat dan membutuhkan dukungan ekonomi atau sosial.',
    iconName: 'Sparkles',
  },
  {
    id: 'riqab',
    name: 'Riqab (Hamba Sahaya)',
    arabic: 'الرِّقَاب',
    description: 'Memerdekakan budak, atau konteks modern: membebaskan korban perdagangan manusia (human trafficking) atau buruh terjebak utang terpaksa.',
    examples: 'Korban kerja paksa, Pekerja Migran terjebak majikan zalim yang membutuhkan dana penebusan.',
    iconName: 'Unlock',
  },
  {
    id: 'gharim',
    name: 'Gharimin (Orang Berutang)',
    arabic: 'الغَارِمِين',
    description: 'Orang yang menanggung utang demi memenuhi kebutuhan mendasar hidup atau mendamaikan perselisihan, bukan untuk kemaksiatan/foya-foya.',
    examples: 'Orang yang berutang demi pengobatan penyakit berat keluarga atau memperbaiki fasilitas umum yang rusak.',
    iconName: 'Receipt',
  },
  {
    id: 'fisabilillah',
    name: 'Fi Sabilillah',
    arabic: 'فِي سَبِيلِ الله',
    description: 'Segala aktivitas, perjuangan, dan da’wah yang bertujuan menegakkan agama Allah SWT dan kemaslahatan umum umat Islam.',
    examples: 'Guru ngaji di pelosok, da’i perbatasan, santri penuntut ilmu agama, pejuang pertahanan kedaulatan umat Islam.',
    iconName: 'GraduationCap',
  },
  {
    id: 'ibnusabil',
    name: 'Ibnu Sabil (Musafir)',
    arabic: 'وَابْنِ السَّبِيل',
    description: 'Musafir yang kehabisan bekal dalam perjalanan yang bertujuan kebaikan (bukan maksiat).',
    examples: 'Musafir yang kecopetan atau kehabisan bekal perjalanan dinas/studi hingga tidak bisa pulang.',
    iconName: 'Compass',
  },
];

export const ZAKAT_DOA_LIST: ZakatDoa[] = [
  {
    id: 'niat-penghasilan',
    title: 'Niat Bayar Zakat Penghasilan / Mal',
    category: 'niat',
    arabic: 'نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ مَالِي فَرْضًا لِلَّهِ تَعَالَى',
    latin: 'Nawaitu an ukhrija zakaata maali fardhan lillaahi ta\'aala.',
    translation: 'Aku berniat mengeluarkan zakat hartaku, fardhu karena Allah Ta\'ala.',
    explanation: 'Dibaca saat menyerahkan dana zakat mal/penghasilan kepada penerima atau amil resmi.',
  },
  {
    id: 'niat-fitrah-diri',
    title: 'Niat Zakat Fitrah Untuk Diri Sendiri',
    category: 'niat',
    arabic: 'نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ الْفِطْرِ عَنْ نَفْسِي فَرْضًا لِلَّهِ تَعَالَى',
    latin: 'Nawaitu an ukhrija zakaatal fitri \'an nafsii fardhan lillaahi ta\'aala.',
    translation: 'Aku berniat mengeluarkan zakat fitrah untuk diriku sendiri, fardhu karena Allah Ta\'ala.',
    explanation: 'Niat wajib sebelum menyerahkan zakat fitrah pada bulan Ramadhan.',
  },
  {
    id: 'niat-fitrah-keluarga',
    title: 'Niat Zakat Fitrah Untuk Seluruh Keluarga',
    category: 'niat',
    arabic: 'نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ الْفِطْرِ عَنِّي وَعَنْ جَمِيعِ مَا يَلْزَمُنِي نَفَقَاتُهُمْ شَرْعًا فَرْضًا لِلَّهِ تَعَالَى',
    latin: 'Nawaitu an ukhrija zakaatal fitri \'annii wa \'an jamii\'i maa yalzamunii nafaqaatuhum shar\'an fardhan lillaahi ta\'aala.',
    translation: 'Aku berniat mengeluarkan zakat fitrah untuk diriku dan seluruh orang yang wajib aku nafakai secara syariat, fardhu karena Allah Ta\'ala.',
    explanation: 'Dibaca oleh kepala keluarga saat mewakili pembayaran zakat istri & anak-anak.',
  },
  {
    id: 'doa-penerima',
    title: 'Doa Amil / Penerima Untuk Orang Yang Berzakat',
    category: 'penerima',
    arabic: 'آجَرَكَ اللهُ فِيْمَا أَعْطَيْتَ، وَبَارَكَ فِيْمَا أَبْقَيْتَ وَجَعَلَهُ لَكَ طَهُوْرًا',
    latin: 'Aajarakallaahu fiimaa a\'thaita, wa baaraka fiimaa abqaita, wa ja\'alahu laka thahuuraa.',
    translation: 'Semoga Allah memberikan pahala atas apa yang telah engkau berikan, memberikan keberkahan atas harta yang engkau tinggalkan, dan menjadikannya pembersih bagimu.',
    explanation: 'Sunnah dibaca oleh penerima atau amil zakat saat menerima zakat dari muzakki.',
  },
  {
    id: 'doa-setelah-bayar',
    title: 'Doa Muzakki Setelah Menunaikan Zakat',
    category: 'pembayar',
    arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
    latin: 'Rabbanaa taqabbal minnaa, innaka antas-samii\'ul-\'aliim.',
    translation: 'Ya Tuhan kami, terimalah (amalan) dari kami, sungguh Engkau Maha Mendorong lagi Maha Mengetahui.',
    explanation: 'Mendoakan agar zakat yang telah dikeluarkan diterima sepenuhnya oleh Allah SWT.',
  },
];

export const FIQIH_FAQS: FiqihFaq[] = [
  {
    question: 'Apakah zakat profesi/penghasilan wajib dibayar setiap bulan?',
    answer: 'Menurut keputusan Fatwa MUI No. 3 Tahun 2003 dan pandangan ulama kontemporer (seperti Dr. Yusuf Al-Qaradawi), zakat penghasilan dapat ditunaikan setiap bulan begitu pendapatan diterima agar lebih ringan dan berkah, dengan kadar 2.5% jika total pendapatan setahun memenuhi nisab 85 gram emas.',
    source: 'Fatwa MUI No. 3 Tahun 2003',
    category: 'Penghasilan',
  },
  {
    question: 'Bagaimana jika gaji bulanan saya di bawah nisab bulanan?',
    answer: 'Jika pendapatan bulanan bersih belum mencapai nisab bulanan (sekitar 7.08 gram emas/bulan), maka tidak wajib zakat profesi. Namun, sangat dianjurkan untuk mengeluarkan Infaq atau Sedekah sukarela.',
    source: 'Fiqih Zakat Kontemporer',
    category: 'Penghasilan',
  },
  {
    question: 'Apakah tabungan di bank dipotong zakat jika belum 1 tahun (haul)?',
    answer: 'Zakat Mal atas tabungan uang tunai baru wajib jika dua syarat terpenuhi: (1) Mencapai nisab setara 85 gram emas, dan (2) Mengendap selama 1 tahun qamariyah (haul). Jika baru mengendap beberapa bulan, tunggu hingga menggenapi 1 tahun.',
    source: 'Kitab Al-Fiqh Al-Islami wa Adillatuh',
    category: 'Mal',
  },
  {
    question: 'Apakah perhiasan emas yang sering dipakai sehari-hari wajib dizakati?',
    answer: 'Perhiasan emas/perak yang dipakai wanita secara wajar tidak wajib dizakati menurut mayoritas ulama (Syafi’i, Maliki, Hanbali). Namun, jika disimpan sebagai investasi/tabungan atau jumlahnya sangat berlebihan di luar batas kewajaran, maka wajib dikeluarkan zakatnya 2.5%.',
    source: 'Pendapat Jumhur Ulama',
    category: 'Emas & Perak',
  },
  {
    question: 'Bagaimana cara menghitung zakat bisnis / perdagangan?',
    answer: 'Rumus Zakat Perdagangan: (Nilai Barang Dagangan/Stok + Uang Kas/Bank + Piutang Lancar) dikurangi (Utang Jatuh Tempo). Jika selisih bersihnya mencapai nisab 85 gram emas dan berlalu 1 tahun usaha, dikeluarkan zakatnya sebesar 2.5%.',
    source: 'SK Baznas & Mazhab Syafi’i',
    category: 'Perdagangan',
  },
  {
    question: 'Bolehkah menyalurkan zakat secara langsung ke kerabat sendiri?',
    answer: 'Boleh bahkan sangat dianjurkan, dengan syarat kerabat tersebut termasuk dalam 8 Asnaf (misal: paman/sepupu yang fakir) dan BUKAN orang yang wajib kita nafkahi (seperti orang tua kandung, anak kandung, atau istri).',
    source: 'Hadits Riwayat Tirmidzi & Ahmad',
    category: 'Asnaf Zakat',
  },
];
