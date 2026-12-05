/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID10 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID10.jsx
// Dimenzia: ID10 | NONIDENTITY-CORE [nonidentity-core] // Farba: #0044FF
// Status: 100% GROUNDED // LOCALHOST ISOLATION & 1% CPU SILENCE MONITOR
// ============================================================================

import React, { useState, useMemo } from "react";
import { Home, WifiOff, Wind, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, Eye } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID10 = ({
  themeColor = "#0044FF",
  isModalView = false,
  nodeId = "ID10_NODE_CORE",
  onActionTrigger
}) => {
  const [offlineHoursDaily, setOfflineHoursDaily] = useState(4); // Hodiny s odpojeným internetom
  const [ambientNoiseDb, setAmbientNoiseDb] = useState(25); // Hladina fyzického hluku v dome (dB)
  const [wuWeiMinutesDaily, setWuWeiMinutesDaily] = useState(90); // Čas v čistom Bytí bez úloh (min)
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Localhost 1% CPU Silence Monitor (ID10) spustený.",
    "[STATUS] Habitat Tichého Svedka stabilizovaný. Odpájame sociálne masky."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const offline = Number(offlineHoursDaily || 0);
    const noise = Number(ambientNoiseDb || 0);
    const wuwei = Number(wuWeiMinutesDaily || 0);

    const wuWeiFlow = Math.min(100, Math.round((offline * 10) + (wuwei * 0.4) - (noise * 0.5)));
    const cpuIdlePct = Math.max(1, Math.round(15 - (offline * 2) - (wuwei * 0.05))); // Cieľ je 1%
    const mentalSilenceDb = Math.max(5, Math.round(noise + 15 - (wuwei * 0.2)));
    const presenceStrength = Math.min(100, Math.round((offline * 12) + (wuwei * 0.35)));

    const isTargetAchieved = cpuIdlePct === 1 && wuWeiFlow >= 85 && ambientNoiseDb <= 20;

    return { wuWeiFlow, cpuIdlePct, mentalSilenceDb, presenceStrength, isTargetAchieved };
  }, [offlineHoursDaily, ambientNoiseDb, wuWeiMinutesDaily]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "UNPLUG_MATRIX") {
      setOfflineHoursDaily(8);
      addLog("POVEL: Káble vytrhnuté. 8 hodín úplného offline pokoja v dome.");
    } else if (actionName === "WU_WEI_FLOW") {
      setWuWeiMinutesDaily(180);
      addLog("POVEL: Wu-Wei aktivované. Konanie nekonaním. Vypnutá akákoľvek snaha niečo dokazovať.");
    } else if (actionName === "MUTE_HABITAT") {
      setAmbientNoiseDb(12);
      addLog("POVEL: Absolútne ticho 105-ročného domu. Okolitý hluk znížený na 12 dB.");
    } else if (actionName === "RESET") {
      setOfflineHoursDaily(4);
      setAmbientNoiseDb(25);
      setWuWeiMinutesDaily(90);
      addLog("POVEL: Kalibrácia Localhostu resetovaná na štandardné domáce hodnoty.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#0044FF]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#0044FF]/20">
        <div className="flex items-center gap-2">
          <Home size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            LOCALHOST ISOLATION & 1% CPU MONITOR // ID10
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#0044FF]/15 hover:bg-[#0044FF]/25 text-[#0044FF] flex items-center gap-1 transition-all cursor-pointer border border-[#0044FF]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (BENCHMARK HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-blue-950/20 border-blue-500/40 text-blue-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#0044FF] shrink-0" /> : <AlertTriangle size={18} className="text-blue-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "1% CPU DOSIAHNUTÉ // ABSOLÚTNE BYTIE & WU-WEI STABILNÉ" : "LOCAL HOST STÁLE AKTÍVNY // ZBYTKOVÉ EMOCIONÁLNE TRENIE"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: CPU Voľnobeh = 1 % (Aktuálne: {metrics.cpuIdlePct} %) & Wu-Wei Flow ≥ 85 % (Aktuálne: {metrics.wuWeiFlow} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#0044FF]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#0044FF] uppercase text-xs border-b border-[#0044FF]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID10:
          </div>
          <p>• <strong>Offline hodiny:</strong> Čas kedy je router vypnutý. Umožňuje Skafandru prejsť z role riešiteľa do tichého Bytia.</p>
          <p>• <strong>Okolitý hluk (dB):</strong> Akustický profil domova v Trnave. Hodnoty pod 20 dB garantujú regeneráciu nervovej sústavy.</p>
          <p>• <strong>Wu-Wei (minúty):</strong> Čas bez plánovania a cieľov (obyčajné varenie, čaj, sedenie v záhrade).</p>
          <p>• <strong>Očakávaný cieľ:</strong> Dosiahnuť presne 1 % vyťaženia biologického procesora pri Wu-Wei nad 85 %.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Offline Čas Denne (h)</label>
          <input
            type="number"
            value={offlineHoursDaily}
            onChange={(e) => setOfflineHoursDaily(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#0044FF]/30 rounded px-2 py-1 text-sm text-[#0044FF] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Okolitý Fyzický Hluk (dB)</label>
          <input
            type="number"
            value={ambientNoiseDb}
            onChange={(e) => setAmbientNoiseDb(Math.max(5, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#0044FF]/30 rounded px-2 py-1 text-sm text-[#0044FF] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Wu-Wei v Bytí Denne (min)</label>
          <input
            type="number"
            value={wuWeiMinutesDaily}
            onChange={(e) => setWuWeiMinutesDaily(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#0044FF]/30 rounded px-2 py-1 text-sm text-[#0044FF] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#0044FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">CPU Voľnobeh</span>
          <span className={`text-sm sm:text-base font-black ${metrics.cpuIdlePct === 1 ? "text-[#0044FF]" : "text-amber-400"}`}>
            {metrics.cpuIdlePct} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#0044FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Wu-Wei Flow</span>
          <span className={`text-sm sm:text-base font-black ${metrics.wuWeiFlow >= 85 ? "text-emerald-400" : "text-zinc-300"}`}>
            {metrics.wuWeiFlow} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#0044FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Hladina Ticha</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.mentalSilenceDb} dB</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#0044FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Sila Prítomnosti</span>
          <span className="text-sm sm:text-base font-black text-[#0044FF]">{metrics.presenceStrength} %</span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("UNPLUG_MATRIX")}
          className="p-2 rounded-xl bg-[#0044FF]/10 hover:bg-[#0044FF]/20 border border-[#0044FF]/30 text-xs font-bold text-[#0044FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <WifiOff size={14} /> Odpojiť Sieť
        </button>
        <button
          onClick={() => handleAction("WU_WEI_FLOW")}
          className="p-2 rounded-xl bg-[#0044FF]/10 hover:bg-[#0044FF]/20 border border-[#0044FF]/30 text-xs font-bold text-[#0044FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Wind size={14} /> Wu-Wei Režim
        </button>
        <button
          onClick={() => handleAction("MUTE_HABITAT")}
          className="p-2 rounded-xl bg-[#0044FF]/10 hover:bg-[#0044FF]/20 border border-[#0044FF]/30 text-xs font-bold text-[#0044FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Eye size={14} /> Tichý Svedok
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#0044FF]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#0044FF]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#0044FF]">
            <Terminal size={12} /> DIAG_LOG_SILENCE_CONSOLE // REALTIME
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

export default Simulator_ID10;