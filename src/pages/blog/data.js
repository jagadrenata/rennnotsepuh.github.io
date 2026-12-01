const image = (id, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const posts = [
  {
    id: "1",
    slug: "konsentrasi-keahlian-1-jurusan-dpib",
    title: "Konsentrasi Keahlian 1 Jurusan DPIB",
    excerpt:
      "Mengenal perjalanan pembelajaran Konsentrasi Keahlian 1 di jurusan Desain Pemodelan dan Informasi Bangunan (DPIB), mulai dari menggambar denah, menggunakan AutoCAD dan SketchUp, hingga menghasilkan gambar dengan bantuan AI.",
    category: "DPIB",
    author: "Jagad Renata",
    date: "2026-11-18",
    readTime: "8 menit baca",
    //image: image('photo-1503387762-592deb58ef4e'),
    image:
      "/img/blog/konsentrasi-keahlian-1-jurusan-dpib/cover-jagadrenata-ai.webp",
    featured: true,
    tags: ["DPIB", "AutoCAD", "SketchUp", "AI", "Desain Rumah"],
    content: [
      {
        type: "p",
        text: "KK merupakan singkatan dari Konsentrasi Keahlian, yaitu jadwal pembelajaran yang berfokus pada bidang keahlian tertentu. Di jurusan Desain Pemodelan dan Informasi Bangunan (DPIB), kami mempelajari berbagai hal mengenai perencanaan dan desain bangunan, mulai dari cara menggambar denah yang baik, menggunakan software CAD seperti AutoCAD, hingga membuat desain tiga dimensi menggunakan SketchUp.",
      },
      {
        type: "p",
        text: "Dalam pembelajaran kali ini, kami diberikan 11 tugas. Namun, rata-rata siswa baru berhasil menyelesaikan sekitar 6 tugas yang diberikan. Walaupun begitu, setiap tugas memberikan pengalaman dan pengetahuan baru mengenai proses merancang sebuah rumah.",
      },
      {
        type: "h2",
        text: "Mengintegrasikan AI dalam Pembelajaran",
      },
      {
        type: "p",
        text: "Salah satu hal menarik dari pembelajaran ini adalah penggunaan teknologi Artificial Intelligence (AI). Untuk tugas akhir, kami diminta membuat sebuah figura yang menampilkan hasil rendering dari tugas-tugas yang telah diselesaikan. Hasil rendering tersebut kemudian dipadukan dengan foto diri kami dan diolah menggunakan AI agar menghasilkan tampilan yang lebih menarik.",
      },
      {
        type: "p",
        text: "Menurut saya, hal ini merupakan langkah yang bagus karena guru-guru di STEMBAYO sudah mulai terbuka dan mengikuti perkembangan teknologi. Saya berharap pemanfaatan teknologi seperti AI dapat terus berkembang dan semakin diterapkan dalam kegiatan pembelajaran.",
      },
      {
        type: "h2",
        text: "Tugas 1 — Rumah Existing",
      },
      {
        type: "image",
        src: "/img/blog/konsentrasi-keahlian-1-jurusan-dpib/rumah1.webp",
        caption: "Gambar 1. Desain rumah existing",
        alt: "Hasil desain denah rumah existing",
      },
      {
        type: "p",
        text: "Tugas pertama adalah menggambar rumah existing, yaitu rumah yang saat ini saya tempati. Rumah ini memiliki ukuran sekitar 9 × 11 meter dan terdiri dari satu lantai. Di dalamnya terdapat 2 kamar tidur, 1 dapur, ruang keluarga, ruang tamu, teras, carport, serta taman di bagian depan dan belakang rumah yang berukuran cukup luas.",
      },
      {
        type: "p",
        text: "Melalui tugas ini, saya belajar menggambarkan kondisi bangunan rumah saya yang sudah ada ke dalam bentuk denah dengan ukuran dan susunan ruang yang sesuai.",
      },

      {
        type: "h2",
        text: "Tugas 2 — Rumah Tipe 36",
      },
      {
        type: "image",
        src: "/img/blog/konsentrasi-keahlian-1-jurusan-dpib/rumah2.webp",
        caption: "Gambar 2. Desain rumah tipe 36",
        alt: "Hasil desain rumah tipe 36",
      },
      {
        type: "p",
        text: "Selanjutnya adalah tugas membuat rumah tipe 36, yaitu rumah dengan luas bangunan sekitar 36 m². Desain ini memiliki 2 kamar tidur, ruang keluarga, dapur, carport, serta taman depan dan belakang.",
      },
      {
        type: "p",
        text: "Tantangan dari tugas ini adalah bagaimana mengatur ruangan yang dibutuhkan agar tetap terasa nyaman meskipun luas bangunannya terbatas.",
      },

      {
        type: "h2",
        text: "Tugas 3 — Rumah Tipe 21",
      },
      {
        type: "imageGroup",
        caption: "Gambar3. Desain rumah tipe 21",
        images: [
          {
            src: "/img/blog/konsentrasi-keahlian-1-jurusan-dpib/rumah3.webp",
            alt: "Tampilan utama rumah",
            caption: "Hasil rendering tampak depan",
          },
          {
            src: "/img/blog/konsentrasi-keahlian-1-jurusan-dpib/rumah3.1.webp",
            alt: "Denah rumah",
            caption: "dari pagar",
          },
          {
            src: "/img/blog/konsentrasi-keahlian-1-jurusan-dpib/rumah3.2.webp",
            alt: "Model tiga dimensi",
            caption: "Rendering interior",
          },
        ],
      },

      {
        type: "p",
        text: "Tugas ketiga adalah membuat desain rumah tipe 21. Rumah dengan tipe ini biasanya ditemukan di kawasan perumahan karena memiliki luas bangunan yang relatif kecil. Namun, pada desain kali ini, saya mencoba menghadirkan berbagai kebutuhan ruang agar rumah tetap fungsional.",
      },
      {
        type: "p",
        text: "Rumah ini memiliki 2 kamar tidur, dapur, ruang tamu, ruang makan, service area, kamar mandi dalam, carport, serta taman depan dan belakang yang cukup luas.",
      },
      {
        type: "p",
        text: "Menurut saya, tugas ini cukup menarik karena membutuhkan pengaturan ruang yang lebih cermat agar setiap bagian rumah dapat dimanfaatkan secara maksimal.",
      },
      {
        type: "h2",
        text: "Tugas 4 — Desain Rumah dengan Fasad Favorit",
      },
      {
        type: "image",
        src: "/img/blog/konsentrasi-keahlian-1-jurusan-dpib/rumah4.webp",
        caption: "Gambar 6. Desain rumah tipe 45",
        alt: "Hasil desain rumah tipe 45",
      },
      {
        type: "p",
        text: "Dari beberapa tugas yang sudah dikerjakan, rumah ini merupakan desain dengan fasad terbaik menurut saya. Bagian depannya memiliki area yang luas dengan desain pagar yang menarik. Tampilan eksteriornya menjadi salah satu bagian yang paling saya sukai.",
      },
      {
        type: "p",
        text: "Tidak hanya bagian luar, interiornya juga cukup mengesankan. Dengan tata ruang yang baik, rumah ini memiliki 3 kamar tidur, dapur, ruang tamu, ruang keluarga, ruang makan, 1 kamar mandi, serta service area yang cukup luas.",
      },
      {
        type: "h2",
        text: "Tugas 5 — Pengembangan Rumah Dua Lantai",
      },
      {
        type: "image",
        src: "/img/blog/konsentrasi-keahlian-1-jurusan-dpib/rumah5.webp",
        caption: "Gambar 2. Desain rumah tipe 36 dua lantai",
        alt: "Hasil desain rumah tipe 36 dua lantai",
      },
      {
        type: "p",
        text: "Tugas kelima sedikit berbeda dari tugas-tugas sebelumnya karena kali ini kami mulai membuat desain rumah dua lantai. Sebenarnya, desain ini merupakan modifikasi dari tugas kedua, yaitu rumah tipe 36, dengan beberapa penyesuaian dan penambahan ruang.",
      },
      {
        type: "h2",
        text: "Tugas 6 — Rumah Dua Lantai Bergaya Scandinavian",
      },
      {
        type: "image",
        src: "/img/blog/konsentrasi-keahlian-1-jurusan-dpib/rumah6.webp",
        caption: "Gambar 2. Desain rumah tipe 5 x 12m",
        alt: "Hasil desain rumah tipe 5 x 12 m",
      },
      {
        type: "p",
        text: "Tugas keenam juga menggunakan konsep rumah dua lantai, tetapi kali ini dengan gaya Scandinavian modern. Penempatan rumah ini juga cukup menarik karena berada di area pertigaan. Desainnya dirancang agar cocok untuk keluarga dengan anggota sekitar 3–4 orang.",
      },
      {
        type: "p",
        text: "Rumah ini memiliki 2 kamar tidur, ruang baca, ruang bermain anak, dapur, ruang otomotif, carport, ruang keluarga, ruang makan, serta beberapa area servis dan kamar mandi. Desainnya juga memiliki banyak bukaan sehingga pencahayaan dan sirkulasi udara alami dapat dimanfaatkan dengan lebih baik.",
      },
      {
        type: "p",
        text: "Menurut saya, desain ini cukup menarik karena tidak hanya memperhatikan tampilan bangunan, tetapi juga kenyamanan penghuni dan fungsi setiap ruang.",
      },
      {
        type: "h2",
        text: "Penutup",
      },
      {
        type: "p",
        text: "Mungkin sekian beberapa tugas yang bisa saya ceritakan dan tampilkan untuk saat ini. Masih ada beberapa tugas lainnya yang belum selesai, sehingga belum bisa saya tampilkan semuanya.",
      },
      {
        type: "p",
        text: "Saya menyadari bahwa hasil pekerjaan pada semester ini masih memiliki banyak kekurangan. Namun, dari setiap tugas yang dikerjakan, saya mendapatkan pengalaman dan pelajaran baru, baik dalam menggambar denah, mengatur ruang, membuat model tiga dimensi, maupun memanfaatkan teknologi AI.",
      },
      {
        type: "quote",
        text: "Kita diseru untuk menjadi arsitek masa depan, bukan korbannya.",
        author: "R. Buckminster Fuller",
      },
      {
        type: "p",
        text: "Sampai jumpa di semester selanjutnya! Semoga karya-karya berikutnya bisa menjadi lebih baik, lebih menarik, dan tentunya lebih matang dari segi desain.",
      },
    ],
  },
];

export const profile = {
  name: "Jagad Renata",
  role: "Programmer",
  description:
    "Tech enthusiast yang gemar mengulik teknologi baru. Ia percaya bahwa kode dapat menyelesaikan permasalahan setiap orang ",
  initials: "JR",
};

export const categories = [
  "Semua",
  ...new Set(posts.map((post) => post.category)),
];
