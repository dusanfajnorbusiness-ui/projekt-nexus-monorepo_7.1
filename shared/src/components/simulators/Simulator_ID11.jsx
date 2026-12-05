/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID11 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID11.jsx
// Dimenzia: ID11 | THE-RECOVERY [the-recovery] // Farba: #FFBF00
// Status: 100% GROUNDED // CELLULAR REGENERATION & INSOMNIA SLAYER
// ============================================================================

import React, { useState, useMemo } from "react";
import { HeartPulse, Moon, EyeOff, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID11 = ({
  themeColor = "#FFBF00",
  isModalView = false,
  nodeId = "ID11_NODE_CORE",
  onActionTrigger
}) => {
  const [shutdownHour, setShutdownHour] = useState(22); // Hodina večerného vypnutia obrazoviek (22:00)
  const [blueLightMinutes, setBlueLightMinutes] = useState(45); // Minúty modrého svetla pred spánkom
  const [physicalDrainPct, setPhysicalDrainPct] = useState(70); // Fyzické vyčerpanie skafandra po dni (%)
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Cellular Regeneration Engine (ID11) online.",
    "[STATUS] Kontrolujem cirkadiánny rytmus. Popravujem nočnú insomniu."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const sHour = Number(shutdownHour || 0);
    const blue = Number(blueLightMinutes || 0);
    const drain = Number(physicalDrainPct || 0);

    const insomniaRisk = Math.min(100, Math.max(5, Math.round((Math.max(0, sHour - 21) * 22) + (blue * 0.8) - (drain * 0.3))));
    const deepSleepQuality = Math.max(10, Math.min(100, Math.round(100 - insomniaRisk)));
    const cellularRecharge = Math.min(100, Math.round((deepSleepQuality * 0.7) + (drain * 0.3)));
    const melatoninOutput = Math.max(10, Math.min(100, Math.round(100 - (blue * 1.4) - (Math.max(0, sHour - 22) * 15))));

    const isTargetAchieved = cellularRecharge >= 85 && deepSleepQuality >= 80 && insomniaRisk <= 10;

    return { insomniaRisk, deepSleepQuality, cellularRecharge, melatoninOutput, isTargetAchieved };
  }, [shutdownHour, blueLightMinutes, physicalDrainPct]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "SHUTDOWN_2200") {
      setShutdownHour(21.5);
      addLog("POVEL: Striktný Shutdown 21:30 aktivovaný. Obrazovky mŕtve.");
    } else if (actionName === "KILL_BLUE_LIGHT") {
      setBlueLightMinutes(0);
      addLog("POVEL: Modré svetlo vymazané. Žlté filtre zapnuté. Melatonín stúpa.");
    } else if (actionName === "BREATH_RESET") {
      setPhysicalDrainPct(50);
      addLog("POVEL: Dychový protokol Anapanasati dokončený. Nervová sústava upokojená.");
    } else if (actionName === "RESET") {
      setShutdownHour(22);
      setBlueLightMinutes(45);
      setPhysicalDrainPct(70);
      addLog("POVEL: Kalibrácia The-Recovery resetovaná na východiskové hodnoty.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#FFBF00]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#FFBF00]/20">
        <div className="flex items-center gap-2">
          <HeartPulse size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            CELLULAR REGENERATION & INSOMNIA SLAYER // ID11
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#FFBF00]/15 hover:bg-[#FFBF00]/25 text-[#FFBF00] flex items-center gap-1 transition-all cursor-pointer border border-[#FFBF00]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (BENCHMARK HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-amber-950/20 border-amber-500/40 text-amber-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#FFBF00] shrink-0" /> : <AlertTriangle size={18} className="text-amber-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "INSOMNIA POPRAVENÁ // HLBOKÝ CIRKADIÁNNY RESET AKTÍVNY" : "VYSOKÉ RIZIKO INSOMNIE // SKAFANDER PREŤAŽENÝ MODRÝM SVETLOM"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Regenerácia ≥ 85 % (Aktuálne: {metrics.cellularRecharge} %) & Riziko Insomnie ≤ 10 % (Aktuálne: {metrics.insomniaRisk} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#FFBF00]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#FFBF00] uppercase text-xs border-b border-[#FFBF00]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID11:
          </div>
          <p>• <strong>Hodina Shutdownu:</strong> Kľúčový faktor regenerácie. Každá hodina po 22:00 zdvojnásobuje riziko insomnie.</p>
          <p>• <strong>Modré svetlo (min):</strong> Žiarenie z monitora blokuje tvorbu melatonínu. Tlačidlo <em>Kill Blue Light</em> ho zrazí na 0.</p>
          <p>• <strong>Fyzické vyčerpanie:</strong> Primeraná námaha cez deň uľahčuje zaspávanie bez chémie.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Dosiahnuť regeneráciu nad 85 % a stlačiť riziko návratu insomnie pod 10 %.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Hodina Večerného Vypnutia</label>
          <input
            type="number"
            step="0.5"
            value={shutdownHour}
            onChange={(e) => setShutdownHour(Number(e.target.value))}
            className="w-full bg-black/80 border border-[#FFBF00]/30 rounded px-2 py-1 text-sm text-[#FFBF00] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Modré Svetlo pred Spaním (min)</label>
          <input
            type="number"
            value={blueLightMinutes}
            onChange={(e) => setBlueLightMinutes(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FFBF00]/30 rounded px-2 py-1 text-sm text-[#FFBF00] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Fyzické Vyčerpanie Skafandra (%)</label>
          <input
            type="range"
            min="20"
            max="100"
            value={physicalDrainPct}
            onChange={(e) => setPhysicalDrainPct(Number(e.target.value))}
            className="w-full accent-[#FFBF00] cursor-pointer"
          />
          <div className="text-right text-[10px] text-[#FFBF00] font-bold">{physicalDrainPct} %</div>
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFBF00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Bunková Regenerácia</span>
          <span className={`text-sm sm:text-base font-black ${metrics.cellularRecharge >= 85 ? "text-emerald-400" : "text-amber-400"}`}>
            {metrics.cellularRecharge} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFBF00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Hlboký Spánok</span>
          <span className={`text-sm sm:text-base font-black ${metrics.deepSleepQuality >= 80 ? "text-[#FFBF00]" : "text-zinc-300"}`}>
            {metrics.deepSleepQuality} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFBF00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Tvorba Melatonínu</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.melatoninOutput} %</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFBF00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Riziko Insomnie</span>
          <span className={`text-sm sm:text-base font-black ${metrics.insomniaRisk <= 10 ? "text-emerald-400" : "text-rose-400"}`}>
            {metrics.insomniaRisk} %
          </span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("SHUTDOWN_2200")}
          className="p-2 rounded-xl bg-[#FFBF00]/10 hover:bg-[#FFBF00]/20 border border-[#FFBF00]/30 text-xs font-bold text-[#FFBF00] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Moon size={14} /> Shutdown 21:30
        </button>
        <button
          onClick={() => handleAction("KILL_BLUE_LIGHT")}
          className="p-2 rounded-xl bg-[#FFBF00]/10 hover:bg-[#FFBF00]/20 border border-[#FFBF00]/30 text-xs font-bold text-[#FFBF00] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <EyeOff size={14} /> Kill Blue Light
        </button>
        <button
          onClick={() => handleAction("BREATH_RESET")}
          className="p-2 rounded-xl bg-[#FFBF00]/10 hover:bg-[#FFBF00]/20 border border-[#FFBF00]/30 text-xs font-bold text-[#FFBF00] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldCheck size={14} /> Anapanasati
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#FFBF00]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#FFBF00]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#FFBF00]">
            <Terminal size={12} /> DIAG_LOG_RECOVERY_CONSOLE // REALTIME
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

export default Simulator_ID11;