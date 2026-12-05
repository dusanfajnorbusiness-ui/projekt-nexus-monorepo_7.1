/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID05 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID05.jsx
// Dimenzia: ID05 | ASSETS-MATRIX [assets-matrix] // Farba: #FF8C00
// Status: 100% GROUNDED // ASSETS-MATRIX & DCA ALLOCATION ENGINE
// ============================================================================

import React, { useState, useMemo } from "react";
import { TrendingUp, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, ShieldCheck, Cpu, Bot, Flame } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID05 = ({
  themeColor = "#FF8C00",
  isModalView = false,
  nodeId = "ID05_NODE_CORE",
  onActionTrigger
}) => {
  // 1. VSTUPNÉ HODNOTY (Priamo z tvojej systémovej šablóny)
  const [activeIncome, setActiveIncome] = useState(1500); // Aktívny príjem (S-Sektor / klientsky)
  const [skafanderOverhead, setSkafanderOverhead] = useState(730); // Nevyhnutné výdavky skafandra (SLA limit)
  const [dcaAllocationPct, setDcaAllocationPct] = useState(30); // DCA Alokácia (% z voľného prúdu)
  const [showManual, setShowManual] = useState(false);

  // DIAGNOSTICKÁ KONZOLA
  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Inicializovaný Investments UI Space monitor. Sledujem kognitívne a finančné zaťaženie.",
    "[STATUS] Bežíš v synchrónnom režime klientskej výmeny času za fiat žetóny."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  // 2. MATEMATIKA TOKOV & SENZORY
  const calculations = useMemo(() => {
    const income = Number(activeIncome || 0);
    const overhead = Number(skafanderOverhead || 0);
    const dcaPct = Number(dcaAllocationPct || 0);

    const freeFlow = Math.max(0, income - overhead);
    const toDCA = Math.round(freeFlow * (dcaPct / 100));
    const localhostBalance = freeFlow - toDCA;

    // ŽIVÉ SENZORY
    const limbicNoise = Math.min(100, Math.max(10, Math.round(90 - (dcaPct * 0.6) - (localhostBalance * 0.02))));
    const freeCognitiveRam = Math.min(100, Math.max(10, Math.round(20 + (dcaPct * 0.5) + (freeFlow * 0.02))));
    const remainingWatts = Math.min(100, Math.max(15, Math.round(100 - (limbicNoise * 0.5))));
    const autonomyIndex = Math.min(100, Math.round((toDCA / Math.max(1, overhead)) * 100));

    const isTargetAchieved = autonomyIndex >= 50 && limbicNoise <= 40 && freeCognitiveRam >= 60;

    return {
      freeFlow,
      toDCA,
      localhostBalance,
      limbicNoise,
      freeCognitiveRam,
      remainingWatts,
      autonomyIndex,
      isTargetAchieved
    };
  }, [activeIncome, skafanderOverhead, dcaAllocationPct]);

  // 3. AKCIE
  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "FORMAT_C") {
      setActiveIncome((prev) => Math.round(prev * 0.85));
      addLog("POVEL: Format C: (Odpis hodín) vykonaný. Znížená závislosť na predaji času.");
    } else if (actionName === "QUARANTINE_SANDBOX") {
      setSkafanderOverhead(650);
      addLog("POVEL: Karanténa Sandbox aktívna. SLA limit skafandra stiahnutý na 650 €/mes.");
    } else if (actionName === "DCA_ROBOT") {
      setDcaAllocationPct(50);
      addLog("POVEL: DCA Robot aktivovaný. Automatický prúd do akumulácie aktív nastavený na 50%.");
    } else if (actionName === "RESET") {
      setActiveIncome(1500);
      setSkafanderOverhead(730);
      setDcaAllocationPct(30);
      addLog("POVEL: Kalibrácia Assets-Matrix resetovaná na východiskový stav.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, calculations });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#FF8C00]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#FF8C00]/20">
        <div className="flex items-center gap-2">
          <TrendingUp size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            ASSETS-MATRIX // ALLOCATION ENGINE // ID05
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#FF8C00]/15 hover:bg-[#FF8C00]/25 text-[#FF8C00] flex items-center gap-1 transition-all cursor-pointer border border-[#FF8C00]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (BENCHMARK HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${calculations.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-amber-950/20 border-amber-500/40 text-amber-300"}`}>
        <div className="flex items-center gap-2.5">
          {calculations.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#FF8C00] shrink-0" /> : <AlertTriangle size={18} className="text-amber-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {calculations.isTargetAchieved ? "AUTONÓMNY ASSETS FLOW AKTÍVNY // SLOBODA SKAFANDRA" : "SYNCHRÓNNA VÝMENA ČASU ZA ŽETÓNY // SUB-OPTIMÁLNE"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Index Autonómie ≥ 50 % (Aktuálne: {calculations.autonomyIndex} %) & Limbic Noise ≤ 40 % (Aktuálne: {calculations.limbicNoise} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#FF8C00]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#FF8C00] uppercase text-xs border-b border-[#FF8C00]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID05:
          </div>
          <p>• <strong>Aktívny príjem:</strong> Fiat prúd z priameho klientskeho servisu (výmena času za žetóny).</p>
          <p>• <strong>SLA Limit skafandra:</strong> Fixné životné minimum potrebné na udržanie biologického obalu pri živote.</p>
          <p>• <strong>DCA Alokácia (%):</strong> Podiel voľného kapitálu odosielaný do automatizovanej akumulácie aktív (S&P 500 / Bitcoin).</p>
          <p>• <strong>Tlačidlá:</strong> <em>Format C:</em> zníži závislosť na hodinách, <em>DCA Robot</em> okamžite nasmeruje 50 % do nezávislosti.</p>
        </div>
      )}

      {/* 1. BLOK: KONFIGURÁCIA PREVÁDZKOVÝCH TOKOV */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Aktívny Príjem (€/mes)</label>
          <input
            type="number"
            value={activeIncome}
            onChange={(e) => setActiveIncome(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FF8C00]/30 rounded px-2 py-1 text-sm text-[#FF8C00] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Výdavky Skafandra (SLA limit €)</label>
          <input
            type="number"
            value={skafanderOverhead}
            onChange={(e) => setSkafanderOverhead(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FF8C00]/30 rounded px-2 py-1 text-sm text-[#FF8C00] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">DCA Alokácia (% z voľného prúdu)</label>
          <input
            type="range"
            min="0"
            max="100"
            value={dcaAllocationPct}
            onChange={(e) => setDcaAllocationPct(Number(e.target.value))}
            className="w-full accent-[#FF8C00] cursor-pointer"
          />
          <div className="text-right text-[10px] text-[#FF8C00] font-bold">{dcaAllocationPct} %</div>
        </div>
      </div>

      {/* KANONICKÝ MEDZISÚČET (Z TVOJEJ PREDLOHY) */}
      <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-black/80 border border-white/10 text-center">
        <div>
          <span className="text-[9px] text-zinc-500 block uppercase">Voľný Prúd</span>
          <span className="text-xs sm:text-sm font-bold text-white">{calculations.freeFlow} €</span>
        </div>
        <div>
          <span className="text-[9px] text-zinc-500 block uppercase">Odosielané do DCA</span>
          <span className="text-xs sm:text-sm font-bold text-[#FF8C00]">{calculations.toDCA} €/mes</span>
        </div>
        <div>
          <span className="text-[9px] text-zinc-500 block uppercase">Zostatok (Localhost)</span>
          <span className="text-xs sm:text-sm font-bold text-emerald-400">{calculations.localhostBalance} €</span>
        </div>
      </div>

      {/* 2. BLOK: ASSETS HEALTH MONITOR // AKTÍVNE SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF8C00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Limbic Noise (Stres)</span>
          <span className={`text-sm sm:text-base font-black ${calculations.limbicNoise <= 40 ? "text-emerald-400" : "text-rose-400"}`}>
            {calculations.limbicNoise} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF8C00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Voľná Kognitívna RAM</span>
          <span className={`text-sm sm:text-base font-black ${calculations.freeCognitiveRam >= 60 ? "text-emerald-400" : "text-amber-400"}`}>
            {calculations.freeCognitiveRam} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF8C00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Zostávajúce Watts</span>
          <span className="text-sm sm:text-base font-black text-amber-300">{calculations.remainingWatts} %</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF8C00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Index Autonómie (DCA)</span>
          <span className={`text-sm sm:text-base font-black ${calculations.autonomyIndex >= 50 ? "text-[#FF8C00]" : "text-zinc-300"}`}>
            {calculations.autonomyIndex} %
          </span>
        </div>
      </div>

      {/* 3. BLOK: AKČNÉ SPÚŠŤAČE (EXAKTNÉ Z TVOJEJ PREDLOHY) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("FORMAT_C")}
          className="p-2 rounded-xl bg-[#FF8C00]/10 hover:bg-[#FF8C00]/20 border border-[#FF8C00]/30 text-xs font-bold text-[#FF8C00] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Flame size={14} /> Format C: Odpis
        </button>
        <button
          onClick={() => handleAction("QUARANTINE_SANDBOX")}
          className="p-2 rounded-xl bg-[#FF8C00]/10 hover:bg-[#FF8C00]/20 border border-[#FF8C00]/30 text-xs font-bold text-[#FF8C00] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldCheck size={14} /> Karanténa Sandbox
        </button>
        <button
          onClick={() => handleAction("DCA_ROBOT")}
          className="p-2 rounded-xl bg-[#FF8C00]/10 hover:bg-[#FF8C00]/20 border border-[#FF8C00]/30 text-xs font-bold text-[#FF8C00] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Bot size={14} /> DCA Robot
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reštartovať
        </button>
      </div>

      {/* 4. BLOK: DIAG_LOG_ASSETS_CONSOLE // REALTIME */}
      <div className="p-3 rounded-xl bg-black border border-[#FF8C00]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#FF8C00]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#FF8C00]">
            <Terminal size={12} /> DIAG_LOG_ASSETS_CONSOLE // REALTIME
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

export default Simulator_ID05;