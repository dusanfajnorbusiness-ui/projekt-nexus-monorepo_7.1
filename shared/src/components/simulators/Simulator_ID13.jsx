/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID13 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID13.jsx
// Dimenzia: ID13 | NEXUS-HABITS [nexus-habits] // Farba: #00008B
// Status: 100% GROUNDED // CIRCADIAN BOOT & HABIT STACKING ENGINE
// ============================================================================

import React, { useState, useMemo } from "react";
import { Sunrise, Droplets, CheckSquare, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, Zap } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID13 = ({
  themeColor = "#4169E1", // Prispôsobené pre čitateľnosť textu z tmavej navy
  isModalView = false,
  nodeId = "ID13_NODE_CORE",
  onActionTrigger
}) => {
  const [bootTimeHour, setBootTimeHour] = useState(4.0); // Čas ranného budenia (04:00)
  const [coldShowerDurationSec, setColdShowerDurationSec] = useState(120); // Dĺžka ľadovej sprchy (sekundy)
  const [habitStreakDays, setHabitStreakDays] = useState(45); // Šnúra neprerušených dní v návykoch
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Circadian Boot Engine (ID13) online.",
    "[STATUS] Monitorujem 04:00 ranný štart. Žiadne odkladanie budíka."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const bHour = Number(bootTimeHour || 0);
    const shower = Number(coldShowerDurationSec || 0);
    const streak = Number(habitStreakDays || 0);

    const bootMomentum = Math.min(100, Math.max(10, Math.round(100 - (Math.max(0, bHour - 4) * 18) + (shower * 0.08))));
    const procrastinationRisk = Math.min(100, Math.max(2, Math.round((Math.max(0, bHour - 5) * 20) + (100 - bootMomentum) * 0.4 - (streak * 0.2))));
    const dopaminergicReset = Math.min(100, Math.round((shower / 120) * 50 + (streak * 0.5)));
    const circadianConsistency = Math.min(100, Math.round(70 + (streak * 0.4) - (Math.abs(bHour - 4) * 10)));

    const isTargetAchieved = bootMomentum >= 90 && procrastinationRisk <= 10 && circadianConsistency >= 85;

    return { bootMomentum, procrastinationRisk, dopaminergicReset, circadianConsistency, isTargetAchieved };
  }, [bootTimeHour, coldShowerDurationSec, habitStreakDays]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "BOOT_0400") {
      setBootTimeHour(4.0);
      addLog("POVEL: Budík o 04:00 potvrdený. Okamžité vstávanie. Nulový snooze.");
    } else if (actionName === "ICE_SHOCK") {
      setColdShowerDurationSec(180);
      addLog("POVEL: 3-minútová ľadová sprcha dokončená. Dopamínový baseline navýšený o 250%.");
    } else if (actionName === "KILL_SLOTH") {
      setHabitStreakDays((prev) => prev + 7);
      addLog("POVEL: Prokrastinácia zlikvidovaná. Reťaz návykov predĺžená o 7 dní.");
    } else if (actionName === "RESET") {
      setBootTimeHour(4.0);
      setColdShowerDurationSec(120);
      setHabitStreakDays(45);
      addLog("POVEL: Kalibrácia Nexus-Habits resetovaná na východiskové hodnoty.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#4169E1]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#4169E1]/20">
        <div className="flex items-center gap-2">
          <Sunrise size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            CIRCADIAN BOOT & HABIT STACKING // ID13
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#4169E1]/15 hover:bg-[#4169E1]/25 text-[#4169E1] flex items-center gap-1 transition-all cursor-pointer border border-[#4169E1]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (TARGET HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-blue-950/20 border-blue-500/40 text-blue-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#4169E1] shrink-0" /> : <AlertTriangle size={18} className="text-blue-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "04:00 CIRKADIÁNNY BOOT DOKONALÝ // IMUNITA VOČI PROKRASTINÁCII" : "NESKORÝ NÁBEH // RIZIKO STRATY OPERAČNÉHO MOMENTA"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Sila Nábehu ≥ 90 % (Aktuálne: {metrics.bootMomentum} %) & Prokrastinácia ≤ 10 % (Aktuálne: {metrics.procrastinationRisk} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#4169E1]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#4169E1] uppercase text-xs border-b border-[#4169E1]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID13:
          </div>
          <p>• <strong>Čas budenia (04:00):</strong> Zlatý štandard Architekta. Ráno medzi 04:00 a 07:00 patrí hlbokej práci bez vyrušení.</p>
          <p>• <strong>Ľadová sprcha (s):</strong> Okamžitý reset nervovej sústavy a zdvihnutie dopamínu bez chemických stimulantov.</p>
          <p>• <strong>Šnúra dní (Streak):</strong> Psychologická hybnosť. Každý ďalší deň buduje neotrasiteľnú disciplínu.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Udržať silu nábehu nad 90 % a znížiť riziko prokrastinácie pod 10 %.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Čas Ranného Budenia (Hodina)</label>
          <input
            type="number"
            step="0.5"
            value={bootTimeHour}
            onChange={(e) => setBootTimeHour(Math.max(3, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#4169E1]/30 rounded px-2 py-1 text-sm text-[#4169E1] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Dĺžka Ľadovej Sprchy (sekundy)</label>
          <input
            type="number"
            value={coldShowerDurationSec}
            onChange={(e) => setColdShowerDurationSec(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#4169E1]/30 rounded px-2 py-1 text-sm text-[#4169E1] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Reťaz Dní bez Prerušenia (Dni)</label>
          <input
            type="number"
            value={habitStreakDays}
            onChange={(e) => setHabitStreakDays(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#4169E1]/30 rounded px-2 py-1 text-sm text-[#4169E1] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#4169E1]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Sila Nábehu</span>
          <span className={`text-sm sm:text-base font-black ${metrics.bootMomentum >= 90 ? "text-emerald-400" : "text-amber-400"}`}>
            {metrics.bootMomentum} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#4169E1]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Riziko Prokrastinácie</span>
          <span className={`text-sm sm:text-base font-black ${metrics.procrastinationRisk <= 10 ? "text-emerald-400" : "text-rose-400"}`}>
            {metrics.procrastinationRisk} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#4169E1]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Dopamínový Reset</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.dopaminergicReset} %</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#4169E1]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Konzistencia</span>
          <span className="text-sm sm:text-base font-black text-[#4169E1]">{metrics.circadianConsistency} %</span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("BOOT_0400")}
          className="p-2 rounded-xl bg-[#4169E1]/10 hover:bg-[#4169E1]/20 border border-[#4169E1]/30 text-xs font-bold text-[#4169E1] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Sunrise size={14} /> Boot 04:00
        </button>
        <button
          onClick={() => handleAction("ICE_SHOCK")}
          className="p-2 rounded-xl bg-[#4169E1]/10 hover:bg-[#4169E1]/20 border border-[#4169E1]/30 text-xs font-bold text-[#4169E1] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Droplets size={14} /> Ľadový Šok
        </button>
        <button
          onClick={() => handleAction("KILL_SLOTH")}
          className="p-2 rounded-xl bg-[#4169E1]/10 hover:bg-[#4169E1]/20 border border-[#4169E1]/30 text-xs font-bold text-[#4169E1] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Zap size={14} /> +7 Dní Šnúra
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#4169E1]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#4169E1]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#4169E1]">
            <Terminal size={12} /> DIAG_LOG_HABITS_CONSOLE // REALTIME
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

export default Simulator_ID13;