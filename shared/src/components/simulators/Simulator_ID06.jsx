/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID06 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID06.jsx
// Dimenzia: ID06 | DATA-ABSORBER [data-absorber] // Farba: #BF00FF
// Status: 100% GROUNDED // KNOWLEDGE INGESTION & COGNITIVE ABSORBER
// ============================================================================

import React, { useState, useMemo } from "react";
import { BookOpen, Brain, Sparkles, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, Filter } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID06 = ({
  themeColor = "#BF00FF",
  isModalView = false,
  nodeId = "ID06_NODE_CORE",
  onActionTrigger
}) => {
  const [pagesReadDaily, setPagesReadDaily] = useState(40); // Prečítané strany denne
  const [codingToTheoryRatio, setCodingToTheoryRatio] = useState(100); // 1:1 Pravidlo praxe k teórii %
  const [dopamineStimMinutes, setDopamineStimMinutes] = useState(20); // Minúty sociálnych sietí pred štúdiom
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Data-Absorber Neuro Monitor (ID06) inicializovaný.",
    "[STATUS] Filtrujem informačný smog. Sledujem neuroplastickú retenciu konceptov."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const pages = Number(pagesReadDaily || 0);
    const ratio = Number(codingToTheoryRatio || 0);
    const dopa = Number(dopamineStimMinutes || 0);

    const smogRisk = Math.min(100, Math.max(5, Math.round((pages * 0.8) + (dopa * 2.2) - (ratio * 0.4))));
    const neuroplasticRetention = Math.min(100, Math.max(10, Math.round((ratio * 0.6) + 40 - (dopa * 1.5))));
    const cognitiveBufferKb = Math.round((pages * 12.5) / Math.max(1, dopa * 0.5 + 1));
    const theoryToPracticeRatio = Math.round(ratio);

    const isTargetAchieved = neuroplasticRetention >= 75 && smogRisk <= 20 && theoryToPracticeRatio >= 100;

    return { smogRisk, neuroplasticRetention, cognitiveBufferKb, theoryToPracticeRatio, isTargetAchieved };
  }, [pagesReadDaily, codingToTheoryRatio, dopamineStimMinutes]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "DOPAMINE_DETOX") {
      setDopamineStimMinutes(0);
      addLog("POVEL: Dopamínový detox aktívny. Pred-stimul vynulovaný. Pozornosť laserovo čistá.");
    } else if (actionName === "PRACTICE_LOCK") {
      setCodingToTheoryRatio(150);
      addLog("POVEL: Pravidlo 1:1 prekročené. 150% kódovania na každú stranu teórie.");
    } else if (actionName === "FLUSH_SMOG") {
      setPagesReadDaily(25);
      addLog("POVEL: Informačný smog vyčistený. Objem čítania optimalizovaný na esenciálne jadro.");
    } else if (actionName === "RESET") {
      setPagesReadDaily(40);
      setCodingToTheoryRatio(100);
      setDopamineStimMinutes(20);
      addLog("POVEL: Kalibrácia Data-Absorber resetovaná na štandardné hodnoty.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#BF00FF]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#BF00FF]/20">
        <div className="flex items-center gap-2">
          <BookOpen size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            KNOWLEDGE INGESTION & COGNITIVE ABSORBER // ID06
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#BF00FF]/15 hover:bg-[#BF00FF]/25 text-[#BF00FF] flex items-center gap-1 transition-all cursor-pointer border border-[#BF00FF]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (TARGET HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-amber-950/20 border-amber-500/40 text-amber-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#BF00FF] shrink-0" /> : <AlertTriangle size={18} className="text-amber-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "NEUROPLASTICKÁ RETENCIA AKTÍVNA // KÓDOVANIE ZAPÍSANÉ" : "PASÍVNY KONZUM DÁT // RIZIKO INFORMAČNÉHO SMOGU"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Retencia ≥ 75 % (Aktuálne: {metrics.neuroplasticRetention} %) & Riziko smogu ≤ 20 % (Aktuálne: {metrics.smogRisk} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#BF00FF]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#BF00FF] uppercase text-xs border-b border-[#BF00FF]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID06:
          </div>
          <p>• <strong>Prečítané strany:</strong> Hrubý objem textu. Pozor: čítanie bez okamžitého kódovania vytvára mentálny balast.</p>
          <p>• <strong>Pomer praxe (1:1):</strong> Každá minúta teórie musí byť vyvážená minútou v editore kódu. Pri 100%+ sa vedomosť stáva trvalou zručnosťou.</p>
          <p>• <strong>Dopamínový stimul:</strong> Prezeranie sociálnych sietí pred prácou drasticky ničí retenciu. <em>Dopamínový Detox</em> ho zrazí na 0.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Dosiahnuť retenciu nad 75 % a udržať riziko informačného smogu pod 20 %.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Prečítané Strany Denne</label>
          <input
            type="number"
            value={pagesReadDaily}
            onChange={(e) => setPagesReadDaily(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#BF00FF]/30 rounded px-2 py-1 text-sm text-[#BF00FF] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Pomer Kódovania k Teórii (%)</label>
          <input
            type="range"
            min="20"
            max="200"
            value={codingToTheoryRatio}
            onChange={(e) => setCodingToTheoryRatio(Number(e.target.value))}
            className="w-full accent-[#BF00FF] cursor-pointer"
          />
          <div className="text-right text-[10px] text-[#BF00FF] font-bold">{codingToTheoryRatio} % (Pravidlo 1:1)</div>
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Dopamínový Pred-stimul (min)</label>
          <input
            type="number"
            value={dopamineStimMinutes}
            onChange={(e) => setDopamineStimMinutes(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#BF00FF]/30 rounded px-2 py-1 text-sm text-[#BF00FF] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#BF00FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Retencia Konceptov</span>
          <span className={`text-sm sm:text-base font-black ${metrics.neuroplasticRetention >= 75 ? "text-emerald-400" : "text-amber-400"}`}>
            {metrics.neuroplasticRetention} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#BF00FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Riziko Smogu</span>
          <span className={`text-sm sm:text-base font-black ${metrics.smogRisk <= 20 ? "text-emerald-400" : "text-rose-400"}`}>
            {metrics.smogRisk} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#BF00FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Kognitívny Buffer</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.cognitiveBufferKb} kB</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#BF00FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Pomer Kódovania</span>
          <span className="text-sm sm:text-base font-black text-[#BF00FF]">{metrics.theoryToPracticeRatio} %</span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("DOPAMINE_DETOX")}
          className="p-2 rounded-xl bg-[#BF00FF]/10 hover:bg-[#BF00FF]/20 border border-[#BF00FF]/30 text-xs font-bold text-[#BF00FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Filter size={14} /> Dopamínový Detox
        </button>
        <button
          onClick={() => handleAction("PRACTICE_LOCK")}
          className="p-2 rounded-xl bg-[#BF00FF]/10 hover:bg-[#BF00FF]/20 border border-[#BF00FF]/30 text-xs font-bold text-[#BF00FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Brain size={14} /> 150% Do Kódu
        </button>
        <button
          onClick={() => handleAction("FLUSH_SMOG")}
          className="p-2 rounded-xl bg-[#BF00FF]/10 hover:bg-[#BF00FF]/20 border border-[#BF00FF]/30 text-xs font-bold text-[#BF00FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Sparkles size={14} /> Flush Smogu
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#BF00FF]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#BF00FF]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#BF00FF]">
            <Terminal size={12} /> DIAG_LOG_ABSORBER_CONSOLE // REALTIME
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

export default Simulator_ID06;