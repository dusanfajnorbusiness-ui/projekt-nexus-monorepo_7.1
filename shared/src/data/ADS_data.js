/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SYS03 MASTER DATASET V20.95)
// Súbor: @shared/data/ADS_data.js
// Status: STRICTLY GROUNDED // HYBRID ADS CONFIG (ADSENSE + PROMO FALLBACK)
// ============================================================================

export const GOOGLE_ADSENSE_CLIENT_ID = "ca-pub-9823971449382290";

export const ADS_CONFIG = {
  // 1. TOP LEADERBOARD (MEDZI HEADER A MAIN)
  topLeaderboard: {
    slotId: "nexus-ad-top-leaderboard",
    googleClient: "ca-pub-XXXXXXXXXXXXXXXX", // Tvoje AdSense ID
    googleSlot: "1234567890",
    format: "horizontal",
    // Fallback Promo kampaň Nexusu
    promo: {
      tag: "SYSTEM MONITORING // AD-FREE ACCESS",
      title: "PRESTAŇ SI MATRIX PRENAJÍMAŤ ➔ ZÍSKAJ ROOT ACCESS",
      desc: "Odomkni PROMIUM za 49 € / mes. a odstráň všetok reklamný šum z celého OS Genesis.",
      btnText: "⚡ ZNIČIŤ REKLAMY (PROMIUM)",
      link: "/shop/membership/CAMP_14",
      accentColor: "#00FF00",
    },
  },

  // 2. IN-FEED GRID / DIMENSION HUB BREAKER (MEDZI MODULY A DIMENZIE)
  hubGridBreaker: {
    slotId: "nexus-ad-hub-breaker",
    googleClient: "ca-pub-XXXXXXXXXXXXXXXX",
    googleSlot: "0987654321",
    format: "rectangle",
    promo: {
      tag: "AGENTÚRNA INFRAŠTRUKTÚRA // 18 B2B SLUŽIEB",
      title: "POTREBUJEŠ FRONT-END CHIRURGIU ALEBO AUDIT WEBU?",
      desc: "Rezervuj si kapacitu Nexus Agency. Dodávame kód v Nadštandarde V20.",
      btnText: "PRESKÚMAŤ SLUŽBY",
      link: "/agency/services",
      accentColor: "#00f3ff",
    },
  },

  // 3. STICKY BOTTOM ANCHOR (PRILEPENÝ NA SPODKU OBRAZOVKY)
  stickyBottom: {
    slotId: "nexus-ad-sticky-footer",
    googleClient: "ca-pub-XXXXXXXXXXXXXXXX",
    googleSlot: "1122334455",
    format: "horizontal",
    promo: {
      tag: "QUEST & FREE TIER LIMIT",
      title: "BEZPLATNÁ RELÁCIA OBSAHUJE REKLAMY",
      desc: "Získaj OMEGAMIUM kľúč a plný prístup ku všetkým 16 dimenziám.",
      btnText: "UPGRADE NA OMEGA (69 €)",
      link: "/shop/membership/CAMP_15",
      accentColor: "#FFD700",
    },
  },
};