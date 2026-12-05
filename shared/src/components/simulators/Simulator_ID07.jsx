/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID07 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID07.jsx
// Dimenzia: ID07 | SKILLS-TREE [skills-tree] // Farba: #8A2BE2
// Status: 100% GROUNDED // COMPETENCY STACK & SURGICAL DEBUGGER
// ============================================================================

import React, { useState, useMemo } from "react";
import { Award, Code2, Scissors, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID07 = ({
  themeColor = "#8A2BE2",
  isModalView = false,
  nodeId = "ID07_NODE_CORE",
  onActionTrigger
}) => {
  const [frontendMastery, setFrontendMastery] = useState(85); // React / Tailwind / Vite zručnosť (%)
  const [debugSpeedMinutes, setDebugSpeedMinutes] = useState(20); // Rýchlosť lokalizácie a opravy chyby (min)
  const [activeComponentsCount, setActiveComponentsCount] = useState(45); // Počet udržiavaných monorepo komponentov
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Surgical Debugger & Skills Matrix (ID07) pripravený.",
    "[STATUS] Kontrolujem defenzívne string wrapy a čistotu importov."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const mastery = Number(frontendMastery || 0);
    const speed = Number(debugSpeedMinutes || 0);
    const comps = Number(activeComponentsCount || 0);

    const v20CodePurity = Math.min(100, Math.round((mastery * 0.8) + (100 - speed * 1.5) * 0.2));
    const dependencyIndex = Math.max(5, Math.round(40 - (mastery * 0.3)));
    const slaDeliveryDays = Math.max(1, Math.round((speed * 0.1) + (comps * 0.02)));
    const architecturalPrecision = Math.min(100, Math.round(mastery * 0.95));

    const isTargetAchieved = v20CodePurity >= 90 && dependencyIndex <= 15 && slaDeliveryDays <= 2;

    return { v20CodePurity, dependencyIndex, slaDeliveryDays, architecturalPrecision, isTargetAchieved };
  }, [frontendMastery, debugSpeedMinutes, activeComponentsCount]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "STRIP_BLOAT") {
      setDebugSpeedMinutes(5);
      addLog("POVEL: Balast z kódu odstránený. Čas na debug stlačený na 5 minút.");
    } else if (actionName === "DEFENSIVE_WRAP") {
      setFrontendMastery(98);
      addLog("POVEL: Defenzívne String(val || '') obaly nasadené naprieč monorepom.");
    } else if (actionName === "MICRO_DIFF") {
      addLog("POVEL: Mikro-diff s 2-3 riadkami vodítok vygenerovaný. Nulové riziko kolízie.");
    } else if (actionName === "RESET") {
      setFrontendMastery(85);
      setDebugSpeedMinutes(20);
      setActiveComponentsCount(45);
      addLog("POVEL: Kalibrácia Skills-Tree resetovaná na východiskové parametre.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#8A2BE2]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#8A2BE2]/20">
        <div className="flex items-center gap-2">
          <Award size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            COMPETENCY STACK & SURGICAL DEBUGGER // ID07
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#8A2BE2]/15 hover:bg-[#8A2BE2]/25 text-[#8A2BE2] flex items-center gap-1 transition-all cursor-pointer border border-[#8A2BE2]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (TARGET HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-amber-950/20 border-amber-500/40 text-amber-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#8A2BE2] shrink-0" /> : <AlertTriangle size={18} className="text-amber-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "NADŠTANDARD V20 SPLNENÝ // SENIOR CHIRURGIA STABILNÁ" : "DETEGOVANÝ KÓDOVÝ BALAST // POTREBNÁ REFRAKCIA"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Čistota V20 ≥ 90 % (Aktuálne: {metrics.v20CodePurity} %) & Závislosť ≤ 15 % (Aktuálne: {metrics.dependencyIndex} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#8A2BE2]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#8A2BE2] uppercase text-xs border-b border-[#8A2BE2]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID07:
          </div>
          <p>• <strong>Front-end Mastery (%):</strong> Skúsenosť s čistým Reactom bez bloated knižníc. Znižuje index závislosti.</p>
          <p>• <strong>Rýchlosť opravy:</strong> Čas v minútach na vyriešenie bugu. Tlačidlo <em>Ostrániť Balast</em> zrýchli opravu na 5 minút.</p>
          <p>• <strong>Defenzívny Wrap:</strong> Ochrana reťazcov pred `TypeError: undefined is not a function`. Garantuje 98% stabilitu.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Dosiahnuť V20 čistotu nad 90 % a SLA dodania do 2 dní.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Front-end Mastery (%)</label>
          <input
            type="range"
            min="50"
            max="100"
            value={frontendMastery}
            onChange={(e) => setFrontendMastery(Number(e.target.value))}
            className="w-full accent-[#8A2BE2] cursor-pointer"
          />
          <div className="text-right text-[10px] text-[#8A2BE2] font-bold">{frontendMastery} %</div>
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Rýchlosť Opravy Chyby (min)</label>
          <input
            type="number"
            value={debugSpeedMinutes}
            onChange={(e) => setDebugSpeedMinutes(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#8A2BE2]/30 rounded px-2 py-1 text-sm text-[#8A2BE2] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Počet Monorepo Komponentov</label>
          <input
            type="number"
            value={activeComponentsCount}
            onChange={(e) => setActiveComponentsCount(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#8A2BE2]/30 rounded px-2 py-1 text-sm text-[#8A2BE2] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#8A2BE2]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Čistota Kódu V20</span>
          <span className={`text-sm sm:text-base font-black ${metrics.v20CodePurity >= 90 ? "text-[#8A2BE2]" : "text-amber-400"}`}>
            {metrics.v20CodePurity} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#8A2BE2]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Index Závislosti</span>
          <span className={`text-sm sm:text-base font-black ${metrics.dependencyIndex <= 15 ? "text-emerald-400" : "text-rose-400"}`}>
            {metrics.dependencyIndex} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#8A2BE2]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">SLA Dodania</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.slaDeliveryDays} dni</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#8A2BE2]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Presnosť Architektúry</span>
          <span className="text-sm sm:text-base font-black text-[#8A2BE2]">{metrics.architecturalPrecision} %</span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("STRIP_BLOAT")}
          className="p-2 rounded-xl bg-[#8A2BE2]/10 hover:bg-[#8A2BE2]/20 border border-[#8A2BE2]/30 text-xs font-bold text-[#8A2BE2] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Scissors size={14} /> Odstrániť Balast
        </button>
        <button
          onClick={() => handleAction("DEFENSIVE_WRAP")}
          className="p-2 rounded-xl bg-[#8A2BE2]/10 hover:bg-[#8A2BE2]/20 border border-[#8A2BE2]/30 text-xs font-bold text-[#8A2BE2] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldCheck size={14} /> Defenzívny Wrap
        </button>
        <button
          onClick={() => handleAction("MICRO_DIFF")}
          className="p-2 rounded-xl bg-[#8A2BE2]/10 hover:bg-[#8A2BE2]/20 border border-[#8A2BE2]/30 text-xs font-bold text-[#8A2BE2] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Code2 size={14} /> Mikro-Diff
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#8A2BE2]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#8A2BE2]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#8A2BE2]">
            <Terminal size={12} /> DIAG_LOG_SKILLS_CONSOLE // REALTIME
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

export default Simulator_ID07;