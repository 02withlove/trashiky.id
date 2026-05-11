import { useState } from "react";

const TIPS = [
  {
    id: 1,
    kategori: "Plastik",
    judulProyek: "Pot Tanaman dari Botol Plastik",
    bahan: ["Botol plastik bekas", "Cat akrilik", "Tanah & pupuk", "Benih tanaman"],
    langkah: [
      "Potong botol plastik menjadi dua bagian",
      "Lubangi bagian bawah untuk drainase",
      "Cat bagian luar sesuai selera",
      "Isi dengan campuran tanah dan pupuk",
      "Tanam bibit atau benih favoritmu",
    ],
    waktu: "30 menit",
    level: "Mudah",
    dampak: "Kurangi 1 botol plastik dari TPA",
    color: "bg-[#2196f3]",
    accent: "#2196f3",
    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    id: 2,
    kategori: "Kertas",
    judulProyek: "Kertas Daur Ulang Handmade",
    bahan: ["Koran/kertas bekas", "Air", "Blender", "Frame layar kawat", "Pewarna alami"],
    langkah: [
      "Rendam kertas bekas dengan air semalaman",
      "Blender campuran kertas dan air hingga halus",
      "Tuang pulp ke dalam bak berisi air",
      "Celupkan frame kawat, angkat rata",
      "Keringkan di bawah sinar matahari 4-6 jam",
    ],
    waktu: "1 hari",
    level: "Sedang",
    dampak: "Hemat 10 liter air per lembar kertas baru",
    color: "bg-[#ff9800]",
    accent: "#ff9800",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    id: 3,
    kategori: "Organik",
    judulProyek: "Kompos dari Sampah Dapur",
    bahan: ["Sisa sayuran/buah", "Daun kering", "Tanah", "Ember/wadah berlubang", "Air secukupnya"],
    langkah: [
      "Siapkan wadah dengan lubang ventilasi",
      "Lapisi dasar dengan tanah atau daun kering",
      "Masukkan sisa makanan secara rutin",
      "Aduk setiap 2-3 hari agar aerasi merata",
      "Kompos siap dalam 4-6 minggu",
    ],
    waktu: "4-6 minggu",
    level: "Mudah",
    dampak: "Kurangi 30% sampah rumah tangga ke TPA",
    color: "bg-[#4caf50]",
    accent: "#4caf50",
    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    id: 4,
    kategori: "Kaca",
    judulProyek: "Lampu Hias dari Botol Kaca",
    bahan: ["Botol kaca bekas", "Lampu LED kecil", "Batu kerikil", "Kawat", "Selotip listrik"],
    langkah: [
      "Bersihkan botol kaca sampai bersih dan kering",
      "Masukkan kerikil dekoratif ke dalam botol",
      "Pasang lampu LED di bagian atas botol",
      "Rapikan kabel dengan kawat secara estetik",
      "Pasang ke sumber listrik dan nikmati!",
    ],
    waktu: "1 jam",
    level: "Sedang",
    dampak: "Satu botol kaca butuh 1 juta tahun terurai",
    color: "bg-[#9c27b0]",
    accent: "#9c27b0",
    icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  },
  {
    id: 5,
    kategori: "Tekstil",
    judulProyek: "Totebag dari Kaos Bekas",
    bahan: ["Kaos bekas ukuran L/XL", "Gunting", "Penggaris", "Spidol/kapur", "Jarum & benang (opsional)"],
    langkah: [
      "Balik kaos ke bagian dalam",
      "Tandai dan gunting bagian leher membentuk pegangan",
      "Jahit atau ikat bagian bawah kaos rapat-rapat",
      "Balik kembali ke bagian luar",
      "Totebag siap dipakai!",
    ],
    waktu: "20 menit",
    level: "Mudah",
    dampak: "Ganti 100+ kantong plastik seumur hidup",
    color: "bg-[#e91e63]",
    accent: "#e91e63",
    icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z",
  },
  {
    id: 6,
    kategori: "Logam",
    judulProyek: "Pot Organizer dari Kaleng Bekas",
    bahan: ["Kaleng bekas berbagai ukuran", "Cat semprot", "Kayu papan", "Baut & sekrup", "Ampelas"],
    langkah: [
      "Ampelas pinggiran kaleng agar tidak tajam",
      "Cat kaleng dengan warna yang matching",
      "Tunggu cat kering selama 2-3 jam",
      "Susun kaleng di papan kayu sesuai ukuran",
      "Kencangkan dengan sekrup dari belakang",
    ],
    waktu: "3 jam",
    level: "Sedang",
    dampak: "Aluminium butuh 500 tahun untuk terurai",
    color: "bg-[#607d8b]",
    accent: "#607d8b",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
];

const CATEGORIES = ["Semua", ...new Set(TIPS.map((t) => t.kategori))];
const LEVELS = ["Semua", "Mudah", "Sedang", "Sulit"];

export default function TipsDaurUlang() {
  const [selectedCat, setSelectedCat] = useState("Semua");
  const [selectedLevel, setSelectedLevel] = useState("Semua");
  const [expanded, setExpanded] = useState(null);

  const filtered = TIPS.filter((t) => {
    const catMatch = selectedCat === "Semua" || t.kategori === selectedCat;
    const levelMatch = selectedLevel === "Semua" || t.level === selectedLevel;
    return catMatch && levelMatch;
  });

  return (
    <div>
      <div className="mb-8">
        <div className="inline-block bg-[#1a1a1a] text-[#b8f04a] text-xs font-black px-3 py-1 mb-2 uppercase tracking-widest">
          Fitur 03
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-[#1a1a1a] uppercase">Tips Daur Ulang</h2>
        <p className="text-[#555] font-bold mt-1">Ubah sampah jadi karya kreatif yang berguna!</p>
      </div>

      {/* Filters */}
      <div className="bg-white border-4 border-[#1a1a1a] shadow-[4px_4px_0px_#1a1a1a] p-4 mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <p className="font-black text-xs uppercase text-[#1a1a1a] mb-2">Filter Kategori:</p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`border-2 border-[#1a1a1a] px-3 py-1 text-xs font-black uppercase transition-all ${
                  selectedCat === cat ? "bg-[#1a1a1a] text-[#b8f04a]" : "bg-white text-[#1a1a1a] hover:bg-[#f5f0e8]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:w-48">
          <p className="font-black text-xs uppercase text-[#1a1a1a] mb-2">Filter Level:</p>
          <div className="flex flex-wrap gap-2">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`border-2 border-[#1a1a1a] px-3 py-1 text-xs font-black uppercase transition-all ${
                  selectedLevel === lvl ? "bg-[#1a1a1a] text-[#b8f04a]" : "bg-white text-[#1a1a1a] hover:bg-[#f5f0e8]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="font-black text-xs text-[#888] uppercase mb-4">{filtered.length} Proyek Ditemukan</p>

      {/* Tips Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((tip) => (
          <div key={tip.id} className="border-4 border-[#1a1a1a] shadow-[5px_5px_0px_#1a1a1a] bg-white overflow-hidden">
            {/* Header */}
            <div className={`${tip.color} p-4 border-b-4 border-[#1a1a1a]`}>
              <div className="flex items-center justify-between mb-2">
                <span className="bg-white border-2 border-[#1a1a1a] text-xs font-black px-2 py-0.5 text-[#1a1a1a]">
                  {tip.kategori}
                </span>
                <span className={`border-2 border-white text-white text-xs font-black px-2 py-0.5`}>
                  {tip.level}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white bg-opacity-20 border-2 border-white flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={tip.icon} />
                  </svg>
                </div>
                <h3 className="text-white font-black text-base leading-tight">{tip.judulProyek}</h3>
              </div>
            </div>

            {/* Body */}
            <div className="p-4">
              <div className="flex gap-3 mb-3">
                <div className="flex-1 bg-[#f5f0e8] border-2 border-[#1a1a1a] p-2 text-center">
                  <p className="text-xs font-black text-[#888] uppercase">Waktu</p>
                  <p className="font-black text-sm text-[#1a1a1a]">{tip.waktu}</p>
                </div>
                <div className="flex-1 bg-[#f5f0e8] border-2 border-[#1a1a1a] p-2 text-center">
                  <p className="text-xs font-black text-[#888] uppercase">Bahan</p>
                  <p className="font-black text-sm text-[#1a1a1a]">{tip.bahan.length} item</p>
                </div>
              </div>

              <div className="bg-[#f5f0e8] border-2 border-[#1a1a1a] p-3 mb-3">
                <p className="text-xs font-black text-[#888] uppercase mb-1">Dampak</p>
                <p className="text-xs font-bold text-[#1a1a1a]">{tip.dampak}</p>
              </div>

              <button
                onClick={() => setExpanded(expanded === tip.id ? null : tip.id)}
                className="w-full border-2 border-[#1a1a1a] py-2 font-black text-xs uppercase transition-all hover:bg-[#1a1a1a] hover:text-white"
                style={expanded === tip.id ? { background: "#1a1a1a", color: "#b8f04a" } : {}}
              >
                {expanded === tip.id ? "Sembunyikan ↑" : "Lihat Panduan ↓"}
              </button>

              {expanded === tip.id && (
                <div className="mt-4 border-t-2 border-[#eee] pt-4">
                  <p className="font-black text-xs uppercase text-[#1a1a1a] mb-2">Bahan yang Dibutuhkan:</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {tip.bahan.map((b) => (
                      <span key={b} className="border-2 border-[#1a1a1a] px-2 py-0.5 text-xs font-bold bg-[#f5f0e8]">{b}</span>
                    ))}
                  </div>
                  <p className="font-black text-xs uppercase text-[#1a1a1a] mb-2">Langkah-langkah:</p>
                  <ol className="space-y-2">
                    {tip.langkah.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-6 h-6 flex-shrink-0 flex items-center justify-center font-black text-xs text-white border-2 border-[#1a1a1a]" style={{ background: tip.accent }}>
                          {i + 1}
                        </span>
                        <p className="text-xs font-bold text-[#444] pt-0.5">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white border-4 border-[#1a1a1a] p-12 text-center shadow-[4px_4px_0px_#1a1a1a]">
          <p className="font-black text-xl text-[#1a1a1a] uppercase">Tidak ada proyek ditemukan</p>
          <p className="text-[#888] font-bold mt-2">Coba ubah filter kategori atau level</p>
          <button
            onClick={() => { setSelectedCat("Semua"); setSelectedLevel("Semua"); }}
            className="mt-4 bg-[#b8f04a] border-2 border-[#1a1a1a] px-6 py-2 font-black text-sm uppercase shadow-[3px_3px_0px_#1a1a1a] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}