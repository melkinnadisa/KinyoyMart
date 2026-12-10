/* DESKRIPSI: Pusat penyimpanan data produk, pesanan, dan ongkos kirim.
   Ganti URL pada bagian 'gambar' dengan link foto asli produk Anda.
*/

// 1. DATA PRODUK AWAL (Bisa diubah/ditambah melalui halaman Admin atau langsung di sini)
const defaultProducts = [
    {
        "id": 1796810783533,
        "nama": "Ketumbar",
        "kategori": "Beras & Biji-bijian",
        "harga": 7000,
        "stok": 4,
        "berat": 100,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvhGdAJ4o9JVAyHJoTtX5oVr1ihiapCFyDYz_XJRDUsg&s=10",
        "deskripsi": "Tumbuhan rempah dan herbal semusim yang daun serta biji keringnya banyak dipakai sebagai bumbu masakan sekaligus bahan ramuan tradisional"
    },
    {
        "id": 1796810584109,
        "nama": "Kacang Tanah",
        "kategori": "Beras & Biji-bijian",
        "harga": 25000,
        "stok": 15,
        "berat": 250,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo8LpxdDfmpK9thBn9HZBd8sVgPSaMKlVMydDf-4UcBg&s=10`",
        "deskripsi": "Direbus, disangrai, digoreng, diolah menjadi bumbu pecel/gado-gado, selai kacang, atau kue."
    },
    {
        "id": 1796810396773,
        "nama": "Belibis Saus Pedas ",
        "kategori": "Tepung & Bumbu",
        "harga": 12500,
        "stok": 13,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAQXLuWeLtUf6amAMnS8IBXic956AkCF_Pukes9WBiNw&s=10",
        "deskripsi": "Saos pedas dinikmati bersama gorengan, dimsum, cilok, atau kentang goreng untuk menambah rasa pedas, asam, gurih, dan manis."
    },
    {
        "id": 1796810298200,
        "nama": "Indofood Saus Pedas",
        "kategori": "Tepung & Bumbu",
        "harga": 3000,
        "stok": 14,
        "berat": 75,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-sj51RPXJyLzrJlu3ieRZ-alWiX8eKkUBcVrrr5tbsg&s=10",
        "deskripsi": "Saos pedas dinikmati bersama gorengan, dimsum, cilok, atau kentang goreng untuk menambah rasa pedas, asam, gurih, dan manis."
    },
    {
        "id": 1796810174879,
        "nama": "ABC Saos Pedas Pouch",
        "kategori": "Tepung & Bumbu",
        "harga": 2500,
        "stok": 12,
        "berat": 75,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMtXL8pB3WS3tddmCfLE8jymS69tUfjxLq2kUGCDpnew&s=10",
        "deskripsi": "Saos pedas dinikmati bersama gorengan, dimsum, cilok, atau kentang goreng untuk menambah rasa pedas, asam, gurih, dan manis."
    },
    {
        "id": 1796810073112,
        "nama": "Belibis Saus Pedas",
        "kategori": "Tepung & Bumbu",
        "harga": 11500,
        "stok": 15,
        "berat": 135,
        "gambar": "https://order.lottemart.co.id/_next/image?url=https%3A%2F%2Fcoreimages.lottemart.co.id%2Ford%2F06%2F1089265000&w=1920&q=75",
        "deskripsi": "Saos pedas dinikmati bersama gorengan, dimsum, cilok, atau kentang goreng untuk menambah rasa pedas, asam, gurih, dan manis."
    },
    {
        "id": 1796809944333,
        "nama": "Indofood Saus Pedas",
        "kategori": "Tepung & Bumbu",
        "harga": 12500,
        "stok": 12,
        "berat": 130,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkvEBnEuAaFrzTWcus5nbFaOYZAD-MUlRVWgimUUikaw&s",
        "deskripsi": "Saos pedas dinikmati bersama gorengan, dimsum, cilok, atau kentang goreng untuk menambah rasa pedas, asam, gurih, dan manis."
    },
    {
        "id": 1796809873949,
        "nama": "ABC Saos Pedas",
        "kategori": "Tepung & Bumbu",
        "harga": 12500,
        "stok": 22,
        "berat": 130,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN0XI13nfIbiC0wfcnk3b0fwbyVzWFJ8efDEyZQqYsBw&s=10",
        "deskripsi": "Saos pedas dinikmati bersama gorengan, dimsum, cilok, atau kentang goreng untuk menambah rasa pedas, asam, gurih, dan manis."
    },
    {
        "id": 1796809694927,
        "nama": "Hawai Tepung Maizena",
        "kategori": "Tepung & Bumbu",
        "harga": 8500,
        "stok": 14,
        "berat": 200,
        "gambar": "https://brdsg.com/img/1200/bsob0d3ebsod24j7rg_2/h9VpktCCBTais4yh9VJU1Yyrd6lnMQQ2d2jBYRiBzvA.jpg",
        "deskripsi": "Tepung maizena tepung pati yang berasal dari endosperma biji jagung, bertekstur sangat halus, berwarna putih bersih, bebas gluten."
    },
    {
        "id": 1796809592802,
        "nama": "Maizenaku",
        "kategori": "Tepung & Bumbu",
        "harga": 5500,
        "stok": 10,
        "berat": 150,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXEV1BHi2Jjr1_PGhIW2uz6AJv_Z3y8ogvID1jXBL2hw&s=10",
        "deskripsi": "Tepung maizena tepung pati yang berasal dari endosperma biji jagung, bertekstur sangat halus, berwarna putih bersih, bebas gluten."
    },
    {
        "id": 1796809473212,
        "nama": "Rose Brand Tepung Beras Putih",
        "kategori": "Tepung & Bumbu",
        "harga": 8500,
        "stok": 15,
        "berat": 500,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMOU8QHqerB2JVADa2e2tc9LlejnkqF6-eBDRE6PpUdA&s=10",
        "deskripsi": "Tepung beras serbaguna berprotein sedang (sekitar 10–11%) cocok untuk berbagai masakan rumahan maupun baking."
    },
    {
        "id": 1796809353334,
        "nama": "Sania Tepung Terigu",
        "kategori": "Tepung & Bumbu",
        "harga": 15500,
        "stok": 12,
        "berat": 1000,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpMSkbhzbA-s_dEPLorshajLnQG_0l_0-FQOk0Xll6tQ&s=10",
        "deskripsi": "Tepung terigu serbaguna berprotein sedang (sekitar 10–11%) cocok untuk berbagai masakan rumahan maupun baking."
    },
    {
        "id": 1796809191382,
        "nama": "Nestle Bear Band Susu Steril",
        "kategori": "Telur & Susu",
        "harga": 11500,
        "stok": 23,
        "berat": 189,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwokeI5DBM0bpe4oAZO6zSZxRGWP8FVasdXfFYcB_9Tg&s=10",
        "deskripsi": "Susu steril  susu yang telah melalui proses pemanasan suhu tinggi dalam wadah tertutup untuk membunuh mikroorganisme patogen dan spora bakteri, sehingga lebih tahan lama tanpa bahan pengawet."
    },
    {
        "id": 1796809113126,
        "nama": "So Good Susu Steril",
        "kategori": "Telur & Susu",
        "harga": 12000,
        "stok": 17,
        "berat": 189,
        "gambar": "https://down-id.img.susercontent.com/file/id-11134207-7r98q-lyj84fzv78q0b5",
        "deskripsi": "Susu steril  susu yang telah melalui proses pemanasan suhu tinggi dalam wadah tertutup untuk membunuh mikroorganisme patogen dan spora bakteri, sehingga lebih tahan lama tanpa bahan pengawet."
    },
    {
        "id": 1796809057607,
        "nama": "Collagena Susu Steril",
        "kategori": "Telur & Susu",
        "harga": 12500,
        "stok": 15,
        "berat": 189,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDoWvDKfB2SCZTLkeOtGeRaF5WJbOy2WX_cLXJUlxNdA&s=10",
        "deskripsi": "Susu steril  susu yang telah melalui proses pemanasan suhu tinggi dalam wadah tertutup untuk membunuh mikroorganisme patogen dan spora bakteri, sehingga lebih tahan lama tanpa bahan pengawet."
    },
    {
        "id": 1796808958087,
        "nama": "Omela Kental Manis",
        "kategori": "Telur & Susu",
        "harga": 18000,
        "stok": 22,
        "berat": 480,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3rSUbPp188OOJPmsg-jrhBixd_cOPgtqVYlQnPMbQHQ&s=10",
        "deskripsi": "SKM produk olahan susu yang dikentalkan dengan mengurangi kadar air dan menambahkan gula, sehingga bertekstur kental, manis, dan tahan lama."
    },
    {
        "id": 1796808840775,
        "nama": "Nestle Carnation Kental Manis",
        "kategori": "Telur & Susu",
        "harga": 21000,
        "stok": 22,
        "berat": 480,
        "gambar": "https://down-id.img.susercontent.com/file/e76d4fc637931ec9e95836a8e15818c0",
        "deskripsi": "SKM produk olahan susu yang dikentalkan dengan mengurangi kadar air dan menambahkan gula, sehingga bertekstur kental, manis, dan tahan lama."
    },
    {
        "id": 1796808748055,
        "nama": "Indomilk Kental Manis",
        "kategori": "Telur & Susu",
        "harga": 15000,
        "stok": 20,
        "berat": 370,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpCXc3ZbTsQ1PS2BYt9aES8HmSYyOYqb66jX3kZf9pCw&s=10",
        "deskripsi": "SKM produk olahan susu yang dikentalkan dengan mengurangi kadar air dan menambahkan gula, sehingga bertekstur kental, manis, dan tahan lama."
    },
    {
        "id": 1796808693990,
        "nama": "Frisian Flag Kental Manis",
        "kategori": "Telur & Susu",
        "harga": 16500,
        "stok": 19,
        "berat": 370,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfO3XPoD77pH8_baZAeR_qVaAbd_aiwEY-9hgCUusIiw&s=10",
        "deskripsi": "SKM produk olahan susu yang dikentalkan dengan mengurangi kadar air dan menambahkan gula, sehingga bertekstur kental, manis, dan tahan lama."
    },
    {
        "id": 1796808129907,
        "nama": "Delmonte Sarden",
        "kategori": "Telur & Susu",
        "harga": 17000,
        "stok": 11,
        "berat": 155,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJnBKUKa-P5w7LuppQUouczOjQBH5Y8TXq1NAxYWODvg&s=10",
        "deskripsi": "ikan sarden kalengan siap saji yang umumnya tersedia dalam varian Saus Tomat dan Saus Cabe (Chili)."
    },
    {
        "id": 1796808038786,
        "nama": "ABC Sarden ",
        "kategori": "Telur & Susu",
        "harga": 30000,
        "stok": 13,
        "berat": 425,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9fn2hpWkh3DtTHaLy2K85rjfAZzj6s9G8NdIwPIomDA&s=10",
        "deskripsi": "Sarden makanan kaleng siap saji, boleh juga di masak lagi sesuai selera dan ditambah bawang bombai.\n"
    },
    {
        "id": 1796807755604,
        "nama": "Indomie GorengJumbo",
        "kategori": "Tepung & Bumbu",
        "harga": 6000,
        "stok": 12,
        "berat": 23,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGecEQcrEp3HQIYYjI1aJ4U6-xuKrk-tmgWCvFH2JVwA&s",
        "deskripsi": "1 pcs\n"
    },
    {
        "id": 1796807596610,
        "nama": "Mie Gaga 100 Pedas Jalapeno",
        "kategori": "Tepung & Bumbu",
        "harga": 3000,
        "stok": 13,
        "berat": 15,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxOWlpmD6wwasWlWptf4y2iieOb5y5fIyE-Uw5BLKmyA&s=10",
        "deskripsi": "1 pcs\n\n"
    },
    {
        "id": 1796807302075,
        "nama": "Saori Saos Tiram",
        "kategori": "Tepung & Bumbu",
        "harga": 23500,
        "stok": 15,
        "berat": 133,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmiwf06d3TIaxRn98Ah9p3Poun6dT_E7DZLrpgcXOsIQ&s=10",
        "deskripsi": "Saus untuk tumisan sayur, marinasi daging/ayam, hingga olahan ikan dan mi."
    },
    {
        "id": 1796805811960,
        "nama": "Saori Saos Tiram Pouch",
        "kategori": "Tepung & Bumbu",
        "harga": 23500,
        "stok": 18,
        "berat": 500,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbhZ08ZqgLeMvJrRnVWJzlDRSDO-JUchMV6iPoef00GQ&s=10",
        "deskripsi": "Saus untuk tumisan sayur, marinasi daging/ayam, hingga olahan ikan dan mi."
    },
    {
        "id": 1796805685878,
        "nama": "Saori Saos Tiram Sachet",
        "kategori": "Tepung & Bumbu",
        "harga": 2000,
        "stok": 20,
        "berat": 23,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSakUGPeuH2PW688_bzZbRQsWwvETJK9TP4tR13NeqSPw&s=10",
        "deskripsi": "Saus untuk tumisan sayur, marinasi daging/ayam, hingga olahan ikan dan mi."
    },
    {
        "id": 1796805429623,
        "nama": "ABC Kecap Asin ",
        "kategori": "Tepung & Bumbu",
        "harga": 5500,
        "stok": 11,
        "berat": 132,
        "gambar": "https://arti-assets.sgp1.cdn.digitaloceanspaces.com/renyswalayanku/products/61b1eb0b-129f-4851-94de-bed514f3b49d.jpg",
        "deskripsi": "Kecap asin bumbu penyedap bercita rasa asin dan gurih (umami) yang dihasilkan dari fermentasi bahan berprotein tinggi, umumnya kedelai dan garam dengan aroma khas."
    },
    {
        "id": 1796805359289,
        "nama": "Bango Kecap Asin ",
        "kategori": "Tepung & Bumbu",
        "harga": 10000,
        "stok": 10,
        "berat": 132,
        "gambar": "https://image.astronauts.cloud/product-images/2026/7/MDZ2026568c1aada8a_420c55c1-46bb-4e83-a13e-c14154dbd963_900x900.jpg",
        "deskripsi": "Kecap asin bumbu penyedap bercita rasa asin dan gurih (umami) yang dihasilkan dari fermentasi bahan berprotein tinggi, umumnya kedelai dan garam dengan aroma khas."
    },
    {
        "id": 1796805252692,
        "nama": "ABC Kecap Manis Botol",
        "kategori": "Tepung & Bumbu",
        "harga": 11500,
        "stok": 15,
        "berat": 130,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCVxzb_8bXb0zKx-rTCJ-JFlh6TiA38PXZuD4ahBWABQ&s=10",
        "deskripsi": "Kecap manis kental yang memiliki cita rasa manis berasal dari gula aren."
    },
    {
        "id": 1796805103632,
        "nama": "ABC Kecap Manis Pouch",
        "kategori": "Tepung & Bumbu",
        "harga": 24500,
        "stok": 16,
        "berat": 520,
        "gambar": "https://id-live-01.slatic.net/p/abcd7a892f093a384104a93df8ceb873.jpg",
        "deskripsi": "Kecap manis kental yang memiliki cita rasa manis berasal dari gula aren."
    },
    {
        "id": 1796805000060,
        "nama": "Bango Kecap Manis Botol ",
        "kategori": "Tepung & Bumbu",
        "harga": 13500,
        "stok": 13,
        "berat": 189,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpZE8U5d_fI6fx_cVZwAW-jHB8Nq6g6eN4-LUiupZYGg&s=10",
        "deskripsi": "Kecap manis kental yang memiliki cita rasa manis berasal dari gula aren."
    },
    {
        "id": 1796804916616,
        "nama": "Bango Kecap Manis Pouch",
        "kategori": "Tepung & Bumbu",
        "harga": 34500,
        "stok": 16,
        "berat": 700,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5V7Wjb85B0WT13AO7vUInhegatqS26auxsJBPFkRegw&s=10",
        "deskripsi": "Kecap manis kental yang memiliki cita rasa manis berasal dari gula aren."
    },
    {
        "id": 1796804774474,
        "nama": "Totole Kaldu Jamur",
        "kategori": "Beras & Biji-bijian",
        "harga": 10500,
        "stok": 10,
        "berat": 2000,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcuy4cTkyQBEsE4AyBXn0HXzPeA4yz3cAaEPx0R9-RSA&s=10",
        "deskripsi": "Kaldu jamur serbaguna untuk berbagai macam makanan.\n"
    },
    {
        "id": 1796804670862,
        "nama": "Masako Kaldu",
        "kategori": "Tepung & Bumbu",
        "harga": 7000,
        "stok": 12,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqHKlNmlnC19_8X3mNDeE0TG0ALUPiJXcDwKWrN_DVow&s=10",
        "deskripsi": "Bumbu nasi goreng, ayam bumbu rujak, saus tiram, serta aneka sup krim."
    },
    {
        "id": 1796804536509,
        "nama": "Sasa Kaldu Ayam",
        "kategori": "Tepung & Bumbu",
        "harga": 7000,
        "stok": 16,
        "berat": 210,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxaZJXEBbfiZwRYWBdGpxvuXbyN3tnTV6xQU2SKycvZQ&s=10",
        "deskripsi": "Bumbu nasi goreng, ayam bumbu rujak, saus tiram, serta aneka sup krim."
    },
    {
        "id": 1796804415026,
        "nama": "Royco Kaldu Ayam",
        "kategori": "Tepung & Bumbu",
        "harga": 6500,
        "stok": 12,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfUC47OA2DlZtwVkgJv9sr8aUwqYGYsX85D3BP5kATvg&s",
        "deskripsi": "Bumbu nasi goreng, ayam bumbu rujak, saus tiram, serta aneka sup krim."
    },
    {
        "id": 1796804284313,
        "nama": "Royco Kaldu Sapi",
        "kategori": "Tepung & Bumbu",
        "harga": 6500,
        "stok": 20,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBdhvNRZ98msKKMkWWFaHWwYioxv1t6OA8UV_OCPqgQA&s=10",
        "deskripsi": "Bumbu nasi goreng, ayam bumbu rujak, saus tiram, serta aneka sup krim."
    },
    {
        "id": 1796803894199,
        "nama": "Tapioka Gunung Agung",
        "kategori": "Tepung & Bumbu",
        "harga": 15000,
        "stok": 12,
        "berat": 500,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-LX3xZxa27_ITwRnASmQzlToUCwZpFdLSgowZzITLuA&s=10",
        "deskripsi": "Tepung tapioka.\n"
    },
    {
        "id": 1796803790802,
        "nama": "Sajiku Serbaguna",
        "kategori": "Tepung & Bumbu",
        "harga": 8000,
        "stok": 6,
        "berat": 240,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVN-zd6WxW3DTUQTWKHl6tC4etUj7-na4mKhYTNrxYyg&s=10",
        "deskripsi": "Tepung serbaguna bisa pakai sesuai kebutuhan, masak ayam goreng apalagi sangat bisa."
    },
    {
        "id": 1796803643786,
        "nama": "Sajiku Tepung Tempe ",
        "kategori": "Tepung & Bumbu",
        "harga": 2500,
        "stok": 14,
        "berat": 90,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkuhu-LMKcFbuvf3gGfHHrS2LTzXEdQ-Ur91uLC6lwQRmvCnE-x0a2eRdh&s=10",
        "deskripsi": "Tepung goreng tempe, praktis sudah ada bumbu didalamnya."
    },
    {
        "id": 1796803566364,
        "nama": "Sajiku Tepung Bakwan",
        "kategori": "Tepung & Bumbu",
        "harga": 2500,
        "stok": 10,
        "berat": 90,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwrIBEsZU9Lkoe9bTkPr6_P3pfSxIVf_3sWqLn6ygNbQ&s=10",
        "deskripsi": "Tepung bumbu untuk buat bakwan sudah jadi, bisa langsung di olang dengan campuran sayur sayur.\n"
    },
    {
        "id": 1796803282937,
        "nama": "Good Day Cappucino 10 Sachet",
        "kategori": "Gula & Pemanis",
        "harga": 22000,
        "stok": 13,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBh8Zk7aX3chv1mWm4fGoB4uTBiJJMUQoZ46WAnvZt4A&s=10",
        "deskripsi": "Kopi Sachet langsung seduh, mudah dibawa kemana mana."
    },
    {
        "id": 1796802994333,
        "nama": "Kapal Api",
        "kategori": "Gula & Pemanis",
        "harga": 15000,
        "stok": 13,
        "berat": 250,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuaAqITCXCaxlIOnGjDwkdw-lqlzHn23WdgsKy5-hLVA&s=10",
        "deskripsi": "Kopi berkualitas, minuman siap minum, aroma yang mantap.\n"
    },
    {
        "id": 1796744282356,
        "nama": "Nescafe Isi 22 Sachet",
        "kategori": "Gula & Pemanis",
        "harga": 25500,
        "stok": 17,
        "berat": 50,
        "gambar": "https://www.nescafe.com/id/sites/default/files/2025-03/01_NESCAFE%20Classic%20New%20Label%203D%20Preview_45g_960.png",
        "deskripsi": "Kopi praktis untuk diseduh, aroma yang pekat, rasa yang nikmat."
    },
    {
        "id": 1796744021588,
        "nama": "Teh Poci Isi 25 Sachet",
        "kategori": "Gula & Pemanis",
        "harga": 5000,
        "stok": 12,
        "berat": 51,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-RP4RThpTMnbAz_jAGS2OgaZUzns8HVqTCt7m6MgD_g&s=10",
        "deskripsi": "Teh yang difermentasi penuh sehingga warnanya lebih pekat dan rasanya khas teh hitam."
    },
    {
        "id": 1796743956126,
        "nama": "Teh Sari Wangi isi 30 Sachet",
        "kategori": "Gula & Pemanis",
        "harga": 10000,
        "stok": 14,
        "berat": 50,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYy1jEOkCDcSUIcPk5kE-babEOjn5kU8c3aC7FpRv_Jg&s=10",
        "deskripsi": "Teh yang difermentasi penuh sehingga warnanya lebih pekat dan rasanya khas teh hitam."
    },
    {
        "id": 1796743702912,
        "nama": "Mie Sedap Goreng 1",
        "kategori": "Tepung & Bumbu",
        "harga": 3000,
        "stok": 25,
        "berat": 91,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjpkYxaHaCh5f1vcWWhWf6JVIeMxL0tVn8OCzgXun5xw&s=10",
        "deskripsi": "Mie Sedap 1 bungkus bikin kenyang seharian.\n"
    },
    {
        "id": 1796743351913,
        "nama": "Filma",
        "kategori": "Minyak & Mentega",
        "harga": 6000,
        "stok": 18,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQedcwXGkTT4WclnySGWe2Ogdd-XgRjrbHycu8rMCRTZQ&s=10",
        "deskripsi": "Margarin/ Mentaga bisa dipakai untuk olesan roti dan bahan masak berbahan dasar minyak, bisa juga dicampur ke adonan roti, bolu, atau kue kering."
    },
    {
        "id": 1796743250264,
        "nama": "Palmia",
        "kategori": "Minyak & Mentega",
        "harga": 5000,
        "stok": 10,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCIq57LEdt42Z_XClSM4D2ZTmXZnNKAIpFrMIPb3Glpg&s=10",
        "deskripsi": "Margarin/ Mentaga bisa dipakai untuk olesan roti dan bahan masak berbahan dasar minyak, bisa juga dicampur ke adonan roti, bolu, atau kue kering."
    },
    {
        "id": 1796743123580,
        "nama": "Forvita",
        "kategori": "Minyak & Mentega",
        "harga": 5500,
        "stok": 6,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVzKcHOwiWzoTeRTj2LxC6tUtXMlN2QiF4xetrAQs_LQ&s",
        "deskripsi": "Margarin/ Mentaga bisa dipakai untuk olesan roti dan bahan masak berbahan dasar minyak, bisa juga dicampur ke adonan roti, bolu, atau kue kering."
    },
    {
        "id": 1796741242954,
        "nama": "Dolpin ",
        "kategori": "Tepung & Bumbu",
        "harga": 22000,
        "stok": 10,
        "berat": 500,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRRRiWmdehx_3JI1YrEQFjPBd3fTachnQ1GvYrXcpg8w&s=10",
        "deskripsi": "Garam halus untuk segala masakan.\n"
    },
    {
        "id": 1796721695360,
        "nama": "Chia Seed",
        "kategori": "Beras & Biji-bijian",
        "harga": 26000,
        "stok": 5,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSERq9DsLR4RQIibfELulmBgdGDfMRkziW_hgaZbpKP5g&s=10",
        "deskripsi": "Chia seed berfungsi sebagai sumber nutrisi padat—seperti serat, omega-3, protein, dan antioksidan."
    },
    {
        "id": 1796721545904,
        "nama": "Kacang Hijau",
        "kategori": "Beras & Biji-bijian",
        "harga": 15000,
        "stok": 2,
        "berat": 500,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx_o8osfW4uWv_WMGTNzRhKiG4Cmq6E6fC82vOijsbBQ&s=10",
        "deskripsi": "Kacang Hijau Pilihan\nSegar, Utuh & Bernutrisi"
    },
    {
        "id": 1796721347548,
        "nama": "Trofical",
        "kategori": "Minyak & Mentega",
        "harga": 38500,
        "stok": 10,
        "berat": 2000,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgrz9XDW1TJquyGWmZaY1EaMnwvfqTEty9NI9uu706Kw&s=10",
        "deskripsi": "Minyak kelapa sawit murni dengan dua kali proses penyaringan (double refining) agar tampak lebih jernih dan tahan panas untuk menggoreng maupun menumis."
    },
    {
        "id": 1796721214948,
        "nama": "Sania 2L",
        "kategori": "Minyak & Mentega",
        "harga": 39000,
        "stok": 12,
        "berat": 2000,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL1ZU5txcq12aOZTHzHd7DVeEs-jRUxOkWwAEy8lCEMw&s=10",
        "deskripsi": "Minyak goreng sawit kemasan berukuran 2 kg/liter yang umum digunakan untuk kebutuhan masak harian rumah tangga"
    },
    {
        "id": 1796720231077,
        "nama": "Sunco Botol 1L",
        "kategori": "Minyak & Mentega",
        "harga": 24500,
        "stok": 10,
        "berat": 1000,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJCFF0XqPyxWEj4shyby-adB7WMSH8Fg1TXlt_a9e0cw&s=10",
        "deskripsi": "Minyak tidak cepat keruh dalam sekali goreng. Boleh dicoba."
    },
    {
        "id": 1796719963460,
        "nama": "Blue Band",
        "kategori": "Minyak & Mentega",
        "harga": 6000,
        "stok": 6,
        "berat": 200,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuQmRKqolyge8AItWb7AtbCwNFD7IWIUKWNyEyn6SFyw&s=10",
        "deskripsi": "Margarin/ Mentaga bisa dipakai untuk olesan roti dan bahan masak berbahan dasar minyak, bisa juga dicampur ke adonan roti, bolu, atau kue kering."
    },
    {
        "id": 1796707935478,
        "nama": "Sunco 2L",
        "kategori": "Minyak & Mentega",
        "harga": 38000,
        "stok": 9,
        "berat": 2000,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREK2r38Q6QNi7y3n5qwmHKkT9gJrRV1mwJjcNF8WZOVA&s=10",
        "deskripsi": "Minyak tidak cepat keruh dalam sekali goreng. Boleh dicoba."
    },
    {
        "id": 1,
        "nama": "Beras Cap Kelinci 5kg",
        "kategori": "Beras & Biji-bijian",
        "harga": 74500,
        "stok": 16,
        "berat": 5000,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTASa6lCs8IlGBOfOeEAb16i46WgmzHFfaC8xoNilHymg&s=10",
        "deskripsi": "Beras putih pulen berkualitas tinggi. Diproses secara higienis tanpa pemutih dan pengawet."
    },
    {
        "id": 2,
        "nama": "Bimoli 2 L",
        "kategori": "Minyak & Mentega",
        "harga": 37000,
        "stok": 15,
        "berat": 2000,
        "gambar": "https://kramatlaban-padarincang.desa.id/wp-content/uploads/2023/08/117.jpg",
        "deskripsi": "Minyak goreng jernih hasil penyaringan 2 kali. Mengandung Vitamin A dan E, cocok untuk menggoreng dan menumis sehari-hari."
    },
    {
        "id": 3,
        "nama": "Telur Ayam Negeri Segar (1 Tray / 30 Butir)",
        "kategori": "Telur & Susu",
        "harga": 52000,
        "stok": 12,
        "berat": 1800,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1zf_QMzMi_mqrKiF54drYYULyOiQHLq5yBF41XPZxxQ&s=10",
        "deskripsi": "Telur ayam negeri pilihan langsung dari peternakan setiap pagi. Cangkang bersih, kuning telur pekat, dan kaya protein."
    },
    {
        "id": 4,
        "nama": "Gula Tebu 1kg",
        "kategori": "Gula & Pemanis",
        "harga": 16500,
        "stok": 12,
        "berat": 1000,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJBHYQaKwhMhfH2YpBvv_B07OtTQo-SnTOp_fFJYRgaw&s=10",
        "deskripsi": "Gula pasir dari 100% tebu pilihan. Manis alami, bersih, dan mudah larut untuk minuman maupun bahan kue."
    },
    {
        "id": 5,
        "nama": "Segitiga Tepung Terigu Protein Sedang 1kg",
        "kategori": "Tepung & Bumbu",
        "harga": 13000,
        "stok": 12,
        "berat": 1000,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJquZHWUpjeRVhtHJCuFzpN0w6ZF1cflejRrhY7qEwGA&s=10",
        "deskripsi": "Tepung terigu serbaguna yang ideal untuk membuat aneka gorengan renyah, kue basah, martabak, hingga roti rumahan."
    },
    {
        "id": 6,
        "nama": "Dolpin ",
        "kategori": "Tepung & Bumbu",
        "harga": 11000,
        "stok": 10,
        "berat": 250,
        "gambar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRRRiWmdehx_3JI1YrEQFjPBd3fTachnQ1GvYrXcpg8w&s=10",
        "deskripsi": "Garam meja halus mengandung yodium tinggi untuk menjaga kesehatan keluarga dan menyedapkan setiap masakan."
    }
];

// 2. DATA ONGKIR BERDASARKAN WILAYAH & EKSPEDISI
const shippingRates = {
    "Dalam Kota": { base: 8000, perKg: 2000 },
    "Luar Kota (Satu Provinsi)": { base: 15000, perKg: 5000 },
    "Luar Provinsi": { base: 28000, perKg: 9000 }
};

const couriers = [
    { id: "instan", nama: "Kurir Toko Instan", estimasi: "Tiba dalam 2 - 4 Jam", multiplier: 1.5 },
    { id: "reguler", nama: "JNE / J&T Reguler", estimasi: "Tiba dalam 1 - 2 Hari", multiplier: 1.0 },
    { id: "hemat", nama: "SiCepat Kargo / Hemat", estimasi: "Tiba dalam 2 - 4 Hari", multiplier: 0.8 }
];

// 3. FUNGSI INISIALISASI DATABASE LOKAL
function initDatabase() {
    if (!localStorage.getItem('sembako_products')) {
        localStorage.setItem('sembako_products', JSON.stringify(defaultProducts));
    }
    if (!localStorage.getItem('sembako_orders')) {
        // Contoh pesanan awal untuk simulasi pelacakan
        const sampleOrders = [
            {
                resi: "SMB-882910",
                tanggal: "08 Des 2026, 09:15",
                pelanggan: "Budi Santoso",
                alamat: "Jl. Merdeka No. 12, Dalam Kota",
                ekspedisi: "Kurir Toko Instan",
                pembayaran: "QRIS (GoPay / OVO / Dana)",
                total: 120500,
                status: "Sedang Dikirim",
                items: [{ nama: "Beras Pandan Wangi Premium 5kg", qty: 1, harga: 74500 }]
            }
        ];
        localStorage.setItem('sembako_orders', JSON.stringify(sampleOrders));
    }
}

// Helper mengambil dan menyimpan data
function getProducts() {
    initDatabase();
    return JSON.parse(localStorage.getItem('sembako_products'));
}

function saveProducts(products) {
    localStorage.setItem('sembako_products', JSON.stringify(products));
}

function getOrders() {
    initDatabase();
    return JSON.parse(localStorage.getItem('sembako_orders'));
}

function saveOrders(orders) {
    localStorage.setItem('sembako_orders', JSON.stringify(orders));
}

// Format Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
}
