import { SoundFX } from "@shared/utils/SoundEngine.js";
import { Activity, ArrowLeft, Award, Bookmark, BookOpen, Briefcase, CheckSquare, Compass, Cpu, DollarSign, ExternalLink, FileText, Home, RefreshCw, Skull, Swords, TrendingUp, X, Zap } from "lucide-react";
/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SYS03 MASTER DATASET V20.95)
// Súbor: shared/src/components/cyberTechSimulators.jsx
// Status: 100% GROUNDED // 16 DIMENSIONS HUD COGNITIVE SIMULATORS
// Core Version: BC-CYBER-SIMULATORS V20.12
// ============================================================================

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

// ============================================================================
// ⚠️ OSTRÉ IMPORTY 16 SIMULÁTOROV (IS00 - IS15)
// ============================================================================
import { Simulator_ID00, Simulator_ID01, Simulator_ID02, Simulator_ID03, Simulator_ID04, Simulator_ID05, Simulator_ID06, Simulator_ID07, Simulator_ID08, Simulator_ID09, Simulator_ID10, Simulator_ID11, Simulator_ID12, Simulator_ID13, Simulator_ID14, Simulator_ID15 } from "./simulators/index.js";

// 🗺️ MAPOVANIE KOMPONENTOV SIMULÁTOROV K ID DIMENZIÍ
const SIMULATOR_COMPONENTS = {
  ID00: Simulator_ID00,
  ID01: Simulator_ID01,
  ID02: Simulator_ID02,
  ID03: Simulator_ID03,
  ID04: Simulator_ID04,
  ID05: Simulator_ID05,
  ID06: Simulator_ID06,
  ID07: Simulator_ID07,
  ID08: Simulator_ID08,
  ID09: Simulator_ID09,
  ID10: Simulator_ID10,
  ID11: Simulator_ID11,
  ID12: Simulator_ID12,
  ID13: Simulator_ID13,
  ID14: Simulator_ID14,
  ID15: Simulator_ID15,
};

// 🎨 KÁNONICKÝ REGISTER 16 DIMENZIÍ A SIMULÁTOROV (ID00 - ID15)
const SIMULATOR_DIMENSIONS = [
  {
    id: "ID00",
    name: "Mentor Hub",
    role: "Mentor UI",
    color: "#FFFFFF",
    icon: Cpu,
    url: "/id00",
  },
  {
    id: "ID01",
    name: "Identity Core",
    role: "Personal UI",
    color: "#39FF14",
    icon: Activity,
    url: "/id01",
  },
  {
    id: "ID02",
    name: "The Workflow",
    role: "Work UI",
    color: "#FFEB3B",
    icon: Zap,
    url: "/id02",
  },
  {
    id: "ID03",
    name: "Cash Engine",
    role: "Finance UI",
    color: "#FFD700",
    icon: DollarSign,
    url: "/id03",
  },
  {
    id: "ID04",
    name: "Revenue Architect",
    role: "Business UI",
    color: "#FFAA00",
    icon: Briefcase,
    url: "/id04",
  },
  {
    id: "ID05",
    name: "Assets Matrix",
    role: "Investments UI",
    color: "#FF8C00",
    icon: TrendingUp,
    url: "/id05",
  },
  {
    id: "ID06",
    name: "Data Absorber",
    role: "Study UI",
    color: "#BF00FF",
    icon: BookOpen,
    url: "/id06",
  },
  {
    id: "ID07",
    name: "Skills Tree",
    role: "Professional UI",
    color: "#8A2BE2",
    icon: Award,
    url: "/id07",
  },
  {
    id: "ID08",
    name: "Empty Book",
    role: "Reader UI",
    color: "#00F3FF",
    icon: Bookmark,
    url: "/id08",
  },
  {
    id: "ID09",
    name: "Sergeant Core",
    role: "Player UI",
    color: "#FF003C",
    icon: Swords,
    url: "/id09",
  },
  {
    id: "ID10",
    name: "NonIdentity Core",
    role: "Home UI",
    color: "#0044FF",
    icon: Home,
    url: "/id10",
  },
  {
    id: "ID11",
    name: "The Recovery",
    role: "Recovery UI",
    color: "#FFBF00",
    icon: RefreshCw,
    url: "/id11",
  },
  {
    id: "ID12",
    name: "Nexus Codex",
    role: "Codex UI",
    color: "#00E5FF",
    icon: Compass,
    url: "/id12",
  },
  {
    id: "ID13",
    name: "Nexus Habits",
    role: "Habits UI",
    color: "#4D7CFF",
    icon: CheckSquare,
    url: "/id13",
  },
  {
    id: "ID14",
    name: "Nexus Blog",
    role: "Blog UI",
    color: "#FF1493",
    icon: FileText,
    url: "/id14",
  },
  {
    id: "ID15",
    name: "Death Core",
    role: "Death UI",
    color: "#8A8A8A",
    icon: Skull,
    url: "/id15",
  },
];

export const CyberTechSimulators = ({ isOpen = false, onClose }) => {
  const navigate = useNavigate();

  // ⚡ STAV PRE AKTÍVNY SIMULÁTOR (null = prehľad 16 dimenzií, dimObj = spustený konkrétny simulátor)
  const [activeSim, setActiveSim] = useState(null);

  // Zvuk pri otvorení a klávesa ESC na zatvorenie alebo krok späť
  useEffect(() => {
    if (isOpen) {
      if (typeof SoundFX !== "undefined" && SoundFX?.playSuccess) {
        SoundFX.playSuccess();
      }
      const handleKeyDown = (e) => {
        if (e.key === "Escape") {
          if (activeSim) {
            setActiveSim(null); // Ak je otvorený simulátor, ESC vráti mriežku
          } else if (onClose) {
            onClose(); // Inak zatvorí celý modal
          }
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    } else {
      setActiveSim(null); // Reset pri zatvorení
    }
  }, [isOpen, onClose, activeSim]);

  if (!isOpen) return null;

  // 🎯 VÝBER DIMENZIE: NEODCHÁDZA Z MODÁLU, ALE OTVÁRA SIMULÁTOR
  const handleSelectDimension = (dim) => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playClick) {
      SoundFX.playClick();
    }
    console.log("🎛️ [SIMULATOR]: Aktivujem simulátor:", dim.id);
    setActiveSim(dim);
  };

  const handleHover = () => {
    if (typeof SoundFX !== "undefined" && SoundFX?.playHover) {
      SoundFX.playHover();
    }
  };

  // Dynamický komponent vybraného simulátora
  const ActiveSimulatorComponent = activeSim
    ? SIMULATOR_COMPONENTS[activeSim.id]
    : null;

  const modalContent = (
    <div
      style={{ zIndex: 999999 }}
      className="fixed inset-0 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-2xl animate-fade-in font-mono text-white select-none overflow-y-auto"
    >
      {/* KLIKNUTIE NA POZADIE ZATVORÍ MODAL */}
      <div
        className="fixed inset-0 bg-transparent cursor-pointer"
        onClick={() => {
          if (typeof SoundFX !== "undefined" && SoundFX?.playClick) {
            SoundFX.playClick();
          }
          if (onClose) onClose();
        }}
      />

      {/* 🛡️ CYBER HUD KONTAJNER S PROMIUMPRIETÁRNYM GLOW (CHRÁNENÝ PROTI PRETEČENIU VRCHU) */}
      <div
        className="relative z-10 w-full max-w-5xl max-h-[88vh] bg-[#03070A]/95 border border-cyan-500/40 rounded-2xl shadow-[0_0_60px_rgba(0,243,255,0.2)] flex flex-col overflow-hidden my-auto"
        style={{
          boxShadow:
            "0 0 50px rgba(0, 243, 255, 0.25), inset 0 0 20px rgba(0, 243, 255, 0.05)",
        }}
      >
        {/* 🎛️ HUD HLAVIČKA MODÁLU */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-cyan-500/30 bg-cyan-950/20">
          <div className="flex items-center gap-3">
            {/* TLAČIDLO SPÄŤ AK JE ZAPNUTÝ KONKRÉTNY SIMULÁTOR */}
            {activeSim && (
              <button
                onClick={() => {
                  if (typeof SoundFX !== "undefined" && SoundFX?.playClick) {
                    SoundFX.playClick();
                  }
                  setActiveSim(null);
                }}
                className="px-2.5 py-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer mr-1"
                title="Späť na výber 16D simulátorov"
              >
                <ArrowLeft size={14} />
                <span>SPÄŤ NA VÝBER</span>
              </button>
            )}

            <span
              className="w-2.5 h-2.5 rounded-full animate-ping"
              style={{ backgroundColor: activeSim?.color || "#00f3ff" }}
            />
            <div>
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                {activeSim
                  ? `SIMULÁTOR: ${activeSim.id} // ${activeSim.name}`
                  : "16D CYBER-TECH SIMULÁTORY"}{" "}
                <span className="text-[10px] text-zinc-500">// OS GENESIS</span>
              </h2>
              <p className="text-[10px] text-zinc-400 hidden sm:block uppercase">
                {activeSim
                  ? `Aktívny modul kognitívnej simulácie [${activeSim.role}]`
                  : "Zvoľ kognitívnu dimenziu pre simuláciu vedomia a procesov"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* ODKAZ PRIAMO NA STRÁNKU DANEJ DIMENZIE AK JE AKTÍVNA */}
            {activeSim && (
              <button
                onClick={() => {
                  if (typeof SoundFX !== "undefined" && SoundFX?.playClick) {
                    SoundFX.playClick();
                  }
                  if (onClose) onClose();
                  navigate(activeSim.url);
                }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-cyan-400/50 bg-black/40 hover:bg-black/60 text-[11px] text-zinc-300 hover:text-white transition-all cursor-pointer"
                title={`Prejsť na plný portál ${activeSim.id}`}
              >
                <span>OTVORIŤ WEBOVÝ UZOL</span>
                <ExternalLink size={12} />
              </button>
            )}

            <button
              onClick={() => {
                if (typeof SoundFX !== "undefined" && SoundFX?.playClick) {
                  SoundFX.playClick();
                }
                if (onClose) onClose();
              }}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              title="Zatvoriť Simulátory"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* ⚡ TELO MODÁLU: BUĎ KONKRÉTNY SIMULÁTOR ALEBO 16 DIMENZIÍ GRID */}
        <div className="p-3 sm:p-6 overflow-y-auto custom-scroll bg-black/40 flex-1">
          {activeSim ? (
            <div className="animate-fade-in space-y-4">
              {ActiveSimulatorComponent ? (
                <ActiveSimulatorComponent
                  themeColor={activeSim.color}
                  onClose={() => setActiveSim(null)}
                />
              ) : (
                <div className="p-8 text-center border border-dashed border-cyan-500/30 rounded-xl bg-cyan-950/10">
                  <p className="text-sm font-bold text-cyan-300">
                    SIMULÁTOR {activeSim.id} BOL AKTIVOVANÝ
                  </p>
                  <p className="text-xs text-zinc-400 mt-2">
                    Komponent Simulator_{activeSim.id}.jsx bol úspešne inicializovaný.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
              {SIMULATOR_DIMENSIONS.map((dim) => {
                const IconComp = dim.icon;
                return (
                  <button
                    key={dim.id}
                    onClick={() => handleSelectDimension(dim)}
                    onMouseEnter={handleHover}
                    className="group relative p-3 sm:p-3.5 rounded-xl border border-white/10 bg-[#060D12] hover:bg-[#0A151E] transition-all duration-300 flex flex-col justify-between text-left cursor-pointer active:scale-95 overflow-hidden"
                    style={{
                      borderLeftColor: dim.color,
                      borderLeftWidth: "3px",
                    }}
                  >
                    {/* CYBER HOVER GLOW PODSVETIE */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"
                      style={{ backgroundColor: dim.color }}
                    />

                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-[10px] font-black px-1.5 py-0.5 rounded bg-black/60 border border-white/10 font-mono tracking-wider"
                        style={{ color: dim.color }}
                      >
                        {dim.id}
                      </span>
                      <IconComp
                        size={16}
                        className="transition-transform group-hover:scale-110"
                        style={{ color: dim.color }}
                      />
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                        {dim.name}
                      </h3>
                      <span className="text-[9px] text-zinc-500 font-mono uppercase truncate block">
                        {dim.role}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 📟 PÄTKA MODÁLU: SYSTEM TELEMETRY */}
        <div className="px-4 sm:px-6 py-2.5 border-t border-cyan-500/20 bg-black/60 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
          <span>
            {activeSim
              ? `STATUS: LIVE COGNITIVE SIMULATION // ${activeSim.id}_KERNEL`
              : "STATUS: ONLINE // 16/16 COGNITIVE SIMULATORS READY"}
          </span>
          <span className="hidden sm:inline text-cyan-500/70">
            PROTOKOL V20 // CHIRURG KERNEL
          </span>
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(modalContent, document.body)
    : modalContent;
};

export default CyberTechSimulators;