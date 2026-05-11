import { useState } from "react";

const CATEGORIES = [
  {
    id: "organik",
    label: "Organik",
    color: "bg-[#4caf50]",
    accent: "#4caf50",
    lightBg: "bg-[#f0fdf4]",
    borderColor: "border-[#4caf50]",
    textColor: "text-[#4caf50]",
    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    desc: "Sampah yang bisa terurai secara alami. Cocok untuk kompos.",
    contoh: ["Sisa makanan", "Daun kering", "Kulit buah", "Sayuran busuk", "Ampas kopi", "Tulang hewan", "Kertas tisu bekas"],
    tips: "Buat kompos di rumah! Campur sampah organik dengan tanah dan air, tunggu 4-6 minggu.",
    bahaya: "Rendah",
  },
  {
    id: "anorganik",
    label: "Anorganik",
    color: "bg-[#2196f3]",
    accent: "#2196f3",
    lightBg: "bg-[#eff6ff]",
    borderColor: "border-[#2196f3]",
    textColor: "text-[#2196f3]",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
    desc: "Sampah yang tidak mudah terurai. Bisa didaur ulang kembali.",
    contoh: ["Botol plastik", "Kaleng minuman", "Kertas koran", "Kardus", "Kaca/botol", "Logam bekas", "Karton susu"],
    tips: "Pisahkan berdasarkan jenis: plastik, kertas, logam, kaca. Bersihkan sebelum dibuang ke bank sampah.",
    bahaya: "Sedang",
  },
  {
    id: "b3",
    label: "B3 (Berbahaya)",
    color: "bg-[#f44336]",
    accent: "#f44336",
    lightBg: "bg-[#fef2f2]",
    borderColor: "border-[#f44336]",
    textColor: "text-[#f44336]",
    icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
    desc: "Sampah beracun dan berbahaya. Membutuhkan penanganan khusus.",
    contoh: ["Baterai bekas", "Cat & thinner", "Obat kadaluarsa", "Lampu neon", "Aki kendaraan", "Pestisida", "Elektronik rusak"],
    tips: "JANGAN buang sembarangan! Kumpulkan dan bawa ke tempat pengolahan B3 terdekat atau drop box khusus.",
    bahaya: "Tinggi",
  },
  {
    id: "residu",
    label: "Residu",
    color: "bg-[#ff9800]",
    accent: "#ff9800",
    lightBg: "bg-[#fff7ed]",
    borderColor: "border-[#ff9800]",
    textColor: "text-[#ff9800]",
    icon: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
    desc: "Sampah yang tidak bisa didaur ulang maupun dikompos.",
    contoh: ["Styrofoam", "Popok sekali pakai", "Plastik berlapis", "Sticker", "Karet gelang", "Pembalut", "Kantong kresek kotor"],
    tips: "Kurangi penggunaannya dengan memilih produk ramah lingkungan. Ini sampah terakhir yang ke TPA.",
    bahaya: "Sedang-Tinggi",
  },
];

export default function PilahSampah() {
  const [selected, setSelected] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResult, setSearchResult] = useState(null);

  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    const lower = searchTerm.toLowerCase();
    for (const cat of CATEGORIES) {
      if (cat.contoh.some((c) => c.toLowerCase().includes(lower))) {
        setSearchResult(cat);
        return;
      }
    }
    setSearchResult({ notFound: true });
  };

  return (
    <div>
      <div className="mb-8">
        <div className="inline-block bg-[#1a1a1a] text-[#b8f04a] text-xs font-black px-3 py-1 mb-2 uppercase tracking-widest">
          Fitur 01
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-[#1a1a1a] uppercase">Panduan Pilah Sampah</h2>
        <p className="text-[#555] font-bold mt-1">Kenali jenis sampahmu dan cara membuangnya dengan benar.</p>
      </div>

      {/* Search */}
      <div className="bg-white border-4 border-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] p-5 mb-8">
        <p className="font-black text-[#1a1a1a] mb-3 uppercase text-sm">Cek Jenis Sampahmu</p>
        <div className="flex gap-2 flex-col sm:flex-row">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setSearchResult(null); }}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder='Contoh: "botol plastik", "baterai"...'
            className="flex-1 border-2 border-[#1a1a1a] px-4 py-3 font-bold text-sm outline-none focus:border-[#b8f04a] bg-[#f5f0e8]"
          />
          <button
            onClick={handleSearch}
            className="bg-[#1a1a1a] text-[#b8f04a] font-black px-6 py-3 border-2 border-[#1a1a1a] hover:bg-[#b8f04a] hover:text-[#1a1a1a] transition-all uppercase text-sm"
          >
            Cek Sekarang
          </button>
        </div>
        {searchResult && (
          <div className={`mt-4 border-2 p-4 ${searchResult.notFound ? "border-[#f44336] bg-[#fef2f2]" : `${searchResult.borderColor} ${searchResult.lightBg}`}`}>
            {searchResult.notFound ? (
              <p className="font-black text-[#f44336] text-sm">Sampah tidak ditemukan dalam database. Coba kata kunci lain.</p>
            ) : (
              <div className="flex items-center gap-3">
                <div className={`${searchResult.color} border-2 border-[#1a1a1a] px-3 py-1`}>
                  <span className="font-black text-white text-sm">{searchResult.label}</span>
                </div>
                <p className="font-bold text-[#1a1a1a] text-sm">"{searchTerm}" termasuk sampah <strong>{searchResult.label}</strong>. {searchResult.tips}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onClick={() => setSelected(selected?.id === cat.id ? null : cat)}
            className={`border-4 border-[#1a1a1a] cursor-pointer transition-all duration-150 shadow-[5px_5px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_#1a1a1a] hover:translate-x-[3px] hover:translate-y-[3px] ${
              selected?.id === cat.id ? "shadow-[2px_2px_0px_#1a1a1a] translate-x-[3px] translate-y-[3px]" : ""
            }`}
          >
            {/* Card Header */}
            <div className={`${cat.color} p-4 border-b-4 border-[#1a1a1a]`}>
              <div className="flex items-center justify-between">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={cat.icon} />
                </svg>
                <span className="bg-white border-2 border-[#1a1a1a] text-xs font-black px-2 py-0.5 text-[#1a1a1a]">
                  Bahaya: {cat.bahaya}
                </span>
              </div>
              <h3 className="text-white font-black text-xl mt-2 uppercase">{cat.label}</h3>
            </div>

            {/* Card Body */}
            <div className="bg-white p-4">
              <p className="text-[#444] text-xs font-bold mb-3">{cat.desc}</p>
              <p className="text-[#1a1a1a] font-black text-xs uppercase mb-2">Contoh Sampah:</p>
              <ul className="space-y-1">
                {cat.contoh.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs font-bold text-[#444]">
                    <span className={`w-2 h-2 flex-shrink-0 border border-[#1a1a1a]`} style={{ background: cat.accent }} />
                    {item}
                  </li>
                ))}
                {cat.contoh.length > 4 && (
                  <li className="text-xs font-black text-[#888]">+{cat.contoh.length - 4} lainnya...</li>
                )}
              </ul>
              <button className={`mt-3 w-full border-2 border-[#1a1a1a] py-2 text-xs font-black uppercase ${cat.textColor} hover:bg-[#1a1a1a] hover:text-white transition-all`}>
                {selected?.id === cat.id ? "Tutup Detail ↑" : "Lihat Detail ↓"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Expanded Detail */}
      {selected && (
        <div className={`mt-6 border-4 border-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] ${selected.lightBg}`}>
          <div className={`${selected.color} border-b-4 border-[#1a1a1a] px-6 py-4 flex items-center justify-between`}>
            <h3 className="text-white font-black text-xl uppercase">Detail: {selected.label}</h3>
            <button onClick={() => setSelected(null)} className="bg-white border-2 border-[#1a1a1a] w-8 h-8 font-black text-[#1a1a1a] flex items-center justify-center hover:bg-[#1a1a1a] hover:text-white transition-all">✕</button>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <p className="font-black text-[#1a1a1a] uppercase text-xs mb-2">Semua Contoh Sampah:</p>
              <div className="flex flex-wrap gap-2">
                {selected.contoh.map((item) => (
                  <span key={item} className={`border-2 border-[#1a1a1a] px-2 py-1 text-xs font-bold bg-white`}>{item}</span>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <p className="font-black text-[#1a1a1a] uppercase text-xs mb-2">Tips Pengelolaan:</p>
              <div className="bg-[#1a1a1a] border-2 border-[#1a1a1a] p-4">
                <p className={`font-bold text-sm`} style={{ color: selected.accent }}>{selected.tips}</p>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="font-black text-xs text-[#1a1a1a] uppercase">Tingkat Bahaya:</span>
                <span className={`border-2 border-[#1a1a1a] px-3 py-1 font-black text-xs ${selected.color} text-white`}>{selected.bahaya}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}