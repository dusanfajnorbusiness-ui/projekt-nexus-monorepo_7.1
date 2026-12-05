/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID15 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID15.jsx
// Dimenzia: ID15 | DEATH-CORE [death-core] // Farba: #8A8A8A
// Status: 100% GROUNDED // TERMINAL CLOCK & MEMENTO MORI ANALYZER
// ============================================================================

import React, { useState, useMemo } from "react";
import { Skull, Clock, Hourglass, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, Flame } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID15 = ({
  themeColor = "#8A8A8A",
  isModalView = false,
  nodeId = "ID15_NODE_CORE",
  onActionTrigger
}) => {
  const [currentAgeYears, setCurrentAgeYears] = useState(36); // Aktuálny biologický vek avatara
  const [expectedLifespanYears, setExpectedLifespanYears] = useState(80); // Predpokladaná dĺžka behu skafandra
  const [wastedHoursDaily, setWastedHoursDaily] = useState(1.5); // Hodiny stratené v bezvýznamných činnostiach
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Death-Core Terminal Clock (ID15) aktívny.",
    "[STATUS] Memento Mori zapnuté. Každá sekunda je nevratný hardvérový výdaj."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const age = Number(currentAgeYears || 0);
    const life = Number(expectedLifespanYears || 0);
    const wasted = Number(wastedHoursDaily || 0);

    const remainingYears = Math.max(0, life - age);
    const remainingDays = Math.round(remainingYears * 365.25);
    const wastedDaysTrajectory = Math.round((wasted / 24) * remainingDays);
    const radicalPresence = Math.min(100, Math.max(10, Math.round(100 - (wasted * 15))));
    const essentialPurityScore = Math.min(100, Math.round(radicalPresence * 0.9 + (remainingDays > 0 ? 10 : 0)));

    const isTargetAchieved = radicalPresence >= 90 && wasted <= 0.5 && essentialPurityScore >= 95;

    return { remainingDays, wastedDaysTrajectory, radicalPresence, essentialPurityScore, remainingYears, isTargetAchieved };
  }, [currentAgeYears, expectedLifespanYears, wastedHoursDaily]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "MEMENTO_MORI") {
      setWastedHoursDaily(0);
      addLog("POVEL: Memento Mori blesk. Uvedomenie si smrti. Plytvanie časom = 0.");
    } else if (actionName === "CUT_TRIVIAL") {
      setWastedHoursDaily(0.5);
      addLog("POVEL: Triviálne rozptýlenia odrezané. Zostáva len to, čo má večnú hodnotu.");
    } else if (actionName === "AMOR_FATI") {
      addLog("POVEL: Amor Fati aktivovaný. Plné prijatie osudu a okamihu Teraz.");
    } else if (actionName === "RESET") {
      setCurrentAgeYears(36);
      setExpectedLifespanYears(80);
      setWastedHoursDaily(1.5);
      addLog("POVEL: Kalibrácia Death-Core resetovaná na východiskové hodnoty.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#8A8A8A]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#8A8A8A]/20">
        <div className="flex items-center gap-2">
          <Skull size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            TERMINAL CLOCK & MEMENTO MORI // ID15
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#8A8A8A]/15 hover:bg-[#8A8A8A]/25 text-[#8A8A8A] flex items-center gap-1 transition-all cursor-pointer border border-[#8A8A8A]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (TARGET HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-zinc-900 border-zinc-700 text-zinc-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#8A8A8A] shrink-0" /> : <AlertTriangle size={18} className="text-zinc-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "MEMENTO MORI V PROTOKOLE // NULOVÉ PLYTVANIE DŇAMI" : "ZBYTKOVÉ PLYTVANIE ČASOM // KAŽDÝ DEŇ SA ODPOČÍTAVA"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Radikálna Prítomnosť ≥ 90 % (Aktuálne: {metrics.radicalPresence} %) & Stratené hodiny ≤ 0.5 h (Aktuálne: {wastedHoursDaily} h).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#8A8A8A]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#8A8A8A] uppercase text-xs border-b border-[#8A8A8A]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID15:
          </div>
          <p>• <strong>Vek avatara:</strong> Počet rokov, ktoré už skafander strávil v matrixe.</p>
          <p>• <strong>Zostávajúce dni:</strong> Reálny fyzický odpočet. Pripomienka konečnosti likviduje akýkoľvek strach či váhanie.</p>
          <p>• <strong>Stratené hodiny:</strong> Čas venovaný nezmyselným hádkam, bezcieľnemu scrollovaniu či pochybnostiam.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Prebudiť radikálnu prítomnosť nad 90 % a stlačiť plytvanie pod 30 minút denne.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Aktuálny Vek (Roky)</label>
          <input
            type="number"
            value={currentAgeYears}
            onChange={(e) => setCurrentAgeYears(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#8A8A8A]/30 rounded px-2 py-1 text-sm text-[#8A8A8A] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Predpokladaný Dožitý Vek</label>
          <input
            type="number"
            value={expectedLifespanYears}
            onChange={(e) => setExpectedLifespanYears(Math.max(currentAgeYears, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#8A8A8A]/30 rounded px-2 py-1 text-sm text-[#8A8A8A] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Stratené Hodiny Denne (h)</label>
          <input
            type="number"
            step="0.5"
            value={wastedHoursDaily}
            onChange={(e) => setWastedHoursDaily(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#8A8A8A]/30 rounded px-2 py-1 text-sm text-zinc-300 font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#8A8A8A]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Zostávajúce Dni</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.remainingDays} dní</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#8A8A8A]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Stratené Dni Života</span>
          <span className="text-sm sm:text-base font-black text-rose-400">{metrics.wastedDaysTrajectory} dní</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#8A8A8A]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Radikálna Prítomnosť</span>
          <span className={`text-sm sm:text-base font-black ${metrics.radicalPresence >= 90 ? "text-emerald-400" : "text-amber-400"}`}>
            {metrics.radicalPresence} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#8A8A8A]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Esenciálna Čistota</span>
          <span className="text-sm sm:text-base font-black text-[#8A8A8A]">{metrics.essentialPurityScore} %</span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("MEMENTO_MORI")}
          className="p-2 rounded-xl bg-[#8A8A8A]/10 hover:bg-[#8A8A8A]/20 border border-[#8A8A8A]/30 text-xs font-bold text-[#8A8A8A] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Skull size={14} /> Memento Mori
        </button>
        <button
          onClick={() => handleAction("CUT_TRIVIAL")}
          className="p-2 rounded-xl bg-[#8A8A8A]/10 hover:bg-[#8A8A8A]/20 border border-[#8A8A8A]/30 text-xs font-bold text-[#8A8A8A] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Hourglass size={14} /> Odrezať Balast
        </button>
        <button
          onClick={() => handleAction("AMOR_FATI")}
          className="p-2 rounded-xl bg-[#8A8A8A]/10 hover:bg-[#8A8A8A]/20 border border-[#8A8A8A]/30 text-xs font-bold text-[#8A8A8A] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Flame size={14} /> Amor Fati
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#8A8A8A]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#8A8A8A]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#8A8A8A]">
            <Terminal size={12} /> DIAG_LOG_DEATH_CONSOLE // REALTIME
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

export default Simulator_ID15;