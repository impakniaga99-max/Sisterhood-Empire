export interface SocialAccount {
  platform: 'TikTok' | 'Facebook' | 'Instagram' | 'Threads';
  handle: string;
  url?: string;
}

export interface ExperienceMilestone {
  period: string;
  title: string;
  description: string;
}

export interface RoadmapPhase {
  id: 'pendek' | 'sederhana' | 'panjang';
  index: string;
  title: string;
  horizon: string;
  items: string[];
}

export interface ProductImage {
  src: string;
  alt: string;
  objectPosition?: 'top' | 'center';
}

export interface ProductCategory {
  id: 'jeans' | 'pakaian' | 'tambahan';
  index: string;
  title: string;
  subtitle: string;
  images: ProductImage[];
  items: string[];
}

export interface ServiceOffering {
  index: string;
  title: string;
  points: string[];
}

export interface OperationScope {
  index: string;
  title: string;
  description: string;
}

export const COMPANY_PROFILE = {
  brandName: 'Sisterhood Empire Collection',
  operatingName: 'Sisterhood Collection (Aien Zainol)',
  tagline: 'Confidence In Every Curve · Small To Plussize',
  foundedYear: '2022',
  logoPath: '/assets/aistudio/image_06e20c37.png',

  registeredAddress: {
    label: 'Alamat Berdaftar Syarikat',
    lines: [
      'No 6, Lorong 4 Cassa Maya,',
      'Taman Cassa Maya,',
      '13800 Butterworth, Pulau Pinang',
    ],
    fullText: 'No 6, Lorong 4 Cassa Maya, Taman Cassa Maya, 13800 Butterworth, Pulau Pinang',
  },

  operationalAddress: {
    label: 'Alamat Operasi Syarikat',
    outletName: 'SISTERHOOD COLLECTION (AIEN ZAINOL)',
    landmark: 'Atas Aqeff Premieum Meat',
    lines: [
      '32-1 Jalan Dagangan 17/1,',
      'Pusat Bandar Bertam Perdana,',
      '13200 Kepala Batas, Pulau Pinang, Malaysia',
    ],
    fullText:
      'SISTERHOOD COLLECTION (AIEN ZAINOL), Atas Aqeff Premieum Meat, 32-1 Jalan Dagangan 17/1, Pusat Bandar Bertam Perdana, 13200 Kepala Batas, Pulau Pinang, Malaysia',
  },

  contact: {
    person: 'Aien Zainol',
    phone: '011-61450488',
    phoneHref: 'tel:+601161450488',
    email: 'Sisterhoodempire0@gmail.com',
    emailHref: 'mailto:Sisterhoodempire0@gmail.com',
  },

  socialAccounts: [
    { platform: 'TikTok', handle: '@Aienemer', url: 'https://www.tiktok.com/@aienemer' },
    { platform: 'TikTok', handle: '@Sisterhoodempire46', url: 'https://www.tiktok.com/@sisterhoodempire46' },
    { platform: 'TikTok', handle: '@sisterhoodplussize', url: 'https://www.tiktok.com/@sisterhoodplussize' },
    { platform: 'Facebook', handle: 'Aien Zainol', url: 'https://www.facebook.com/Aien.Senrose' },
    { platform: 'Instagram', handle: '@aien_zainol46', url: 'https://www.instagram.com/aien_zainol46' },
    { platform: 'Threads', handle: '@aien_zainol46', url: 'https://www.threads.com/@aien_zainol46' },
  ] as SocialAccount[],

  owner: {
    fullName: 'Zuratul Ain binti Zainol',
    displayName: 'Zuratul Ain bt Zainol',
    role: 'Pengarah Syarikat',
    age: '30 Tahun',
    education: 'SPM',
    bioParagraphs: [
      'Syarikat Sisterhood Empire Collection dimiliki dan diusahakan oleh seorang usahawan wanita yang mempunyai minat serta pengalaman dalam bidang perniagaan fesyen dan pakaian wanita.',
      'Pemilik syarikat telah memulakan perniagaan sejak tahun 2022 dengan memberi tumpuan kepada penjualan pakaian wanita, khususnya produk pakaian bersaiz besar (plus size) yang menawarkan keselesaan, kualiti dan gaya fesyen terkini.',
      'Melalui usaha dan komitmen yang berterusan, perniagaan ini telah berkembang melalui platform jualan dalam talian seperti TikTok Shop serta operasi kedai fizikal.',
      'Pemilik syarikat sentiasa berusaha meningkatkan kualiti produk, memperluaskan pasaran dan memberikan perkhidmatan terbaik kepada pelanggan bagi memastikan perniagaan terus berkembang dan berdaya saing.',
    ],
    milestones: [
      {
        period: '2017 – 2019',
        title: 'Expo Bazar Ramadhan Langkawi',
        description:
          'Memulakan langkah awal dalam bidang keusahawanan dan jualan langsung kepada pelanggan di Expo Bazar Ramadhan Langkawi.',
      },
      {
        period: '2020 – 2022',
        title: 'Perniagaan Dalam Talian TikTok Shop',
        description:
          'Beralih dan membangunkan perniagaan secara digital di platform TikTok Shop, membina asas pelanggan dalam talian serta menubuhkan Sisterhood Empire Collection pada tahun 2022.',
      },
      {
        period: '2023 – 2026',
        title: 'Pengembangan TikTok Shop & Penyertaan Expo Utama',
        description:
          'Memperluaskan capaian di TikTok Shop sambil aktif menyertai Bazar Raya Marhabah selama 4 tahun berturut-turut, Expo Ambang Merdeka di Sunshine Bertam, serta Expo Ambang Tahun Baru di Sunshine Bertam.',
      },
      {
        period: '2026',
        title: 'Pembukaan Kedai Fizikal Bertam Avenue & TikTok Shop',
        description:
          'Membuka premis perniagaan fizikal di Bertam Avenue serta mengukuhkan operasi jualan dalam talian di TikTok Shop secara serentak.',
      },
    ] as ExperienceMilestone[],
  },

  vision: [
    'Menjadi sebuah syarikat fesyen wanita yang berdaya saing dan dikenali di Malaysia dalam menawarkan pakaian berkualiti, moden serta mampu milik, khususnya untuk golongan wanita bersaiz besar (plus size).',
    'Syarikat berhasrat untuk mengembangkan jenama ke peringkat yang lebih luas melalui inovasi produk, pemasaran digital dan pembukaan lebih banyak cawangan pada masa hadapan.',
  ],

  mission: [
    'Menawarkan produk pakaian wanita yang berkualiti, selesa, moden dan mampu milik kepada semua golongan wanita.',
    'Memberi fokus kepada pakaian bersaiz besar (plus size) bagi memenuhi keperluan wanita yang sukar mendapatkan pakaian mengikut saiz dan kesesuaian tubuh badan.',
    'Memberikan perkhidmatan pelanggan yang mesra, profesional dan berkualiti bagi memastikan kepuasan pelanggan sentiasa diutamakan.',
    'Memperluaskan pasaran perniagaan melalui platform digital, media sosial dan pemasaran secara berterusan.',
    'Meningkatkan kualiti produk, pengurusan perniagaan dan peluang pekerjaan bagi memastikan pertumbuhan syarikat yang mampan dan berdaya saing.',
  ],

  objectives: [
    'Membangunkan Sisterhood Empire Collection sebagai jenama fesyen wanita yang dikenali dan dipercayai oleh pelanggan di seluruh Malaysia.',
    'Meningkatkan jumlah jualan dan keuntungan syarikat melalui strategi pemasaran yang berkesan serta pengurusan perniagaan yang sistematik.',
    'Memperluaskan rangkaian pelanggan melalui platform e-dagang, TikTok Shop, media sosial dan kedai fizikal.',
    'Menambah variasi produk pakaian wanita, khususnya jeans dan pakaian bersaiz besar (plus size) bagi memenuhi permintaan pasaran.',
    'Meningkatkan kapasiti stok dan modal perniagaan bagi memastikan bekalan produk sentiasa mencukupi.',
    'Membuka peluang pekerjaan kepada masyarakat setempat selaras dengan perkembangan dan kemampuan syarikat.',
    'Memastikan syarikat terus berkembang secara mampan serta mampu bersaing dalam industri fesyen tempatan.',
  ],

  roadmap: {
    intro:
      'Sisterhood Empire Collection berhasrat untuk terus mengembangkan perniagaan dalam industri fesyen wanita dengan memberi tumpuan kepada penjualan pakaian wanita berkualiti, khususnya produk jeans dan pakaian bersaiz besar (plus size). Bagi memastikan perkembangan perniagaan yang berterusan, pihak syarikat telah merangka beberapa perancangan seperti berikut:',
    phases: [
      {
        id: 'pendek',
        index: '01',
        title: 'Perancangan Jangka Pendek',
        horizon: 'Fasa Pemerkasaan Operasi & Jualan Semasa',
        items: [
          'Menambah kuantiti stok dan pilihan produk bagi memenuhi permintaan pelanggan.',
          'Meningkatkan jualan melalui TikTok Shop, siaran langsung (TikTok Live) dan platform media sosial.',
          'Memperkemas pengurusan stok, kewangan dan operasi perniagaan.',
          'Meningkatkan strategi pemasaran bagi menarik lebih ramai pelanggan.',
        ],
      },
      {
        id: 'sederhana',
        index: '02',
        title: 'Perancangan Jangka Sederhana',
        horizon: 'Fasa Peluasan Pasaran & Pengukuhan Jenama',
        items: [
          'Memperluaskan pasaran jualan ke seluruh Malaysia.',
          'Menambah variasi produk serta koleksi fesyen wanita mengikut permintaan semasa.',
          'Meningkatkan pengenalan jenama Sisterhood Empire Collection melalui pemasaran digital.',
          'Menambah baik kemudahan dan operasi kedai fizikal.',
        ],
      },
      {
        id: 'panjang',
        index: '03',
        title: 'Perancangan Jangka Panjang',
        horizon: 'Fasa Pertumbuhan Cawangan & Impak Komuniti',
        items: [
          'Menjadikan Sisterhood Empire Collection sebagai jenama fesyen wanita yang dikenali di Malaysia.',
          'Mengembangkan operasi perniagaan dan membuka cawangan baharu mengikut kemampuan syarikat.',
          'Mewujudkan peluang pekerjaan kepada masyarakat setempat.',
          'Membina perniagaan yang stabil, berdaya saing dan mampu berkembang secara berterusan.',
        ],
      },
    ] as RoadmapPhase[],
    closing:
      'Pihak syarikat yakin bahawa melalui perancangan yang sistematik, pengurusan yang cekap serta sokongan modal perniagaan, Sisterhood Empire Collection mampu meningkatkan prestasi jualan dan mengukuhkan kedudukan syarikat dalam industri fesyen tempatan.',
  },

  products: {
    intro:
      'Sisterhood Empire Collection menawarkan pelbagai pilihan pakaian wanita yang moden, selesa dan mengikut trend fesyen semasa. Syarikat memberi tumpuan kepada pakaian wanita bersaiz besar (plus size) bagi memenuhi keperluan pelanggan daripada pelbagai bentuk dan saiz badan.',
    categories: [
      {
        id: 'jeans',
        index: '01',
        title: 'Koleksi Jeans Wanita',
        subtitle: 'Potongan selesa dan bergaya untuk pelbagai bentuk tubuh termasuk saiz besar',
        images: [
          {
            src: '/assets/aistudio/image_e22f2bc1.png',
            alt: 'Koleksi seluar jeans wanita Sisterhood Empire Collection',
            objectPosition: 'center',
          },
          {
            src: '/assets/aistudio/image_635c5c4e.png',
            alt: 'Paparan seluar jeans wanita pada manekin',
            objectPosition: 'center',
          },
        ],
        items: [
          'Plus Size Jeans',
          'Wide Leg Jeans',
          'Bootcut Jeans',
          'Straight Cut Jeans',
          'Casual Denim Pants',
        ],
      },
      {
        id: 'pakaian',
        index: '02',
        title: 'Koleksi Pakaian Wanita',
        subtitle: 'Pilihan harian hingga gaya moden yang menepati citarasa wanita masa kini',
        images: [
          {
            src: '/assets/aistudio/image_a53f1c40.png',
            alt: 'Penggayaan blouse wanita dan pakaian kasual',
            objectPosition: 'top',
          },
          {
            src: '/assets/aistudio/image_acd4fd2d.png',
            alt: 'Koleksi baju wanita plus size berwarna hitam',
            objectPosition: 'top',
          },
        ],
        items: [
          'Blouse Wanita',
          'Casual Wear',
          'Fashion Wear',
          'Baju Wanita Plus Size',
        ],
      },
      {
        id: 'tambahan',
        index: '03',
        title: 'Produk Fesyen Tambahan',
        subtitle: 'Koleksi perayaan dan acara khas dengan keselesaan saiz besar',
        images: [
          {
            src: '/assets/aistudio/image_b4e9aa8f.png',
            alt: 'Baju raya plus size berwarna biru gelap',
            objectPosition: 'top',
          },
          {
            src: '/assets/aistudio/image_7cb6774c.png',
            alt: 'Baju raya plus size berwarna hijau zaitun',
            objectPosition: 'top',
          },
        ],
        items: ['Baju Raya Plussize'],
      },
    ] as ProductCategory[],
    closing:
      'Semua produk dipilih dengan mengutamakan keselesaan, kualiti, reka bentuk menarik dan kesesuaian harga bagi memenuhi kehendak pelanggan.',
  },

  services: {
    intro:
      'Sisterhood Empire Collection menyediakan perkhidmatan jualan pakaian wanita secara fizikal dan dalam talian bagi memudahkan pelanggan mendapatkan produk fesyen yang berkualiti, selesa dan mengikut trend semasa.',
    list: [
      {
        index: '01',
        title: 'Jualan Secara Fizikal',
        points: [
          'Menyediakan perkhidmatan pembelian pakaian secara terus di premis perniagaan.',
          'Membantu pelanggan memilih pakaian mengikut saiz, kesesuaian dan citarasa.',
        ],
      },
      {
        index: '02',
        title: 'Jualan Secara Dalam Talian',
        points: [
          'Menerima tempahan melalui TikTok Shop dan platform media sosial.',
          'Menyediakan kemudahan pembelian secara dalam talian kepada pelanggan seluruh Malaysia.',
        ],
      },
      {
        index: '03',
        title: 'Perkhidmatan Khidmat Pelanggan',
        points: [
          'Memberikan penerangan mengenai produk, saiz, material dan potongan pakaian.',
          'Membantu pelanggan mendapatkan pilihan pakaian yang bersesuaian.',
        ],
      },
      {
        index: '04',
        title: 'Perkhidmatan Penghantaran',
        points: [
          'Menguruskan pembungkusan dan penghantaran pesanan pelanggan.',
          'Menyediakan kemudahan penghantaran ke seluruh Malaysia melalui perkhidmatan kurier.',
        ],
      },
      {
        index: '05',
        title: 'Promosi dan Jualan Istimewa',
        points: [
          'Mengadakan promosi harga, jualan murah dan tawaran istimewa.',
          'Menjalankan sesi siaran langsung (TikTok Live) bagi memperkenalkan produk kepada pelanggan.',
        ],
      },
    ] as ServiceOffering[],
    closing:
      'Syarikat sentiasa komited untuk memberikan pengalaman pembelian yang mudah, mesra dan memuaskan kepada setiap pelanggan.',
  },

  operationsCoverage: {
    intro:
      'Sisterhood Empire Collection menjalankan operasi perniagaan dalam bidang fesyen dan pakaian wanita yang berpusat di Bertam, Pulau Pinang. Operasi perniagaan dijalankan melalui dua saluran utama iaitu jualan secara fizikal di premis perniagaan dan jualan secara dalam talian bagi memudahkan pelanggan mendapatkan produk yang ditawarkan.',
    areas: [
      {
        index: '01',
        title: 'Kawasan Operasi Fizikal',
        description:
          'Operasi jualan secara fizikal dijalankan di premis perniagaan yang terletak di Bertam, Pulau Pinang. Pelanggan boleh mengunjungi kedai untuk melihat, memilih dan membeli produk secara terus.',
      },
      {
        index: '02',
        title: 'Kawasan Liputan Jualan Dalam Talian',
        description:
          'Syarikat menawarkan perkhidmatan jualan dalam talian melalui platform TikTok Shop dan media sosial. Kemudahan ini membolehkan pelanggan dari pelbagai negeri di Malaysia membuat pembelian dengan mudah.',
      },
      {
        index: '03',
        title: 'Liputan Perkhidmatan Penghantaran',
        description:
          'Syarikat menyediakan perkhidmatan pembungkusan dan penghantaran produk melalui perkhidmatan kurier kepada pelanggan di seluruh Malaysia, tertakluk kepada kawasan liputan pihak kurier.',
      },
      {
        index: '04',
        title: 'Sasaran Pengembangan Pasaran',
        description:
          'Syarikat merancang untuk memperluaskan kawasan pemasaran dan meningkatkan capaian pelanggan melalui strategi pemasaran digital, promosi dalam talian serta pengukuhan jenama Sisterhood Empire Collection.',
      },
    ] as OperationScope[],
    closing:
      'Melalui gabungan operasi kedai fizikal dan platform digital, syarikat berhasrat untuk memperluaskan pasaran serta meningkatkan jualan ke seluruh Malaysia.',
  },

  workforce: {
    intro:
      'Sisterhood Empire Collection menjalankan operasi perniagaan dengan tenaga kerja yang menguruskan aktiviti jualan, pemasaran, pengurusan stok, khidmat pelanggan serta urusan penghantaran pesanan.',
    totalCount: 3,
    roles: [
      'Pengurusan dan pentadbiran.',
      'Penjualan dan khidmat pelanggan.',
      'Pengurusan stok dan pembungkusan.',
    ],
  },

  facilitiesAndAssets: [
    'Premis kedai fizikal di Bertam, Pulau Pinang.',
    'Stok pakaian dan produk jualan.',
    'Rak pakaian dan peralatan penyimpanan stok.',
    'Komputer atau telefon pintar untuk urusan perniagaan.',
    'Peralatan fotografi dan pemasaran produk.',
    'Kemudahan internet untuk operasi jualan dalam talian.',
    'Peralatan pembungkusan dan penghantaran pesanan.',
    'Sistem pembayaran dan pengurusan jualan.',
  ],

  operationalCapacity: {
    intro:
      'Sisterhood Empire Collection menjalankan operasi jualan secara fizikal dan dalam talian bagi memenuhi permintaan pelanggan.',
    capabilities: [
      'Jualan pakaian wanita secara terus di premis perniagaan.',
      'Jualan dalam talian melalui TikTok Shop dan media sosial.',
      'Pemasaran produk melalui sesi siaran langsung (TikTok Live).',
      'Pengurusan stok dan penyediaan pesanan pelanggan.',
      'Penghantaran produk kepada pelanggan di seluruh Malaysia.',
    ],
    closing:
      'Syarikat berhasrat meningkatkan kapasiti operasi melalui penambahan stok, kepelbagaian produk dan pengukuhan strategi pemasaran bagi meningkatkan jumlah jualan.',
  },

  strategicPartners: {
    intro:
      'Bagi memastikan bekalan produk sentiasa mencukupi, Sisterhood Empire Collection menjalinkan urusan perniagaan dengan pembekal pakaian dan pemborong produk fesyen wanita.',
    partners: [
      'Pembekal dan pemborong pakaian wanita.',
      'Pembekal produk jeans dan pakaian bersaiz besar (plus size).',
      'Platform e-dagang seperti TikTok Shop.',
      'Penyedia perkhidmatan kurier dan penghantaran.',
      'Penyedia perkhidmatan pembayaran digital.',
    ],
    closing:
      'Hubungan perniagaan dengan pembekal dan rakan strategik membantu memastikan kelancaran bekalan stok, urusan jualan serta penghantaran produk kepada pelanggan.',
  },
} as const;

export interface GalleryImage {
  src: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
  objectPosition?: 'top' | 'center';
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: '/assets/aistudio/image_62f7f2f1.png',
    alt: 'Premis operasi Sisterhood Empire Collection di atas Aqeff Premium Meats',
    orientation: 'landscape',
  },
  {
    src: '/assets/aistudio/image_9ff907a2.png',
    alt: 'Gerai jualan Sisterhood Jeans di Pasar Raya Sunshine',
    orientation: 'landscape',
  },
  {
    src: '/assets/aistudio/image_78a4f1ae.png',
    alt: 'Khemah pameran dan jualan Sisterhood Jeans Small to Plus Size',
    orientation: 'landscape',
  },
  {
    src: '/assets/aistudio/image_a53f1c40.png',
    alt: 'Penggayaan pakaian wanita Sisterhood Empire Collection di premis',
    orientation: 'portrait',
    objectPosition: 'top',
  },
  {
    src: '/assets/aistudio/image_acd4fd2d.png',
    alt: 'Koleksi pakaian wanita plus size berwarna hitam',
    orientation: 'portrait',
    objectPosition: 'top',
  },
  {
    src: '/assets/aistudio/image_b4e9aa8f.png',
    alt: 'Koleksi baju wanita plus size berwarna biru gelap',
    orientation: 'portrait',
    objectPosition: 'top',
  },
  {
    src: '/assets/aistudio/image_7cb6774c.png',
    alt: 'Koleksi pakaian wanita plus size berwarna hijau zaitun',
    orientation: 'portrait',
    objectPosition: 'top',
  },
  {
    src: '/assets/aistudio/image_e22f2bc1.png',
    alt: 'Koleksi seluar jeans wanita dalam pelbagai warna',
    orientation: 'portrait',
  },
  {
    src: '/assets/aistudio/image_ee2b4f15.png',
    alt: 'Susunan rak pakaian dan jeans di tapak jualan',
    orientation: 'portrait',
  },
  {
    src: '/assets/aistudio/image_a92eb41f.png',
    alt: 'Rak jualan koleksi jeans wanita di dalam dewan expo',
    orientation: 'portrait',
  },
  {
    src: '/assets/aistudio/image_b8d431cb.png',
    alt: 'Paparan koleksi jeans pada manekin dan rak jualan',
    orientation: 'portrait',
  },
  {
    src: '/assets/aistudio/image_635c5c4e.png',
    alt: 'Manekin paparan jeans Sisterhood Small to Plus Size',
    orientation: 'portrait',
  },
  {
    src: '/assets/aistudio/image_32ea64a1.png',
    alt: 'Bungkusan pesanan pelanggan sedia untuk penghantaran kurier',
    orientation: 'portrait',
  },
  {
    src: '/assets/aistudio/image_cd2ce84c.png',
    alt: 'Stok parcel jualan dalam talian yang telah dibungkus',
    orientation: 'portrait',
  },
  {
    src: '/assets/aistudio/image_9373615c.png',
    alt: 'Ruang operasi pembungkusan dan peralatan siaran langsung TikTok Live',
    orientation: 'portrait',
  },
];

