import { useState } from "react";
import PilahSampah from "./components/PilahSampah";
import KalkulatorDampak from "./components/KalkulatorDampak";
import TipsDaurUlang from "./components/TipsDaurUlang";
import KuisEdukasi from "./components/KuisEdukasi";

const NAV_ITEMS = [
  { id: "pilah", label: "Pilah Sampah", icon: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" },
  { id: "kalkulator", label: "Kalkulator Dampak", icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" },
  { id: "tips", label: "Tips Daur Ulang", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
  { id: "kuis", label: "Kuis Edukasi", icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("pilah");
  const [menuOpen, setMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "pilah": return <PilahSampah />;
      case "kalkulator": return <KalkulatorDampak />;
      case "tips": return <TipsDaurUlang />;
      case "kuis": return <KuisEdukasi />;
      default: return <PilahSampah />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f0e8] font-mono">
      {/* Header */}
      <header className="bg-[#1a1a1a] border-b-4 border-[#1a1a1a] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#b8f04a] border-2 border-[#1a1a1a] flex items-center justify-center shadow-[3px_3px_0px_#b8f04a]">
              <svg className="w-6 h-6 text-[#1a1a1a]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div>
              <span className="text-white font-black text-xl tracking-tight">TRASHIKY</span>
              <span className="text-[#b8f04a] font-black text-xl">.ID</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 font-bold text-sm border-2 border-[#1a1a1a] transition-all duration-150 ${
                  activeTab === item.id
                    ? "bg-[#b8f04a] text-[#1a1a1a] shadow-[3px_3px_0px_#b8f04a] translate-x-[-2px] translate-y-[-2px]"
                    : "bg-transparent text-white hover:bg-white hover:text-[#1a1a1a]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden w-10 h-10 bg-[#b8f04a] border-2 border-white flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#1a1a1a] border-t-2 border-[#333] px-4 pb-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 font-bold text-sm border-2 border-[#1a1a1a] mt-2 flex items-center gap-3 transition-all ${
                  activeTab === item.id
                    ? "bg-[#b8f04a] text-[#1a1a1a]"
                    : "bg-transparent text-white border-[#444] hover:bg-[#b8f04a] hover:text-[#1a1a1a] hover:border-[#b8f04a]"
                }`}
              >
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                </svg>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero Banner */}
      <div className="bg-[#b8f04a] border-b-4 border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-block bg-[#1a1a1a] text-[#b8f04a] text-xs font-black px-3 py-1 mb-3 uppercase tracking-widest">
              Edukasi Lingkungan
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-[#1a1a1a] leading-tight uppercase">
              Kelola Sampah,<br />
              <span className="text-white [-webkit-text-stroke:2px_#1a1a1a]">Selamatkan Bumi.</span>
            </h1>
            <p className="mt-2 text-[#1a1a1a] font-bold text-sm md:text-base max-w-md">
              Pelajari cara memilah, mengurangi, dan mendaur ulang sampah dengan cara yang menyenangkan dan interaktif.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap justify-center md:justify-end">
            {[
              { num: "4", label: "Fitur Utama" },
              { num: "20+", label: "Tips Praktis" },
              { num: "10", label: "Soal Kuis" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#1a1a1a] border-2 border-[#1a1a1a] shadow-[4px_4px_0px_#1a1a1a] px-5 py-3 text-center">
                <div className="text-3xl font-black text-[#b8f04a]">{stat.num}</div>
                <div className="text-xs font-bold text-white uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Pills (Mobile friendly secondary nav) */}
      <div className="bg-white border-b-4 border-[#1a1a1a] overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 flex gap-0">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-4 md:px-6 py-4 font-black text-xs md:text-sm uppercase tracking-wide border-r-2 border-[#1a1a1a] whitespace-nowrap transition-all flex-shrink-0 ${
                activeTab === item.id
                  ? "bg-[#1a1a1a] text-[#b8f04a]"
                  : "bg-white text-[#1a1a1a] hover:bg-[#f5f0e8]"
              }`}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
              </svg>
              <span className="hidden sm:inline">{item.label}</span>
              <span className="sm:hidden">{item.label.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] border-t-4 border-[#1a1a1a] mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#b8f04a] border-2 border-[#b8f04a] flex items-center justify-center">
              <svg className="w-4 h-4 text-[#1a1a1a]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <span className="text-white font-black">TRASHIKY<span className="text-[#b8f04a]">.ID</span></span>
          </div>
          <p className="text-[#666] text-xs font-bold text-center">
            © 2026 IKY PROJECT 11/1
          </p>
          <div className="flex gap-2">
            {["Organic", "Anorganik", "B3"].map(tag => (
              <span key={tag} className="bg-[#333] text-[#b8f04a] text-xs font-black px-2 py-1 border border-[#444]">{tag}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}