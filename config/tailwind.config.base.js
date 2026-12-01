/* eslint-disable no-undef */
import path from "path";

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (V20 MASTER TAILWIND BASE CONFIG)
// Súbor: config/tailwind.config.base.js
// Status: 100% WINDOWS FAST-GLOB COMPLIANT (FORWARD SLASHES ONLY)
// ============================================================================

export const createTailwindConfig = (appDir) => {
  // ⚡ Normalizácia ciest pre Windows (nahradenie \ za / pre Tailwind fast-glob)
  const normalizedAppDir = (appDir || "").replace(/\\/g, "/");
  const rootDir = path.resolve(appDir, "../../").replace(/\\/g, "/");

  return {
    content: [
      `${normalizedAppDir}/index.html`,
      `${normalizedAppDir}/src/**/*.{js,ts,jsx,tsx}`,
      // 🛡️ SKENOVANIE CELÉHO MONOREPA SO SPRÁVNYMI LOMÍTKAMI:
      `${rootDir}/shared/src/**/*.{js,ts,jsx,tsx}`,
      `${rootDir}/shared/components/**/*.{js,ts,jsx,tsx}`,
      `${rootDir}/apps/*/src/**/*.{js,ts,jsx,tsx}`,
    ],
    theme: {
      extend: {
        colors: {
          nexus: {
            black: "#03080a",
            cyan: "#00F3FF",
            green: "#39FF14",
            gold: "#FFD700",
          },
        },
      },
    },
    plugins: [],
  };
};

export default createTailwindConfig;