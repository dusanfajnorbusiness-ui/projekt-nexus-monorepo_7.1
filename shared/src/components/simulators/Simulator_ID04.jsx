/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID04 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID04.jsx
// Dimenzia: ID04 | REVENUE-ARCHITECT [revenue-architect] // Farba: #FFAA00
// Status: 100% GROUNDED // VELOCITY OF MONEY & B2B REVENUE LEVERAGER
// ============================================================================

import React, { useState, useMemo } from "react";
import { Briefcase, TrendingUp, Zap, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, FileCheck } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID04 = ({
  themeColor = "#FFAA00",
  isModalView = false,
  nodeId = "ID04_NODE_CORE",
  onActionTrigger
}) => {
  const [b2bPackageValue, setB2bPackageValue] = useState(1500); // Hodnota balíka / licencie (€)
  const [funnelConversion, setFunnelConversion] = useState(12); // Konverzný pomer lievika (%)
  const [monthlyLeads, setMonthlyLeads] = useState(8); // Mesačný počet klientskych dopytov
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Revenue Architect Velocity Engine (ID04) online.",
    "[STATUS] Meriam rýchlosť peňazí a B2B škálovateľnosť bez predaja času."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const pkg = Number(b2bPackageValue || 0);
    const conv = Number(funnelConversion || 0);
    const leads = Number(monthlyLeads || 0);

    const closedDeals = Math.max(0, Math.round((leads * (conv / 100))));
    const mrrTrajectory = Math.round(closedDeals * pkg);
    const capitalVelocityDays = Math.max(3, Math.round(45 - (conv * 1.5) - (leads * 0.8)));
    const salesMargin = Math.min(95, Math.round(65 + (pkg > 1000 ? 20 : 5)));
    const architectHourlyRate = Math.round(mrrTrajectory / Math.max(1, (closedDeals * 15)));

    const isTargetAchieved = mrrTrajectory >= 1500 && capitalVelocityDays <= 14 && salesMargin >= 75;

    return { mrrTrajectory, capitalVelocityDays, salesMargin, architectHourlyRate, closedDeals, isTargetAchieved };
  }, [b2bPackageValue, funnelConversion, monthlyLeads]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "TROJAN_HORSE") {
      setFunnelConversion(25);
      addLog("POVEL: Trojan Horse signál vyslaný. Konverzia lievika poskočila na 25%.");
    } else if (actionName === "KAAS_LICENSE") {
      setB2bPackageValue(3500);
      addLog("POVEL: KaaS (Knowledge as a Service) aktivovaná. Hodnota B2B balíka = 3 500 €.");
    } else if (actionName === "CLOSE_DEAL") {
      setMonthlyLeads((prev) => prev + 5);
      addLog("POVEL: Klientsky dopyt potvrdený. Uzatváram prémiovú B2B licenciu.");
    } else if (actionName === "RESET") {
      setB2bPackageValue(1500);
      setFunnelConversion(12);
      setMonthlyLeads(8);
      addLog("POVEL: Revenue-Architect model resetovaný na východiskový stav.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#FFAA00]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#FFAA00]/20">
        <div className="flex items-center gap-2">
          <Briefcase size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            VELOCITY OF MONEY & B2B REVENUE LEVERAGER // ID04
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#FFAA00]/15 hover:bg-[#FFAA00]/25 text-[#FFAA00] flex items-center gap-1 transition-all cursor-pointer border border-[#FFAA00]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (TARGET HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-amber-950/20 border-amber-500/40 text-amber-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#FFAA00] shrink-0" /> : <AlertTriangle size={18} className="text-amber-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "B2B LEVERAGE AKTÍVNA // ŠKÁLOVATEĽNÝ PRÚD KAPITÁLU" : "NÍZKA OBRÁTKA KAPITÁLU // VYŽADUJE ŠTANDARD V20"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: MRR Trajektória ≥ 1 500 € (Aktuálne: {metrics.mrrTrajectory} €) & Obrátka kapitálu ≤ 14 dní (Aktuálne: {metrics.capitalVelocityDays} dní).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#FFAA00]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#FFAA00] uppercase text-xs border-b border-[#FFAA00]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID04:
          </div>
          <p>• <strong>Hodnota balíka (€):</strong> Cena za B2B licenciu alebo klientsky audit. Cieľom nie je predávať hodiny, ale hotové digitálne aktíva.</p>
          <p>• <strong>Konverzia (%):</strong> Účinnosť tvojho prezentačného lievika. <em>Trojan Horse</em> zvýši konverziu na 25 % vďaka bezkonkurenčnému auditu.</p>
          <p>• <strong>Obrátka kapitálu:</strong> Čas v dňoch od oslovenia klienta po pripísanie platby na účet.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Prekročiť mesačnú trajektóriu 1 500 € a stlačiť dobu uzatvorenia obchodu pod 14 dní.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Hodnota Balíka / Licencie (€)</label>
          <input
            type="number"
            value={b2bPackageValue}
            onChange={(e) => setB2bPackageValue(Math.max(100, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FFAA00]/30 rounded px-2 py-1 text-sm text-[#FFAA00] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Konverzný Pomer (%)</label>
          <input
            type="range"
            min="1"
            max="50"
            value={funnelConversion}
            onChange={(e) => setFunnelConversion(Number(e.target.value))}
            className="w-full accent-[#FFAA00] cursor-pointer"
          />
          <div className="text-right text-[10px] text-[#FFAA00] font-bold">{funnelConversion} %</div>
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Mesačné Dopyty (Leads)</label>
          <input
            type="number"
            value={monthlyLeads}
            onChange={(e) => setMonthlyLeads(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FFAA00]/30 rounded px-2 py-1 text-sm text-[#FFAA00] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFAA00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">MRR Trajektória</span>
          <span className={`text-sm sm:text-base font-black ${metrics.mrrTrajectory >= 1500 ? "text-[#FFAA00]" : "text-zinc-300"}`}>
            {metrics.mrrTrajectory} €/mes
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFAA00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Obrátka Kapitálu</span>
          <span className={`text-sm sm:text-base font-black ${metrics.capitalVelocityDays <= 14 ? "text-emerald-400" : "text-amber-400"}`}>
            {metrics.capitalVelocityDays} dní
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFAA00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Predajná Marža</span>
          <span className="text-sm sm:text-base font-black text-[#FFAA00]">{metrics.salesMargin} %</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FFAA00]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Hodnota Času Architekta</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.architectHourlyRate} €/h</span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("TROJAN_HORSE")}
          className="p-2 rounded-xl bg-[#FFAA00]/10 hover:bg-[#FFAA00]/20 border border-[#FFAA00]/30 text-xs font-bold text-[#FFAA00] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Zap size={14} /> Trojan Horse
        </button>
        <button
          onClick={() => handleAction("KAAS_LICENSE")}
          className="p-2 rounded-xl bg-[#FFAA00]/10 hover:bg-[#FFAA00]/20 border border-[#FFAA00]/30 text-xs font-bold text-[#FFAA00] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <FileCheck size={14} /> KaaS Licencia
        </button>
        <button
          onClick={() => handleAction("CLOSE_DEAL")}
          className="p-2 rounded-xl bg-[#FFAA00]/10 hover:bg-[#FFAA00]/20 border border-[#FFAA00]/30 text-xs font-bold text-[#FFAA00] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <TrendingUp size={14} /> Uzavrieť Deal
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#FFAA00]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#FFAA00]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#FFAA00]">
            <Terminal size={12} /> DIAG_LOG_REVENUE_CONSOLE // REALTIME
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

export default Simulator_ID04;