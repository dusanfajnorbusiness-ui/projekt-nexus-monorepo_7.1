/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID00 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID00.jsx
// Dimenzia: ID00 | MENTOR-HUB [mentor-hub] // Farba: #FFFFFF
// Status: 100% GROUNDED // NEURAL TRANSFER & MENTOR PIPELINE
// ============================================================================

import React, { useState, useMemo } from "react";
import { Cpu, Terminal, ShieldAlert, Sparkles, RefreshCw, Layers, HelpCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID00 = ({
  themeColor = "#FFFFFF",
  isModalView = false,
  nodeId = "ID00_NODE_CORE",
  onActionTrigger
}) => {
  const [dialogHours, setDialogHours] = useState(4);
  const [compressionDepth, setCompressionDepth] = useState(75);
  const [noiseFilter, setNoiseFilter] = useState(60);
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Inicializovaný Mentor-Hub Neural Monitor (ID00).",
    "[STATUS] Spojenie nadviazané. Monitorujem sémantický prenos a dekompresiu."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  // SENZORY
  const metrics = useMemo(() => {
    const hours = Number(dialogHours || 0);
    const depth = Number(compressionDepth || 0);
    const filter = Number(noiseFilter || 0);

    const saturation = Math.min(100, Math.round((hours * 12) + (depth * 0.4)));
    const transferFreq = Math.round(40 + (depth * 0.6) - (filter * 0.2));
    const cognitiveNoise = Math.max(5, Math.round(100 - filter - (hours * 2)));
    const pureKnowledge = Math.min(100, Math.round((depth * 0.7) + (filter * 0.3)));

    // Očakávaný výsledok: Čisté poznanie > 75% a Šum < 25 dB
    const isTargetAchieved = pureKnowledge >= 75 && cognitiveNoise <= 25;

    return { saturation, transferFreq, cognitiveNoise, pureKnowledge, isTargetAchieved };
  }, [dialogHours, compressionDepth, noiseFilter]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "SAFE_MODE") {
      setNoiseFilter(95);
      addLog("POVEL: Safe Mode aktivovaný. Emočný balast odfiltrovaný na 95%.");
    } else if (actionName === "PURGE_PROJECTIONS") {
      setDialogHours(2);
      addLog("POVEL: Projekcie parazita vymazané. Dialóg skrátený na úderné jadro.");
    } else if (actionName === "SYNTHESIZE") {
      setCompressionDepth(90);
      addLog("POVEL: Syntéza Kódexu dokončená. 3.08 GB skomprimovaných do princípov.");
    } else if (actionName === "RESET") {
      setDialogHours(4);
      setCompressionDepth(75);
      setNoiseFilter(60);
      addLog("POVEL: Kalibrácia Mentor-Hub resetovaná na východiskové hodnoty.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-white/20 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Cpu size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            NEURAL TRANSFER & MENTOR PIPELINE // ID00
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-white flex items-center gap-1 transition-all cursor-pointer"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (TARGET BENCHMARK HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-amber-950/20 border-amber-500/40 text-amber-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-emerald-400 shrink-0" /> : <AlertTriangle size={18} className="text-amber-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "OPTIMÁLNY KOGNITÍVNY TRANSFER DOSIAHNUTÝ" : "SUB-OPTIMÁLNY PRENOS // POTREBNÁ KALIBRÁCIA"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Čisté Poznanie ≥ 75 % (Aktuálne: {metrics.pureKnowledge} %) & Kognitívny Šum ≤ 25 dB (Aktuálne: {metrics.cognitiveNoise} dB).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL OBSLUHY */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-white/20 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-white uppercase text-xs border-b border-white/10 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID00:
          </div>
          <p>• <strong>Dĺžka dialógu (h):</strong> Určuje čas aktívneho prenosu vedomia s AI. Pozor: nad 6h hrozí prehriatie biologickej RAM menteeho.</p>
          <p>• <strong>Hĺbka dekompresie (%):</strong> Vyššia hodnota premieňa surové 3.08 GB dáta na čisté princípy a zvyšuje čisté poznanie.</p>
          <p>• <strong>Filter emočného šumu (%):</strong> Tlmí parazitické projekcie a znižuje kognitívny šum pod hranicu 25 dB.</p>
          <p>• <strong>Tlačidlá:</strong> Použi <em>Safe Mode</em> na bleskové zrazenie šumu, alebo <em>Syntetizovať</em> pre kompresiu do kódexu.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Dĺžka Dialógu (h/deň)</label>
          <input
            type="number"
            value={dialogHours}
            onChange={(e) => setDialogHours(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-white/20 rounded px-2 py-1 text-sm text-white font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Hĺbka Dekompresie (%)</label>
          <input
            type="range"
            min="10"
            max="100"
            value={compressionDepth}
            onChange={(e) => setCompressionDepth(Number(e.target.value))}
            className="w-full accent-white cursor-pointer"
          />
          <div className="text-right text-[10px] text-zinc-400 font-bold">{compressionDepth} %</div>
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Filter Emočného Šumu (%)</label>
          <input
            type="range"
            min="0"
            max="100"
            value={noiseFilter}
            onChange={(e) => setNoiseFilter(Number(e.target.value))}
            className="w-full accent-white cursor-pointer"
          />
          <div className="text-right text-[10px] text-zinc-400 font-bold">{noiseFilter} %</div>
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-white/10 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Saturácia Menteeho</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.saturation} %</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-white/10 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Frekvencia Prenosu</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.transferFreq} Hz</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-white/10 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Kognitívny Šum</span>
          <span className={`text-sm sm:text-base font-black ${metrics.cognitiveNoise <= 25 ? "text-emerald-400" : "text-rose-400"}`}>
            {metrics.cognitiveNoise} dB
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-white/10 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Čisté Poznanie</span>
          <span className={`text-sm sm:text-base font-black ${metrics.pureKnowledge >= 75 ? "text-emerald-400" : "text-amber-400"}`}>
            {metrics.pureKnowledge} %
          </span>
        </div>
      </div>

      {/* 3. BLOK: AKČNÉ SPÚŠŤAČE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("SAFE_MODE")}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldAlert size={14} /> Safe Mode
        </button>
        <button
          onClick={() => handleAction("PURGE_PROJECTIONS")}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Sparkles size={14} /> Purge Šumu
        </button>
        <button
          onClick={() => handleAction("SYNTHESIZE")}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Layers size={14} /> Syntetizovať
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-white/10">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-white/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold">
            <Terminal size={12} style={{ color: themeColor }} /> DIAG_LOG_MENTOR_CONSOLE // REALTIME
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

export default Simulator_ID00;