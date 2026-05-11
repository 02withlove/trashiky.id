import { useState } from "react";

const QUESTIONS = [
  {
    q: "Berapa lama waktu yang dibutuhkan plastik biasa untuk terurai di alam?",
    options: ["10–50 tahun", "100–200 tahun", "400–500 tahun", "1.000 tahun lebih"],
    answer: 2,
    explain: "Plastik konvensional butuh 400–500 tahun untuk terurai, bahkan bisa lebih lama tergantung jenisnya. Itulah mengapa mengurangi penggunaan plastik sangat penting!",
  },
  {
    q: "Manakah yang BUKAN termasuk sampah B3 (Bahan Berbahaya dan Beracun)?",
    options: ["Baterai bekas", "Daun kering", "Cat dan thinner", "Lampu neon bekas"],
    answer: 1,
    explain: "Daun kering adalah sampah organik yang aman dan bisa dijadikan kompos. Baterai, cat, dan lampu neon mengandung bahan kimia berbahaya yang termasuk B3.",
  },
  {
    q: "Apa kepanjangan dari 3R dalam pengelolaan sampah?",
    options: ["Reduce, Reuse, Recycle", "Remove, Replace, Renew", "Repair, Restock, Reduce", "Recycle, Rebuild, Reform"],
    answer: 0,
    explain: "3R adalah Reduce (kurangi), Reuse (gunakan kembali), dan Recycle (daur ulang). Ini adalah prinsip dasar pengelolaan sampah yang ramah lingkungan.",
  },
  {
    q: "Warna tempat sampah yang biasanya digunakan untuk sampah anorganik/dapat didaur ulang adalah?",
    options: ["Hijau", "Merah", "Kuning/Biru", "Hitam"],
    answer: 2,
    explain: "Di Indonesia, tempat sampah kuning atau biru umumnya digunakan untuk sampah anorganik yang bisa didaur ulang seperti plastik, kertas, dan logam.",
  },
  {
    q: "Berapa persen sampah di dunia yang berhasil didaur ulang saat ini?",
    options: ["Sekitar 50%", "Sekitar 35%", "Sekitar 20%", "Kurang dari 10%"],
    answer: 3,
    explain: "Ironisnya, kurang dari 10% sampah plastik di seluruh dunia berhasil didaur ulang. Sisanya berakhir di TPA, incinerator, atau mencemari lingkungan.",
  },
  {
    q: "Kompos yang dibuat dari sampah organik rumah tangga biasanya siap digunakan dalam waktu?",
    options: ["1–3 hari", "1–2 minggu", "4–8 minggu", "6–12 bulan"],
    answer: 2,
    explain: "Kompos dari sampah organik seperti sisa makanan dan daun biasanya matang dalam 4–8 minggu dengan pengelolaan yang tepat (pencampuran, aerasi, kelembapan).",
  },
  {
    q: "Manakah yang merupakan contoh tindakan 'Reduce' dalam kehidupan sehari-hari?",
    options: ["Mendaur ulang botol plastik", "Menggunakan tas belanja bekas", "Membeli produk berlebihan", "Mengurangi penggunaan kantong plastik sekali pakai"],
    answer: 3,
    explain: "Reduce berarti mengurangi penggunaan. Membawa tas sendiri dan menghindari kantong plastik sekali pakai adalah bentuk nyata dari prinsip Reduce.",
  },
  {
    q: "Sampah elektronik seperti handphone bekas sebaiknya dibuang ke mana?",
    options: ["Tong sampah biasa", "Selokan/sungai", "Tempat pengolahan e-waste khusus", "Dibakar di tempat terbuka"],
    answer: 2,
    explain: "Sampah elektronik (e-waste) mengandung logam berat berbahaya seperti merkuri dan timbal. Harus dibawa ke tempat pengolahan e-waste khusus atau drop box yang tersedia.",
  },
  {
    q: "Gas apa yang paling banyak dihasilkan dari tumpukan sampah organik di TPA (Tempat Pembuangan Akhir)?",
    options: ["Oksigen (O₂)", "Karbon dioksida (CO₂) dan Metana (CH₄)", "Nitrogen (N₂)", "Hidrogen (H₂)"],
    answer: 1,
    explain: "Sampah organik yang membusuk di TPA menghasilkan CO₂ dan metana (CH₄). Metana 25x lebih kuat dari CO₂ sebagai gas rumah kaca, berkontribusi besar pada perubahan iklim.",
  },
  {
    q: "Apa yang dimaksud dengan 'bank sampah'?",
    options: ["Tempat meminjam uang dengan jaminan sampah", "Fasilitas menyimpan uang berbahan daur ulang", "Sistem pengumpulan sampah dengan sistem tabungan", "Tempat sampah berukuran sangat besar"],
    answer: 2,
    explain: "Bank sampah adalah fasilitas di mana warga bisa menyetorkan sampah yang sudah dipilah dan mendapatkan nilai ekonomi (tabungan/uang) dari sampah tersebut, sekaligus mengedukasi masyarakat.",
  },
];

const GRADES = [
  { min: 9, label: "Ahli Lingkungan!", color: "#4caf50", msg: "Sempurna! Pengetahuanmu tentang sampah sangat luar biasa. Kamu layak jadi duta lingkungan!", icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" },
  { min: 7, label: "Peduli Lingkungan", color: "#8bc34a", msg: "Bagus! Kamu sudah cukup paham soal sampah. Terus belajar dan praktikkan di kehidupan nyata!", icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" },
  { min: 5, label: "Perlu Belajar Lebih", color: "#ff9800", msg: "Lumayan! Tapi masih ada banyak yang perlu kamu pelajari. Jelajahi fitur edukasi lainnya ya!", icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" },
  { min: 0, label: "Pemula Lingkungan", color: "#f44336", msg: "Jangan menyerah! Yuk pelajari lebih lanjut tentang sampah dan lingkungan. Setiap langkah kecil berarti!", icon: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" },
];

export default function KuisEdukasi() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);
  const [finished, setFinished] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const q = QUESTIONS[current];
  const grade = GRADES.find((g) => score >= g.min) || GRADES[GRADES.length - 1];

  const handleSelect = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const correct = idx === q.answer;
    if (correct) setScore((s) => s + 1);
    setHistory((h) => [...h, { q: q.q, selected: idx, answer: q.answer, correct, explain: q.explain, options: q.options }]);
  };

  const handleNext = () => {
    if (current + 1 >= QUESTIONS.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setHistory([]);
    setFinished(false);
    setShowReview(false);
  };

  if (finished) {
    return (
      <div>
        <div className="mb-8">
          <div className="inline-block bg-[#1a1a1a] text-[#b8f04a] text-xs font-black px-3 py-1 mb-2 uppercase tracking-widest">Fitur 04</div>
          <h2 className="text-3xl md:text-4xl font-black text-[#1a1a1a] uppercase">Kuis Edukasi</h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="border-4 border-[#1a1a1a] shadow-[8px_8px_0px_#1a1a1a] overflow-hidden">
            <div className="p-8 border-b-4 border-[#1a1a1a] text-center" style={{ background: grade.color }}>
              <div className="w-16 h-16 bg-white border-4 border-[#1a1a1a] flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" style={{ color: grade.color }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={grade.icon} />
                </svg>
              </div>
              <h3 className="text-white font-black text-3xl uppercase">{grade.label}</h3>
              <div className="mt-4 inline-block bg-white border-4 border-[#1a1a1a] px-8 py-4">
                <p className="font-black text-5xl" style={{ color: grade.color }}>{score}</p>
                <p className="font-black text-lg text-[#1a1a1a]">/ {QUESTIONS.length} Benar</p>
              </div>
            </div>

            <div className="bg-white p-6">
              <div className="bg-[#f5f0e8] border-2 border-[#1a1a1a] p-4 mb-6">
                <p className="font-bold text-sm text-[#444]">{grade.msg}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="border-2 border-[#1a1a1a] p-3 text-center">
                  <p className="font-black text-2xl text-[#4caf50]">{score}</p>
                  <p className="text-xs font-black text-[#888] uppercase">Benar</p>
                </div>
                <div className="border-2 border-[#1a1a1a] p-3 text-center">
                  <p className="font-black text-2xl text-[#f44336]">{QUESTIONS.length - score}</p>
                  <p className="text-xs font-black text-[#888] uppercase">Salah</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowReview(!showReview)}
                  className="flex-1 border-2 border-[#1a1a1a] py-3 font-black text-sm uppercase hover:bg-[#f5f0e8] transition-all"
                >
                  {showReview ? "Sembunyikan Review" : "Lihat Pembahasan"}
                </button>
                <button
                  onClick={handleRestart}
                  className="flex-1 bg-[#b8f04a] border-2 border-[#1a1a1a] py-3 font-black text-sm uppercase shadow-[4px_4px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_#1a1a1a] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                >
                  Mulai Ulang
                </button>
              </div>
            </div>
          </div>

          {showReview && (
            <div className="mt-6 space-y-4">
              <h3 className="font-black text-lg text-[#1a1a1a] uppercase">Pembahasan Jawaban</h3>
              {history.map((item, i) => (
                <div key={i} className={`border-4 border-[#1a1a1a] shadow-[4px_4px_0px_${item.correct ? "#4caf50" : "#f44336"}]`}>
                  <div className={`px-4 py-3 border-b-2 border-[#1a1a1a] flex items-center gap-3 ${item.correct ? "bg-[#f0fdf4]" : "bg-[#fef2f2]"}`}>
                    <div className={`w-8 h-8 flex items-center justify-center border-2 border-[#1a1a1a] font-black text-sm ${item.correct ? "bg-[#4caf50] text-white" : "bg-[#f44336] text-white"}`}>
                      {item.correct ? "✓" : "✕"}
                    </div>
                    <p className="font-black text-sm text-[#1a1a1a] flex-1">{item.q}</p>
                  </div>
                  <div className="bg-white p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                      {item.options.map((opt, oi) => (
                        <div key={oi} className={`border-2 px-3 py-2 text-xs font-bold ${
                          oi === item.answer ? "border-[#4caf50] bg-[#f0fdf4] text-[#4caf50]" :
                          oi === item.selected && !item.correct ? "border-[#f44336] bg-[#fef2f2] text-[#f44336]" :
                          "border-[#eee] text-[#888]"
                        }`}>
                          {oi === item.answer ? "✓ " : oi === item.selected && !item.correct ? "✕ " : ""}{opt}
                        </div>
                      ))}
                    </div>
                    <div className="bg-[#f5f0e8] border-l-4 border-[#1a1a1a] pl-3 py-2">
                      <p className="text-xs font-black text-[#1a1a1a] uppercase mb-1">Penjelasan:</p>
                      <p className="text-xs font-bold text-[#444]">{item.explain}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="inline-block bg-[#1a1a1a] text-[#b8f04a] text-xs font-black px-3 py-1 mb-2 uppercase tracking-widest">Fitur 04</div>
        <h2 className="text-3xl md:text-4xl font-black text-[#1a1a1a] uppercase">Kuis Edukasi</h2>
        <p className="text-[#555] font-bold mt-1">Uji pengetahuanmu tentang sampah dan lingkungan!</p>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="bg-white border-4 border-[#1a1a1a] shadow-[4px_4px_0px_#1a1a1a] p-4 mb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="font-black text-xs uppercase text-[#1a1a1a]">Pertanyaan {current + 1} / {QUESTIONS.length}</span>
            <div className="flex items-center gap-2">
              <span className="font-black text-xs text-[#4caf50] uppercase">Skor: {score}</span>
              <div className="w-2 h-2 bg-[#4caf50] border border-[#1a1a1a]" />
            </div>
          </div>
          <div className="w-full bg-[#f5f0e8] border-2 border-[#1a1a1a] h-3">
            <div
              className="h-full bg-[#b8f04a] border-r-2 border-[#1a1a1a] transition-all duration-500"
              style={{ width: `${((current + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="border-4 border-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] overflow-hidden">
          <div className="bg-[#1a1a1a] px-6 py-5">
            <div className="flex items-start gap-3">
              <span className="bg-[#b8f04a] border-2 border-[#b8f04a] font-black text-[#1a1a1a] text-sm px-2 py-0.5 flex-shrink-0 mt-0.5">
                Q{current + 1}
              </span>
              <p className="text-white font-bold text-base md:text-lg leading-snug">{q.q}</p>
            </div>
          </div>

          <div className="bg-white p-5 space-y-3">
            {q.options.map((opt, idx) => {
              let style = "border-2 border-[#1a1a1a] bg-[#f5f0e8] text-[#1a1a1a] hover:bg-[#e8e3d8] cursor-pointer";
              if (answered) {
                if (idx === q.answer) style = "border-2 border-[#4caf50] bg-[#f0fdf4] text-[#4caf50] cursor-default";
                else if (idx === selected) style = "border-2 border-[#f44336] bg-[#fef2f2] text-[#f44336] cursor-default";
                else style = "border-2 border-[#eee] bg-[#fafafa] text-[#bbb] cursor-default";
              }
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={answered}
                  className={`w-full text-left px-4 py-3 font-bold text-sm transition-all flex items-center gap-3 ${style}`}
                >
                  <span className={`w-7 h-7 flex-shrink-0 border-2 border-current flex items-center justify-center font-black text-xs`}>
                    {answered && idx === q.answer ? "✓" : answered && idx === selected && idx !== q.answer ? "✕" : String.fromCharCode(65 + idx)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="border-t-4 border-[#1a1a1a]">
              <div className={`px-5 py-4 border-b-2 border-[#1a1a1a] ${selected === q.answer ? "bg-[#f0fdf4]" : "bg-[#fef2f2]"}`}>
                <p className="font-black text-sm uppercase mb-1" style={{ color: selected === q.answer ? "#4caf50" : "#f44336" }}>
                  {selected === q.answer ? "Benar!" : "Kurang Tepat!"}
                </p>
                <p className="text-xs font-bold text-[#444]">{q.explain}</p>
              </div>
              <div className="bg-white p-4">
                <button
                  onClick={handleNext}
                  className="w-full bg-[#b8f04a] border-2 border-[#1a1a1a] py-3 font-black text-sm uppercase shadow-[4px_4px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_#1a1a1a] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                >
                  {current + 1 >= QUESTIONS.length ? "Lihat Hasil →" : "Pertanyaan Berikutnya →"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mini Score Tracker */}
        <div className="mt-4 flex gap-1 flex-wrap">
          {QUESTIONS.map((_, i) => (
            <div
              key={i}
              className={`w-8 h-8 border-2 border-[#1a1a1a] flex items-center justify-center font-black text-xs ${
                i < history.length
                  ? history[i].correct ? "bg-[#4caf50] text-white" : "bg-[#f44336] text-white"
                  : i === current ? "bg-[#b8f04a] text-[#1a1a1a]" : "bg-white text-[#888]"
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}