/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID03 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID03.jsx
// Dimenzia: ID03 | CASH-ENGINE [cash-engine] // Farba: #FFD700
// Status: 100% GROUNDED // ZERO-SUM CASH RUNWAY & DEBT DEFRAGMENTER
// ============================================================================

import React, { useState, useMemo } from "react";
import { DollarSign, ShieldAlert, TrendingDown, RefreshCw, Terminal, CheckSquare, HelpCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID03 = ({
  themeColor = "#FFD700",
  isModalView = false,
  nodeId = "ID03_NODE_CORE",
  onActionTrigger
}) => {
  const [fixedPension, setFixedPension] = useState(530);
  const [houseOverhead, setHouseOverhead] = useState(250);
  const [debtRepayment, setDebtRepayment] = useState(150);
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Cash-Engine Zero-Sum Auditor (ID03) spustený.",
    "[STATUS] Kontrolujem pravidlo +1 € a likvidáciu dlhovej záťaže."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const pension = Number(fixedPension || 0);
    const overhead = Number(houseOverhead || 0);
    const debt = Number(debtRepayment || 0);

    const netBalance = pension - overhead - debt;
    const runwayDays = Math.round((Math.max(1, netBalance) / (overhead / 30)));
    const debtPressure = Math.min(100, Math.round((debt / Math.max(1, pension)) * 100));
    const isTargetAchieved = netBalance >= 1; // Pravidlo +1 €

    return { netBalance, runwayDays, debtPressure, isTargetAchieved };
  }, [fixedPension, houseOverhead, debtRepayment]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "LOCK_LOW_VOLTAGE") {
      setHouseOverhead(190);
      addLog("POVEL: Low-voltage energetický režim. Réžia domu znížená na 190 €.");
    } else if (actionName === "PENSION_13_BYPASS") {
      setDebtRepayment((prev) => prev + 100);
      addLog("POVEL: 13. dôchodok aplikovaný. Zrýchlený odpis dlhovej istiny o +100 €.");
    } else if (actionName === "ZERO_SUM_RULE") {
      addLog(`POVEL: Overené pravidlo +1 €. Aktuálny čistý prúd: +${metrics.netBalance} €.`);
    } else if (actionName === "RESET") {
      setFixedPension(530);
      setHouseOverhead(250);
      setDebtRepayment(150);
      addLog("POVEL: Kalibrácia Cash-Engine resetovaná na východiskové toky.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#FFD700]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#FFD700]/20">
        <div className="flex items-center gap-2">
          <DollarSign size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            ZERO-SUM CASH RUNWAY & DEBT DEFRAGMENTER // ID03
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#FFD700]/15 hover:bg-[#FFD700]/25 text-[#FFD700] flex items-center gap-1 transition-all cursor-pointer border border-[#FFD700]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (BENCHMARK HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-rose-950/20 border-rose-500/40 text-rose-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#FFD700] shrink-0" /> : <AlertTriangle size={18} className="text-rose-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "PRAVIDLO +1 € SPLNENÉ // ZERO-SUM SURPLUS STABILNÝ" : "FINANČNÝ DEFICIT // SKAFANDER KRVÁCA KAPITÁL"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Čistý Zostatok ≥ +1.00 € (Aktuálne: {metrics.netBalance} €) & Runway ≥ 30 dní (Aktuálne: {metrics.runwayDays} dní).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#FFD700]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#FFD700] uppercase text-xs border-b border-[#FFD700]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID03:
          </div>
          <p>• <strong>Garantovaný príjem:</strong> Pevný základ (invalidný dôchodok 530 €), ktorý kupuje 100 % tvojho času.</p>
          <p>• <strong>Réžia domu:</strong> Náklady na teplo, vodu, elektrinu. Tlačidlo <em>Low-Voltage</em> zníži spotrebu na úsporné minimum.</p>
          <p>• <strong>Splátka dlhu:</strong> Mesačný odpis istiny. <em>13. Dôchodok</em> urýchli splatenie a zníži dlhový tlak.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Udržať zostatok minimálne na +1 € (Zero-Sum pravidlo) a nepadnúť do mínusu pred príchodom ďalšieho cyklu.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Garantovaný Príjem (€/mes)</label>
          <input
            type="number"
            value={fixedPension}
            onChange={(e) => setFixedPension(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FFD700]/30 rounded px-2 py-1 text-sm text-[#FFD700] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Réžia Domu / Fixné (€/mes)</label>
          <input
            type="number"
            value={houseOverhead}
            onChange={(e) => setHouseOverhead(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FFD700]/30 rounded px-2 py-1 text-sm text-[#FFD700] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Splátka Dlhu (€/mes)</label>
          <input
            type="number"
            value={debtRepayment}
            onChange={(e) => setDebtRepayment(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FFD700]/30 rounded px-2 py-1 text-sm text-[#FFD700] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFD700]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Čistý Zostatok</span>
          <span className={`text-sm sm:text-base font-black ${metrics.netBalance >= 1 ? "text-[#FFD700]" : "text-rose-400"}`}>
            {metrics.netBalance} €
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFD700]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Bezpečný Runway</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.runwayDays} dní</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFD700]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Tlak Dlhovej Záťaže</span>
          <span className="text-sm sm:text-base font-black text-amber-400">{metrics.debtPressure} %</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFD700]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Zero-Sum Stav</span>
          <span className={`text-sm sm:text-base font-black ${metrics.isTargetAchieved ? "text-[#FFD700]" : "text-rose-400"}`}>
            {metrics.isTargetAchieved ? "SPLNENÉ" : "DEFICIT"}
          </span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("LOCK_LOW_VOLTAGE")}
          className="p-2 rounded-xl bg-[#FFD700]/10 hover:bg-[#FFD700]/20 border border-[#FFD700]/30 text-xs font-bold text-[#FFD700] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <TrendingDown size={14} /> Low-Voltage
        </button>
        <button
          onClick={() => handleAction("PENSION_13_BYPASS")}
          className="p-2 rounded-xl bg-[#FFD700]/10 hover:bg-[#FFD700]/20 border border-[#FFD700]/30 text-xs font-bold text-[#FFD700] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldAlert size={14} /> 13. Dôchodok
        </button>
        <button
          onClick={() => handleAction("ZERO_SUM_RULE")}
          className="p-2 rounded-xl bg-[#FFD700]/10 hover:bg-[#FFD700]/20 border border-[#FFD700]/30 text-xs font-bold text-[#FFD700] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <CheckSquare size={14} /> Overiť +1 €
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#FFD700]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#FFD700]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#FFD700]">
            <Terminal size={12} /> DIAG_LOG_CASH_CONSOLE // REALTIME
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

export default Simulator_ID03;