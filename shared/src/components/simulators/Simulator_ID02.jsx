/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID02 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID02.jsx
// Dimenzia: ID02 | THE-WORKFLOW [the-workflow] // Farba: #FFEB3B
// Status: 100% GROUNDED // DEEP WORK SURGICAL & MAIN-THREAD ENGINE
// ============================================================================

import React, { useState, useMemo } from "react";
import { Zap, Code, Shield, RefreshCw, Terminal, CheckCircle, HelpCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID02 = ({
  themeColor = "#FFEB3B",
  isModalView = false,
  nodeId = "ID02_NODE_CORE",
  onActionTrigger
}) => {
  const [distractionsPerHour, setDistractionsPerHour] = useState(2);
  const [openTabs, setOpenTabs] = useState(14);
  const [deepWorkMinutes, setDeepWorkMinutes] = useState(90);
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Ghost-Mode Deep Work Engine (ID02) aktivovaný.",
    "[STATUS] Meriam latenciu kognitívneho vlákna a elimináciu balastu."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const dist = Number(distractionsPerHour || 0);
    const tabs = Number(openTabs || 0);
    const deepMin = Number(deepWorkMinutes || 0);

    const mainThreadBlockMs = Math.round((dist * 35) + (tabs * 4.5));
    const cognitiveWatts = Math.min(100, Math.round(15 + (dist * 12) + (tabs * 1.5)));
    const cleanLinesOfCode = Math.round((deepMin * 1.8) / Math.max(1, dist + 0.5));
    const flowState = Math.max(0, Math.min(100, Math.round((deepMin * 0.8) - (dist * 15) - (tabs * 1.2))));

    const isTargetAchieved = mainThreadBlockMs < 100 && flowState >= 80;

    return { mainThreadBlockMs, cognitiveWatts, cleanLinesOfCode, flowState, isTargetAchieved };
  }, [distractionsPerHour, openTabs, deepWorkMinutes]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "KILL_TABS") {
      setOpenTabs(1);
      addLog("POVEL: Browser taby zabité. Ponechaný len 1 aktívny editor.");
    } else if (actionName === "GHOST_MODE") {
      setDistractionsPerHour(0);
      addLog("POVEL: Ghost Mode zapnutý. Notifikácie mŕtve. Vyrušenia = 0.");
    } else if (actionName === "SURGICAL_DIFF") {
      setDeepWorkMinutes(120);
      addLog("POVEL: Chirurgický rez spustený. Eliminujem balast z monorepa.");
    } else if (actionName === "RESET") {
      setDistractionsPerHour(2);
      setOpenTabs(14);
      setDeepWorkMinutes(90);
      addLog("POVEL: Kalibrácia Deep Work resetovaná.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#FFEB3B]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#FFEB3B]/20">
        <div className="flex items-center gap-2">
          <Zap size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            DEEP WORK SURGICAL & MAIN-THREAD ENGINE // ID02
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#FFEB3B]/15 hover:bg-[#FFEB3B]/25 text-[#FFEB3B] flex items-center gap-1 transition-all cursor-pointer border border-[#FFEB3B]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (BENCHMARK HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-amber-950/20 border-amber-500/40 text-amber-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#FFEB3B] shrink-0" /> : <AlertTriangle size={18} className="text-amber-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "V20 GHOST MODE ACTIVE // FLOW STATE DOSIAHNUTÝ" : "MAIN THREAD PREŤAŽENÝ // KOGNITÍVNY LAG"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Main Thread Blok &lt; 100 ms (Aktuálne: {metrics.mainThreadBlockMs} ms) & Flow State ≥ 80 % (Aktuálne: {metrics.flowState} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#FFEB3B]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#FFEB3B] uppercase text-xs border-b border-[#FFEB3B]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID02:
          </div>
          <p>• <strong>Vyrušenia:</strong> Každé vyrušenie pridáva 35 ms latenciu a znižuje Flow o 15 %. Tlačidlo <em>Ghost Mode</em> vynuluje notifikácie.</p>
          <p>• <strong>Browser taby:</strong> Viac ako 5 otvorených tabov spôsobuje Memory Leak v pozornosti. Použi <em>Kill Taby</em>.</p>
          <p>• <strong>Deep Work blok:</strong> Optimálny čas sústredenia je 90–120 minút pre čistý vývoj v monorepe.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Dosiahnuť blokovanie hlavného vlákna pod 100 ms a Flow State nad 80 %.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Vyrušenia za Hodinu</label>
          <input
            type="number"
            value={distractionsPerHour}
            onChange={(e) => setDistractionsPerHour(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FFEB3B]/30 rounded px-2 py-1 text-sm text-[#FFEB3B] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Otvorené Taby v Prehliadači</label>
          <input
            type="number"
            value={openTabs}
            onChange={(e) => setOpenTabs(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FFEB3B]/30 rounded px-2 py-1 text-sm text-[#FFEB3B] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Blok Deep Work (minúty)</label>
          <input
            type="number"
            value={deepWorkMinutes}
            onChange={(e) => setDeepWorkMinutes(Math.max(15, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FFEB3B]/30 rounded px-2 py-1 text-sm text-[#FFEB3B] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFEB3B]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Thread Blok</span>
          <span className={`text-sm sm:text-base font-black ${metrics.mainThreadBlockMs < 100 ? "text-[#FFEB3B]" : "text-rose-400"}`}>
            {metrics.mainThreadBlockMs} ms
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFEB3B]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Spotreba Energie</span>
          <span className="text-sm sm:text-base font-black text-amber-300">{metrics.cognitiveWatts} W</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFEB3B]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Čisté Riadky Kódu</span>
          <span className="text-sm sm:text-base font-black text-[#FFEB3B]">{metrics.cleanLinesOfCode} LoC</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFEB3B]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Flow State</span>
          <span className={`text-sm sm:text-base font-black ${metrics.flowState >= 80 ? "text-[#FFEB3B]" : "text-amber-400"}`}>
            {metrics.flowState} %
          </span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("KILL_TABS")}
          className="p-2 rounded-xl bg-[#FFEB3B]/10 hover:bg-[#FFEB3B]/20 border border-[#FFEB3B]/30 text-xs font-bold text-[#FFEB3B] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Code size={14} /> Kill Taby
        </button>
        <button
          onClick={() => handleAction("GHOST_MODE")}
          className="p-2 rounded-xl bg-[#FFEB3B]/10 hover:bg-[#FFEB3B]/20 border border-[#FFEB3B]/30 text-xs font-bold text-[#FFEB3B] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Shield size={14} /> Ghost Mode
        </button>
        <button
          onClick={() => handleAction("SURGICAL_DIFF")}
          className="p-2 rounded-xl bg-[#FFEB3B]/10 hover:bg-[#FFEB3B]/20 border border-[#FFEB3B]/30 text-xs font-bold text-[#FFEB3B] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <CheckCircle size={14} /> Mikro-Diff
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#FFEB3B]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#FFEB3B]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#FFEB3B]">
            <Terminal size={12} /> DIAG_LOG_WORKFLOW_CONSOLE // REALTIME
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

export default Simulator_ID02;