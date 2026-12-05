/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID12 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID12.jsx
// Dimenzia: ID12 | NEXUS-CODEX [nexus-codex] // Farba: #00E5FF
// Status: 100% GROUNDED // SYSTEM INTEGRITY & SHA-256 PROOF ENGINE
// ============================================================================

import React, { useState, useMemo } from "react";
import { ShieldCheck, FileCheck, Hash, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, Lock } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID12 = ({
  themeColor = "#00E5FF",
  isModalView = false,
  nodeId = "ID12_NODE_CORE",
  onActionTrigger
}) => {
  const [scannedFilesCount, setScannedFilesCount] = useState(1364); // Celkový počet auditovaných súborov
  const [hashMismatchCount, setHashMismatchCount] = useState(0); // Detegované nezhody v kontrolných súčtoch
  const [tamperAttemptsBlocked, setTamperAttemptsBlocked] = useState(12); // Zablokované pokusy o neoprávnenú zmenu
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Nexus-Codex SHA-256 Proof Engine (ID12) online.",
    "[STATUS] Verifikujem integritu digitálnych pečatí naprieč monorepom."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const files = Number(scannedFilesCount || 0);
    const mismatches = Number(hashMismatchCount || 0);
    const blocked = Number(tamperAttemptsBlocked || 0);

    const integrityPct = Math.max(0, Math.min(100, Math.round(((files - mismatches) / Math.max(1, files)) * 100)));
    const verificationSpeedSec = Math.max(0.5, Number(((files * 0.002) + (mismatches * 0.1)).toFixed(2)));
    const tamperDefenseScore = Math.min(100, Math.round(90 + (blocked * 0.8) - (mismatches * 15)));
    const cryptographicSealStatus = mismatches === 0 ? "SEALED_VALID" : "COMPROMISED";

    const isTargetAchieved = integrityPct === 100 && mismatches === 0 && tamperDefenseScore >= 95;

    return { integrityPct, verificationSpeedSec, tamperDefenseScore, cryptographicSealStatus, isTargetAchieved };
  }, [scannedFilesCount, hashMismatchCount, tamperAttemptsBlocked]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "FULL_AUDIT") {
      setHashMismatchCount(0);
      setScannedFilesCount(1364);
      addLog("POVEL: Hĺbkový SHA-256 audit monorepa dokončený. Všetkých 1 364 súborov má 100% hash zhodu.");
    } else if (actionName === "LOCK_MANIFEST") {
      setTamperAttemptsBlocked((prev) => prev + 5);
      addLog("POVEL: Kryptografický manifest uzamknutý v režime Read-Only. Imunita voči tamperingu posilnená.");
    } else if (actionName === "PURGE_CORRUPT") {
      setHashMismatchCount(0);
      addLog("POVEL: Poškodené záznamy nahradené z kanonického backupu. Mismatch = 0.");
    } else if (actionName === "RESET") {
      setScannedFilesCount(1364);
      setHashMismatchCount(0);
      setTamperAttemptsBlocked(12);
      addLog("POVEL: Kalibrácia Codex integrátora resetovaná na východiskové parametre.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#00E5FF]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#00E5FF]/20">
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            SYSTEM INTEGRITY & SHA-256 PROOF // ID12
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#00E5FF]/15 hover:bg-[#00E5FF]/25 text-[#00E5FF] flex items-center gap-1 transition-all cursor-pointer border border-[#00E5FF]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (TARGET HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-rose-950/20 border-rose-500/40 text-rose-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#00E5FF] shrink-0" /> : <AlertTriangle size={18} className="text-rose-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "KRYPTOGRAFICKÁ INTEGRITA 100% // MONOREPO V20 PEČAŤ PLATNÁ" : "DETEGOVANÁ NEZHODA HASHU // POTREBNÝ AUDIT"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Integrita = 100 % (Aktuálne: {metrics.integrityPct} %) & Nezhody = 0 (Aktuálne: {hashMismatchCount}).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#00E5FF]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#00E5FF] uppercase text-xs border-b border-[#00E5FF]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID12:
          </div>
          <p>• <strong>Auditované súbory:</strong> 1 364 kánonických súborov v monorepe. Každý súbor musí mať platný SHA-256 kontrolný súčet.</p>
          <p>• <strong>Nezhody (Mismatches):</strong> Zmeny v súboroch mimo schváleného protokolu. Akákoľvek nezhoda kompromituje stabilitu.</p>
          <p>• <strong>Zablokované pokusy:</strong> Dôkaz o funkčnej defenzívnej architektúre pred neoprávneným zásahom.</p>
          <p>• <strong>Očakávaný cieľ:</strong> Udržať 100 % integritu a skóre odolnosti nad 95 %.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Auditované Súbory (ks)</label>
          <input
            type="number"
            value={scannedFilesCount}
            onChange={(e) => setScannedFilesCount(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#00E5FF]/30 rounded px-2 py-1 text-sm text-[#00E5FF] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Nezhody Hashu (Mismatches)</label>
          <input
            type="number"
            value={hashMismatchCount}
            onChange={(e) => setHashMismatchCount(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#00E5FF]/30 rounded px-2 py-1 text-sm text-rose-400 font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Zablokované Pokusy o Zásah</label>
          <input
            type="number"
            value={tamperAttemptsBlocked}
            onChange={(e) => setTamperAttemptsBlocked(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#00E5FF]/30 rounded px-2 py-1 text-sm text-[#00E5FF] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#00E5FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Integrita Monorepa</span>
          <span className={`text-sm sm:text-base font-black ${metrics.integrityPct === 100 ? "text-emerald-400" : "text-rose-400"}`}>
            {metrics.integrityPct} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#00E5FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Čas Verifikácie</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.verificationSpeedSec} s</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#00E5FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Obrana voči Zásahom</span>
          <span className={`text-sm sm:text-base font-black ${metrics.tamperDefenseScore >= 95 ? "text-[#00E5FF]" : "text-amber-400"}`}>
            {metrics.tamperDefenseScore} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#00E5FF]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Kryptografická Pečať</span>
          <span className={`text-xs sm:text-sm font-black ${metrics.cryptographicSealStatus === "SEALED_VALID" ? "text-emerald-400" : "text-rose-400"}`}>
            {metrics.cryptographicSealStatus}
          </span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("FULL_AUDIT")}
          className="p-2 rounded-xl bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/30 text-xs font-bold text-[#00E5FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Hash size={14} /> Spustiť Audit
        </button>
        <button
          onClick={() => handleAction("LOCK_MANIFEST")}
          className="p-2 rounded-xl bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/30 text-xs font-bold text-[#00E5FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Lock size={14} /> Zamknúť Manifest
        </button>
        <button
          onClick={() => handleAction("PURGE_CORRUPT")}
          className="p-2 rounded-xl bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/30 text-xs font-bold text-[#00E5FF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <FileCheck size={14} /> Obnoviť Hashe
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#00E5FF]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#00E5FF]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#00E5FF]">
            <Terminal size={12} /> DIAG_LOG_CODEX_CONSOLE // REALTIME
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

export default Simulator_ID12;