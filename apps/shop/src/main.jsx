/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SYS03 MASTER DATASET V20.95)
// Súbor: @apps/shop/src/main.jsx
// Status: 100% GROUNDED // UNIVERSAL BOOTSTRAPPER // ZERO CRASH FALLBACK
// CORE_VERSION: MAIN-BOOT-V20.95
// ============================================================================

// ============================================================================
// ⚠️ DEFENZÍVNY CENTRÁLNY BOOTSTRAPPER PRE OS GENESIS
// ============================================================================

import React from "react";
import ReactDOM from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { App } from "./App.jsx";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  console.error(
    "%c[NEXUS CRITICAL ERROR]: DOM SOCKET '#root' NEBOLA NÁJDENÁ!",
    "color: #FF0055; font-weight: bold; background: #000; padding: 4px;"
  );
} else {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </React.StrictMode>
  );
  console.log(
    "%c[NEXUS OS]: UNIFIED_BOOT_SEQUENCE_COMPLETE // 100% READY",
    "color: #39FF14; font-weight: bold; background: #000; padding: 4px 8px; border-radius: 4px;"
  );
}