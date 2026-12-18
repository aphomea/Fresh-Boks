// FreshBoks Product & Meal Kit Catalog Data
const PRODUCTS = [
  {
    id: 1,
    name: "Paket Ayam Teriyaki & Brokoli",
    category: "mealkit",
    categoryLabel: "Meal Kit • 2 Porsi",
    price: 42000,
    unit: "1 Box (450g)",
    prepTime: "15 Menit",
    calories: "480 kkal/porsi",
    emoji: "🍱",
    badge: "Terlaris",
    description: "Fillet dada ayam potong dadu, brokoli segar hidroponik, bawang bombay, wijen sangrai, dan saus teriyaki autentik takaran pas.",
    ingredients: [
      "250g Dada ayam fillet (potong dadu)",
      "150g Brokoli hijau segar",
      "50g Bawang bombay iris",
      "60ml Saus Teriyaki FreshBoks",
      "1 sdt Biji wijen sangrai & bawang putih cincang"
    ],
    steps: [
      "Panaskan 1 sdm minyak, tumis bawang putih dan bawang bombay hingga harum.",
      "Masukkan potongan ayam fillet, masak 5 menit hingga berubah warna.",
      "Tambahkan brokoli dan saus teriyaki, aduk rata selama 4 menit hingga matang.",
      "Sajikan hangat dengan taburan wijen sangrai."
    ]
  },
  {
    id: 2,
    name: "Paket Sayur Sop & Bakwan Jagung",
    category: "mealkit",
    categoryLabel: "Meal Kit • 3 Porsi",
    price: 35000,
    unit: "1 Box (600g)",
    prepTime: "20 Menit",
    calories: "320 kkal/porsi",
    emoji: "🍲",
    badge: "Hemat",
    description: "Paket lengkap masakan rumahan favorit keluarga: wortel, kentang, buncis, kol, jagung manis pipil, tepung bakwan, dan bumbu sop.",
    ingredients: [
      "150g Wortel & kentang kupas potong dadu",
      "100g Buncis & kol segar",
      "150g Jagung manis pipil",
      "100g Tepung bumbu bakwan & daun bawang",
      "1 Bungkus bumbu racik sop rempah"
    ],
    steps: [
      "Didihkan 700ml air, masukkan wortel, kentang, dan bumbu sop selama 8 menit.",
      "Masukkan buncis dan kol, masak 3 menit lalu angkat.",
      "Campur jagung pipil, daun bawang, tepung bakwan, dan 100ml air.",
      "Goreng adonan bakwan hingga keemasan, sajikan bersama sayur sop hangat."
    ]
  },
  {
    id: 3,
    name: "Paket Tumis Sapi Lada Hitam",
    category: "mealkit",
    categoryLabel: "Meal Kit • 2 Porsi",
    price: 58000,
    unit: "1 Box (420g)",
    prepTime: "15 Menit",
    calories: "540 kkal/porsi",
    emoji: "🥩",
    badge: "Chef Choice",
    description: "Irisan daging sapi has dalam empuk, paprika merah & hijau, bawang bombay, dan saus lada hitam spesial.",
    ingredients: [
      "220g Daging sapi slice has dalam",
      "100g Paprika merah & hijau potong kotak",
      "50g Bawang bombay",
      "65ml Saus lada hitam khas FreshBoks"
    ],
    steps: [
      "Tumis bawang bombay dan bawang putih dengan api besar selama 1 menit.",
      "Masukkan daging sapi slice, masak cepat selama 3 menit.",
      "Tuang saus lada hitam dan masukkan paprika, aduk rata 2 menit lalu sajikan."
    ]
  },
  {
    id: 4,
    name: "Paket Soto Ayam Lamongan",
    category: "mealkit",
    categoryLabel: "Meal Kit • 3 Porsi",
    price: 45000,
    unit: "1 Box (650g)",
    prepTime: "25 Menit",
    calories: "410 kkal/porsi",
    emoji: "🍜",
    badge: "Favorit Keluarga",
    description: "Ayam suwir bumbu kuning, soun, kol iris, telur rebus, serai, daun jeruk, dan bubuk koya gurih.",
    ingredients: [
      "300g Ayam fillet dada",
      "80g Bumbu halus soto kuning + serai & daun jeruk",
      "100g Soun, kol iris & tauge segar",
      "30g Bubuk koya udang & bawang goreng"
    ],
    steps: [
      "Tumis bumbu kuning, serai, dan daun jeruk hingga harum lalu masukkan 800ml air.",
      "Rebus ayam hingga matang, angkat dan suwir-suwir.",
      "Tata soun, kol, dan ayam suwir di mangkuk, siram kuah panas dan taburi koya."
    ]
  },
  {
    id: 5,
    name: "Bayam Hijau Organik Hidroponik",
    category: "sayur",
    categoryLabel: "Sayur Segar",
    price: 9500,
    unit: "250 gram",
    prepTime: "Panen Pagi",
    calories: "23 kkal/100g",
    emoji: "🥬",
    badge: "Organik",
    description: "Bayam hijau segar bebas pestisida yang dipetik pagi hari dari kebun mitra lokal.",
    ingredients: ["100% Bayam hijau segar pilihan (250g)"],
    steps: ["Bilas dengan air mengalir sebelum dimasak tumis atau sayur bening."]
  },
  {
    id: 6,
    name: "Brokoli Segar Dataran Tinggi",
    category: "sayur",
    categoryLabel: "Sayur Segar",
    price: 16500,
    unit: "300 gram",
    prepTime: "Panen Pagi",
    calories: "34 kkal/100g",
    emoji: "🥦",
    badge: "Segar",
    description: "Kuntum brokoli padat dan renyah langsung dari petani dataran tinggi.",
    ingredients: ["100% Brokoli segar grade A (300g)"],
    steps: ["Potong per kuntum, rendam air garam 5 menit, bilas, siap ditumis atau dikukus."]
  },
  {
    id: 7,
    name: "Wortel Brastagi Manis",
    category: "sayur",
    categoryLabel: "Sayur Segar",
    price: 11000,
    unit: "500 gram",
    prepTime: "Panen Pagi",
    calories: "41 kkal/100g",
    emoji: "🥕",
    badge: "Lokal Unggulan",
    description: "Wortel segar bertekstur renyah dengan rasa manis alami cocok untuk sup maupun jus.",
    ingredients: ["100% Wortel Brastagi pilihan (500g)"],
    steps: ["Kupas kulit tipis, cuci bersih, potong sesuai kebutuhan masakan."]
  },
  {
    id: 8,
    name: "Dada Ayam Fillet Tanpa Kulit",
    category: "protein",
    categoryLabel: "Protein Segar",
    price: 34000,
    unit: "500 gram",
    prepTime: "Chilled 0-4°C",
    calories: "165 kkal/100g",
    emoji: "🍗",
    badge: "Halal & Higienis",
    description: "Daging dada ayam segar tanpa tulang dan kulit, dikemas vakum higienis.",
    ingredients: ["500g Dada ayam fillet segar"],
    steps: ["Siap dimarinasi, dipanggang, atau dipotong dadu untuk tumisan."]
  },
  {
    id: 9,
    name: "Telur Ayam Kampung Omega-3",
    category: "protein",
    categoryLabel: "Protein Segar",
    price: 29000,
    unit: "10 Butir",
    prepTime: "Segar Harian",
    calories: "72 kkal/butir",
    emoji: "🥚",
    badge: "Tinggi Omega-3",
    description: "Telur ayam kampung kaya Omega-3 dengan kuning telur pekat dan cangkang bersih.",
    ingredients: ["10 Butir telur ayam kampung segar"],
    steps: ["Simpan di kulkas agar kesegaran bertahan hingga 2 minggu."]
  },
  {
    id: 10,
    name: "Paket Bumbu Dasar Lengkap (Merah, Putih, Kuning)",
    category: "bumbu",
    categoryLabel: "Bumbu & Rempah",
    price: 24000,
    unit: "3 Jar @100g",
    prepTime: "Siap Tumis",
    calories: "45 kkal/sdm",
    emoji: "🧄",
    badge: "Praktis",
    description: "Trio bumbu dasar giling segar tanpa pengawet buatan untuk mempercepat masakan harian Anda.",
    ingredients: [
      "100g Bumbu Dasar Putih",
      "100g Bumbu Dasar Merah",
      "100g Bumbu Dasar Kuning"
    ],
    steps: ["Ambil 1-2 sdm bumbu sesuai resep, tumis langsung tanpa perlu mengulek lagi."]
  }
];
