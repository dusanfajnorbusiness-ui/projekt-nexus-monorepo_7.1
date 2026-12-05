/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SIMULATOR ID14 V20.95)
// Súbor: shared/src/components/simulators/Simulator_ID14.jsx
// Dimenzia: ID14 | NEXUS-BLOG [nexus-blog] // Farba: #FF1493
// Status: 100% GROUNDED // SIGNAL TRANSMISSION & PUBLIC REACH MATRIX
// ============================================================================

import React, { useState, useMemo } from "react";
import { Radio, Share2, Eye, RefreshCw, Terminal, HelpCircle, CheckCircle2, AlertTriangle, Send } from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";

export const Simulator_ID14 = ({
  themeColor = "#FF1493",
  isModalView = false,
  nodeId = "ID14_NODE_CORE",
  onActionTrigger
}) => {
  const [publishedArticlesCount, setPublishedArticlesCount] = useState(24); // Počet publikovaných článkov
  const [intellectualDepthPct, setIntellectualDepthPct] = useState(85); // Hĺbka a filozofický dopad (%)
  const [socialDistributionNodes, setSocialDistributionNodes] = useState(4); // Počet kanálov distribúcie
  const [showManual, setShowManual] = useState(false);

  const [consoleLogs, setConsoleLogs] = useState([
    "[OK] Signal Transmission Matrix (ID14) online.",
    "[STATUS] Vysielam filozofický signál cez blog.pravda.sk uzol."
  ]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev.slice(0, 8)]);
  };

  const metrics = useMemo(() => {
    const articles = Number(publishedArticlesCount || 0);
    const depth = Number(intellectualDepthPct || 0);
    const nodes = Number(socialDistributionNodes || 0);

    const signalClarity = Math.min(100, Math.round(depth * 0.9 + (articles > 10 ? 10 : 0)));
    const estimatedOrganicReach = Math.round(articles * 120 * (depth / 100) * (1 + nodes * 0.25));
    const kaasConversionRate = Number(((depth * 0.05) + (nodes * 0.3)).toFixed(1));
    const resonantBacklinksCount = Math.round((articles * 1.5) * (depth / 100));

    const isTargetAchieved = signalClarity >= 80 && estimatedOrganicReach >= 2500 && kaasConversionRate >= 5.0;

    return { signalClarity, estimatedOrganicReach, kaasConversionRate, resonantBacklinksCount, isTargetAchieved };
  }, [publishedArticlesCount, intellectualDepthPct, socialDistributionNodes]);

  const handleAction = (actionName) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();

    if (actionName === "BROADCAST_SIGNAL") {
      setPublishedArticlesCount((prev) => prev + 1);
      addLog("POVEL: Nový manifest publikovaný na blog.pravda.sk. Signál expanduje.");
    } else if (actionName === "VIRAL_AMPLIFY") {
      setSocialDistributionNodes(8);
      addLog("POVEL: Multikanálová distribúcia aktívna. Dosah znásobený cez 8 uzlov.");
    } else if (actionName === "DEEP_THOUGHT") {
      setIntellectualDepthPct(98);
      addLog("POVEL: Maximálna filozofická hĺbka. Povrchný bulvár vylúčený.");
    } else if (actionName === "RESET") {
      setPublishedArticlesCount(24);
      setIntellectualDepthPct(85);
      setSocialDistributionNodes(4);
      addLog("POVEL: Kalibrácia vysielača resetovaná na štandardné hodnoty.");
    }

    if (onActionTrigger) onActionTrigger(actionName, { nodeId, metrics });
  };

  return (
    <div className={`w-full font-mono text-white ${isModalView ? "p-2" : "p-4 sm:p-6"} rounded-2xl bg-[#03070A]/95 border border-[#FF1493]/30 shadow-2xl space-y-4`}>
      {/* HLAVIČKA */}
      <div className="flex items-center justify-between pb-3 border-b border-[#FF1493]/20">
        <div className="flex items-center gap-2">
          <Radio size={18} style={{ color: themeColor }} />
          <span className="text-xs sm:text-sm font-black tracking-widest uppercase" style={{ color: themeColor }}>
            SIGNAL TRANSMISSION & PUBLIC REACH // ID14
          </span>
        </div>
        <button
          onClick={() => {
            if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
            setShowManual(!showManual);
          }}
          className="text-xs font-bold px-2 py-1 rounded bg-[#FF1493]/15 hover:bg-[#FF1493]/25 text-[#FF1493] flex items-center gap-1 transition-all cursor-pointer border border-[#FF1493]/30"
        >
          <HelpCircle size={13} /> {showManual ? "Zavrieť Manuál" : "Manuál & Cieľ"}
        </button>
      </div>

      {/* 🎯 OČAKÁVANÝ VÝSLEDOK (TARGET HUD) */}
      <div className={`p-3 rounded-xl border flex items-center justify-between ${metrics.isTargetAchieved ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300" : "bg-fuchsia-950/20 border-fuchsia-500/40 text-fuchsia-300"}`}>
        <div className="flex items-center gap-2.5">
          {metrics.isTargetAchieved ? <CheckCircle2 size={18} className="text-[#FF1493] shrink-0" /> : <AlertTriangle size={18} className="text-fuchsia-400 shrink-0" />}
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {metrics.isTargetAchieved ? "RESONANCIA DOSIAHNUTÁ // ORGANICKÝ PRÚD B2B KLIENTOV" : "SLABÁ TRANSMISIA // POTREBNÁ MULTIKANÁLOVÁ DISTRIBÚCIA"}
            </div>
            <div className="text-[10px] opacity-80">
              Cieľ: Sila Signálu ≥ 80 % (Aktuálne: {metrics.signalClarity} %) & Organický Dosah ≥ 2 500 (Aktuálne: {metrics.estimatedOrganicReach}).
            </div>
          </div>
        </div>
      </div>

      {/* 📘 ROZBAĽOVACÍ MANUÁL */}
      {showManual && (
        <div className="p-3.5 rounded-xl bg-black/90 border border-[#FF1493]/30 text-[11px] text-zinc-300 space-y-2 animate-fade-in">
          <div className="font-bold text-[#FF1493] uppercase text-xs border-b border-[#FF1493]/20 pb-1 flex items-center gap-1.5">
            <HelpCircle size={14} /> Ako pracovať so simulátorom ID14:
          </div>
          <p>• <strong>Publikované články:</strong> Archív esejí a manifestov. Každý článok je trvalým magnetom pre B2B klientov.</p>
          <p>• <strong>Hĺbka (%):</strong> Náročnosť myšlienok. Čím vyššia hĺbka, tým kvalitnejšie publikum pritiahneš.</p>
          <p>• <strong>Distribučné uzly:</strong> Kanály zdieľania (Pravda.sk, LinkedIn, Facebook, Twitter).</p>
          <p>• <strong>Očakávaný cieľ:</strong> Dosiahnuť organický dosah nad 2 500 ľudí a konverziu na KaaS nad 5 %.</p>
        </div>
      )}

      {/* 1. BLOK: VSTUPY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Publikované Články (ks)</label>
          <input
            type="number"
            value={publishedArticlesCount}
            onChange={(e) => setPublishedArticlesCount(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FF1493]/30 rounded px-2 py-1 text-sm text-[#FF1493] font-bold"
          />
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Intelektuálna Hĺbka (%)</label>
          <input
            type="range"
            min="30"
            max="100"
            value={intellectualDepthPct}
            onChange={(e) => setIntellectualDepthPct(Number(e.target.value))}
            className="w-full accent-[#FF1493] cursor-pointer"
          />
          <div className="text-right text-[10px] text-[#FF1493] font-bold">{intellectualDepthPct} %</div>
        </div>
        <div className="p-3 rounded-xl bg-black/60 border border-white/5">
          <label className="text-[10px] text-zinc-400 block mb-1">Distribučné Kanály (ks)</label>
          <input
            type="number"
            value={socialDistributionNodes}
            onChange={(e) => setSocialDistributionNodes(Math.max(1, Number(e.target.value)))}
            className="w-full bg-black/80 border border-[#FF1493]/30 rounded px-2 py-1 text-sm text-[#FF1493] font-bold"
          />
        </div>
      </div>

      {/* 2. BLOK: SENZORY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF1493]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Čistota Signálu</span>
          <span className={`text-sm sm:text-base font-black ${metrics.signalClarity >= 80 ? "text-emerald-400" : "text-amber-400"}`}>
            {metrics.signalClarity} %
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF1493]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Organický Dosah</span>
          <span className={`text-sm sm:text-base font-black ${metrics.estimatedOrganicReach >= 2500 ? "text-[#FF1493]" : "text-zinc-300"}`}>
            {metrics.estimatedOrganicReach} ľudí
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF1493]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Konverzia na KaaS</span>
          <span className="text-sm sm:text-base font-black text-white">{metrics.kaasConversionRate} %</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/80 border border-[#FF1493]/20 text-center">
          <span className="text-[9px] text-zinc-400 block uppercase">Spätné Odkazy</span>
          <span className="text-sm sm:text-base font-black text-[#FF1493]">{metrics.resonantBacklinksCount} ks</span>
        </div>
      </div>

      {/* 3. BLOK: AKCIE */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleAction("BROADCAST_SIGNAL")}
          className="p-2 rounded-xl bg-[#FF1493]/10 hover:bg-[#FF1493]/20 border border-[#FF1493]/30 text-xs font-bold text-[#FF1493] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Send size={14} /> Publikovať
        </button>
        <button
          onClick={() => handleAction("VIRAL_AMPLIFY")}
          className="p-2 rounded-xl bg-[#FF1493]/10 hover:bg-[#FF1493]/20 border border-[#FF1493]/30 text-xs font-bold text-[#FF1493] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Share2 size={14} /> Šíriť Sieťou
        </button>
        <button
          onClick={() => handleAction("DEEP_THOUGHT")}
          className="p-2 rounded-xl bg-[#FF1493]/10 hover:bg-[#FF1493]/20 border border-[#FF1493]/30 text-xs font-bold text-[#FF1493] transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Eye size={14} /> Max Hĺbka
        </button>
        <button
          onClick={() => handleAction("RESET")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <RefreshCw size={14} /> Reset
        </button>
      </div>

      {/* 4. BLOK: KONZOLA */}
      <div className="p-3 rounded-xl bg-black border border-[#FF1493]/20">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#FF1493]/10 text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-[#FF1493]">
            <Terminal size={12} /> DIAG_LOG_BLOG_CONSOLE // REALTIME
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

export default Simulator_ID14;