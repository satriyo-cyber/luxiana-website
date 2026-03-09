const products = [
  // BAJU
  {
    id: 1,
    nama: "Kemeja Linen Premium Putih",
    harga: 285000,
    kategori: "Baju",
    deskripsi: "Kemeja linen premium dengan potongan relaxed fit yang elegan. Terbuat dari bahan linen berkualitas tinggi yang breathable dan nyaman dipakai seharian. Cocok untuk casual maupun semi-formal. Tersedia dalam ukuran S, M, L, XL.",
    cover: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 2,
    nama: "Blouse Floral Aesthetic",
    harga: 195000,
    kategori: "Baju",
    deskripsi: "Blouse bermotif floral dengan detail renda di bagian leher. Bahan chiffon ringan dan lembut, memberikan kesan feminin dan elegan. Potongan yang flattering untuk semua bentuk tubuh.",
    cover: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 3,
    nama: "Kaos Oversize Vintage Wash",
    harga: 145000,
    kategori: "Baju",
    deskripsi: "Kaos oversize dengan efek vintage wash yang memberikan kesan retro stylish. Bahan cotton combed 30s yang lembut dan nyaman. Perfect untuk tampilan casual sehari-hari.",
    cover: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  // GAUN
  {
    id: 4,
    nama: "Midi Dress Satin Champagne",
    harga: 485000,
    kategori: "Gaun",
    deskripsi: "Gaun midi dari bahan satin mewah berwarna champagne. Siluet A-line yang anggun dengan detail open-back dan tali silang. Cocok untuk pesta, gala dinner, atau acara spesial. Tersedia ukuran XS hingga XL.",
    cover: "https://images.unsplash.com/photo-1566479179817-c0b1c2ceea2c?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 5,
    nama: "Sundress Boho Floral",
    harga: 265000,
    kategori: "Gaun",
    deskripsi: "Sundress bermotif bunga dengan nuansa bohemian yang bebas dan indah. Bahan viscose yang ringan dan breathable, ideal untuk musim panas dan aktivitas outdoor. Desain wrap dengan ikat pinggang.",
    cover: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 6,
    nama: "Maxi Dress Velvet Emerald",
    harga: 595000,
    kategori: "Gaun",
    deskripsi: "Gaun maxi dari bahan beludru mewah berwarna hijau emerald. Potongan panjang hingga lantai dengan belahan samping yang elegan. Cocok untuk evening event dan acara formal bergengsi.",
    cover: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  // TUXEDO
  {
    id: 7,
    nama: "Tuxedo Classic Black Wool",
    harga: 1850000,
    kategori: "Tuxedo",
    deskripsi: "Tuxedo klasik berbahan wool premium dengan lapel satin glossy. Potongan slim-fit yang modern dan elegan. Dilengkapi celana tuxedo dan bow-tie. Ideal untuk pernikahan, gala dinner, dan acara formal bergengsi.",
    cover: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 8,
    nama: "Tuxedo Navy Midnight",
    harga: 1650000,
    kategori: "Tuxedo",
    deskripsi: "Tuxedo berwarna navy midnight yang sophisticated. Berbahan gabardine premium dengan detail jahitan halus. Termasuk vest dan dasi, memberikan penampilan yang lengkap dan memukau.",
    cover: "https://images.unsplash.com/photo-1594938298603-c8148c4b4571?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  // KALUNG
  {
    id: 9,
    nama: "Kalung Emas Layered Minimalis",
    harga: 325000,
    kategori: "Kalung",
    deskripsi: "Kalung emas berlapis tiga dengan desain minimalis yang chic. Dibuat dari stainless steel anti-karat berlapis emas 18K. Cocok untuk di-stack bersama kalung lain atau dipakai sendiri. Tahan air dan tidak mudah pudar.",
    cover: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 10,
    nama: "Kalung Pearl Baroque Elegan",
    harga: 450000,
    kategori: "Kalung",
    deskripsi: "Kalung mutiara baroque dengan bentuk unik dan organik yang mewah. Setiap mutiara dipilih dengan cermat untuk kualitas terbaik. Rantai perak sterling 925 dengan klip lobster premium. Hadiah sempurna untuk orang tersayang.",
    cover: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  // CINCIN
  {
    id: 11,
    nama: "Cincin Silver Minimalist Band",
    harga: 185000,
    kategori: "Cincin",
    deskripsi: "Cincin band silver dengan desain ultra-minimalis yang timeless. Terbuat dari perak sterling 925 dengan finishing matte yang elegan. Dapat dipakai bertumpuk untuk tampilan yang lebih bold dan stylish.",
    cover: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 12,
    nama: "Cincin Gold Floral Vintage",
    harga: 275000,
    kategori: "Cincin",
    deskripsi: "Cincin berlapis emas dengan motif bunga vintage yang romantis. Detail ukiran halus yang menambah kesan mewah dan feminin. Cocok dipadukan dengan gaun maupun outfit casual untuk tampilan yang anggun.",
    cover: "https://images.unsplash.com/photo-1586104195538-050b9f74f58e?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  // CELANA
  {
    id: 13,
    nama: "Wide Leg Trousers Cream",
    harga: 345000,
    kategori: "Celana",
    deskripsi: "Celana wide-leg dengan bahan crepe premium berwarna cream. Potongan tinggi yang menonjolkan lekuk tubuh dengan elegan. Cocok dipadukan dengan blouse tucked-in untuk tampilan yang polished dan sophisticated.",
    cover: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 14,
    nama: "Straight Jeans Premium Dark Blue",
    harga: 395000,
    kategori: "Celana",
    deskripsi: "Jeans straight cut premium berwarna dark blue dengan material denim 12oz berkualitas tinggi. Potongan yang flattering dan nyaman dipakai seharian. Detail whiskering halus yang memberikan kesan premium.",
    cover: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 15,
    nama: "Palazzo Pants Flowy Black",
    harga: 285000,
    kategori: "Celana",
    deskripsi: "Celana palazzo dengan bahan flowy yang ringan dan dramatis. Potongan lebar yang memberi kesan elegan dan bebas bergerak. Elastis di bagian pinggang untuk kenyamanan maksimal. Cocok untuk berbagai kesempatan.",
    cover: "https://images.unsplash.com/photo-1594938374182-a55a1c66fc2e?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  // SEPATU
  {
    id: 16,
    nama: "Heels Nude Kitten Classic",
    harga: 465000,
    kategori: "Sepatu",
    deskripsi: "Sepatu heels kitten dengan warna nude yang versatile dan timeless. Tinggi hak 5cm yang nyaman untuk dipakai seharian. Bahan kulit sintetis premium yang lembut dan breathable. Cocok untuk kantor hingga acara semi-formal.",
    cover: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 17,
    nama: "Sneakers Platform Aesthetic White",
    harga: 525000,
    kategori: "Sepatu",
    deskripsi: "Sneakers platform putih dengan desain chunky yang trendy. Sole tebal 5cm menambah tinggi dengan nyaman. Material canvas berkualitas dengan sol karet anti-slip. Cocok untuk outfit casual hingga streetwear.",
    cover: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 18,
    nama: "Pointed Pumps Velvet Black",
    harga: 585000,
    kategori: "Sepatu",
    deskripsi: "Sepatu pumps velvet hitam dengan ujung runcing yang sophisticated. Hak stiletto 8cm dengan pelindung ujung hak premium. Bahan beludru mewah yang memberikan tekstur dan kedalaman visual. Pernyataan fashion yang kuat.",
    cover: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  // JAKET
  {
    id: 19,
    nama: "Trench Coat Caramel Long",
    harga: 895000,
    kategori: "Jaket",
    deskripsi: "Trench coat klasik berwarna caramel dengan panjang hingga lutut. Berbahan gabardine berkualitas dengan lapisan dalam yang hangat. Detail double-breasted dengan ikat pinggang yang bisa disesuaikan. Investasi fashion yang timeless.",
    cover: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 20,
    nama: "Cropped Blazer Plaid Vintage",
    harga: 545000,
    kategori: "Jaket",
    deskripsi: "Blazer cropped bermotif plaid dengan vibes vintage yang kuat. Potongan boxy yang modern dan oversized. Bahan wol campuran yang hangat namun tetap stylish. Cocok dipadukan dengan celana high-waist atau rok mini.",
    cover: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 21,
    nama: "Puffer Jacket Pastel Lavender",
    harga: 625000,
    kategori: "Jaket",
    deskripsi: "Jaket puffer berwarna lavender pastel yang menggemaskan dan hangat. Isian bulu angsa sintetis berkualitas tinggi yang ringan namun sangat menghangatkan. Cocok untuk cuaca dingin tanpa mengorbankan gaya.",
    cover: "https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=500&q=80",
    shopee: "https://shopee.co.id"
  },
  {
    id: 22,
    nama: "Leather Jacket Moto Black",
    harga: 785000,
    kategori: "Jaket",
    deskripsi: "Jaket kulit moto klasik berwarna hitam dengan detail zipper silver. Berbahan PU leather premium yang terasa seperti kulit asli. Resleting asimetris dan collar yang edgy. Memberikan aura cool dan confident.",
    cover: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
    shopee: "https://shopee.co.id"
  }
];
