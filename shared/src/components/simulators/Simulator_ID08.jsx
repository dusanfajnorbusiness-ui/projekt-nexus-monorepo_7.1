/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID08 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID08.jsx
// Dimenzia: ID08 | EMPTY-BOOK [empty-book] // Farba: #00F3FF
// Status: 100% GROUNDED // EMPTY-BOOK PROTOCOL & RAM PURGE ENGINE
// ============================================================================

import React, { useState, useMemo } from "react";
import { BookX, Disc, Trash2, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID08 = ({
  themeColor = "#00F3FF",
  isModalView = false,
  nodeId = "ID08_NODE_CORE",
  onActionTrigger
}) => {
  const [archivedDataGb, setArchivedDataGb] = useState(3.08); // Objem archivovaných OneNote dát (GB)
  const [readBooksCount, setReadBooksCount] = useState(237); // Počet absorbovaných diel v pamäti
  const [silenceHoursDaily, setSilenceHoursDaily] = useState(3); // Hodiny v tichu bez čítania a teórie
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Empty-Book RAM Purge Engine (ID08) online.",
    "[STATUS] Inicializované prázdne zrkadlo poznania. Prebieha odúčanie sa balastu."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const dataGb = Number(archivedDataGb || 0);
    const books = Number(readBooksCount || 0);
    const silence = Number(silenceHoursDaily || 0);

    const semanticCompression = Math.min(99, Math.round(70 + (silence * 6) - (dataGb * 2)));
    const freedMentalRamMb = Math.round(512 + (silence * 180) + (semanticCompression * 4));
    const silentWitnessIndex = Math.min(100, Math.round((silence * 16) + (semanticCompression * 0.4)));
    const dogmaDetachment = Math.min(100, Math.round(50 + (silence * 10) - (books * 0.05)));

    const isTargetAchieved = semanticCompression >= 90 && silentWitnessIndex >= 85 && dogmaDetachment >= 80;

    return { semanticCompression, freedMentalRamMb, silentWitnessIndex, dogmaDetachment, isTargetAchieved };
  }, [archivedDataGb, readBooksCount, silenceHoursDaily]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "CLOSE_ALL_BOOKS") {
      setReadBooksCount(0);
      addLog("POVEL: Všetky knihy zatvorené. Myseľ zbavená cudzích citátov. Knihy = 0.");
    } else if (actionName === "EMPTY_MIRROR") {
      setSilenceHoursDaily(6);
      addLog("POVEL: Aktivované Prázdne Zrkadlo. Čas v tichu navýšený na 6 hodín denne.");
    } else if (actionName === "PURGE_THEORY_DUST") {
      setArchivedDataGb(0.02);
      addLog("POVEL: Teoretický prach zmazaný. 3.08 GB skomprimovaných do 2 Mbit čistého princípu.");
    } else if (actionName === "RESET") {
      setArchivedDataGb(3.08);
      setReadBooksCount(237);
      setSilenceHoursDaily(3);
      addLog("POVEL: Kalibrácia Empty-Book resetovaná na východiskové parametre.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#00F3FF]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#00F3FF]/20">
        <div className="flex items-center gap-2">
          <BookX size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            EMPTY-BOOK PROTOCOL & RAM PURGE ENGINE // ID08
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#00F3FF]/15 hover:bg-[#00F3FF]/25 text-[#00F3FF] flex items-center gap-1 transition-all cursor-pointer border border-[#00F3FF]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (BENCHMARK HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-amber-950/20 border-amber-500/40 text-amber-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#00F3FF] shrink-0" /> : <AlertTriangle size={18} className="text-amber-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "PRÁZDNE ZRKADLO AKTÍVNE // TICHÝ SVEDOK V ABSOLÚTNE" : "MYSEĽ ZAHLCENÁ TEÓRIOU // NUTNÉ ODÚČANIE"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Sémantická Kompresia ≥ 90 % (Aktuálne: {metrics.semanticCompression} %) & Tichý Svedok ≥ 85 % (Aktuálne: {metrics.silentWitnessIndex} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#00F3FF]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#00F3FF] uppercase text-xs border-b border-[#00F3FF]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID08:
          </div>
          <p>• <strong>Objem OneNote dát:</strong> Pôvodných 3.08 GB zápiskov. Cieľom nie je hromadiť gigabajty, ale skomprimovať ich na 2 Mbit kryštál.</p>
          <p>• <strong>Absorbované knihy:</strong> 237+ prečítaných diel. Kliknutím na <em>Zatvoriť Knihy</em> prestaneš hľadať odpovede u cudzích autorov.</p>
          <p>• <strong>Čas v tichu (h):</strong> Priamy pobyt v prítomnosti bez potreby čítať, analyzovať a pomenovávať.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Dosiahnuť kompresiu nad 90 % a index tichého svedka nad 85 %.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Objem OneNote Archívu (GB)</label>
          <input
            type="number"
            step="0.01"
            value={archivedDataGb}
            onChange={(e) => setArchivedDataGb(Math.max(0.01, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#00F3FF]/30 rounded px-2 py-1 text-sm text-[#00F3FF] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Prečítané Knihy v Pamäti</label>
          <input
            type="number"
            value={readBooksCount}
            onChange={(e) => setReadBooksCount(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#00F3FF]/30 rounded px-2 py-1 text-sm text-[#00F3FF] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Čas v Tichu bez Čítania (h/deň)</label>
          <input
            type="number"
            value={silenceHoursDaily}
            onChange={(e) => setSilenceHoursDaily(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#00F3FF]/30 rounded px-2 py-1 text-sm text-[#00F3FF] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#00F3FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Sémantická Kompresia</span>
          <span className={`text-sm sm:text-base font-black ${metrics.semanticCompression >= 90 ? "text-[#00F3FF]" : "text-amber-400"}`}>
            {metrics.semanticCompression} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#00F3FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Uvoľnená RAM</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.freedMentalRamMb} MB</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#00F3FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Index Tichého Svedka</span>
          <span className={`text-sm sm:text-base font-black ${metrics.silentWitnessIndex >= 85 ? "text-emerald-400" : "text-amber-400"}`}>
            {metrics.silentWitnessIndex} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#00F3FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Odpútanie od Dogiem</span>
          <span className="text-sm sm:text-base font-black text-[#00F3FF]">{metrics.dogmaDetachment} %</span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("CLOSE_ALL_BOOKS")}
          className="p-2 rounded-xl bg-[#00F3FF]/10 hover:bg-[#00F3FF]/20 border border-[#00F3FF]/30 text-xs font-bold text-[#00F3FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <BookX size={14} /> Zatvoriť Knihy
        </button>
        <button
          onClick={() => handleAction("EMPTY_MIRROR")}
          className="p-2 rounded-xl bg-[#00F3FF]/10 hover:bg-[#00F3FF]/20 border border-[#00F3FF]/30 text-xs font-bold text-[#00F3FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Sparkles size={14} /> Prázdne Zrkadlo
        </button>
        <button
          onClick={() => handleAction("PURGE_THEORY_DUST")}
          className="p-2 rounded-xl bg-[#00F3FF]/10 hover:bg-[#00F3FF]/20 border border-[#00F3FF]/30 text-xs font-bold text-[#00F3FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Trash2 size={14} /> Purge Prachu
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#00F3FF]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#00F3FF]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#00F3FF]">
            <Terminal size={12} /> DIAG_LOG_EMPTY_BOOK_CONSOLE // REALTIME
          </span>
          <button onClick={() => setConsoleLogs([])} className="hover:text-white cursor-pointer">Clear</button>
        </div>
        <div className="space-y-1 max-h-24 overflow-y-auto text-[10px] text-zinc-300 font-mono">
          {consoleLogs.map((log, idx) => (
            <div key={idx} className="truncate">{log}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Simulator_ID08;