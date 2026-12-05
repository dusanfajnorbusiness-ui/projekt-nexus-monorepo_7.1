/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID09 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID09.jsx
// Dimenzia: ID09 | SERGEANT-CORE [sergeant-core] // Farba: #FF003C
// Status: 100% GROUNDED // TACTICAL COMBAT & STRESS TOLERANCE SIMULATOR
// ============================================================================

import React, { useState, useMemo } from "react";
import { Target, Crosshair, Flame, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, ShieldAlert } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID09 = ({
  themeColor = "#FF003C",
  isModalView = false,
  nodeId = "ID09_NODE_CORE",
  onActionTrigger
}) => {
  const [hordeZombiesCount, setHordeZombiesCount] = useState(48); // Počet zombíkov v tesnom závese
  const [adrenalineLevelPct, setAdrenalineLevelPct] = useState(65); // Hladina biologického adrenalínu (%)
  const [gyroscopeLatencyMs, setGyroscopeLatencyMs] = useState(18); // Latencia mierenia / reflexu (ms)
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Tactical Combat Simulator (ID09) online.",
    "[STATUS] Spustený kitting engine pre zombieSergeant. Meriam odolnosť voči tlaku."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const horde = Number(hordeZombiesCount || 0);
    const adrena = Number(adrenalineLevelPct || 0);
    const latency = Number(gyroscopeLatencyMs || 0);

    const kitingPrecision = Math.max(10, Math.min(100, Math.round(100 - (horde * 0.4) - (latency * 1.2))));
    const dpsOutput = Math.round((horde * 145) / Math.max(1, latency * 0.1));
    const coldBloodIndex = Math.max(5, Math.min(100, Math.round(100 - (adrena * 0.7) - (latency * 0.8))));
    const stressTolerance = Math.min(100, Math.round((kitingPrecision * 0.5) + (coldBloodIndex * 0.5)));

    const isTargetAchieved = stressTolerance >= 85 && kitingPrecision >= 90 && coldBloodIndex >= 80;

    return { kitingPrecision, dpsOutput, coldBloodIndex, stressTolerance, isTargetAchieved };
  }, [hordeZombiesCount, adrenalineLevelPct, gyroscopeLatencyMs]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "PERFECT_KITE") {
      setGyroscopeLatencyMs(8);
      addLog("POVEL: Trajektória kitingu uzamknutá. Latencia gyroskopu stiahnutá na 8 ms.");
    } else if (actionName === "COLD_FOCUS") {
      setAdrenalineLevelPct(20);
      addLog("POVEL: Adrenalínový prepad potlačený. Tep stabilizovaný, chladnokrvnosť obnovená.");
    } else if (actionName === "NUKE_SWEEP") {
      setHordeZombiesCount(0);
      addLog("POVEL: Nuke odpálená. Bojový priestor vyčistený. Horda zlikvidovaná.");
    } else if (actionName === "RESET") {
      setHordeZombiesCount(48);
      setAdrenalineLevelPct(65);
      setGyroscopeLatencyMs(18);
      addLog("POVEL: Kalibrácia bojového simulátora resetovaná na štandardné zaťaženie.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#FF003C]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#FF003C]/20">
        <div className="flex items-center gap-2">
          <Target size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            TACTICAL COMBAT & STRESS TOLERANCE // ID09
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#FF003C]/15 hover:bg-[#FF003C]/25 text-[#FF003C] flex items-center gap-1 transition-all cursor-pointer border border-[#FF003C]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (BENCHMARK HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-rose-950/20 border-rose-500/40 text-rose-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#FF003C] shrink-0" /> : <AlertTriangle size={18} className="text-rose-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "SERGEANT TACTICAL MASTERY // PANIKA ELIMINOVANÁ" : "KRITICKÝ STRESOVÝ PRETLAK // RIZIKO KOLAPSU REFLEXU"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Tolerancia Stresu ≥ 85 % (Aktuálne: {metrics.stressTolerance} %) & Kiting Presnosť ≥ 90 % (Aktuálne: {metrics.kitingPrecision} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#FF003C]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#FF003C] uppercase text-xs border-b border-[#FF003C]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID09:
          </div>
          <p>• <strong>Horda v závese:</strong> Simulácia počtu útočiacich problémov alebo nepriateľov. Nad 50 hrozí obkľúčenie.</p>
          <p>• <strong>Adrenalín (%):</strong> Fyziologická reakcia tela. Tlačidlo <em>Chladný Focus</em> zrazí adrenalín a vráti chladnú hlavu.</p>
          <p>• <strong>Latencia reflexu:</strong> Čas odozvy medzi vnímaním hrozby a exekúciou. <em>Perfect Kite</em> zníži latenciu na 8 ms.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Preukázať toleranciu voči stresu nad 85 % a udržať kiting presnosť nad 90 % bez paniky.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Počet Cieľov v Horde</label>
          <input
            type="number"
            value={hordeZombiesCount}
            onChange={(e) => setHordeZombiesCount(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FF003C]/30 rounded px-2 py-1 text-sm text-[#FF003C] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Hladina Adrenalínu (%)</label>
          <input
            type="range"
            min="10"
            max="100"
            value={adrenalineLevelPct}
            onChange={(e) => setAdrenalineLevelPct(Number(e.target.value))}
            className="w-full accent-[#FF003C] cursor-pointer"
          />
          <div className="text-right text-[10px] text-[#FF003C] font-bold">{adrenalineLevelPct} %</div>
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Latencia Reflexu (ms)</label>
          <input
            type="number"
            value={gyroscopeLatencyMs}
            onChange={(e) => setGyroscopeLatencyMs(Math.max(5, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FF003C]/30 rounded px-2 py-1 text-sm text-[#FF003C] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF003C]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Kiting Presnosť</span>
          <span className={`text-sm sm:text-base font-black ${metrics.kitingPrecision >= 90 ? "text-[#FF003C]" : "text-amber-400"}`}>
            {metrics.kitingPrecision} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF003C]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Bojové DPS</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.dpsOutput} k/s</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF003C]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Chladnokrvnosť</span>
          <span className={`text-sm sm:text-base font-black ${metrics.coldBloodIndex >= 80 ? "text-emerald-400" : "text-rose-400"}`}>
            {metrics.coldBloodIndex} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF003C]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Tolerancia Stresu</span>
          <span className={`text-sm sm:text-base font-black ${metrics.stressTolerance >= 85 ? "text-emerald-400" : "text-amber-400"}`}>
            {metrics.stressTolerance} %
          </span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("PERFECT_KITE")}
          className="p-2 rounded-xl bg-[#FF003C]/10 hover:bg-[#FF003C]/20 border border-[#FF003C]/30 text-xs font-bold text-[#FF003C] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Crosshair size={14} /> Perfect Kite
        </button>
        <button
          onClick={() => handleAction("COLD_FOCUS")}
          className="p-2 rounded-xl bg-[#FF003C]/10 hover:bg-[#FF003C]/20 border border-[#FF003C]/30 text-xs font-bold text-[#FF003C] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldAlert size={14} /> Chladný Focus
        </button>
        <button
          onClick={() => handleAction("NUKE_SWEEP")}
          className="p-2 rounded-xl bg-[#FF003C]/10 hover:bg-[#FF003C]/20 border border-[#FF003C]/30 text-xs font-bold text-[#FF003C] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Flame size={14} /> Odpáliť Nuke
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#FF003C]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#FF003C]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#FF003C]">
            <Terminal size={12} /> DIAG_LOG_COMBAT_CONSOLE // REALTIME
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

export default Simulator_ID09;