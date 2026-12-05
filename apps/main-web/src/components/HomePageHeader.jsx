import { CyberTechSimulators } from "@shared/components/cyberTechSimulators.jsx";
import { useThemeSync } from "@shared/hooks/useThemeSync.js";
import { SoundFX } from "@shared/utils/SoundEngine.js";
import { BookOpen, ExternalLink, LayoutGrid, Shield, Sliders } from "lucide-react";
// 2-3 riadky aktuálneho kódu VRCHNÉ VODÍTKO
// Súbor: src/components/HomePageHeader.jsx
// Status: 100% GROUNDED // DYNAMIC DIMENSION COLOR // 1:1 AGENCY SYNC
// Author: Dušan Fajnor @nexus-core2Mb (CyberTech Architect)
// ============================================================================
// ⚡⚡⚡ ZAČIATOK OPRAVA ⚡⚡⚡
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const HomePageHeader = ({
  themeColor,
  dimensionName = "UNIFIED CYBERKINETIC MAINFRAME",
  onThemeChange,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Kánonická farba pre HomePage / ID01 Mainframe je VŽDY Neon Green (#39FF14)
  const ID01_GREEN = "#39FF14";
  const activeColor = themeColor || ID01_GREEN;
  const [isSimulatorsOpen, setIsSimulatorsOpen] = useState(false);

  // 🟢 Oznámime rodičovskému App.jsx, že sme na zelenej dimenzii ID01
  useThemeSync(ID01_GREEN, onThemeChange);

  return (
    <header
      className="w-full bg-[#03070A]/90 border-b backdrop-blur-2xl sticky top-0 z-40 font-mono text-white py-3 px-4 md:px-8 transition-colors duration-500"
      style={{
        borderBottomColor: `${activeColor}40`,
        boxShadow: `0 4px 20px ${activeColor}15`,
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-6">
        {/* LOGO & BRAND TITLE WITH DYNAMIC DIMENSION COLOR */}
        <div
          className="flex items-center gap-2 sm:gap-3 cursor-pointer group min-w-0 shrink"
          onClick={() => SoundFX?.playClick?.()}
        >
          <div
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 shrink-0"
            style={{
              backgroundColor: `${activeColor}15`,
              border: `1px solid ${activeColor}`,
              boxShadow: `0 0 15px ${activeColor}40`,
            }}
          >
            <Shield
              className="w-4 h-4 sm:w-5 sm:h-5"
              style={{ color: activeColor }}
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-xs sm:text-sm md:text-base font-extrabold tracking-wider sm:tracking-widest text-white uppercase flex items-center gap-1.5 sm:gap-2 truncate">
              <span className="truncate">PROJEKT NEXUS</span>
              <span
                className="text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full font-bold whitespace-nowrap shrink-0"
                style={{
                  color: activeColor,
                  backgroundColor: `${activeColor}15`,
                  border: `1px solid ${activeColor}40`,
                }}
              >
                V21.0
              </span>
            </h1>
            <p className="text-[10px] text-gray-400 hidden sm:block uppercase tracking-wide truncate">
              OS GENESIS //{" "}
              <span style={{ color: activeColor }}>{dimensionName}</span>
            </p>
          </div>
        </div>

        {/* RIGHT SIDE ACTIONS */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* 1. TLAČIDLO: MANIFEST VS MATRICA (RESPONZÍVNE) */}
          {location.pathname.startsWith("/matrix") ||
          location.pathname.startsWith("/home") ? (
            <button
              onClick={() => {
                SoundFX?.playClick?.();
                navigate("/");
              }}
              onMouseEnter={() => SoundFX?.playHover?.()}
              title="Manifest"
              className="p-2 sm:px-3.5 sm:py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 uppercase tracking-wider border border-white/20 bg-white/5 hover:bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.05)] active:scale-95"
            >
              <BookOpen className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#00f3ff] shrink-0" />
              <span className="hidden md:inline">Manifest</span>
            </button>
          ) : (
            <button
              onClick={() => {
                SoundFX?.playSuccess?.();
                navigate("/matrix");
              }}
              onMouseEnter={() => SoundFX?.playHover?.()}
              title="Vstúpiť do Matrice"
              className="p-2 sm:px-3.5 sm:py-2 text-xs font-black rounded-xl transition-all flex items-center gap-1.5 uppercase tracking-wider text-black hover:scale-105 active:scale-95 shrink-0"
              style={{
                backgroundColor: activeColor,
                boxShadow: `0 0 15px ${activeColor}50`,
              }}
            >
              <LayoutGrid className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="hidden md:inline">Vstúpiť do Matrice</span>
            </button>
          )}

          {/* 2. JEDINÉ KÁNONICKÉ TLAČIDLO: CYBERTECH SIMULÁTORY (16 DIMENZIÍ) */}
          <button
            onClick={() => {
              SoundFX?.playClick?.();
              setIsSimulatorsOpen(true);
            }}
            onMouseEnter={() => SoundFX?.playHover?.()}
            title="16D Kyber-Simulátory"
            className="p-2 sm:px-3.5 sm:py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 uppercase tracking-wider border border-cyan-500/40 bg-cyan-950/20 hover:bg-cyan-900/40 text-cyan-400 shadow-[0_0_15px_rgba(0,243,255,0.15)] active:scale-95 shrink-0"
          >
            <Sliders className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#00f3ff] shrink-0" />
            <span className="hidden lg:inline">Simulátory (16D)</span>
          </button>

          {/* 3. TLAČIDLO: KO-FI COMMISSIONS (RESPONZÍVNE S IKONOU) */}
          <a
            href="https://ko-fi.com/cybertech_architect/commissions"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => SoundFX?.playSuccess?.()}
            onMouseEnter={() => SoundFX?.playHover?.()}
            title="Podpora / Zákazky"
            className="p-2 sm:px-4 sm:py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 uppercase tracking-wider text-black hover:bg-white active:scale-95 shrink-0"
            style={{
              backgroundColor: activeColor,
              boxShadow: `0 0 15px ${activeColor}50`,
            }}
          >
            <ExternalLink className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" />
            <span className="hidden sm:inline">Podpora</span>
          </a>
        </div>
      </div>
      {/* 🔮 16D CYBERTECH SIMULATORS VYSKAKOVACÍ MODAL S OPACITY BACKDROPOM */}
      <CyberTechSimulators 
        isOpen={isSimulatorsOpen} 
        onClose={() => setIsSimulatorsOpen(false)} 
      />
    </header>
  );
};

export default HomePageHeader;
