/* eslint-disable no-undef */
import React, { useEffect, useState } from "react";
import { shouldShowAds } from "@shared/data/permissionsRegistry.js";
import { ADS_CONFIG } from "@shared/data/ADS_data.js";
import { NexusMembershipPromo } from "@shared/components/NexusMembershipPromo.jsx";
// import { SoundFX } from "@shared/utils/SoundEngine.js";
// import { trackEvent } from "@shared/utils/telemetry.js";

export const ADS = ({ 
  slotKey = "homepageLeaderboard", 
  userState = null, 
  userTier = null, 
  forcePromo = false 
}) => {
  const [adSenseFailed, setAdSenseFailed] = useState(false);

  // 🛡️ Autonómna extrakcia tieru: userTier > userState.tier > "QUEST"
  const resolvedTier = String(
    userTier || 
    userState?.tier || 
    userState?.membership || 
    userState?.role || 
    "QUEST"
  ).toUpperCase().trim();

  // 🛡️ 1. OCHRANNÝ ŠTÍT: Platené tiery neplatia daň vizuálneho šumu
  if (!shouldShowAds(resolvedTier)) {
    return null;
  }

  const config = ADS_CONFIG[slotKey];
  if (!config) return null;

   // Detekcia, či ide o dočasné/zástupné ID slotu pred schválením Google AdSense
  const isPendingApproval = 
    !config.googleSlot || 
    config.googleSlot === "1234567890" || 
    config.googleSlot === "0987654321";

  // ⚡ 1. HYBRIDNÉ RIEŠENIE: Okamžitý prechod na Promo (žiadne prázdne čierne škatule na webe)
  if (forcePromo || adSenseFailed || isPendingApproval) {
    return (
      <NexusMembershipPromo
        variant={slotKey === "hubGridBreaker" ? "gridBreaker" : "leaderboard"}
        userState={userState}
        userTier={resolvedTier}
      />
    );
  }

  // 2. Inicializácia Google AdSense push po načítaní do DOM
  useEffect(() => {
    if (!forcePromo) {
      try {
        if (typeof window !== "undefined" && window.adsbygoogle) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }
      } catch (err) {
        console.warn("[V20_ADS] AdSense push fallback to Internal Promo", err);
        setAdSenseFailed(true);
      }
    }
  }, [forcePromo]);

  // 📡 Telemetria: Záznam o zobrazení reklamného slotu
  useEffect(() => {
    if (shouldShowAds(resolvedTier)) {
      try {
        if (typeof window !== "undefined" && window.__NEXUS_TELEMETRY__) {
          window.__NEXUS_TELEMETRY__("AD_IMPRESSION", { slotKey, userTier: resolvedTier, timestamp: Date.now() });
        }
      } catch (err) {
        console.warn("[V20_TELEMETRY] Telemetry standby fallback", err);
      }
    }
  }, [slotKey, resolvedTier]);

  // ⚡ 1. HYBRIDNÉ RIEŠENIE: Fallback na NexusMembershipPromo
  if (forcePromo || adSenseFailed) {
    return (
      <NexusMembershipPromo
        variant={slotKey === "hubGridBreaker" ? "gridBreaker" : "leaderboard"}
        userState={userState}
        userTier={resolvedTier}
      />
    );
  }

  // ⚡ 2. GOOGLE ADSENSE BLOK (Pevná výška min-h-[90px] proti CLS posunu)
  return (
    <div 
      id={config.slotId}
      className="w-full my-4 flex flex-col items-center justify-center bg-zinc-950 border border-zinc-800/80 min-h-[90px] overflow-hidden"
    >
      <div className="w-full px-2 py-0.5 bg-zinc-900/40 text-[9px] font-mono text-zinc-600 flex justify-between">
        <span>SPONZOROVANÝ ODKAZ // GOOGLE ADS</span>
        <a 
          href="https://ko-fi.com/cybertech_architect/tiers" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-cyan-500 hover:underline"
        >
          Vypnúť reklamy (PROMIUM)
        </a>
      </div>
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%", minHeight: "90px" }}
        data-ad-client={config.googleClient}
        data-ad-slot={config.googleSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
};

export default ADS;