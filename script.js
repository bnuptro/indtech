// 🔥 DATA PRODUK DIPERBANYAK (20 PRODUK PER KATEGORI - TOTAL 80 PRODUK)
const products = {
    laptop: [
        { id: 1, name: "ASUS ROG Strix G15 RTX 4060", price: 18500000, imgKeyword: "gaming-laptop", rating: 4.8, desc: "Processor AMD Ryzen 7, RAM 16GB DDR5, Storage 512GB SSD NVMe, Kartu Grafis NVIDIA GeForce RTX 4060 8GB, Layar 15.6 FHD 144Hz, Windows 11 Original. Garansi Resmi ASUS Indonesia 2 Tahun." },
        { id: 2, name: "MSI Katana GF66 RTX 3050", price: 14500000, imgKeyword: "laptop-msi", rating: 4.6, desc: "Processor Intel Core i7 Gen 12, RAM 8GB DDR4, Storage 512GB SSD, Grafis RTX 3050 4GB, Layar IPS 144Hz. Cocok untuk gaming kasual dan editing video ringan." },
        { id: 3, name: "Lenovo Legion 5 i7 RTX 3060", price: 21500000, imgKeyword: "legion-laptop", rating: 4.9, desc: "Processor Intel Core i7, RAM 16GB (2x8GB) DDR5, 1TB SSD NVMe, NVIDIA RTX 3060 6GB TGP 130W, Layar 15.6 WQHD IPS 165Hz 100% sRGB. Sistem pendingin Coldfront 3.0 ultra dingin." },
        { id: 4, name: "Acer Predator Helios 300", price: 19800000, imgKeyword: "acer-predator", rating: 4.7, desc: "Intel Core i7 Gen 12, RAM 16GB DDR5, 512GB SSD, RTX 3060, Layar QHD 165Hz. Memiliki tombol turbo overclocking instan dan kipas logam AeroBlade 3D Generasi ke-5." },
        { id: 5, name: "HP Omen 16 RTX 4070", price: 26500000, imgKeyword: "hp-omen", rating: 4.9, desc: "Processor AMD Ryzen 9 Generasi Terbaru, RAM 32GB DDR5, 1TB SSD NVMe PCIe Gen4, NVIDIA GeForce RTX 4070 8GB. Performa kelas monster untuk game AAA settingan rata kanan." },
        { id: 6, name: "ASUS TUF Gaming A15", price: 16500000, imgKeyword: "asus-tuf", rating: 4.7, desc: "AMD Ryzen 7, 16GB RAM, 512GB SSD, RTX 4050, Layar 144Hz G-Sync. Sertifikasi ketahanan standar militer MIL-STD-810H." },
        { id: 7, name: "Dell G15 5520 RTX 3060", price: 17200000, imgKeyword: "dell-laptop", rating: 4.6, desc: "Intel Core i5 Gen 12, 16GB RAM, 512GB SSD, RTX 3060. Desain termal terinspirasi dari Alienware." },
        { id: 8, name: "Gigabyte Aorus 15", price: 19500000, imgKeyword: "gaming-notebook", rating: 4.8, desc: "Intel Core i7, 16GB RAM, 1TB SSD, RTX 4060, Layar 165Hz. Desain tipis, elegan, performa luar biasa." },
        { id: 9, name: "Razer Blade 14 AMD Ryzen 9", price: 34999000, imgKeyword: "razer-blade", rating: 5.0, desc: "AMD Ryzen 9 7940HS, 16GB DDR5, 1TB SSD, RTX 4070, 14 QHD+ 240Hz. Laptop gaming premium ultra-portabel berbahan aluminium CNC." },
        { id: 10, name: "Lenovo IdeaPad Gaming 3", price: 11200000, imgKeyword: "ideapad-gaming", rating: 4.5, desc: "AMD Ryzen 5, 8GB RAM, 512GB SSD, GTX 1650. Laptop gaming entry-level terbaik dengan harga yang sangat terjangkau." },
        { id: 11, name: "MSI Cyborg 15 RTX 4050", price: 15300000, imgKeyword: "msi-cyborg", rating: 4.6, desc: "Intel i7-12650H, 16GB RAM, 512GB SSD, RTX 4050. Desain transparan futuristik Cyberpunk-inspired pada body." },
        { id: 12, name: "Acer Nitro V 15 RTX 2050", price: 10499000, imgKeyword: "acer-nitro", rating: 4.4, desc: "Intel Core i5 Gen 13, 8GB DDR5, 512GB SSD, RTX 2050 4GB. Pilihan pas untuk pelajar SMK Teknik Komputer dan editing ringan." },
        { id: 13, name: "HP Victus 16 RTX 4060", price: 17400000, imgKeyword: "hp-victus", rating: 4.7, desc: "Intel Core i7 Gen 13, 16GB RAM, 512GB SSD, RTX 4060. Layar besar 16.1 inci dengan performa termal super stabil." },
        { id: 14, name: "ASUS ROG Zephyrus G14", price: 28999000, imgKeyword: "zephyrus-g14", rating: 4.9, desc: "AMD Ryzen 9, 16GB DDR5, 1TB NVMe, RTX 4060, AniMe Matrix Display. Layar ROG Nebula Display QHD+ 120Hz." },
        { id: 15, name: "Infinix GT Book Gaming", price: 12499000, imgKeyword: "infinix-laptop", rating: 4.5, desc: "Intel Core i5-13420H, 16GB LPDDR5, 512GB SSD, RTX 4050. Desain mecha tangguh dengan lampu LED RGB bar di bagian belakang." },
        { id: 16, name: "MSI Titan GT77 HX", price: 89999000, imgKeyword: "msi-titan", rating: 5.0, desc: "Intel i9-13980HX, 128GB RAM, 4TB SSD, RTX 4090 16GB. Rajanya laptop gaming desktop replacement kelas ekstrem." },
        { id: 17, name: "Lenovo Legion Pro 7i", price: 42500000, imgKeyword: "legion-pro", rating: 4.9, desc: "Intel Core i9 Gen 14, 32GB DDR5, 2TB SSD, RTX 4080 12GB. Layar 16 WQXGA 240Hz, AI-Tuned Performance via Lenovo LA2-Q AI Chip." },
        { id: 18, name: "Gigabyte G5 KF RTX 4060", price: 14900000, imgKeyword: "gigabyte-g5", rating: 4.6, desc: "Intel Core i5 Gen 12, 16GB RAM, 512GB NVMe SSD, RTX 4060 8GB. Performa kartu grafis seri 40 termurah di kelasnya." },
        { id: 19, name: "Axioo Pongo 760 i7", price: 15999000, imgKeyword: "axioo-pongo", rating: 4.5, desc: "Intel Core i7-12650H, 16GB RAM, 512GB SSD, RTX 4060. Laptop gaming brand lokal dengan spesifikasi monster harga terjangkau." },
        { id: 20, name: "Dell Alienware m16 R2", price: 39500000, imgKeyword: "alienware", rating: 4.8, desc: "Intel Core Ultra 7, 16GB DDR5, 1TB SSD, RTX 4070. Legenda laptop gaming dengan rancangan premium dan sistem pendingin Cryo-Tech." }
    ],
    mouse: [
        { id: 101, name: "Logitech G Pro X Superlight", price: 1850000, imgKeyword: "gaming-mouse", rating: 4.9, desc: "Mouse gaming wireless ultra ringan seberat kurang dari 63 gram. Menggunakan Sensor HERO 25K presisi tinggi. Pilihan utama para atlet Esports profesional internasional." },
        { id: 102, name: "Razer DeathAdder V2 Pro", price: 1250000, imgKeyword: "razer-mouse", rating: 4.8, desc: "Konektivitas Razer HyperSpeed Wireless super cepat. Switch Mouse Optikal Razer Gen-2 daya tahan 70 juta klik." },
        { id: 103, name: "SteelSeries Prime Wireless", price: 1350000, imgKeyword: "steelseries-mouse", rating: 4.7, desc: "Desain sensor udara ganda Prestige OM Switches, tracking 1-to-1 pro gaming dengan akurasi mutlak." },
        { id: 104, name: "ASUS ROG Gladius III Wireless", price: 1100000, imgKeyword: "rog-mouse", rating: 4.6, desc: "Konektivitas tri-mode (2.4GHz, Bluetooth, Kabel), sensor optik 19.000 dpi, micro switch yang bisa diganti-ganti." },
        { id: 105, name: "Fantech Helios XD3 V2", price: 450000, imgKeyword: "budget-mouse", rating: 4.5, desc: "Mouse gaming wireless budget terbaik dengan sensor Pixart 3370, baterai awet, dan desain ergonomis makro." },
        { id: 106, name: "Logitech G102 Lightsync", price: 269000, imgKeyword: "logitech-g102", rating: 4.6, desc: "Mouse kabel sejuta umat, sensor kelas gaming 8.000 DPI, pencahayaan RGB wave warna-warni dinamis." },
        { id: 107, name: "Razer Viper V3 Hyperspeed", price: 1199000, imgKeyword: "razer-viper", rating: 4.8, desc: "Desain simetris disukai pro-player, sensor Focus Pro 30K Optikal, performa wireless zero-lag." },
        { id: 108, name: "Corsair Sabre RGB Pro Wireless", price: 1290000, imgKeyword: "corsair-mouse", rating: 4.7, desc: "Didesain khusus untuk game FPS, berat hanya 79g, didukung teknologi Slipstream Wireless super cepat." },
        { id: 109, name: "Digital Alliance Luna X Wireless", price: 320000, imgKeyword: "da-mouse", rating: 4.4, desc: "Mouse wireless lokal yang ringan dengan baterai isi ulang (rechargeable) dan lampu aksen gaming LED." },
        { id: 110, name: "Glorious Model O Wireless", price: 1450000, imgKeyword: "glorious-mouse", rating: 4.8, desc: "Desain berlubang (honeycomb shell) sangat ringan, sensor BAMF buatan Glorious, ketahanan baterai tinggi." },
        { id: 111, name: "Rexus Dagger Albatros X13", price: 210000, imgKeyword: "rexus-mouse", rating: 4.3, desc: "Mouse gaming ekonomis dengan macro programmable, pilihan tepat untuk pemula dengan budget terbatas." },
        { id: 112, name: "HyperX Pulsefire Haste", price: 650000, imgKeyword: "hyperx-mouse", rating: 4.7, desc: "Sangat ringan dengan kabel HyperFlex USB, menggunakan TTC Golden micro dustproof switches tahan 60 juta klik." },
        { id: 113, name: "VXE Dragonfly R1 Pro", price: 620000, imgKeyword: "vxe-mouse", rating: 4.9, desc: "Mouse ultra-lightweight bersensor PAW3395 yang sedang viral karena performanya menyaingi mouse jutaan rupiah." },
        { id: 114, name: "Satechi Cyber Mouse RGB", price: 380000, imgKeyword: "office-mouse", rating: 4.2, desc: "Desain minimalis berbalut nuansa futuristik dengan koneksi bluetooth dual-channel." },
        { id: 115, name: "E-Blue Mazer Type-R", price: 180000, imgKeyword: "eblue-mouse", rating: 4.1, desc: "Mouse kabel dengan sayap ergonomis di sisi jempol, nyaman digunakan dalam durasi bermain yang lama." },
        { id: 116, name: "ASUS TUF Gaming M3 Gen II", price: 319000, imgKeyword: "tuf-mouse", rating: 4.6, desc: "Berat super enteng 59g, sensor optik 8000 dpi, ketahanan air dan debu IP56, lapisan anti-bakteri." },
        { id: 117, name: "Zowie EC2-C Ergonomic FPS", price: 1150000, imgKeyword: "zowie-mouse", rating: 4.9, desc: "Kiblat mouse para pemain game Counter-Strike dan Valorant karena bentuk ergonomisnya yang legendaris." },
        { id: 118, name: "Logitech G502 X Plus Wireless", price: 2299000, imgKeyword: "g502x", rating: 4.9, desc: "Versi modern dari mouse terlaris dunia, switch hybrid LIGHTFORCE optikal-mekanikal, Lightsync RGB internal." },
        { id: 119, name: "Razer Basilisk V3 Customisable", price: 1020000, imgKeyword: "basilisk", rating: 4.8, desc: "Dilengkapi 11 tombol makro yang dapat diprogram, HyperScroll Tilt Wheel, dan underglow RGB mewah." },
        { id: 120, name: "Fantech Aria XD7 Premium", price: 850000, imgKeyword: "fantech-aria", rating: 4.8, desc: "Bentuk telur (egg-shape) yang sangat nyaman di tangan, menggunakan sensor papan atas Pixart 3395 Kailh GM8.0." }
    ],
    keyboard: [
        { id: 201, name: "Razer BlackWidow V4 Pro", price: 2250000, imgKeyword: "mechanical-keyboard", rating: 4.8, desc: "Keyboard mekanik premium dengan Switch Hijau (Clicky) / Kuning (Linear). Dilengkapi pencahayaan Razer Chroma RGB tiap tombol." },
        { id: 202, name: "Keychron K8 Pro QMK", price: 1450000, imgKeyword: "keychron", rating: 4.9, desc: "Wireless Mechanical Keyboard layout TKL 80% yang mendukung kustomisasi penuh via QMK/VIA. Hotswappable switch." },
        { id: 203, name: "ASUS ROG Strix Scope RX", price: 1690000, imgKeyword: "rog-keyboard", rating: 4.7, desc: "Menggunakan Switch Mekanis Optik ROG RX, pencahayaan LED RGB, ketahanan air dan debu IP57, pelat atas aluminium alloy." },
        { id: 204, name: "Logitech G Pro X Mechanical", price: 1990000, imgKeyword: "logitech-keyboard", rating: 4.8, desc: "Desain tanpa tenkey (TKL) kelas pro dengan switch yang dapat ditukar oleh pengguna (GX Blue Clicky/GX Red Linear)." },
        { id: 205, name: "Digital Alliance Meca Sport", price: 420000, imgKeyword: "da-keyboard", rating: 4.5, desc: "Keyboard mekanik ringkas 60% layout, hotswappable, splash waterproof, cocok untuk setup meja minimalis ber-budget hemat." },
        { id: 206, name: "VortexSeries VX7 Mechanical", price: 435000, imgKeyword: "vortex-keyboard", rating: 4.6, desc: "Keyboard mekanikal lokal terbaik, layout TKL, RGB backlighting dengan software, outemu switch hotswap." },
        { id: 207, name: "Corsair K70 RGB PRO", price: 2450000, imgKeyword: "corsair-keyboard", rating: 4.8, desc: "Rangka aluminium ikonik, switch CHERRY MX, hyper-processing Corsair AXON mengirim input 8x lebih cepat." },
        { id: 208, name: "SteelSeries Apex Pro TKL", price: 3200000, imgKeyword: "steelseries-kb", rating: 4.9, desc: "Switch OmniPoint 2.0 yang dapat disesuaikan jarak aktivasinya (0.2mm hingga 3.8mm), layar pintar OLED mini terintegrasi." },
        { id: 209, name: "Rexus Legionare MX10 RGB", price: 380000, imgKeyword: "rexus-keyboard", rating: 4.4, desc: "Full size mechanical keyboard dengan hand-rest magnetik, memiliki 16 mode pencahayaan LED premium." },
        { id: 210, name: "Razer Huntsman Mini 60%", price: 1499000, imgKeyword: "huntsman-mini", rating: 4.7, desc: "Keyboard ukuran mini 60 persen dengan Razer Optical Switches untuk respon ketikan secepat kecepatan cahaya." },
        { id: 211, name: "Fantech Maxfit61 Frost", price: 460000, imgKeyword: "fantech-kb", rating: 4.5, desc: "Case transparan mika yang memancarkan kilau RGB maksimal, hotswappable 5-pin universal." },
        { id: 212, name: "Akko 3068B Plus World Tour", price: 1100000, imgKeyword: "akko-keyboard", rating: 4.8, desc: "Desain keycaps tema Tokyo Jepang berbahan PBT Dye-Sub, koneksi triple mode (Bluetooth, Wireless, Kabel)." },
        { id: 213, name: "Logitech G213 Prodigy", price: 649000, imgKeyword: "logitech-g213", rating: 4.4, desc: "Keyboard gaming dengan switch mech-dome empuk, tahan tumpahan cairan, dilengkapi kontrol media khusus." },
        { id: 214, name: "Leobog Hi75 Alumunium DIY", price: 990000, imgKeyword: "leobog", rating: 4.9, desc: "Barebone keyboard berbahan aluminium padat tebal, suara ketikan 'thocky' padat yang sangat disukai pecinta custom keyboard." },
        { id: 215, name: "Aula F75 Gasket Structure", price: 680000, imgKeyword: "aula-f75", rating: 4.9, desc: "Keyboard pre-built terbaik saat ini, struktur gasket internal sangat empuk, suara ketikan seperti gelembung pecah (creamy)." },
        { id: 216, name: "Sades Shuriken Mechanical", price: 350000, imgKeyword: "sades-kb", rating: 4.3, desc: "Layout kompak dengan switch tangguh remukan sades, awet untuk penggunaan warnet maupun pribadi." },
        { id: 217, name: "Redragon K552 Kumara RGB", price: 450000, imgKeyword: "redragon", rating: 4.5, desc: "Body pelat logam kokoh, switch setara cherry green yang nyaring (clicky), sangat awet terhadap hantaman gaming keras." },
        { id: 218, name: "HyperX Alloy Origins Core", price: 1250000, imgKeyword: "hyperx-kb", rating: 4.7, desc: "Menggunakan switch mekanikal custom HyperX yang seimbang antara kecepatan dan akurasi, body full aircraft-grade aluminium." },
        { id: 219, name: "Rexus Daiva RX-D68", price: 420000, imgKeyword: "daiva", rating: 4.5, desc: "Layout 65% efisien tempat, keycaps dua warna estetik, bonus switch tambahan di dalam box penjualan." },
        { id: 220, name: "Royal Kludge RK61 Wireless", price: 580000, imgKeyword: "rk61", rating: 4.7, desc: "Keyboard bluetooth multi-device sejuta umat, bisa terkoneksi ke HP, Laptop, dan PC sekaligus dengan switch gampang diganti." }
    ],
    pc: [
        { id: 301, name: "Intel Core i9-13900K Box", price: 9500000, imgKeyword: "intel-processor", rating: 4.9, desc: "Processor Desktop Flagship Generasi ke-13. 24 Cores (8 P-cores + 16 E-cores), 32 Threads, Max Turbo Frequency up to 5.8 GHz." },
        { id: 302, name: "AMD Ryzen 7 7800X3D Box", price: 6800000, imgKeyword: "amd-processor", rating: 4.9, desc: "Processor gaming terbaik dunia dengan teknologi AMD 3D V-Cache mendongkrak FPS game secara masif di soket AM5." },
        { id: 303, name: "ASUS ROG RTX 4090 24GB", price: 34500000, imgKeyword: "graphics-card", rating: 4.9, desc: "Kartu Grafis kasta tertinggi NVIDIA arsitektur Ada Lovelace. VRAM 24GB GDDR6X. Sanggup melibas semua game resolusi 4K." },
        { id: 304, name: "MSI MPG B650 Edge WiFi", price: 3900000, imgKeyword: "motherboard", rating: 4.7, desc: "Motherboard premium soket AM5 berwarna putih perak eksklusif, VRM tangguh, PCIe 5.0 ready, dan WiFi 6E super cepat." },
        { id: 305, name: "Corsair Dominator RGB 32GB DDR5", price: 2400000, imgKeyword: "ram-memory", rating: 4.8, desc: "Memori RAM DDR5 performa tinggi dengan IC yang disaring ketat, heatsink aluminium elegan, dan lampu RGB dinamis iCUE." },
        { id: 306, name: "NVIDIA RTX 4060 Ti MSI Ventus", price: 6750000, imgKeyword: "rtx4060ti", rating: 4.7, desc: "Dual fan kencang adem, VRAM 8GB GDDR6, konsumsi daya rendah, sangat mumpuni untuk gaming 1080p rata kanan dengan DLSS 3." },
        { id: 307, name: "AMD Ryzen 5 5600X Box", price: 2150000, imgKeyword: "ryzen5", rating: 4.8, desc: "Processor legendaris soket AM4, 6 Cores 12 Threads, kencang, dingin, pilihan utama rakit PC gaming kelas menengah hemat daya." },
        { id: 308, name: "SSD Samsung 990 Pro 1TB NVMe", price: 1850000, imgKeyword: "samsung-ssd", rating: 4.9, desc: "SSD PCIe Gen 4 paling kencang di dunia, kecepatan read up to 7450 MB/s, write up to 6900 MB/s. Sangat awet bergaransi 5 tahun." },
        { id: 309, name: "Corsair RM850x 850W PSU", price: 2100000, imgKeyword: "power-supply", rating: 4.9, desc: "Power supply fully modular bersertifikasi 80 Plus Gold, kapasitor jepang 105C, menyuplai daya bersih dan aman ke komponen PC." },
        { id: 310, name: "Casing NZXT H9 Flow Black", price: 2450000, imgKeyword: "pc-case", rating: 4.8, desc: "Casing PC model akuarium dual-chamber kaca tempered glass mewah, sirkulasi udara (airflow) tingkat tinggi, muat radiator 360mm." },
        { id: 311, name: "Liquid Cooler ROG Strix LC II 360", price: 2990000, imgKeyword: "aio-cooler", rating: 4.8, desc: "Sistem pendingin air (AIO) radiator triple fan 120mm ARGB, pompa Asetek generasi ke-7 menjamin CPU i9/Ryzen 9 Anda tetap dingin." },
        { id: 312, name: "Gigabyte B760M Gaming X AX", price: 2350000, imgKeyword: "intel-mb", rating: 4.6, desc: "Motherboard Intel LGA1700 untuk core i5/i7, sudah dilengkapi antena On-Board Wi-Fi 6E dan Bluetooth internal." },
        { id: 313, name: "VGA AMD Radeon RX 7800 XT XFX", price: 8900000, imgKeyword: "amd-vga", rating: 4.8, desc: "GPU arsitektur RDNA 3 dengan VRAM monster 16GB GDDR6, lawan tangguh kelas berat untuk gaming resolusi 2K/1440p." },
        { id: 314, name: "RAM Team T-Create 16GB DDR4", price: 650000, imgKeyword: "team-ram", rating: 4.6, desc: "Kit dual channel 2x8GB kecepatan 3200MHz, desain low profile tanpa RGB, sangat stabil untuk rendering workstation harian." },
        { id: 315, name: "HDD Seagate Barracuda 2TB", price: 890000, imgKeyword: "harddisk", rating: 4.4, desc: "Gudang penyimpanan data file internal PC berkapasitas besar 2 Terabyte, putaran piringan kencang 7200 RPM stabil." },
        { id: 316, name: "Fan Case Lian Li Uni Fan SL120", price: 420000, imgKeyword: "lianli-fan", rating: 4.9, desc: "Kipas casing premium dengan sistem inter-locking tanpa kabel ribet (daisy-chain), pencahayaan LED fluid mewah." },
        { id: 317, name: "Thermal Paste Noctua NT-H1", price: 135000, imgKeyword: "thermalpaste", rating: 4.8, desc: "Gel penghantar panas premium dari Austria, tidak menghantarkan listrik (aman), menurunkan suhu inti processor hingga 5 derajat." },
        { id: 318, name: "PSU Deepcool PF500 500W", price: 495000, imgKeyword: "budget-psu", rating: 4.5, desc: "Power supply murah bersertifikat resmi 80 Plus standar, andalan rakitan PC budget pelajar anti meledak." },
        { id: 319, name: "Motherboard Asrock H610M-HVS", price: 1050000, imgKeyword: "asrock-mb", rating: 4.4, desc: "Motherboard socket LGA1700 paling ekonomis untuk processor Core i3 atau i5 non-K, fungsionalitas esensial lengkap." },
        { id: 320, name: "SSD Kingstone NV2 512GB NVMe", price: 540000, imgKeyword: "kingston-ssd", rating: 4.6, desc: "Media penyimpanan tipe NVMe PCIe Gen 4x4 berkecepatan tinggi dengan rasio performa-ke-harga terbaik di kelas entry." }
    ]
};

// State Aplikasi
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Daftar Gambar Kategori Unsplash Bawaan
const categoryThumbnails = {
    laptop: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=500",
    mouse: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=500",
    keyboard: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=500",
    pc: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=500"
};

document.addEventListener('DOMContentLoaded', function() {
    showHome(); 
    updateCartCount();
    checkLoginStatus();
    setupNavbar();
    setupSearch();
    setupCardExpiryFormatter();
});

function showHome() {
    document.getElementById('homeView').style.display = 'block';
    document.getElementById('categoryView').style.display = 'none';
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.getElementById('navHome').classList.add('active');
    renderBestSellers();
}

function renderBestSellers() {
    const bestGrid = document.getElementById('bestSellersGrid');
    let bestProducts = [];
    
    Object.keys(products).forEach(category => {
        products[category].forEach(product => {
            if (product.rating >= 4.8) {
                bestProducts.push({ ...product, category });
            }
        });
    });

    bestGrid.innerHTML = bestProducts.map(product => {
        const imgUrl = categoryThumbnails[product.category] + `&sig=${product.id}`;
        return `
            <div class="product-card">
                <div class="product-image" onclick="openProductDetail(${product.id}, '${product.category}')" style="cursor:pointer;">
                    <img src="${imgUrl}" alt="${product.name}" class="prod-img">
                    <div class="scan-line"></div>
                    <span class="hot-badge"><i class="fas fa-fire"></i> TERLARIS</span>
                </div>
                <div class="product-info">
                    <div class="product-title" onclick="openProductDetail(${product.id}, '${product.category}')" style="cursor:pointer;">${product.name}</div>
                    <div class="product-rating">${'★'.repeat(Math.floor(product.rating))} (${product.rating})</div>
                    <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                    <button class="add-to-cart" onclick="addToCart(${product.id}, '${product.category}')">
                        <i class="fas fa-cart-plus"></i> TAMBAH KE KERANJANG
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function renderCategory(category) {
    document.getElementById('homeView').style.display = 'none';
    document.getElementById('categoryView').style.display = 'block';
    
    const categoryProducts = products[category];
    const grid = document.getElementById('productsGrid');
    const placeholderUrl = categoryThumbnails[category];

    grid.innerHTML = categoryProducts.map(product => `
        <div class="product-card">
            <div class="product-image" onclick="openProductDetail(${product.id}, '${category}')" style="cursor:pointer;">
                <img src="${placeholderUrl}&sig=${product.id}" alt="${product.name}" class="prod-img">
                <div class="scan-line"></div>
            </div>
            <div class="product-info">
                <div class="product-title" onclick="openProductDetail(${product.id}, '${category}')" style="cursor:pointer;">${product.name}</div>
                <div class="product-rating">${'★'.repeat(Math.floor(product.rating))} (${product.rating})</div>
                <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id}, '${category}')">
                    <i class="fas fa-cart-plus"></i> TAMBAH KE KERANJANG
                </button>
            </div>
        </div>
    `).join('');
    
    const titles = { laptop: 'LAPTOP', mouse: 'MOUSE GAMING', keyboard: 'KEYBOARD MEKANIK', pc: 'KOMPONEN & HARDWARE PC' };
    document.getElementById('categoryTitle').textContent = `KATEGORI: ${titles[category]}`;
    updateNavbarActive(category);
}

function openProductDetail(productId, category) {
    const product = products[category].find(p => p.id === productId);
    if (!product) return;

    document.getElementById('detailProductName').textContent = product.name;
    document.getElementById('detailProductPrice').textContent = `Rp ${product.price.toLocaleString()}`;
    document.getElementById('detailProductRating').textContent = `${'★'.repeat(Math.floor(product.rating))} (${product.rating})`;
    document.getElementById('detailProductBadge').textContent = category.toUpperCase();
    document.getElementById('detailProductDesc').textContent = product.desc || "Belum ada keterangan spesifikasi tambahan untuk produk ini.";
    document.getElementById('detailProductImage').src = categoryThumbnails[category] + `&sig=${product.id}`;

    const actionBox = document.getElementById('detailActionBox');
    actionBox.innerHTML = `
        <button class="confirm-btn" onclick="addToCart(${product.id}, '${category}'); closeModal('productDetailModal');" style="margin-top:1.5rem;">
            <i class="fas fa-cart-plus"></i> TAMBAH KE KERANJANG SEKARANG
        </button>
    `;

    document.getElementById('productDetailModal').style.display = 'block';
}

function setupNavbar() {
    document.querySelectorAll('.nav-link[data-category]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            renderCategory(category);
            scrollToContent();
        });
    });
}

function updateNavbarActive(category) {
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    const targetLink = document.querySelector(`[data-category="${category}"]`);
    if(targetLink) targetLink.classList.add('active');
}

function setupSearch() {
    document.getElementById('searchInput').addEventListener('input', function() {
        const query = this.value.toLowerCase();
        if (query.length < 2) return; 
        
        document.getElementById('homeView').style.display = 'none';
        document.getElementById('categoryView').style.display = 'block';
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

        let searchResults = [];
        Object.keys(products).forEach(cat => {
            products[cat].forEach(product => {
                if (product.name.toLowerCase().includes(query)) {
                    searchResults.push({ ...product, category: cat });
                }
            });
        });
        
        const grid = document.getElementById('productsGrid');
        if (searchResults.length > 0) {
            grid.innerHTML = searchResults.map(product => `
                <div class="product-card">
                    <div class="product-image" onclick="openProductDetail(${product.id}, '${product.category}')" style="cursor:pointer;">
                        <img src="${categoryThumbnails[product.category]}&sig=${product.id}" class="prod-img">
                        <div class="scan-line"></div>
                    </div>
                    <div class="product-info">
                        <div class="product-title" onclick="openProductDetail(${product.id}, '${product.category}')" style="cursor:pointer;">${product.name}</div>
                        <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                        <button class="add-to-cart" onclick="addToCart(${product.id}, '${product.category}')">
                            <i class="fas fa-cart-plus"></i> BELI
                        </button>
                    </div>
                </div>
            `).join('');
            document.getElementById('categoryTitle').textContent = `🔍 HASIL PENCARIAN: "${query.toUpperCase()}"`;
        } else {
            grid.innerHTML = '<p style="text-align:center; width:100%; grid-column:1/-1; padding:3rem;">Produk tidak ditemukan.</p>';
        }
    });
}

function searchProducts() {
    document.getElementById('searchInput').dispatchEvent(new Event('input'));
}

function addToCart(productId, category) {
    const product = products[category].find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, category, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`✅ Berhasil menambahkan ${product.name} ke keranjang.`);
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function showCart() {
    renderCart();
    document.getElementById('cartModal').style.display = 'block';
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 3rem; font-family: \'Orbitron\', sans-serif; color: var(--neon-cyan);">[ KERANJANG KOSONG ]</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-thumb">
                    <img src="${categoryThumbnails[item.category]}&sig=${item.id}" style="width:60px; height:60px; object-fit:cover; border:1px solid var(--neon-cyan);">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Rp ${item.price.toLocaleString()} × ${item.quantity}</p>
                    <p><strong style="color: var(--neon-purple);">Rp ${(item.price * item.quantity).toLocaleString()}</strong></p>
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.5rem; align-items: center;">
                    <div style="display: flex; gap: 5px;">
                        <button onclick="updateQuantity(${item.id}, -1)" class="cyber-qty-btn">-</button>
                        <span style="font-weight: bold; width: 25px; text-align:center; line-height:28px;">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="cyber-qty-btn">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">HAPUS</button>
                </div>
            </div>
        `).join('');
    }
    document.getElementById('cartTotal').textContent = `Rp ${total.toLocaleString()}`;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        }
    }
}

function togglePaymentInputs(type) {
    const cardInputSection = document.getElementById('cardFormInput');
    const ewalletInputSection = document.getElementById('ewalletFormInput');
    
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCvv = document.getElementById('cardCvv');
    const ewalletPhone = document.getElementById('ewalletPhone');
    
    cardNumber.required = false; cardExpiry.required = false; cardCvv.required = false; ewalletPhone.required = false;
    cardInputSection.style.display = 'none'; ewalletInputSection.style.display = 'none';
    
    if (type === 'card') {
        cardInputSection.style.display = 'block';
        cardNumber.required = true; cardExpiry.required = true; cardCvv.required = true;
    } else if (type === 'ewallet') {
        ewalletInputSection.style.display = 'block';
        ewalletPhone.required = true;
    }
}

function setupCardExpiryFormatter() {
    const expiryInput = document.getElementById('cardExpiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 2) value = value.substring(0, 2) + '/' + value.substring(2, 4);
            e.target.value = value;
        });
    }
}

function showLoginModal() { 
    if (currentUser) {
        showAccount();
    } else {
        document.getElementById('loginModal').style.display = 'block'; 
    }
}

function showPaymentModal() { 
    if (cart.length === 0) { alert('Keranjang belanja Anda masih kosong!'); return; }
    closeModal('cartModal'); document.getElementById('paymentModal').style.display = 'block'; 
}

function showAccount() { document.getElementById('accountModal').style.display = 'block'; renderAccount(); }
function closeModal(modalId) { document.getElementById(modalId).style.display = 'none'; }

function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById(tabName + 'Tab').classList.add('active');
}

function scrollToContent() { document.getElementById('mainContent').scrollIntoView({ behavior: 'smooth' }); }

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    currentUser = { email, name: email.split('@')[0].toUpperCase() };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    closeModal('loginModal'); checkLoginStatus();
    showNotification('🔒 Login Berhasil! Selamat datang kembali.');
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    currentUser = { name: name.toUpperCase(), email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    closeModal('loginModal'); checkLoginStatus();
    showNotification('🔒 Registrasi akun baru Anda telah sukses.');
});

function checkLoginStatus() {
    const loginBtn = document.getElementById('loginBtn');
    if (currentUser) { 
        loginBtn.innerHTML = `<i class="fas fa-user-check" style="color: var(--neon-cyan);"></i>`; 
    } 
    else { 
        loginBtn.innerHTML = `<i class="fas fa-user-circle"></i>`; 
    }
}

function renderAccount() {
    const accountInfo = document.getElementById('accountInfo');
    if (currentUser) {
        accountInfo.innerHTML = `
            <div style="text-align: center; padding: 1rem;">
                <div style="font-size: 4rem; color: var(--neon-cyan); margin-bottom: 1rem; filter: drop-shadow(0 0 10px var(--neon-cyan));">
                    <i class="fas fa-user-circle"></i>
                </div>
                <h3>NAMA: ${currentUser.name}</h3>
                <p style="color: #aaa; margin: 0.5rem 0;">EMAIL: ${currentUser.email}</p>
                <div style="margin-top: 2rem;">
                    <button onclick="closeModal('accountModal'); showCart();" class="cyber-btn-accent" style="width:100%; margin-bottom:1rem;">BUKA KERANJANG</button>
                    <button onclick="logout()" class="cyber-btn-danger" style="width:100%;">LOGOUT (KELUAR AKUN)</button>
                </div>
            </div>
        `;
    }
}

function logout() {
    currentUser = null; localStorage.removeItem('currentUser'); checkLoginStatus();
    closeModal('accountModal'); showNotification('👋 Anda telah logout dari sistem.');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart(); updateCartCount();
    showNotification('🗑️ Produk berhasil dihapus dari keranjang.');
}

function confirmPayment() {
    const address = document.getElementById('shippingAddress').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    if (!address.trim()) { alert('Mohon isi alamat pengiriman barang terlebih dahulu!'); return; }

    let successMessage = `🚀 Pesanan diproses! Dikirim ke: ${address.substring(0, 25)}...`;
    if (paymentMethod === 'card') {
        const cardNum = document.getElementById('cardNumber').value;
        if(cardNum.length < 16) { alert('Gagal: Nomor kartu ATM harus 16 digit!'); return; }
        successMessage += ` [Debit Berhasil]`;
    } else if (paymentMethod === 'ewallet') {
        const phoneNum = document.getElementById('ewalletPhone').value;
        if(phoneNum.length < 10) { alert('Gagal: Nomor HP E-Wallet tidak valid!'); return; }
        successMessage += ` [OTP Terkirim]`;
    }
    
    showNotification(successMessage);
    document.getElementById('shippingAddress').value = '';
    togglePaymentInputs('none');
    cart = []; localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount(); closeModal('paymentModal'); renderCart();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; bottom: 20px; left: 20px; right: 20px; background: rgba(10, 25, 47, 0.95);
        color: var(--neon-cyan); border: 2px solid var(--neon-cyan); padding: 15px;
        border-radius: 4px; z-index: 9999; font-family: 'Orbitron', sans-serif; font-size: 12px;
        box-shadow: 0 0 20px rgba(0, 243, 255, 0.4); text-align: center;
    `;
    notification.textContent = message; document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 4000);
}

window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => { if (event.target === modal) modal.style.display = 'none'; });
};