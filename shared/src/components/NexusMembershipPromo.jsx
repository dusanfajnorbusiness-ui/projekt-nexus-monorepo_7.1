/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SYS03 MASTER UI COMPONENT)
// Súbor: @shared/components/NexusMembershipPromo.jsx
// CORE_VERSION: NEXUS-PROMO V20.95
// Status: 100% GROUNDED // CYBER-BRUTALISM CONVERTER // ZERO RUNTIME RISK
// ============================================================================

import React, { useEffect } from "react";
import { Zap, Crown, ShieldAlert, ArrowRight, Sparkles } from "lucide-react";

// ============================================================================
// ⚠️ OSTRÉ LOKÁLNE IMPORTY (V20 MONOREPO ALIASES)
// ============================================================================
import { shouldShowAds } from "@shared/data/permissionsRegistry.js";
// import { SoundFX } from "@shared/utils/SoundEngine.js";
// import { trackEvent } from "@shared/utils/telemetry.js";

export const NexusMembershipPromo = ({
  variant = "leaderboard", // "leaderboard" | "gridBreaker"
  userState = null,
  userTier = null,
  className = "",
  forceShow = false,
}) => {
  // 🛡️ Autonómna extrakcia tieru: userTier > userState.tier > "QUEST"
  const cleanTier = String(
    userTier || 
    userState?.tier || 
    userState?.membership || 
    userState?.role || 
    "QUEST"
  ).toUpperCase().trim();

  // 🛡️ 1. OCHRANNÝ FIREWALL: Pre platiacich operátorov (PROMIUM / OMEGA / MASTER) nevzniká vizuálny balast
  const isAdEligible = shouldShowAds ? shouldShowAds(cleanTier) : true;
  if (!forceShow && !isAdEligible) {
    return null;
  }

  const KOFI_TIERS_URL = "https://ko-fi.com/cybertech_architect/tiers";

  // 📡 2. TELEMETRIA: Záznam o impresii promo terminálu (bezpečný fallback)
  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.__NEXUS_TELEMETRY__) {
        window.__NEXUS_TELEMETRY__("MEMBERSHIP_PROMO_IMPRESSION", {
          variant,
          userTier: cleanTier,
          timestamp: Date.now(),
        });
      }
    } catch (_) {}
  }, [variant, cleanTier]);

  // 🎵 ZVUKOVÝ MANAŽMENT & TELEMETRIA
  const handleCtaHover = () => {
    try {
      if (SoundFX?.hover) SoundFX.hover();
    } catch (_) {}
  };

  

  const handleCtaClick = () => {
    try {
      if (SoundFX?.click) SoundFX.click();
      if (typeof window !== "undefined" && window.__NEXUS_TELEMETRY__) {
        window.__NEXUS_TELEMETRY__("MEMBERSHIP_PROMO_CLICK", {
          variant,
          userTier: cleanTier,
          targetUrl: KOFI_TIERS_URL,
        });
      }
    } catch (_) {}
  };

  // ==========================================================================
  // 📐 VARIANTA A: HORIZONTÁLNY TOP LEADERBOARD
  // ==========================================================================
  if (variant === "leaderboard") {
    return (
      <aside
        aria-label="Systémové oznámenie o členstve"
        className={`w-full my-6 bg-black/90 border border-zinc-800 rounded-2xl p-4 md:p-5 relative overflow-hidden backdrop-blur-md shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 transition-all duration-300 hover:border-zinc-700 ${className}`}
        style={{ borderLeft: "4px solid #00FF00" }}
      >
        {/* Kinetická žiara na pozadí */}
        <div className="absolute -left-10 -top-10 w-40 h-40 bg-[#00FF00]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-4 relative z-10 w-full md:w-auto">
          <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-[#00FF00]/30 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,255,0,0.15)]">
            <Zap size={20} className="text-[#00FF00]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono font-bold tracking-widest text-[#00FF00] uppercase bg-[#00FF00]/10 px-2 py-0.5 rounded border border-[#00FF00]/20">
                PROMIUM PROTOKOL
              </span>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
                STATUS: AD_SHIELD_OFFLINE
              </span>
            </div>
            <h4 className="text-sm font-bold font-mono text-white tracking-wide uppercase mt-1 truncate">
              Odstráň reklamný šum a získaj plný Root Access
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-10 w-full md:w-auto justify-end shrink-0">
          <div className="hidden lg:flex flex-col text-right">
            <span className="text-[10px] font-mono font-bold text-white tracking-wider">
              49 € / MESIAC
            </span>
            <span className="text-[8px] font-mono text-zinc-400 uppercase">
              BEZ ZÁVÄZKOV // INSTANT ROOT
            </span>
          </div>

          <a
            href={KOFI_TIERS_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            onMouseEnter={handleCtaHover}
            className="w-full md:w-auto px-5 py-2.5 rounded-xl bg-[#00FF00] text-black font-mono font-black text-xs uppercase tracking-wider hover:bg-[#39FF14] hover:shadow-[0_0_20px_rgba(0,255,0,0.4)] transition-all duration-300 flex items-center justify-center gap-2 shrink-0"
          >
            <span>ODOMKNÚŤ PROMIUM</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </aside>
    );
  }

  // ==========================================================================
  // 📐 VARIANTA B: IN-FEED GRID BREAKER (DÁTOVO NASÝTENÝ MONOLIT)
  // ==========================================================================
  return (
    <aside
      aria-label="Systémové oznámenie o obmedzení bezplatnej relácie"
      className={`w-full my-6 bg-gradient-to-r from-zinc-950 via-black to-zinc-950 border border-zinc-800 rounded-3xl p-6 md:p-8 relative overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-zinc-700 ${className}`}
      style={{ borderLeft: "4px solid #FFD700" }}
    >
      {/* Vodoznak ikony v pozadí */}
      <div className="absolute -right-8 -bottom-8 opacity-5 pointer-events-none">
        <Crown size={220} className="text-[#FFD700]" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#FFD700]/10 border border-[#FFD700]/30 text-[9px] font-mono font-black text-[#FFD700] uppercase tracking-widest">
              <ShieldAlert size={12} />
              <span>QUEST & FREE RELÁCIA OBSAHUJE REKLAMY</span>
            </div>
            <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              TIER LIMIT: RANK {cleanTier === "QUEST" ? "0" : "1"}
            </div>
          </div>

          <h3 className="text-lg md:text-xl font-black font-mono text-white tracking-wide uppercase italic">
            Prestaň si Matrix prenajímať ➔ <span className="text-[#FFD700]">Vlastni kľúč k celému OS Genesis</span>
          </h3>

          <p className="text-xs font-mono text-zinc-400 mt-2 max-w-3xl leading-relaxed">
            Plné členstvo eliminuje 100 % reklamných slotov, odomyká Master Media Player, sťahovanie PDF archívov, 16 dimenzií poznania a priamy prístup do Strojovne bez obmedzení.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 w-full lg:w-auto shrink-0">
          <div className="text-left lg:text-right">
            <div className="text-xs font-mono font-black text-[#FFD700] tracking-wider">
              OMEGAMIUM // 69 € / MES.
            </div>
            <div className="text-[9px] font-mono text-zinc-400 uppercase">
              Alebo PROMIUM za 49 € / mes.
            </div>
          </div>

         <a
            href={KOFI_TIERS_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            onMouseEnter={handleCtaHover}
            className="px-6 py-3 rounded-xl bg-[#FFD700] text-black font-mono font-black text-xs uppercase tracking-widest hover:bg-[#FFE55C] hover:shadow-[0_0_25px_rgba(255,215,0,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Sparkles size={14} />
            <span>VYPNÚŤ REKLAMY (UPGRADE)</span>
          </a>
        </div>
      </div>
    </aside>
  );
};

export default NexusMembershipPromo;