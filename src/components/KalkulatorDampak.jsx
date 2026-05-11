import { useState } from "react";

const ITEMS = [
  { id: "botol_plastik", label: "Botol Plastik", unit: "buah/hari", co2PerUnit: 0.082, decompose: "450 tahun", icon: "M9 3v1m0 12v1M15 3v1m0 12v1M3 9h1m12 0h1M3 15h1m12 0h1M5.636 5.636l.707.707m9.314 9.314l.707.707M5.636 18.364l.707-.707m9.314-9.314l.707-.707M12 7a5 5 0 100 10A5 5 0 0012 7z" },
  { id: "kantong_kresek", label: "Kantong Kresek", unit: "lembar/hari", co2PerUnit: 0.033, decompose: "1000 tahun", icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" },
  { id: "sedotan", label: "Sedotan Plastik", unit: "batang/hari", co2PerUnit: 0.004, decompose: "200 tahun", icon: "M12 4v16m8-8H4" },
  { id: "makanan_sisa", label: "Sisa Makanan", unit: "porsi/hari", co2PerUnit: 2.5, decompose: "Bisa dikompos", icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
  { id: "kertas", label: "Kertas (tidak didaur ulang)", unit: "lembar/hari", co2PerUnit: 0.009, decompose: "2-6 minggu", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { id: "elektronik", label: "Elektronik Bekas", unit: "unit/tahun", co2PerUnit: 5.0, decompose: "500+ tahun", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
];

const TIPS_BY_CO2 = [
  { max: 1, msg: "Luar biasa! Jejak karbonmu sangat kecil. Kamu contoh yang baik!", color: "#4caf50", label: "Sangat Baik" },
  { max: 5, msg: "Cukup baik! Kurangi penggunaan plastik sekali pakai untuk hasil lebih baik.", color: "#8bc34a", label: "Baik" },
  { max: 15, msg: "Perlu perhatian. Coba bawa tas belanja sendiri dan kurangi sisa makanan.", color: "#ff9800", label: "Perlu Perbaikan" },
  { max: 9999, msg: "Berbahaya! Segera ubah kebiasaanmu. Bumi butuh bantuanmu!", color: "#f44336", label: "Berbahaya" },
];

export default function KalkulatorDampak() {
  const [values, setValues] = useState({});
  const [result, setResult] = useState(null);

  const handleChange = (id, val) => {
    setValues((prev) => ({ ...prev, [id]: Math.max(0, Number(val) || 0) }));
    setResult(null);
  };

  const calculate = () => {
    let totalCO2 = 0;
    const breakdown = [];
    for (const item of ITEMS) {
      const qty = values[item.id] || 0;
      if (qty > 0) {
        const co2 = item.id === "elektronik" ? (qty * item.co2PerUnit) / 365 : qty * item.co2PerUnit;
        totalCO2 += co2;
        breakdown.push({ label: item.label, co2, qty, unit: item.unit });
      }
    }
    const tip = TIPS_BY_CO2.find((t) => totalCO2 <= t.max) || TIPS_BY_CO2[TIPS_BY_CO2.length - 1];
    setResult({ totalCO2: totalCO2.toFixed(2), breakdown, tip, yearly: (totalCO2 * 365).toFixed(1) });
  };

  const reset = () => { setValues({}); setResult(null); };

  return (
    <div>
      <div className="mb-8">
        <div className="inline-block bg-[#1a1a1a] text-[#b8f04a] text-xs font-black px-3 py-1 mb-2 uppercase tracking-widest">
          Fitur 02
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-[#1a1a1a] uppercase">Kalkulator Dampak</h2>
        <p className="text-[#555] font-bold mt-1">Hitung berapa CO₂ yang kamu hasilkan dari kebiasaan sehari-hari.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Panel */}
        <div className="lg:col-span-2">
          <div className="bg-white border-4 border-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a]">
            <div className="bg-[#1a1a1a] px-6 py-4 border-b-4 border-[#1a1a1a]">
              <h3 className="text-[#b8f04a] font-black uppercase">Input Kebiasaanmu</h3>
              <p className="text-[#888] text-xs font-bold mt-1">Isi sesuai rata-rata penggunaan harianmu</p>
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ITEMS.map((item) => (
                <div key={item.id} className="border-2 border-[#1a1a1a] p-3 hover:border-[#b8f04a] transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-[#f5f0e8] border-2 border-[#1a1a1a] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-[#1a1a1a]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <p className="font-black text-xs text-[#1a1a1a]">{item.label}</p>
                      <p className="text-[#888] text-xs font-bold">{item.unit}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleChange(item.id, (values[item.id] || 0) - 1)}
                      className="w-8 h-8 border-2 border-[#1a1a1a] font-black bg-[#f5f0e8] hover:bg-[#1a1a1a] hover:text-white transition-all flex-shrink-0"
                    >-</button>
                    <input
                      type="number"
                      min="0"
                      value={values[item.id] || ""}
                      onChange={(e) => handleChange(item.id, e.target.value)}
                      placeholder="0"
                      className="flex-1 border-2 border-[#1a1a1a] text-center py-1 font-black text-sm outline-none focus:border-[#b8f04a] bg-[#f5f0e8]"
                    />
                    <button
                      onClick={() => handleChange(item.id, (values[item.id] || 0) + 1)}
                      className="w-8 h-8 border-2 border-[#1a1a1a] font-black bg-[#f5f0e8] hover:bg-[#b8f04a] transition-all flex-shrink-0"
                    >+</button>
                  </div>
                  <p className="text-[#888] text-xs font-bold mt-1">
                    CO₂: <span className="text-[#f44336]">{item.co2PerUnit} kg/{item.id === "elektronik" ? "unit" : "unit"}</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t-4 border-[#1a1a1a] p-4 flex gap-3">
              <button
                onClick={calculate}
                className="flex-1 bg-[#b8f04a] border-2 border-[#1a1a1a] py-3 font-black uppercase text-sm shadow-[4px_4px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_#1a1a1a] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
              >
                Hitung Dampakku
              </button>
              <button
                onClick={reset}
                className="bg-white border-2 border-[#1a1a1a] px-5 font-black uppercase text-sm hover:bg-[#f44336] hover:text-white transition-all"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Result Panel */}
        <div className="lg:col-span-1">
          {!result ? (
            <div className="bg-white border-4 border-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] p-6 flex flex-col items-center justify-center min-h-[300px] text-center">
              <div className="w-16 h-16 bg-[#f5f0e8] border-4 border-[#1a1a1a] flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#1a1a1a]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="font-black text-[#1a1a1a] uppercase">Isi form dan klik hitung</p>
              <p className="text-[#888] text-sm font-bold mt-1">Hasilmu akan muncul di sini</p>
            </div>
          ) : (
            <div className="border-4 border-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] overflow-hidden">
              {/* Score Header */}
              <div className="p-6 border-b-4 border-[#1a1a1a]" style={{ background: result.tip.color }}>
                <p className="text-white font-black text-xs uppercase mb-1">Status Kamu</p>
                <p className="text-white font-black text-2xl">{result.tip.label}</p>
                <div className="mt-3 bg-white bg-opacity-20 border-2 border-white p-3">
                  <p className="text-white font-black text-3xl">{result.totalCO2} <span className="text-lg">kg CO₂</span></p>
                  <p className="text-white text-xs font-bold">per hari</p>
                </div>
                <div className="mt-2 bg-[#1a1a1a] border-2 border-[#1a1a1a] p-2 text-center">
                  <p className="text-[#b8f04a] font-black text-sm">{result.yearly} kg CO₂ / tahun</p>
                </div>
              </div>

              <div className="bg-white p-4">
                {result.breakdown.length > 0 ? (
                  <>
                    <p className="font-black text-xs text-[#1a1a1a] uppercase mb-3">Rincian:</p>
                    {result.breakdown.map((b) => (
                      <div key={b.label} className="flex items-center justify-between border-b border-[#eee] py-1.5">
                        <span className="text-xs font-bold text-[#444] truncate max-w-[60%]">{b.label}</span>
                        <span className="text-xs font-black text-[#f44336]">{b.co2.toFixed(3)} kg</span>
                      </div>
                    ))}
                  </>
                ) : (
                  <p className="text-xs font-bold text-[#888] text-center py-2">Tidak ada input yang diisi.</p>
                )}

                <div className="mt-4 bg-[#f5f0e8] border-2 border-[#1a1a1a] p-3">
                  <p className="font-black text-[#1a1a1a] text-xs uppercase mb-1">Saran:</p>
                  <p className="text-xs font-bold text-[#444]">{result.tip.msg}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}