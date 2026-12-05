window.ACADEMY_DATA = {
  systemNodes: [
    {
      id: 'sourcing',
      step: 'Pilar 1',
      icon: '🏭',
      title: 'Supplier / Maklon',
      sub: 'Produksi tanpa pabrik',
      what: 'Kamu tidak perlu beli mesin atau sewa pabrik. Kamu bermitra dengan supplier tangan pertama, pabrik maklon (OEM), atau vendor Print-on-Demand yang memproduksi barang sesuai spesifikasi atau label merekmu.',
      cost: 'Rp 0 – Rp 10 Juta (tergantung model)',
      time: '2–4 jam/minggu (pantau stok & QC)',
      tools: ['Alibaba / 1688 (via forwarder)', 'Pabrik Maklon Lokal (BPOM/PIRT)', 'Vendor POD Lokal', 'Google Sheets Stok'],
      tip: 'Selalu pesan 2–3 sampel fisik sebelum jualan. Cek kualitas kemasan dan kecepatan kirim supplier!'
    },
    {
      id: 'storefront',
      step: 'Pilar 2',
      icon: '🛒',
      title: 'Toko & Checkout',
      sub: 'Kasir buka 24 jam',
      what: 'Etalase digital yang menerima pesanan dan pembayaran otomatis tanpa kamu harus balas chat satu per satu untuk transfer manual. Bisa pakai Marketplace (Shopee/Tokopedia/TikTok Shop) atau Web Store ringan.',
      cost: 'Rp 0 – Rp 300rb/bulan',
      time: 'Setup sekali, update berkala',
      tools: ['Shopee / TikTok Shop', 'Shopify / WooCommerce', 'Mayar / Lynk.id / Scalev', 'Midtrans / Xendit (QRIS & VA)'],
      tip: 'Untuk pemula total, mulai dari 1 channel dulu (misal TikTok Shop + Shopee) karena trafik organiknya sudah ada.'
    },
    {
      id: 'traffic',
      step: 'Pilar 3',
      icon: '📣',
      title: 'Konten & Traffic',
      sub: 'Salesman digital',
      what: 'Cara mendatangkan pembeli tanpa harus ketemu orang. Di era sekarang, 1 video pendek (Reels/TikTok/Shorts) yang menjawab masalah pembeli bisa bekerja seperti 10 sales lapangan.',
      cost: 'Rp 0 (Organik) – Rp 50rb/hari (Iklan)',
      time: '1 jam/hari buat & jadwal konten',
      tools: ['CapCut', 'Canva', 'TikTok / IG Reels', 'Meta Ads / Shopee Ads'],
      tip: 'Jangan langsung hard-selling. Gunakan formula: Hook (Masalah) -> Demo Produk -> Bukti/Review -> Ajakan Beli.'
    },
    {
      id: 'fulfillment',
      step: 'Pilar 4',
      icon: '📦',
      title: 'Packing & 3PL',
      sub: 'Kirim paket otomatis',
      what: 'Di awal (1–15 order/hari), kamu bisa packing sendiri di rumah lalu kurir pick-up. Saat order tembus 30+/hari, serahkan stok ke Gudang 3PL (Third-Party Logistics) agar mereka yang packing dan kirim otomatis.',
      cost: 'Rp 2.500 – Rp 5.000 / paket (di 3PL)',
      time: '0 menit (jika pakai 3PL) / 1 jam (mandiri)',
      tools: ['JNE / J&T / SiCepat Pick-up', 'Shipper / Crewdible / Keeppack (3PL)', 'Printer Thermal Bluetooth'],
      tip: 'Gunakan jasa Pick-up Kurir gratis dari marketplace agar kamu tidak perlu buang waktu antre di agen ekspedisi.'
    },
    {
      id: 'automation',
      step: 'Pilar 5',
      icon: '🤖',
      title: 'CS & Keuangan',
      sub: 'Asisten virtual',
      what: 'Gunakan template balasan cepat (auto-reply) untuk pertanyaan umum (ongkir, cara pakai, garansi) dan catat setiap pemasukan/pengeluaran otomatis ke Google Sheets / aplikasi kasir.',
      cost: 'Rp 0 – Rp 150rb/bulan',
      time: '30 menit/hari',
      tools: ['WhatsApp Business Auto-Reply', 'Google Sheets + Looker Studio', 'Google Docs SOP', 'BukuWarung / Jurnal'],
      tip: 'Pisahkan rekening bank pribadi dan bisnis sejak hari pertama, walau omzet baru Rp 500 ribu!'
    }
  ],

  businessModels: [
    {
      id: 'dropship',
      name: 'Dropship Terkurasi',
      badge: 'Paling Ramah Pemula',
      modal: 'Rp 0 – Rp 1 Juta',
      margin: '15% – 25%',
      risk: 15,
      profit: 35,
      desc: 'Jual produk milik supplier tanpa menyetok barang. Supplier yang kirim langsung ke pembeli atas nama tokomu.',
      pros: 'Nyaris tanpa modal & tanpa risiko barang menumpuk.',
      cons: 'Kontrol kualitas & kemasan terbatas, persaingan harga ketat.'
    },
    {
      id: 'pod',
      name: 'Print-on-Demand (POD)',
      badge: 'Cocok untuk Kreator',
      modal: 'Rp 0 – Rp 500rb',
      margin: '25% – 40%',
      risk: 10,
      profit: 55,
      desc: 'Jual kaos, totebag, mug, atau stiker dengan desainmu sendiri. Vendor mencetak hanya saat ada yang beli.',
      pros: 'Tidak perlu stok ukuran S/M/L/XL, unik karena desain sendiri.',
      cons: 'Waktu produksi lebih lama 1–3 hari sebelum dikirim.'
    },
    {
      id: 'whitelabel',
      name: 'White-Label / Repack',
      badge: 'Sweet Spot Pemula',
      modal: 'Rp 3 – Rp 10 Juta',
      margin: '35% – 55%',
      risk: 45,
      profit: 75,
      desc: 'Beli produk jadi polos dari pabrik (misal aksesoris gadget, botol minum, tas), lalu tempel logo/kemasan brand-mu sendiri.',
      pros: 'Punya identitas brand, harga jual lebih tinggi, cepat launch.',
      cons: 'Ada minimum order (MOQ) awal, biasanya 50–100 pcs.'
    },
    {
      id: 'maklon',
      name: 'Micro-Brand (Maklon)',
      badge: 'Aset Jangka Panjang',
      modal: 'Rp 10 – Rp 25 Juta',
      margin: '50% – 70%',
      risk: 65,
      profit: 95,
      desc: 'Bikin produk formulasi khusus dengan merekmu (skincare, kopi drip, suplemen, parfum) lewat pabrik maklon berizin.',
      pros: 'Margin sangat tebal, repeat order tinggi, bisnis bisa dijual mahal.',
      cons: 'Butuh modal awal lebih besar & waktu urus izin edar.'
    }
  ],

  caseStudies: [
    {
      id: 'goldenprime',
      tabLabel: '🍗 GoldenPrime B2B (Golden Rooster)',
      title: 'GoldenPrime — Olahan Ayam Retort & Kaldu B2B (Spin-off Golden Rooster)',
      model: 'Micro-Brand B2B (Maklon Retort / Pangan Kering)',
      story: 'Spin-off dari jaringan peternakan modern Golden Rooster Indonesia. Dijalankan 1 orang untuk memasok ayam suwir berbumbu (kemasan retort tahan suhu ruang 6–12 bulan) & kaldu ayam bubuk non-MSG ke kafe, katering, cloud kitchen, dan reseller tanpa perlu armada freezer.',
      kpis: [
        { val: 'Rp 7,5 Juta', lbl: 'Modal Awal (Batch Sampel & Kemasan)' },
        { val: 'Rp 85.000/kg', lbl: 'Harga Grosir B2B (Min. 10 kg)' },
        { val: '32% (Rp 27rb)', lbl: 'Profit Bersih / kg' }
      ],
      breakdown: [
        'HPP Ayam + Maklon Retort/Kering + Kemasan Vacuum: Rp 52.000/kg',
        'Ongkir Kargo / Biaya Sampel Prospek: Rp 6.000/kg',
        'Iklan B2B / Komisi Sales Freelance: Rp 0 (Direct Outreach)',
        'Profit Bersih: Rp 27.000/kg (1 Kafe langganan 20kg/bln = Rp 540rb pasif)'
      ],
      workflow: [
        'Pagi (08.00): Kirim 10 pesan WhatsApp/LinkedIn ke pemilik kafe, katering, atau cloud kitchen + tawarkan Sample Box.',
        'Siang (13.00): Teruskan PO (Purchase Order) yang masuk ke mitra maklon untuk produksi & kirim kargo langsung ke klien.',
        'Sore (16.30): Update catatan piutang, jadwal repeat order bulanan, dan stok di Google Sheets/Docs.'
      ]
    },
    {
      id: 'kopi',
      tabLabel: '☕ Kopi Seduh Pagi (Micro-Brand)',
      title: 'Kopi Seduh Pagi — Drip Bag Coffee untuk Pekerja WFH',
      model: 'Micro-Brand / Maklon Roastery Lokal',
      story: 'Didirikan oleh 1 orang (Raka, karyawan swasta) dengan waktu 2 jam/hari. Ia tidak menyangrai kopi sendiri, melainkan bekerja sama dengan roastery lokal yang menyediakan jasa maklon drip bag (minimal order 300 sachet).',
      kpis: [
        { val: 'Rp 4,8 Juta', lbl: 'Modal Awal (300 sachet)' },
        { val: 'Rp 65.000', lbl: 'Harga Jual (Box isi 10)' },
        { val: '42% (Rp 27rb)', lbl: 'Profit Bersih / Box' }
      ],
      breakdown: [
        'HPP 1 Box (10 drip bag + box custom): Rp 22.000',
        'Fee Marketplace & Packing Kardus: Rp 6.000',
        'Budget Iklan / Affiliate: Rp 10.000',
        'Profit Bersih: Rp 27.000 / box'
      ],
      workflow: [
        'Pagi (07.00): Cek order masuk di TikTok Shop & Shopee.',
        'Sore (17.30): Print resi pakai printer thermal, packing 10–15 box (30 menit), kurir J&T pick-up ke rumah.',
        'Malam (20.00): Edit 1 video pendek 20 detik (ASMR seduh kopi di meja kerja) pakai CapCut.'
      ]
    },
    {
      id: 'deskflow',
      tabLabel: '🖥️ DeskFlow ID (White-Label)',
      title: 'DeskFlow ID — Alas Meja Felt & Stand Laptop Minimalis',
      model: 'White-Label (Import + Packaging Lokal)',
      story: 'Didirikan oleh Nadia, desainer grafis. Ia membeli alas meja felt polos dan stand laptop aluminium dari supplier grosir lokal/import, lalu membuat kemasan sleeve kertas kraft bertuliskan "DeskFlow" + kartu ucapan estetik.',
      kpis: [
        { val: 'Rp 6,5 Juta', lbl: 'Modal Awal (50 set)' },
        { val: 'Rp 149.000', lbl: 'Harga Jual / Set' },
        { val: '38% (Rp 56rb)', lbl: 'Profit Bersih / Set' }
      ],
      breakdown: [
        'HPP Produk + Kemasan Sleeve Custom: Rp 62.000',
        'Fee Marketplace & Bubble Wrap: Rp 13.000',
        'Budget Iklan Meta/TikTok: Rp 18.000',
        'Profit Bersih: Rp 56.000 / set'
      ],
      workflow: [
        'Menggunakan 3PL (gudang titip) begitu penjualan tembus 25 paket/hari.',
        'Mengirim sampel gratis ke 10 micro-influencer "Desk Setup" untuk dibuatkan video review.',
        'Semua SOP packing & balas chat ditulis di Google Docs.'
      ]
    },
    {
      id: 'kaosniche',
      tabLabel: '👕 KaosNiche (Print-on-Demand)',
      title: 'KaosNiche — Kaos Bertema Kucing & Programmer',
      model: 'Print-on-Demand (Zero Inventory)',
      story: 'Didirikan oleh Dimas, mahasiswa. Modal awalnya hampir Rp 0 karena ia hanya membuat desain di Canva/Illustrator, lalu mengunggah mockup-nya ke toko online. Saat ada yang beli, order otomatis diteruskan ke vendor sablon DTF satuan.',
      kpis: [
        { val: 'Rp 350 Ribu', lbl: 'Modal Awal (Beli 3 Sampel)' },
        { val: 'Rp 129.000', lbl: 'Harga Jual / Kaos' },
        { val: '28% (Rp 36rb)', lbl: 'Profit Bersih / Kaos' }
      ],
      breakdown: [
        'Biaya Vendor Kaos Cotton Combed 24s + Sablon DTF: Rp 75.000',
        'Fee Marketplace & Admin: Rp 10.000',
        'Iklan / Promo: Rp 8.000',
        'Profit Bersih: Rp 36.000 / kaos'
      ],
      workflow: [
        'Fokus 100% pada riset lelucon/meme komunitas yang spesifik.',
        'Tidak pernah punya stok mati atau ukuran yang tidak laku.',
        'Vendor langsung mengirim resi ke pembeli atas nama toko KaosNiche.'
      ]
    }
  ],

  roadmap: [
    {
      week: 'Minggu 1',
      title: 'Riset & Validasi',
      color: 'indigo',
      tasks: [
        'Pilih 1 target audiens spesifik (misal: pekerja WFH, pemilik kucing, ibu muda)',
        'Cari 3 masalah harian mereka yang bisa diselesaikan produk fisik',
        'Cek produk terlaris di Shopee/TikTok Shop & baca ulasan bintang 1–3 untuk cari celah perbaikan',
        'Tentukan 1 model bisnis (Dropship, POD, White-Label, atau Maklon)'
      ]
    },
    {
      week: 'Minggu 2',
      title: 'Supplier & Hitungan',
      color: 'emerald',
      tasks: [
        'Hubungi minimal 5 supplier/vendor, bandingkan harga & minimum order',
        'Pesan sampel fisik ke rumah untuk cek kualitas asli',
        'Hitung Unit Economics (pastikan margin bersih minimal 25–30%)',
        'Buat nama brand, logo sederhana di Canva, & siapkan kemasan/stiker'
      ]
    },
    {
      week: 'Minggu 3',
      title: 'Toko & Konten Awal',
      color: 'amber',
      tasks: [
        'Buka 1 toko utama (Shopee atau TikTok Shop) & upload foto produk yang jernih',
        'Tulis deskripsi produk fokus pada manfaat (bukan cuma spesifikasi)',
        'Rekam 5–10 video pendek demo produk pakai HP saja (cukup cahaya jendela)',
        'Siapkan template Auto-Reply WhatsApp & FAQ pelanggan'
      ]
    },
    {
      week: 'Minggu 4',
      title: 'Launch & Otomasi',
      color: 'sky',
      tasks: [
        'Dapatkan 5 pembeli pertama (tawarkan ke teman/komunitas untuk ulasan jujur)',
        'Aktifkan fitur pick-up kurir agar tidak perlu antre ke ekspedisi',
        'Catat semua pemasukan & pengeluaran di Google Sheets / Google Docs',
        'Evaluasi konten mana yang paling banyak ditonton, lalu buat versi lebih baiknya'
      ]
    }
  ],

  gdocsTemplates: {
    bizplan: {
      title: '1. Business Plan 1-Halaman (One-Man Commerce)',
      render: (brand, product, model) => `
        <h3>Business Plan 1-Halaman: ${brand}</h3>
        <p><strong>Produk Utama:</strong> ${product} &nbsp;|&nbsp; <strong>Model Bisnis:</strong> ${model}</p>
        <h4>1. Masalah yang Diselesaikan</h4>
        <p>Tuliskan keluhan utama target pembeli sebelum mengenal ${product} dari ${brand}.</p>
        <h4>2. Target Pembeli Spesifik</h4>
        <ul>
          <li>Usia & Profesi: (Contoh: Pekerja WFH usia 23–35 tahun)</li>
          <li>Kebiasaan Belanja: (Contoh: Aktif di TikTok & Shopee malam hari)</li>
        </ul>
        <h4>3. Keunggulan Produk (USP)</h4>
        <p>Mengapa pembeli harus memilih ${brand} dibanding toko lain yang lebih murah?</p>
        <h4>4. Ringkasan Keuangan Target</h4>
        <table>
          <tr><th>Komponen</th><th>Estimasi (Rp)</th></tr>
          <tr><td>Harga Jual</td><td>Rp 100.000</td></tr>
          <tr><td>HPP + Kemasan</td><td>Rp 45.000</td></tr>
          <tr><td>Fee Marketplace & Iklan</td><td>Rp 20.000</td></tr>
          <tr><td><strong>Profit Bersih / Unit</strong></td><td><strong>Rp 35.000 (35%)</strong></td></tr>
        </table>
      `
    },
    research: {
      title: '2. Worksheet Riset Produk & Kompetitor',
      render: (brand, product) => `
        <h3>Worksheet Riset Produk: ${product} (${brand})</h3>
        <p>Gunakan tabel ini sebelum keluar modal stok barang.</p>
        <table>
          <tr><th>Aspek Riset</th><th>Temuan Kompetitor A</th><th>Peluang untuk ${brand}</th></tr>
          <tr><td>Harga Pasar</td><td>Rp 85.000 – Rp 120.000</td><td>Tawarkan bundling lebih hemat</td></tr>
          <tr><td>Keluhan Bintang 1–3</td><td>Packing penyok, respon lambat</td><td>Pakai kardus tebal + kartu garansi</td></tr>
          <tr><td>Gaya Konten Laris</td><td>Video before-after 15 detik</td><td>Buat 3 variasi hook serupa</td></tr>
          <tr><td>Estimasi Penjualan/Bln</td><td>300+ pcs terjual</td><td>Target awal 30 pcs/bulan</td></tr>
        </table>
        <h4>Checklist Validasi</h4>
        <ul>
          <li>[ ] Margin bersih minimal 25% setelah fee & iklan</li>
          <li>[ ] Berat paket di bawah 1 kg (ongkir murah)</li>
          <li>[ ] Tidak mudah pecah saat pengiriman reguler</li>
        </ul>
      `
    },
    sop: {
      title: '3. SOP Harian One-Man Company (2 Jam/Hari)',
      render: (brand, product) => `
        <h3>SOP Operasional Harian — ${brand}</h3>
        <p><em>Panduan kerja terstruktur agar bisnis ${product} tetap jalan tanpa karyawan.</em></p>
        <table>
          <tr><th>Waktu</th><th>Aktivitas</th><th>Tools</th></tr>
          <tr><td>08.00 – 08.20</td><td>Cek order masuk, cetak resi, balas chat tertunda</td><td>Seller Center, WA Business</td></tr>
          <tr><td>17.00 – 17.40</td><td>Packing pesanan & serahkan ke kurir pick-up</td><td>Printer Thermal, Lakban</td></tr>
          <tr><td>19.30 – 20.15</td><td>Rekam & edit 1 konten pendek, jadwalkan posting</td><td>CapCut, Canva, TikTok</td></tr>
          <tr><td>20.15 – 20.30</td><td>Catat omzet, HPP, & biaya iklan hari ini</td><td>Google Sheets / Docs</td></tr>
        </table>
        <h4>Aturan Otomasi</h4>
        <p>Jika order harian sudah stabil di atas 30 paket/hari selama 14 hari berturut-turut, pindahkan stok ${product} ke gudang 3PL.</p>
      `
    },
    outreach: {
      title: '4. Template Chat Outreach Supplier / Maklon',
      render: (brand, product) => `
        <h3>Template Pesan ke Supplier / Pabrik Maklon</h3>
        <p>Kirimkan pesan ini via WhatsApp untuk menanyakan sampel & kerja sama untuk <strong>${brand}</strong>:</p>
        <blockquote style="border-left:3px solid #4f46e5; padding-left:12px; color:#334155;">
          "Halo Kak, perkenalkan saya dari brand <strong>${brand}</strong>. Saat ini kami sedang mengembangkan lini produk <strong>${product}</strong> untuk pasar online.<br><br>
          Boleh info:<br>
          1. Apakah tersedia katalog harga grosir / jasa maklon (white-label)?<br>
          2. Berapa Minimum Order Quantity (MOQ) untuk pemesanan awal?<br>
          3. Apakah kami bisa memesan 2–3 pcs sampel terlebih dahulu untuk uji kualitas?<br><br>
          Terima kasih banyak sebelumnya!"
        </blockquote>
      `
    }
  }
  ,

  singapore: {
    asOf: 'Data 2024 • dirilis 24 Nov 2026 (METI / SingStat)',
    stats: [
      { val: '89.800', lbl: 'Perusahaan milik 1 orang', note: 'Tidak termasuk sole proprietor & freelancer' },
      { val: '+55%', lbl: 'Pertumbuhan dalam 10 tahun', note: 'Jumlah one-person company' },
      { val: '25%', lbl: 'Dari perusahaan milik lokal', note: '1 dari 4 perusahaan lokal dijalankan 1 orang' },
      { val: 'S$3,85 M', lbl: 'Total pendapatan per tahun', note: 'Naik 81% dalam 10 tahun' }
    ],
    totalCompanies: 89800,
    revenueBands: [
      { id: 'b1', label: '< S$100rb', pct: 66, display: '≈ 2/3', color: '#94a3b8',
        insight: 'Mayoritas one-man company masih kecil. Wajar: banyak yang menjual jam kerja (konsultasi per proyek) sehingga pendapatan mentok di kapasitas waktu 1 orang.' },
      { id: 'b2', label: 'S$100rb – 500rb', pct: 26, display: '26%', color: '#0284c7',
        insight: 'Lapisan "sehat": cukup untuk hidup nyaman di Singapura. Biasanya sudah punya klien tetap atau paket bulanan.' },
      { id: 'b3', label: 'S$500rb – 1 jt', pct: 5, display: '5%', color: '#4f46e5',
        insight: 'Mulai jarang. Di level ini founder biasanya sudah memakai sistem, otomasi, atau mitra outsourcing untuk pekerjaan berulang.' },
      { id: 'b4', label: '> S$1 jt', pct: 3.4, display: '3,4% (~3.100)', color: '#d97706',
        insight: 'Sekitar 3.100 perusahaan satu orang menembus S$1 juta/tahun, jumlahnya naik 2x lipat. Polanya: niche B2B, banyak klien, dan pendapatan berulang, bukan jam-jaman.' }
    ],
    sectors: [
      { name: 'Jasa profesional', pct: 20, examples: 'Konsultan manajemen, desain interior, desain grafis' },
      { name: 'Wholesale & retail', pct: null, examples: 'Perdagangan grosir dan eceran' },
      { name: 'Konstruksi', pct: null, examples: 'Kontraktor dan jasa terkait' },
      { name: 'IT', pct: null, examples: 'Software, konsultan teknologi' }
    ],
    founderFacts: [
      'Hampir separuh pemilik berusia 50+ tahun (banyak yang pindah dari karier korporat).',
      'Banyak pemilik adalah lulusan universitas yang menjual keahlian.',
      'Pendaftaran sole proprietor baru 2025: 18.199, tertinggi sejak 2021.'
    ],
    successFactors: [
      { icon: '🎯', title: 'Niche sempit B2B + pendapatan berulang',
        body: 'Yang sukses tidak menjual ke "semua orang". Mereka memilih satu jenis klien bisnis dan menjual paket bulanan/langganan, sehingga pendapatan bulan depan sudah terlihat hari ini.',
        apply: 'Website klinik + care plan bulanan sudah persis pola ini.' },
      { icon: '⚖️', title: '50% membangun, 50% marketing',
        body: 'Kesalahan paling umum founder solo adalah terus membangun produk tanpa ada yang tahu. Pemenang membagi waktu kira-kira setengah untuk produk, setengah untuk menjual dan konten.',
        apply: 'Setengah waktu untuk menyiapkan sistem agen AI, setengah untuk outreach ke calon klien.' },
      { icon: '📢', title: 'Build in public & punya audiens sendiri',
        body: 'Membagikan proses, angka, dan pelajaran secara terbuka membangun kepercayaan dan menarik klien tanpa iklan. Contoh founder indie (Bannerbear, TypingMind) tumbuh lewat audiens sendiri.',
        apply: 'Posting studi kasus tiap website yang selesai (sebelum/sesudah, hasil booking).' },
      { icon: '🔌', title: 'Masuk ke alur kerja klien, bukan jual jam',
        body: 'Produk yang dipakai setiap hari oleh klien (API, otomasi, sistem booking) sulit dihentikan dan bisa diskalakan. Menjual jam kerja membatasi pendapatan pada kapasitas 1 orang.',
        apply: 'Tambahkan booking online, WhatsApp, dan laporan bulanan sehingga website jadi alat kerja klinik.' },
      { icon: '🧠', title: 'Waspadai burnout, kesepian, celah keahlian',
        body: 'Risiko terbesar justru di founder-nya. Yang bertahan punya mentor atau komunitas. Kata Arnaud Rubeck (ChaseFlow): dengan AI, hambatan utamanya bukan lagi kemampuan, tapi memilih prioritas.',
        apply: 'Batasi fokus: satu niche, satu penawaran, satu kanal outreach dulu.' }
    ],
    examples: [
      { name: 'Arnaud Rubeck', company: 'ChaseFlow', what: 'Fintech AI-native, inkubator SMU', metric: 'Tahap awal', sg: 'yes',
        quote: 'Dengan AI, hambatan utama adalah memilih prioritas.' },
      { name: 'Jon Yongfook', company: 'Bannerbear', what: 'API pembuat gambar otomatis', metric: '~US$50rb+ MRR', sg: 'partial',
        quote: 'Dulu bekerja di Singapura sebelum jadi founder solo.' },
      { name: 'Tony Dinh', company: 'TypingMind', what: 'Antarmuka chat AI', metric: '~US$45rb / bulan', sg: 'no',
        quote: 'Berbasis di Vietnam, contoh pola regional.' }
    ],
    enablers: [
      { item: 'Daftar sole proprietor (ACRA)', cost: '~S$115', local: 'Bisa langsung', foreign: 'Cek syarat ACRA' },
      { item: 'Daftar Pte Ltd', cost: '~S$315 tahun pertama', local: 'Bisa langsung', foreign: 'Wajib 1 direktur residen: perlu nominee director atau EntrePass' },
      { item: 'Pajak perusahaan', cost: '17% (efektif ~4,25% untuk S$100rb pertama, 3 tahun awal)', local: 'Berlaku (start-up exemption)', foreign: 'Berlaku jika Pte Ltd memenuhi syarat' },
      { item: 'Grant Startup SG Founder', cost: 'S$20rb – 50rb', local: 'Bisa diajukan', foreign: 'Umumnya untuk lokal' },
      { item: 'Grant PSG & EDG', cost: 'Subsidi tool & pengembangan', local: 'Bisa diajukan', foreign: 'Umumnya untuk lokal' }
    ],
    fitCriteria: [
      'Niche sempit B2B',
      'Pendapatan berulang (bulanan)',
      'Masuk alur kerja klien',
      'Ringan dijalankan sendiri (tanpa stok/logistik)',
      'Mudah di-build in public'
    ],
    fit: [
      { id: 'clinic', label: '🦷 Website Klinik Bangkok',
        scores: [2, 2, 2, 2, 2],
        notes: ['Klinik kecantikan & gigi', 'Care plan ฿1.490–4.990/bulan', 'Booking, WhatsApp, SEO', 'Semua digital, dikerjakan agen AI', 'Studi kasus sebelum/sesudah'],
        verdict: 'Cocok dengan pola pemenang di Singapura. Jadikan ini fokus utama.' },
      { id: 'goldenprime', label: '🍗 GoldenPrime B2B',
        scores: [2, 1, 1, 0, 1],
        notes: ['Kafe, cloud kitchen, katering', 'Langganan kg/bulan, tapi per order', 'Bahan baku, bukan sistem', 'Stok, logistik, sertifikasi', 'Bisa, tapi konten lebih sulit'],
        verdict: 'Lebih berat untuk 1 orang. Kalau dijalankan, outsource produksi dan logistik sepenuhnya.' }
    ],
    actions: [
      'Fokus ke model B2B niche dengan paket bulanan (website klinik).',
      'Bagi waktu: setengah membangun sistem agen AI, setengah outreach.',
      'Jangan buat entitas Singapura dulu: syarat direktur residen dan grant untuk lokal membuatnya belum sepadan.',
      'GoldenPrime: kalau lanjut, serahkan produksi dan logistik ke mitra.'
    ],
    sources: [
      { label: 'Vulcan Post: Singaporeans generating $1M a year double in number', url: 'https://vulcanpost.com/914564/singaporeans-generating-1m-a-year-double-in-number-solopreneurship-rise/' },
      { label: 'VnExpress: Singapore one-person business number rises 55% in 10 years', url: 'https://e.vnexpress.net/news/business/companies/singapore-s-one-person-business-number-rises-55-in-10-years-5148661.html' },
      { label: 'The Straits Times via SMU: So, you want to be a solopreneur (PDF)', url: 'https://news.smu.edu.sg/sites/news.smu.edu.sg/files/smu/news_room/20260711_ST_pB2_So,%20you%20want%20to%20be%20a%20solopreneur.%20AI%20helps%20but%20here%E2%80%99s%20what%20you%20need%20to%20know.pdf' },
      { label: 'YOU.co: Sole proprietorship vs Pte Ltd', url: 'https://www.you.co/biz/blog/sole-proprietorship-vs-pte-ltd/' },
      { label: 'SBO.sg: Singapore startup grants 2026', url: 'https://sbo.sg/business/grants-schemes/singapore-startup-grants-2026/' },
      { label: 'Supabird: Jon Yongfook (Bannerbear)', url: 'https://supabird.io/articles/jon-yongfook-s-wild-ride-from-corporate-burnout-to-75k-mrr' },
      { label: 'Starter Story: TypingMind breakdown', url: 'https://starterstory.com/typingmind-breakdown' }
    ]
  }
};
