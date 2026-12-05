/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID01 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID01.jsx
// Dimenzia: ID01 | IDENTITY-CORE [identity-core] // Farba: #39FF14
// Status: 100% GROUNDED // LIMBIC FIREWALL & SKAFANDER AUDITOR
// ============================================================================

import React, { useState, useMemo } from "react";
import { Activity, ShieldCheck, Flame, RefreshCw, Terminal, EyeOff, HelpCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID01 = ({
  themeColor = "#39FF14",
  isModalView = false,
  nodeId = "ID01_NODE_CORE",
  onActionTrigger
}) => {
  const [socialAttacks, setSocialAttacks] = useState(3);
  const [parasiteMonologue, setParasiteMonologue] = useState(45);
  const [avatarMaskHours, setAvatarMaskHours] = useState(5);
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Skafander Bios Audit (ID01) spustený.",
    "[STATUS] Hardvérový obal operátora v normále. Filtrujem limbic noise."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const attacks = Number(socialAttacks || 0);
    const parasite = Number(parasiteMonologue || 0);
    const mask = Number(avatarMaskHours || 0);

    const limbicNoise = Math.min(100, Math.round((attacks * 8) + (parasite * 0.6) + (mask * 4)));
    const skafanderIntegrity = Math.max(10, Math.round(100 - (limbicNoise * 0.7)));
    const amygdalaLoad = Math.min(100, Math.round((attacks * 12) + (parasite * 0.4)));
    const idleCpu = Math.max(1, Math.round(limbicNoise / 15)); // Cieľ je 1%

    const isTargetAchieved = limbicNoise <= 25 && skafanderIntegrity >= 80 && idleCpu <= 2;

    return { limbicNoise, skafanderIntegrity, amygdalaLoad, idleCpu, isTargetAchieved };
  }, [socialAttacks, parasiteMonologue, avatarMaskHours]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "TOLTEC_SHIELD") {
      setSocialAttacks(0);
      addLog("POVEL: Toltécky štít aktivovaný. Neberiem si nič osobne. Útoky = 0.");
    } else if (actionName === "DROP_MASK") {
      setAvatarMaskHours(0);
      addLog("POVEL: Maska Avatara zložená. Skafander beží v čistom autentickom móde.");
    } else if (actionName === "FORMAT_EGO") {
      setParasiteMonologue(5);
      addLog("POVEL: Format C: Parazitického komentátora. Hladina monológu zredukovaná na 5%.");
    } else if (actionName === "RESET") {
      setSocialAttacks(3);
      setParasiteMonologue(45);
      setAvatarMaskHours(5);
      addLog("POVEL: Kalibrácia skafandra resetovaná.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#39FF14]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#39FF14]/20">
        <div className="flex items-center gap-2">
          <Activity size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            LIMBIC FIREWALL & SKAFANDER AUDITOR // ID01
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#39FF14]/15 hover:bg-[#39FF14]/25 text-[#39FF14] flex items-center gap-1 transition-all cursor-pointer border border-[#39FF14]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (BENCHMARK HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-rose-950/20 border-rose-500/40 text-rose-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#39FF14] shrink-0" /> : <AlertTriangle size={18} className="text-rose-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "ROOT STATE DOSIAHNUTÝ // 1% CPU VOĽNOBEH AKTÍVNY" : "LIMBICKÝ PRETLAK DETEGOVANÝ // NUTNÁ DEFRAGMENTÁCIA"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Limbic Noise ≤ 25 % (Aktuálne: {metrics.limbicNoise} %) & Voľnobeh CPU = 1 % (Aktuálne: {metrics.idleCpu} %).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#39FF14]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#39FF14] uppercase text-xs border-b border-[#39FF14]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID01:
          </div>
          <p>• <strong>Útoky okolia:</strong> Reálne konflikty alebo kritika z Matrixu. Aktivácia <em>Toltéckeho Štítu</em> zrazí útoky na nulu (nebrať si nič osobne).</p>
          <p>• <strong>Parazitický monológ (%):</strong> Ruminácia a vnútorný dialóg. Tlačidlo <em>Format C: Ego</em> ukončí bežiaci proces Parazita.</p>
          <p>• <strong>Hodiny v maske Avatara:</strong> Dĺžka predstierania sociálnych rolí. <em>Zložiť Masku</em> vráti Skafander do čistého Bytia.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Dosiahnuť chladný kognitívny pokoj na úrovni 1 % vyťaženia procesora.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Útoky / Narušenia Okolia</label>
          <input
            type="number"
            value={socialAttacks}
            onChange={(e) => setSocialAttacks(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#39FF14]/30 rounded px-2 py-1 text-sm text-[#39FF14] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Parazitický Monológ (%)</label>
          <input
            type="range"
            min="0"
            max="100"
            value={parasiteMonologue}
            onChange={(e) => setParasiteMonologue(Number(e.target.value))}
            className="w-full accent-[#39FF14] cursor-pointer"
          />
          <div className="text-right text-[10px] text-[#39FF14] font-bold">{parasiteMonologue} %</div>
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Hodiny v Maske Avatara</label>
          <input
            type="number"
            value={avatarMaskHours}
            onChange={(e) => setAvatarMaskHours(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#39FF14]/30 rounded px-2 py-1 text-sm text-[#39FF14] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#39FF14]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Limbic Noise</span>
          <span className={`text-sm sm:text-base font-black ${metrics.limbicNoise <= 25 ? "text-[#39FF14]" : "text-rose-400"}`}>
            {metrics.limbicNoise} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#39FF14]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Integrita Skafandra</span>
          <span className="text-sm sm:text-base font-black text-[#39FF14]">{metrics.skafanderIntegrity} %</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#39FF14]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Zaťaženie Amygdaly</span>
          <span className="text-sm sm:text-base font-black text-amber-400">{metrics.amygdalaLoad} %</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#39FF14]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Voľnobeh CPU</span>
          <span className="text-sm sm:text-base font-black text-[#39FF14]">{metrics.idleCpu} %</span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("TOLTEC_SHIELD")}
          className="p-2 rounded-xl bg-[#39FF14]/10 hover:bg-[#39FF14]/20 border border-[#39FF14]/30 text-xs font-bold text-[#39FF14] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldCheck size={14} /> Toltécky Štít
        </button>
        <button
          onClick={() => handleAction("DROP_MASK")}
          className="p-2 rounded-xl bg-[#39FF14]/10 hover:bg-[#39FF14]/20 border border-[#39FF14]/30 text-xs font-bold text-[#39FF14] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <EyeOff size={14} /> Zložiť Masku
        </button>
        <button
          onClick={() => handleAction("FORMAT_EGO")}
          className="p-2 rounded-xl bg-[#39FF14]/10 hover:bg-[#39FF14]/20 border border-[#39FF14]/30 text-xs font-bold text-[#39FF14] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Flame size={14} /> Format C: Ego
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#39FF14]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#39FF14]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#39FF14]">
            <Terminal size={12} /> DIAG_LOG_SKAFANDER_CONSOLE // REALTIME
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

export default Simulator_ID01;