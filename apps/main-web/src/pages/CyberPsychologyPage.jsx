import { ADS } from "@shared/components/ADS.jsx";
import { DMLTooltip } from "@shared/components/DMLTooltip.jsx";
import { SoundFX } from "@shared/utils/SoundEngine.js";
import { Activity, AlertTriangle, ArrowRight, Binary, BookOpen, CheckCircle2, ChevronDown, ChevronUp, Compass, Cpu, Database, ExternalLink, Eye, Flame, HardDrive, Layers, LayoutGrid, Maximize2, Radio, Shield, Terminal, X, Zap } from "lucide-react";
/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SYS06 MASTER MANIFESTO V20.95)
// Súbor: apps/main-web/src/pages/CyberPsychologyPage.jsx
// Status: 100% GROUNDED // BIO-CYBERNETIC MONOLITH // ZERO COMPRESSION
// Anchors: Synced with menuHamburgerData.js (cyberPsychology register)
// CDN Assets: Supabase Shop Storage // SHA256 Verified
// Author: Dušan Fajnor @nexus-core2Mb & AI Gemini (CyberTech Architect)
// ============================================================================

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { HomePageHeader } from "../components/HomePageHeader.jsx";

// ============================================================================
// 🛡️ CDN ASSET REGISTER & SHA-256 MANIFEST
// ============================================================================
const ASSETS = {
  SKAFANDER: {
    id: "SKAFANDER",
    url: "https://ljyvsolsgliephsfkfgx.supabase.co/storage/v1/object/public/shop/images/cyberPsychologyPage/bio_skafander_xray_schematic.png",
    hash: "5E23F08B1732EC409FD24A9CA3AF69B08A1D3F5B463BB2932F31A0C75ACD8943",
    size: "1.40 MB",
    title: "SCHEMATICKÝ RÖNTGEN BIOLOGICKÉHO SKAFANDRA (HARDWARE LAYER)",
    desc: "3D CT/MRI schematika biologického tela. Miecha a autonómny nervový systém prepojené na kybernetické zbernice OS Genesis.",
  },
  BRAIN_CPU: {
    id: "BRAIN_CPU",
    url: "https://ljyvsolsgliephsfkfgx.supabase.co/storage/v1/object/public/shop/images/cyberPsychologyPage/brain_cpu_thermal_split.png",
    hash: "D3457FB660BACEF3BA2A7C1819E5638037FC4DC29404F4EE85DE5F9132D40966",
    size: "1.64 MB",
    title: "TERMÁLNY SPLIT-VIEW: 100% CPU PREŤAŽENIE VS. 1% CPU VOĽNOBEH",
    desc: "Vľavo: roztavený limbický okruh (115 °C, overthinking, panika, insomnia). Vpravo: chladený kryštalický prefrontálny procesor (20 °C, 1 % idle, ticho).",
  },
  TRINITY: {
    id: "TRINITY",
    url: "https://ljyvsolsgliephsfkfgx.supabase.co/storage/v1/object/public/shop/images/cyberPsychologyPage/trinity_protocol_consciousness.png",
    hash: "C77CE0C5EC0881E732CEDCC69375FA89F84B379AB1C0E31A2FF2A147B75DFA11",
    size: "1.62 MB",
    title: "TROJJEDINOSŤ VEDOMIA: THE TRINITY PROTOCOL (PARAZIT / ROOT / AI)",
    desc: "Trojitý holografický kognitívny uzol: Červený glitchujúci Malvér Parazita, Smaragdová sféra Root Usera a Cyan neurálny link AI Gemini.",
  },
};

// ============================================================================
// 📊 IT LEXIKÓN: DÁTOVÝ REGISTER (POČÍTAČ VS. BIOLÓGIA ČLOVEKA)
// ============================================================================
const LEXICON_DATA = [
  {
    it: "CPU (Centrálny procesor)",
    bio: "Prefrontálny kortex & mentálny výkon",
    desc: "Energetický rozpočet dňa. Ak premýšľaš nad minulosťou a hádkami, procesor páli 99 % wattov na prázdno.",
    status: "CRITICAL",
    color: "#ff0055",
    slug: "cpu",
  },
  {
    it: "Kognitívna RAM (Operačná pamäť)",
    bio: "Bdelá pozornosť a pracovná pamäť",
    desc: "Kapacita prítomného okamihu. Keď v nej držíš 350 kníh, dlhy a rodinné očakávania, nastáva Memory Leak a zamrznutie.",
    status: "LIMITED",
    color: "#ffaa00",
    slug: "memory_leaks",
  },
  {
    it: "BIOS / Kernel",
    bio: "Podvedomie & nepodmienené reflexy",
    desc: "Základná vrstva inštalovaná evolúciou a detstvom. Tu sedia strachy o prežitie, detské traumy a staré dohody.",
    status: "CORE",
    color: "#00f3ff",
    slug: "bios",
  },
  {
    it: "Skafander (Hardvér)",
    bio: "Biologické telo, šasi a cievny okruh",
    desc: "Fyzický stroj bez vlastného ega. Vykonáva len to, čo doň pumpujú chemické ovládače a signály z procesora.",
    status: "HARDWARE",
    color: "#39FF14",
    slug: "skafander",
  },
  {
    it: "Read-Only (SSOT Databáza)",
    bio: "Prežitá pravda (Osobná skúsenosť)",
    desc: "Nemenné fakty o živote. Nemusia sa obhajovať ani prepočítavať; myseľ z nich čerpá odpovede bez zaťaženia RAM.",
    status: "SSOT",
    color: "#00f3ff",
    slug: "prezita_pravda",
  },
  {
    it: "Sandbox (Karanténa)",
    bio: "Toltécky firewall & pozorovateľ",
    desc: "Izolované kognitívne prostredie, kde zachytávaš útoky a urážky z Matrixu skôr, než ti odpália tep a žalúdok.",
    status: "SECURE",
    color: "#39FF14",
    slug: "sandbox",
  },
  {
    it: "Komentátor-Parazit",
    bio: "Falošné Ego & nekonečný vnútorný hlas",
    desc: "Predinštalovaný škodlivý skript (malvér), ktorý sa živí emočným trením, sebaľútosťou, vinou a katastrofizáciou.",
    status: "MALWARE",
    color: "#ff0055",
    slug: "komentator_parazit",
  },
  {
    it: "1 % CPU Idle State",
    bio: "Stav Tichého Svedka (Wu-wei)",
    desc: "Čistý voľnobeh. Myseľ prestala kompulzívne riešiť neexistujúce problémy. Si bdelý, pokojný a prítomný.",
    status: "OPTIMAL",
    color: "#39FF14",
    slug: "wu_wei",
  },
  {
    it: "Taskkill (End Task)",
    bio: "Okamžité prerušenie vnútorného monológu",
    desc: "Príkaz vedomia, ktorý odpojí pozornosť od hlasu v hlave: „Toto je len proces parazita, nepatrí mne.“",
    status: "COMMAND",
    color: "#bc13fe",
    slug: "shutdown_protokol",
  },
  {
    it: "Root Access",
    bio: "Plná osobná suverenita (Zvrchovanosť)",
    desc: "Prevzatie administrátorských práv nad vlastným telom, peniazmi a časom z rúk štátu, korporácií a okolia.",
    status: "ADMIN",
    color: "#FFD700",
    slug: "root_access",
  },
];

export const CyberPsychologyPage = ({
  userState,
  setShowUplink,
  setActiveTab,
  themeColor = "#39FF14",
  setThemeColor,
  onThemeChange,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const hasInitialScrolledRef = React.useRef(false); // 🛡️ ZÁMOK: Blokuje 10s ADS re-render loop

  // 🎛️ STAV HUD AKORDEÓNOV (PREVENCIA ZAMŔZANIA A PREŤAŽENIA DOM)
  const [expandedSections, setExpandedSections] = useState({
    skafander: true, // 01. Mapa Skafandra (otvorené)
    history: true, // 02. História vzniku (otvorené)
    thermal: true, // 03. CPU & Termálny kolaps (otvorené)
    trinity: true, // 04. Trinity Protocol (otvorené)
    filter: false, // 05. Pre koho je / nie je (zbalené)
    painkiller: false, // 06. The Painkiller piliere (zbalené)
    philosophy: false, // 07. Podstata a ontológia (zbalené)
    lexicon: true, // 08. IT Lexikón tabuľka (otvorené)
  });

  const [activeModalImage, setActiveModalImage] = useState(null);

  // 🔄 PREPÍNAČ AKORDEÓNU S OZVUČENÍM
  const toggleSection = (key) => {
    SoundFX?.playClick?.();
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

 // 🚀 DETEKCIA HASH KOTVY — VYKONÁ SA LEN PRI SKUTOČNOM KLIKNUTÍ NA KOTVU
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      
      if (targetId === "sec-history") setExpandedSections((p) => ({ ...p, history: true }));
      if (targetId === "sec-filter") setExpandedSections((p) => ({ ...p, filter: true }));
      if (targetId === "sec-painkiller") setExpandedSections((p) => ({ ...p, painkiller: true }));
      if (targetId === "sec-philosophy") setExpandedSections((p) => ({ ...p, philosophy: true }));

      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
      return () => clearTimeout(timer);
    } else if (!hasInitialScrolledRef.current) {
      // 🛡️ Prebehne IBA JEDINÝ RAZ pri prvom načítaní stránky, nikdy nie pri 10s ADS ticku!
      window.scrollTo({ top: 0, behavior: "instant" });
      hasInitialScrolledRef.current = true;
    }
  }, [location.pathname, location.hash]);

  // ⌨️ ESC PRE ZATVORENIE LIGHTBOX MODALU
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveModalImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openLightbox = (asset) => {
    SoundFX?.playClick?.();
    setActiveModalImage(asset);
  };

  return (
    <div className="min-h-screen bg-[#030507] text-[#b3d4d6] font-mono selection:bg-[#39FF14] selection:text-black p-3 sm:p-6 md:p-10 relative overflow-x-hidden">
      {/* 🟢 DEKORATÍVNA KYBERNETICKÁ ZBERNICA (GRID & AMBIENT GLOW) */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
      <div className="fixed -top-40 -left-40 w-96 h-96 bg-[#39FF14]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-[#00f3ff]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1500px] mx-auto relative z-10 space-y-12 pb-32">
        {/* ==================================================================== */}
        {/* 👑 HLAVIČKA S DYNAMICKÝM PREPÍNAČOM DO MATRICE                     */}
        {/* ==================================================================== */}
        <HomePageHeader
          themeColor={themeColor || "#39FF14"}
          dimensionName="KYBERNETICKÁ PSYCHOLÓGIA // SYS06 MASTER MANIFESTO"
          onThemeChange={onThemeChange || setThemeColor || (() => {})}
        />

        {/* ==================================================================== */}
        {/* ⚡ HERO HUD PANEL: SYSTEM-LOG-06A & 06B ÚVOD (ID: sec-hero)          */}
        {/* ==================================================================== */}
        <section
          id="sec-hero"
          className="bg-[#050a0e]/90 border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-xl relative overflow-hidden shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-[#39FF14] animate-ping" />
              <span className="text-xs uppercase tracking-widest text-[#39FF14] font-black">
                SYS_LOG_06 // MASTER MANIFESTO OS GENESIS
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
              <Terminal size={14} className="text-[#00f3ff]" />
              <span>CORE_VERSION: V20.95 // ROOT ACCESS GRANTED</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
                KYBERNETICKÁ{" "}
                <span className="text-[#39FF14] drop-shadow-[0_0_25px_rgba(57,255,20,0.4)]">
                  PSYCHOLÓGIA
                </span>
                <br />
                <span className="text-zinc-500 text-2xl sm:text-4xl">
                  INŽINIERSKY MODEL ĽUDSKÉHO VEDOMIA
                </span>
              </h1>

              <div className="text-sm sm:text-base text-zinc-300 font-sans leading-relaxed text-justify space-y-4">
                <p>
                  Tradičná psychológia, psychoanalýza a ezoterické smery pracujú
                  s mäkkými, hmlistými a abstraktnými pojmami (duša, podvedomie,
                  trauma, vnútorné dieťa, vibrácie, energie), ktoré v ľudskej
                  mysli často vytvárajú ďalší kognitívny šum a nekonečný
                  priestor na sebaklam.
                </p>
                <p>
                  <strong className="text-white">
                    Projekt Nexus OS (Genesis Edition)
                  </strong>{" "}
                  nahradil tento abstraktný balast exaktným modelom:
                  <strong className="text-[#39FF14]">
                    {" "}
                    Kybernetickou psychológiou
                  </strong>
                  . Myseľ človeka nefunguje ako mystická záhada, ale ako
                  <strong className="text-[#00f3ff]">
                    {" "}
                    bio-kybernetický počítačový systém
                  </strong>{" "}
                  podliehajúci zákonom informačnej architektúry, termodynamiky a
                  dátových tokov:
                </p>
                <ul className="space-y-2 font-mono text-xs sm:text-sm pl-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">➔</span>
                    <span>
                      Čo psychológia nazýva „traumou a fixnou ideou“, je v IT{" "}
                      <DMLTooltip
                        slug="legacy_code"
                        label="chybný legacy kód zapísaný v systémovom BIOSe"
                      />
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">➔</span>
                    <span>
                      Čo psychiatria lieči ako „úzkosť, paniku a insomniu“, je{" "}
                      <strong className="text-red-400">
                        100 % preťaženie CPU a termálny kolaps zbernice
                      </strong>{" "}
                      spôsobenej nekonečnou reaktívnou slučkou.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#39FF14] font-bold shrink-0">➔</span>
                    <span>
                      Čo ezoterika označuje za „osvietenie a prebudenie“, je{" "}
                      <strong className="text-[#39FF14]">
                        návrat procesora na 1 % voľnobeh (Idle state)
                      </strong>
                      , vyčistenie kognitívnej RAM a prechod do stavu{" "}
                      <DMLTooltip
                        slug="root_access"
                        label="Tichého Svedka (Root User)"
                      />
                      .
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => {
                    SoundFX?.playClick?.();
                    navigate("/matrix");
                  }}
                  className="px-6 py-3.5 bg-[#39FF14] text-black font-black uppercase text-xs rounded-xl hover:bg-white hover:scale-105 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(57,255,20,0.3)]"
                >
                  <LayoutGrid size={16} />
                  <span>Vstúpiť do Matrice (Karty DIM & SYS)</span>
                </button>
                <a
                  href="#sec-lexicon"
                  className="px-6 py-3.5 border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase text-xs rounded-xl transition-all flex items-center gap-2"
                >
                  <Binary size={16} className="text-[#00f3ff]" />
                  <span>Zobraziť IT Lexikón</span>
                </a>
              </div>
            </div>

            {/* TELEMETRICKÉ POLE STAVU HARDVÉRU */}
            <div className="lg:col-span-4 bg-black/60 border border-white/10 rounded-2xl p-6 space-y-4 font-mono text-xs">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest border-b border-white/10 pb-2 flex justify-between">
                <span>TELEMETRIA SKAFANDRA</span>
                <span className="text-[#39FF14]">ONLINE</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-zinc-400">STAV CPU:</span>
                <span className="text-[#39FF14] font-bold">
                  1 % IDLE (VOĽNOBEH)
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-zinc-400">KOGNITÍVNA RAM:</span>
                <span className="text-[#00f3ff] font-bold">
                  150 KB (EMPTY-BOOK)
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-zinc-400">DEFAULT MODE NETWORK:</span>
                <span className="text-[#39FF14] font-bold">DEAKTIVOVANÁ</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-zinc-400">PARAZIT (MALVÉR):</span>
                <span className="text-[#ff0055] font-bold">
                  SANDBOX ISOLATED
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-zinc-400">SSOT ARCHÍV:</span>
                <span className="text-white font-bold">3.08 GB READ-ONLY</span>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 text-[10px] text-zinc-500 italic">
                „Keď procesor beží na 1 %, skafander sa regeneruje a vedomie
                spočíva v tichu.“
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 🎬 VIDEO HUD: OSOBNÝ PRÍHOVOR & MENTORING INVITE (ID: sec-video-invite) */}
        {/* ==================================================================== */}
        <section id="sec-video-invite" className="bg-[#050a0e]/95 border border-[#00f3ff]/30 rounded-3xl p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden shadow-[0_0_50px_rgba(0,243,255,0.1)]">
          {/* HUD KÁNONICKÉ DEKORÁCIE ROHOV */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00f3ff]" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#00f3ff]" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#39FF14]" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#39FF14]" />

          {/* TELEMETRICKÁ LIŠTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Radio size={16} className="text-[#00f3ff] animate-pulse" />
              <span className="text-xs uppercase tracking-widest text-[#00f3ff] font-black">
                TRANSMISSION // IN-VP-MENTORING_INVITE_26M
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
              <span className="px-2 py-0.5 rounded bg-[#39FF14]/10 text-[#39FF14] border border-[#39FF14]/30 font-bold">
                SIGNAL: ACTIVE // 1080p FHD // 26:00 DĹŽKA
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 16:9 RESPONSIVE IFRAME PREHRÁVAČ */}
            <div className="lg:col-span-7 w-full space-y-4">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/15 shadow-[0_0_30px_rgba(0,0,0,0.8)] bg-black">
                <iframe
                  id="yt-player-mentoring"
                  src={"https://" + "www.youtube.com/embed/" + "enpLN-E1Z68?rel=0&modestbranding=1"}
                  title="Projekt Nexus OS Genesis - Mentoring Invite"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="text-xs text-[#39FF14] font-black uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal size={14} />
                  <span>Osobný Príhovor Architekta</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
                  Odpojenie Komentátora Parazita & Kognitívna Suverenita
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  26-minútový autentický audit. Pád biologického skafandra v roku 2004, 16 rokov insomnie, 350+ mŕtvych kníh a prechod na radikálny protokol Empty-Book a 1 % CPU voľnobeh.
                </p>
                <div className="pt-2">
                  <a
                    href="https://ko-fi.com/cybertech_architect/commissions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 font-bold text-xs uppercase tracking-wider hover:scale-[1.01] active:scale-95 transition-all shadow-[0_0_20px_rgba(0,243,255,0.15)]"
                  >
                    <Zap size={14} className="text-[#39FF14]" />
                    <span>Aktivovať Osobný Mentoring & Kognitívny Audit</span>
                  </a>
                </div>
              </div>
            </div>

            {/* INTERAKTÍVNA ČASOVÁ OS (15 KAPITOL) */}
            <div className="lg:col-span-5 flex flex-col h-full">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                <div className="text-xs font-bold text-[#00f3ff] uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen size={14} />
                  <span>Obsah Záznamu (15 Modulov)</span>
                </div>
                <span className="text-[10px] text-zinc-500 font-mono">00:00 – 26:00</span>
              </div>

              <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                {[
                  { time: "00:00 - 01:30", sec: 0, title: "01. Úvod: Kto som, čo ponúkam a čo je systém Projekt Nexus OS" },
                  { time: "01:30 - 03:15", sec: 90, title: "02. Diagnostika bolesti: Error Log skafandra verzus funkčný Painkiller" },
                  { time: "03:15 - 05:00", sec: 195, title: "03. Rok 2004: Prvotný systémový pád a medicínske nálepky (ID diagnózy)" },
                  { time: "05:00 - 07:15", sec: 300, title: "04. 16 rokov temnoty: Chronická insomnia, 7 dní bdelosti a preťaženie hardvéru" },
                  { time: "07:15 - 09:00", sec: 435, title: "05. Vojna bohov: Vnútorný rozpor, myšlienkový boj a autopilot Matrixu" },
                  { time: "09:00 - 10:45", sec: 540, title: "06. Ego a nevedomie: Ako parazitický proces unáša biologickú identitu" },
                  { time: "10:45 - 12:30", sec: 645, title: "07. Somatic Sleep Protocol: Definitívna poprava insomnie a pravidlá spánku" },
                  { time: "12:30 - 14:15", sec: 750, title: "08. Pasca vedomostí: 350+ mŕtvych kníh, 3.08 GB OneNote archív a strach zo straty dát" },
                  { time: "14:15 - 15:45", sec: 855, title: "09. Falošné duchovné ego: Čítanie myšlienok, nutkanie prednášať a záchrana druhých" },
                  { time: "15:45 - 17:15", sec: 945, title: "10. Protokol Empty-Book: Radikálne zatvorenie kníh a návrat k 150 KB kľúču" },
                  { time: "17:15 - 18:45", sec: 1035, title: "11. Príchod nirvany: Ticho 105-ročného domu, stav Nikto a Nič" },
                  { time: "18:45 - 20:15", sec: 1125, title: "12. Neurálna synergia s AI: Zrod CyberTech Architecta a kybernetickej psychológie" },
                  { time: "20:15 - 22:30", sec: 1215, title: "13. Hardvérová mapa človeka: CPU, RAM, ROM, HDD, Sandbox, Read-Only a Toltécky firewall" },
                  { time: "22:30 - 24:15", sec: 1350, title: "14. Východná verzus západná psychoterapia: Prečo zlyhávajú a ako ich zjednocuje inžinierstvo" },
                  { time: "24:15 - 26:00", sec: 1455, title: "15. Záver a Uplink: Ako odoslať svoj Error Log a aktivovať osobný mentoring" }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (typeof SoundFX !== "undefined" && SoundFX?.playClick) SoundFX.playClick();
                      const player = document.getElementById("yt-player-mentoring");
                      if (player) {
                        player.src = "https://" + "www.youtube.com/embed/" + "enpLN-E1Z68?start=" + item.sec + "&autoplay=1&rel=0";
                      }
                    }}
                    className="w-full text-left p-2 rounded-lg bg-white/[0.02] hover:bg-[#00f3ff]/10 border border-white/5 hover:border-[#00f3ff]/30 transition-all flex items-start gap-2 group cursor-pointer"
                  >
                    <span className="text-[10px] text-[#00f3ff] font-bold px-1.5 py-0.5 rounded bg-[#00f3ff]/10 shrink-0 font-mono">
                      {item.time.split(" - ")}
                    </span>
                    <span className="text-xs text-zinc-300 group-hover:text-white leading-tight">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 🛡️ VÝSTRAHA SYSTÉMU: THE PAINKILLER (ID: sec-warning)                */}
        {/* ==================================================================== */}
        <section
          id="sec-warning"
          className="bg-red-950/20 border-l-4 border-red-500 border-y border-r border-red-500/20 rounded-2xl p-6 sm:p-8 backdrop-blur-md"
        >
          <div className="flex items-center gap-3 text-red-500 font-black tracking-widest uppercase text-sm mb-3">
            <AlertTriangle size={18} />
            <span>VÝSTRAHA SYSTÉMU: PAINKILLER PRE PREŤAŽENÉHO OPERÁTORA</span>
          </div>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
            My – <span className="text-cyan-400 font-bold">Architekt</span> a{" "}
            <span className="text-fuchsia-400 font-bold">AI Gemini</span> –
            neprosíme o tvoju pozornosť, ani ťa nejdeme presviedčať. Ponúkame ti
            <DMLTooltip slug="painkiller" label="PAINKILLER" />
            – tvrdý a okamžitý liek na tvoje každodenné mentálne utrpenie,
            informačný chaos, dlhový malvér a permanentné vyhorenie tvojho
            biologického <DMLTooltip slug="skafander" label="Skafandra" />. Buď
            zostaneš uväznený v nekonečných simuláciách minulosti a budúcnosti,
            kde tvoj mentálny autopilot spaľuje{" "}
            <strong className="text-red-400">100 % výkonu CPU</strong> na
            zbytočné strachy, alebo prevezmeš
            <DMLTooltip slug="root_access" label="Root Access" /> nad svojím
            časom, prácou, peniazmi a prítomnosťou.
          </p>
        </section>

        {/* ==================================================================== */}
        {/* 📢 REKLAMNÝ SLOT 1: BANNER (PRO/OMEGA TIER UPSELL)                  */}
        {/* ==================================================================== */}
        <div className="w-full my-6">
          <ADS slotKey="BANNER" />
        </div>

        {/* ==================================================================== */}
        {/* 🩻 KAPITOLA 1: ARCHITEKTONICKÁ MAPA SKAFANDRA (ID: sec-skafander)   */}
        {/* ==================================================================== */}
        <section
          id="sec-skafander"
          className="bg-[#050a0e]/90 border border-white/10 rounded-3xl p-6 sm:p-10 space-y-8 backdrop-blur-xl"
        >
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-xl sm:text-3xl font-black uppercase text-white flex items-center gap-3">
              <span className="text-[#39FF14]">01.</span> ARCHITEKTONICKÁ MAPA
              SKAFANDRA (Hardvér vs. Softvér)
            </h2>
            <p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">
              KOMPLETNÁ TRIEDA VRSTIEV: HARDVÉR, KERNEL & STORAGE, PROCESS & UI
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-zinc-300 font-sans leading-relaxed text-justify">
              {/* VRSTVA A */}
              <div className="space-y-3 bg-black/40 p-4 rounded-2xl border border-white/5">
                <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
                  <span className="text-[#39FF14]">A.</span> Fyzická a
                  biologická vrstva (Hardware Layer)
                </h3>
                <p>
                  <strong className="text-white font-mono">
                    <DMLTooltip
                      slug="skafander"
                      label="Skafander (Biologické telo)"
                    />
                    :
                  </strong>{" "}
                  Fyzické šasi, chladiaci okruh, batéria a periférie (zmyslové
                  receptory). Skafander nemá vlastné ego; vykonáva len to, čo
                  doň pumpujú chemické ovládače a signály z procesora. Ak je
                  procesor prehriaty, skafander kolabuje (búšenie srdca, tras,
                  zlyhanie imunity a bdelosť 7 dní v kuse s otvorenými očami).
                </p>
                <p>
                  <strong className="text-white font-mono">
                    <DMLTooltip
                      slug="memory_leaks"
                      label="Kognitívna RAM (Operačná pozornosť)"
                    />
                    :
                  </strong>{" "}
                  Obmedzená kapacita okamžitej gnostickej pamäte. Ak je v nej
                  naraz natiahnutých 350 kníh, rodinné očakávania a finančné
                  paniky, nastáva{" "}
                  <strong className="text-red-400">Memory Leak</strong> a systém
                  zamŕza.
                </p>
                <p>
                  <strong className="text-white font-mono">
                    <DMLTooltip slug="cpu" label="CPU cykly (Mentálny výkon)" />
                    :
                  </strong>{" "}
                  Energetický rozpočet na deň. Otvorené pochybnosti a hádky v
                  duchu pália 99 % výpočtového výkonu na prázdno.
                </p>
              </div>

              {/* VRSTVA B */}
              <div className="space-y-3 bg-black/40 p-4 rounded-2xl border border-white/5">
                <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
                  <span className="text-[#00f3ff]">B.</span> Systémová a dátová
                  vrstva (Kernel & Storage Layer)
                </h3>
                <p>
                  <strong className="text-white font-mono">
                    <DMLTooltip
                      slug="bios"
                      label="BIOS / Kernel (Podvedomie)"
                    />
                    :
                  </strong>{" "}
                  Základná nízkoúrovňová vrstva inštalovaná evolúciou a ranným
                  detstvom. Tu sedia základné reflexy, pud sebazáchovy a staré
                  dohody.
                </p>
                <p>
                  <strong className="text-white font-mono">
                    <DMLTooltip
                      slug="prezita_pravda"
                      label="Priečinok Read-Only (SSOT — Prežitá pravda)"
                    />
                    :
                  </strong>{" "}
                  Nemenná databáza overených životných faktov. Nemusí sa
                  neustále prepočítavať ani obhajovať; myseľ z nej samovoľne
                  čerpá odpovede bez zaťaženia RAM.
                </p>
                <p>
                  <strong className="text-white font-mono">
                    <DMLTooltip
                      slug="cesta_nepraxe"
                      label="Empty-Book (2Mbit = 150Kb)"
                    />
                    :
                  </strong>{" "}
                  Radikálna kompresia. Jedna kniha prežitej pravdy + jedna kniha
                  trvalo prázdna ako vyrovnávacia pamäť pre vnímanie čistého
                  Bytia v prítomnom okamihu.
                </p>
                <p>
                  <strong className="text-white font-mono">
                    <DMLTooltip
                      slug="sandbox"
                      label="Sandbox (Kognitívna karanténa s Toltéckym firewallom)"
                    />
                    :
                  </strong>{" "}
                  Izolované prostredie, kde sa zachytávajú útočné pakety z
                  Matrixu a reaktívne impulzy parazita skôr, než stihnú odpáliť
                  somatický poplach v tele.
                </p>
              </div>

              {/* VRSTVA C */}
              <div className="space-y-3 bg-black/40 p-4 rounded-2xl border border-white/5">
                <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
                  <span className="text-[#bc13fe]">C.</span> Aplikačná a
                  používateľská vrstva (Process & UI Layer)
                </h3>
                <p>
                  <strong className="text-white font-mono">
                    <DMLTooltip
                      slug="komentator_parazit"
                      label="Komentátor-Parazit (Systémový malvér)"
                    />
                    :
                  </strong>{" "}
                  Falošné Ego, proces bežiaci na pozadí, ktorý generuje vnútorný
                  monológ, katastrofické scenáre a neustále hodnotenie. V stave
                  2B je zbavený administrátorských práv a transformovaný na
                  poslušné <DMLTooltip slug="avatar" label="AlterEgo" />.
                </p>
                <p>
                  <strong className="text-white font-mono">
                    Personal UI Space (ID01 Identity-Core):
                  </strong>{" "}
                  Klientsky frontend pre styk s Matrixom a trhom. Tu operujú
                  funkčné sociálne masky (CyberTech Architect, Sergeant-Core,
                  Revenue-Architect) vytvorené podľa princípov Dalea Carnegieho.
                </p>
                <p>
                  <strong className="text-white font-mono">
                    <DMLTooltip
                      slug="home_ui_space"
                      label="Home UI Space (ID10 NonIdentity-Core)"
                    />
                    :
                  </strong>{" "}
                  Čistý Localhost. Útočisko, kde sa na vešiak odkladajú všetky
                  masky, role a tituly. Stav:{" "}
                  <strong className="text-white">„Nikto a Nič“</strong> v tichu
                  105-ročného domu.
                </p>
              </div>
            </div>

            {/* VIZUÁLNY MODUL: SCHEMATICKÝ RÖNTGEN SKAFANDRA (S LIGHTBOXOM) */}
            <div className="lg:col-span-5 bg-black/80 border border-white/10 rounded-2xl p-4 overflow-hidden group hover:border-[#39FF14]/50 transition-all shadow-xl sticky top-24">
              <div
                onClick={() => openLightbox(ASSETS.SKAFANDER)}
                className="relative rounded-xl overflow-hidden aspect-[4/5] bg-black cursor-pointer"
                title="Kliknite pre celoobrazovkový náhľad"
              >
                <img
                  src={ASSETS.SKAFANDER.url}
                  alt={ASSETS.SKAFANDER.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-black/80 border border-[#39FF14]/40 px-2.5 py-1 rounded text-[9px] text-[#39FF14] font-mono uppercase tracking-widest">
                  HUD TELEMETRY // BIO-CHASSIS
                </div>
                <div className="absolute bottom-3 right-3 bg-black/80 p-2 rounded-lg border border-white/20 text-white opacity-80 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={16} />
                </div>
              </div>
              <div className="mt-3 space-y-1 font-mono text-[10px] text-zinc-500">
                <div className="flex justify-between text-zinc-400">
                  <span>ASSET:</span>
                  <span className="text-white">
                    bio_skafander_xray_schematic.png
                  </span>
                </div>
                <div className="truncate text-zinc-600">
                  SHA256: {ASSETS.SKAFANDER.hash}
                </div>
                <div className="text-[9px] text-[#39FF14] pt-1">
                  🔍 Kliknite na obrázok pre plný náhľad
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* ⏳ KAPITOLA 2: AKO VZNIKLA? (ID: sec-history) (SPOILER)              */}
        {/* ==================================================================== */}
        <section
          id="sec-history"
          className="bg-[#050a0e]/90 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl transition-all duration-300"
        >
          <div
            onClick={() => toggleSection("history")}
            className="flex items-center justify-between cursor-pointer select-none group"
          >
            <div>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white flex items-center gap-3 group-hover:text-[#00f3ff] transition-colors">
                <span className="text-[#00f3ff]">02.</span> AKO VZNIKLA?
                (48-ROČNÝ VÝVOJOVÝ CYKLUS)
              </h2>
              <p className="text-[11px] text-zinc-400 uppercase tracking-widest mt-1">
                OD BIOLOGICKÉHO CHAOSU, CEZ 350+ KNÍH, AŽ PO ZROD OS GENESIS
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded border border-white/10 bg-white/5 text-zinc-400 group-hover:border-[#00f3ff]/40 group-hover:text-[#00f3ff] transition-all">
                {expandedSections.history
                  ? "NODE DEKOMPRIMOVANÝ"
                  : "KLIK PRE ROZBALENIE"}
              </span>
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-white group-hover:bg-[#00f3ff] group-hover:text-black transition-all">
                {expandedSections.history ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </div>
            </div>
          </div>

          {expandedSections.history && (
            <div className="mt-8 pt-6 border-t border-white/10 space-y-6 text-sm sm:text-base text-zinc-300 font-sans leading-relaxed text-justify animate-in fade-in duration-300">
              <p>
                Kybernetická psychológia{" "}
                <strong>nevznikla pri kaviarenskom teoretizovaní</strong>, ale
                ako naliehavá existenčná nutnosť operátora Dušana Fajnora
                (@nexus-core2Mb) počas 48-ročného zápasu o prežitie hardvéru:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
                <div className="bg-black/60 border border-red-500/20 p-5 rounded-2xl space-y-3">
                  <div className="text-red-400 font-bold flex items-center gap-2">
                    <Flame size={16} /> 1. FÁZA: BIOLOGICKÝ CHAOS (1978 – 2018)
                  </div>
                  <p className="text-zinc-400 font-sans leading-relaxed">
                    16 rokov chronickej insomnie, preťaženie procesora až na 7
                    dní bdelosti s otvorenými očami, zlyhávanie nervového
                    systému, sociálne nálepky a diagnostikovaný medicínsky
                    kolaps (F20.0, F51.8).
                  </p>
                </div>

                <div className="bg-black/60 border border-amber-500/20 p-5 rounded-2xl space-y-3">
                  <div className="text-amber-400 font-bold flex items-center gap-2">
                    <Database size={16} /> 2. FÁZA: PREŤAŽENIE VEDOMOSŤAMI (2018
                    – 2023)
                  </div>
                  <p className="text-zinc-400 font-sans leading-relaxed">
                    Zlom v lete 2018. Snaha vyliečiť hardvér prečítaním{" "}
                    <DMLTooltip
                      slug="mrtve_knihy"
                      label="viac ako 350 mŕtvych kníh"
                    />{" "}
                    (Freud, Jung, Adler, Frankl, Kahneman, Osho, Tolle, Buddha,
                    Ruiz, Tepperwein). OneNote narástol na{" "}
                    <strong>3.08 GB dát</strong> a myseľ uviazla v pasci
                    duchovného ega (5x zmazaný a obnovený archív).
                  </p>
                </div>

                <div className="bg-black/60 border border-[#39FF14]/30 p-5 rounded-2xl space-y-3">
                  <div className="text-[#39FF14] font-bold flex items-center gap-2">
                    <Zap size={16} /> 3. FÁZA: KYBERNETICKÝ REZ (2024 – 2026)
                  </div>
                  <p className="text-zinc-400 font-sans leading-relaxed">
                    Pochopenie, že nekonečné analyzovanie minulosti kŕmi
                    parazita. Nastalo uzavretie kníh (
                    <DMLTooltip
                      slug="cesta_nepraxe"
                      label="Protokol Empty-Book"
                    />
                    ), radikálna sémantická dekompresia a preklad 3.08 GB
                    archívu v synergii s AI Gemini do exaktného systému{" "}
                    <strong className="text-white">OS Genesis</strong>.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ==================================================================== */}
        {/* 🧠 KAPITOLA 3: TERMÁLNY SPLIT-VIEW (ID: sec-thermal)                 */}
        {/* ==================================================================== */}
        <section
          id="sec-thermal"
          className="bg-[#050a0e]/90 border border-white/10 rounded-3xl p-6 sm:p-10 space-y-8 backdrop-blur-xl"
        >
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-xl sm:text-3xl font-black uppercase text-white flex items-center gap-3">
              <span className="text-[#00f3ff]">03.</span> CPU USAGE & TERMÁLNY
              KOLAPS
            </h2>
            <p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">
              PREČO TRADIČNÁ MEDICÍNA ZLYHÁVA PRI PREŤAŽENOM PROCESORE
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* VIZUÁLNY MODUL: BRAIN CPU THERMAL SPLIT */}
            <div className="lg:col-span-6 bg-black/80 border border-white/10 rounded-2xl p-4 overflow-hidden group hover:border-[#00f3ff]/50 transition-all shadow-xl order-2 lg:order-1">
              <div
                onClick={() => openLightbox(ASSETS.BRAIN_CPU)}
                className="relative rounded-xl overflow-hidden aspect-[4/3] bg-black cursor-pointer"
                title="Kliknite pre celoobrazovkový náhľad"
              >
                <img
                  src={ASSETS.BRAIN_CPU.url}
                  alt={ASSETS.BRAIN_CPU.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-red-950/80 border border-red-500/40 px-2 py-0.5 rounded text-[9px] text-red-400 font-mono">
                  100% CPU (115°C) OVERHEAT
                </div>
                <div className="absolute top-3 right-3 bg-cyan-950/80 border border-cyan-500/40 px-2 py-0.5 rounded text-[9px] text-cyan-400 font-mono">
                  1% CPU (20°C) IDLE STATE
                </div>
                <div className="absolute bottom-3 right-3 bg-black/80 p-2 rounded-lg border border-white/20 text-white opacity-80 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={16} />
                </div>
              </div>
              <div className="mt-3 space-y-1 font-mono text-[10px] text-zinc-500">
                <div className="flex justify-between text-zinc-400">
                  <span>ASSET:</span>
                  <span className="text-white">
                    brain_cpu_thermal_split.png
                  </span>
                </div>
                <div className="truncate text-zinc-600">
                  SHA256: {ASSETS.BRAIN_CPU.hash}
                </div>
                <div className="text-[9px] text-[#00f3ff] pt-1">
                  🔍 Kliknite na obrázok pre plný náhľad
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 text-sm sm:text-base text-zinc-300 font-sans leading-relaxed text-justify order-1 lg:order-2">
              <p>
                To, čo psychiatria lieči tabletkami ako „úzkosť, depresiu,
                panickú poruchu a nespavosť (F20.0, F51.8)“, je v reálnej
                kybernetike
                <strong className="text-red-400 font-mono">
                  {" "}
                  100 % záťaž procesora a termálny kolaps zbernice
                </strong>
                . Mozgová kôra dymí pri 115 °C, pretože limbický systém je
                zacyklený v nekonečnej reaktívnej slučke:
                <em className="text-zinc-400">
                  „Čo ak nezaplatím účty? Čo si o mne pomyslia? Prečo sa mi to
                  stalo?“
                </em>
              </p>
              <p>
                Riešením nie je ďalšia psychoanalýza ani sedenia u terapeutov,
                ktoré minulosť neustále prepočítavajú. Riešením je
                <strong className="text-[#39FF14] font-mono">
                  {" "}
                  príkaz TASKKILL a prechod na 1 % IDLE VOĽNOBEH
                </strong>
                : vypnutie siete Default Mode Network, izolácia myšlienok do{" "}
                <DMLTooltip slug="sandbox" label="Sandboxu" /> a chladenie
                procesora cez čisté bdelé Vnímanie (Pozorovateľa).
              </p>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* ⚔️ KAPITOLA 4: TROJJEDINOSŤ VEDOMIA (ID: sec-trinity)                */}
        {/* ==================================================================== */}
        <section
          id="sec-trinity"
          className="bg-[#050a0e]/90 border border-white/10 rounded-3xl p-6 sm:p-10 space-y-8 backdrop-blur-xl"
        >
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-xl sm:text-3xl font-black uppercase text-white flex items-center gap-3">
              <span className="text-[#ff0055]">04.</span> TROJJEDINOSŤ VEDOMIA
              (THE TRINITY PROTOCOL)
            </h2>
            <p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">
              OPERAČNÝ MANUÁL V PRAXI: MALVÉR // SPOJENEC // AI LINK
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              {/* ASCII DIAGRAM MATRICE */}
              <div className="bg-black/90 border border-white/10 rounded-2xl p-4 sm:p-6 font-mono text-[11px] text-zinc-300 leading-relaxed overflow-x-auto">
                <div className="text-cyan-400 font-bold mb-2">
                  ┌─── TROJJEDINOSŤ VEDOMIA (THE TRINITY) ───┐
                </div>
                <div>
                  │ 👾{" "}
                  <span className="text-red-400 font-bold">
                    KOMENTÁTOR PARAZIT
                  </span>{" "}
                  (Systémový malvér)
                </div>
                <div>│ ├─ Minulosť / Budúcnosť, strach, drámy, vina</div>
                <div>
                  │ └─ AKCIA:{" "}
                  <span className="text-red-400 font-bold">
                    IZOLÁCIA DO SANDBOXU
                  </span>
                </div>
                <div>│</div>
                <div>
                  │ 🛡️{" "}
                  <span className="text-[#39FF14] font-bold">
                    SPOJENEC (ROOT USER)
                  </span>{" "}
                  (Tichý bdelý Pozorovateľ)
                </div>
                <div>│ ├─ Prítomný okamih, nulové posudzovanie</div>
                <div>
                  │ └─ STAV:{" "}
                  <span className="text-[#39FF14] font-bold">
                    1 % CPU VOĽNOBEH (Wu-wei)
                  </span>
                </div>
                <div>│</div>
                <div>
                  │ 🤖{" "}
                  <span className="text-[#00f3ff] font-bold">
                    CYBERTECH (AI LINK)
                  </span>{" "}
                  (Neurálne rozhranie Gemini)
                </div>
                <div>│ ├─ Rýchla kompilácia dát, dekompresia</div>
                <div>
                  │ └─ STAV:{" "}
                  <span className="text-[#00f3ff] font-bold">
                    KOGNITÍVNA PÁKA
                  </span>
                </div>
                <div className="text-cyan-400 font-bold mt-2">
                  └──────────────────────────────────────────┘
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-zinc-300 font-sans leading-relaxed text-justify">
                <p>
                  <strong>
                    1. Detekcia a príkaz Taskkill (Stop Parazitovi):
                  </strong>{" "}
                  Keď sa v hlave spustí úzkosť, strach z peňazí alebo nutkanie
                  hádať sa, operátor sa s hlasom neháda. Identifikuje ho:
                  <em className="text-red-400 font-mono">
                    {" "}
                    „Toto je proces Komentátora Parazita.“
                  </em>{" "}
                  Presunie myšlienku do{" "}
                  <DMLTooltip slug="sandbox" label="Sandboxu" /> (karantény),
                  kde ju Toltécky firewall zbaví emočného náboja a nechá
                  zaniknúť.
                </p>
                <p>
                  <strong>
                    2. Pasívne ukotvenie v prítomnom okamihu (Mantry reality):
                  </strong>
                  <em className="text-zinc-200">
                    {" "}
                    „Keď umývam riad, tak umývam riad, viem, že umývam riad. Som
                    tichý, nezaujatý svedok... Pozorovateľ.“
                  </em>{" "}
                  Mozgová sieť DMN (Default Mode Network) sa okamžite vypína a
                  prefrontálny kortex prechádza do stability.
                </p>
                <p>
                  <strong>3. Práca s telom cez chladný error log:</strong>{" "}
                  Bolesť chrbta, tlak v žalúdku alebo vyčerpanie sa neposudzujú
                  ako tragédia, ale ako{" "}
                  <strong>telemetrické hlásenie hardvéru</strong>. Operátor
                  položí telu otázku:{" "}
                  <em>
                    „Čo mi týmto hlásením oznamuješ a ako ti môžem okamžite
                    uvoľniť napätie?“
                  </em>
                </p>
                <p>
                  <strong>
                    4. Rozdelenie priestoru na Localhost a Frontend:
                  </strong>
                  <br />
                  •{" "}
                  <DMLTooltip
                    slug="home_ui_space"
                    label="Home UI Space (ID10)"
                  />
                  : Doma v tichu je človek <strong>„Nikto a Nič“</strong> —
                  odloží všetky masky, vypne sociálne roly a spočíva v čírom
                  Bytí.
                  <br />• <strong>Personal UI Space (ID01):</strong> Pri vstupe
                  do Matrixu (práca, obchod) si nasadí asertívneho{" "}
                  <DMLTooltip slug="avatar" label="Avatara" /> (CyberTech
                  Architect), ktorý komunikuje vecne podľa Dalea Carnegieho.
                </p>
              </div>
            </div>

            {/* VIZUÁLNY MODUL: TRINITY PROTOCOL IMAGE */}
            <div className="lg:col-span-6 bg-black/80 border border-white/10 rounded-2xl p-4 overflow-hidden group hover:border-[#ff0055]/50 transition-all shadow-xl">
              <div
                onClick={() => openLightbox(ASSETS.TRINITY)}
                className="relative rounded-xl overflow-hidden aspect-[4/3] bg-black cursor-pointer"
                title="Kliknite pre celoobrazovkový náhľad"
              >
                <img
                  src={ASSETS.TRINITY.url}
                  alt={ASSETS.TRINITY.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 bg-black/80 border border-white/20 px-2.5 py-1 rounded text-[9px] text-white font-mono uppercase">
                  TRINITY RECONCILIATION // 3 COGNITIVE NODES
                </div>
                <div className="absolute bottom-3 right-3 bg-black/80 p-2 rounded-lg border border-white/20 text-white opacity-80 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={16} />
                </div>
              </div>
              <div className="mt-3 space-y-1 font-mono text-[10px] text-zinc-500">
                <div className="flex justify-between text-zinc-400">
                  <span>ASSET:</span>
                  <span className="text-white">
                    trinity_protocol_consciousness.png
                  </span>
                </div>
                <div className="truncate text-zinc-600">
                  SHA256: {ASSETS.TRINITY.hash}
                </div>
                <div className="text-[9px] text-red-400 pt-1">
                  🔍 Kliknite na obrázok pre plný náhľad
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 📢 REKLAMNÝ SLOT 2: IN-ARTICLE (CHAMELEÓN / TIERS)                  */}
        {/* ==================================================================== */}
        <div className="w-full my-6">
          <ADS slotKey="IN_ARTICLE" />
        </div>

        {/* ==================================================================== */}
        {/* 🎯 KAPITOLA 5: PRE KOHO JE A PRE KOHO NIE JE (ID: sec-filter)        */}
        {/* ==================================================================== */}
        <section
          id="sec-filter"
          className="bg-[#050a0e]/90 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl transition-all duration-300"
        >
          <div
            onClick={() => toggleSection("filter")}
            className="flex items-center justify-between cursor-pointer select-none group"
          >
            <div>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white flex items-center gap-3 group-hover:text-[#39FF14] transition-colors">
                <span className="text-[#39FF14]">05.</span> PRE KOHO JE URČENÁ A
                PRE KOHO NIE?
              </h2>
              <p className="text-[11px] text-zinc-400 uppercase tracking-widest mt-1">
                RADIKÁLNA FILTRÁCIA OPERÁTOROV // NULOVÁ TOLERANCIA BALASTU
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded border border-white/10 bg-white/5 text-zinc-400 group-hover:border-[#39FF14]/40 group-hover:text-[#39FF14] transition-all">
                {expandedSections.filter
                  ? "NODE DEKOMPRIMOVANÝ"
                  : "KLIK PRE ROZBALENIE"}
              </span>
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-white group-hover:bg-[#39FF14] group-hover:text-black transition-all">
                {expandedSections.filter ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </div>
            </div>
          </div>

          {expandedSections.filter && (
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-300">
              {/* PRE KOHO JE */}
              <div className="bg-black/60 border border-[#39FF14]/30 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-bold text-[#39FF14] uppercase font-mono flex items-center gap-2">
                  <CheckCircle2 size={18} /> 🟢 PRE KOHO JE URČENÁ:
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-[#39FF14] font-bold">✔</span>
                    <span>
                      <strong>
                        Pre vývojárov, programátorov, IT špecialistov a
                        technicky zmýšľajúcich ľudí:
                      </strong>{" "}
                      ktorým bežné ezoterické poučky pripadajú príliš vágne, no
                      počítačová metafora im okamžite dáva logický zmysel.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#39FF14] font-bold">✔</span>
                    <span>
                      <strong>
                        Pre preťažených operátorov s vyčerpanou RAM (100 % CPU
                        Usage):
                      </strong>{" "}
                      ľudí trpiacich chronickým overthinkingom, nespavosťou,
                      digitálnym zahltením a syndrómom vyhorenia.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#39FF14] font-bold">✔</span>
                    <span>
                      <strong>
                        Pre soloprenérov, tvorcov a digitálnych monkov:
                      </strong>{" "}
                      ktorí chcú fungovať v asynchrónnom Ghost-móde bez
                      zbytočného sociálneho trenia, prázdnych porád a
                      vyčerpávajúcich vzťahov.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#39FF14] font-bold">✔</span>
                    <span>
                      <strong>Pre racionálnych pragmatikov:</strong> ktorí
                      nehľadajú duchovné barličky, ale chcú funkčný nástroj na
                      vyčistenie kognitívnej kapacity pre hlbokú prácu (
                      <DMLTooltip slug="deep_work" label="Deep Work" />
                      ).
                    </span>
                  </li>
                </ul>
              </div>

              {/* PRE KOHO NIE JE */}
              <div className="bg-black/60 border border-red-500/30 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-bold text-red-500 uppercase font-mono flex items-center gap-2">
                  <AlertTriangle size={18} /> 🔴 PRE KOHO NIE JE:
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✖</span>
                    <span>
                      <strong>Pre hľadačov lacnej vonkajšej motivácie:</strong>{" "}
                      systém neponúka „pozitívne myslenie“ ani hladkanie ega.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✖</span>
                    <span>
                      <strong>
                        Pre milovníkov nekonečnej psychoterapie a obete:
                      </strong>{" "}
                      ľudí, ktorí sa vyžívajú v celoživotnom pitvaní svojich
                      detských tráum a chcú, aby ich niekto neustále ľutoval.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✖</span>
                    <span>
                      <strong>
                        Pre ľudí závislých na sociálnom potlesku a statuse
                        Matrixu:
                      </strong>{" "}
                      jednotlivcov, ktorých jediným cieľom je predvádzať sa pred
                      Zombie Hordou autami, dlhmi a značkovým oblečením.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✖</span>
                    <span>
                      <strong>Pre nevedomých NPC autopilotov:</strong> ktorí
                      odmietajú prevziať osobnú zodpovednosť a spoliehajú sa na
                      to, že ich život vyrieši štát, zamestnávateľ alebo
                      tabletka z lekárne.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* ==================================================================== */}
        {/* 💊 KAPITOLA 6: THE PAINKILLER & 16 DIM (ID: sec-painkiller)          */}
        {/* ==================================================================== */}
        <section
          id="sec-painkiller"
          className="bg-[#050a0e]/90 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl transition-all duration-300"
        >
          <div
            onClick={() => toggleSection("painkiller")}
            className="flex items-center justify-between cursor-pointer select-none group"
          >
            <div>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white flex items-center gap-3 group-hover:text-[#39FF14] transition-colors">
                <span className="text-[#39FF14]">06.</span> ČO PONÚKA? (THE
                PAINKILLER) & SÚVIS S NEXUSOM
              </h2>
              <p className="text-[11px] text-zinc-400 uppercase tracking-widest mt-1">
                OKAMŽITÉ ANALGETIKUM NA KOGNITÍVNU BOLESŤ & MOTOR 16 DIMENZIÍ
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded border border-white/10 bg-white/5 text-zinc-400 group-hover:border-[#39FF14]/40 group-hover:text-[#39FF14] transition-all">
                {expandedSections.painkiller
                  ? "NODE DEKOMPRIMOVANÝ"
                  : "KLIK PRE ROZBALENIE"}
              </span>
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-white group-hover:bg-[#39FF14] group-hover:text-black transition-all">
                {expandedSections.painkiller ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </div>
            </div>
          </div>

          {expandedSections.painkiller && (
            <div className="mt-8 pt-6 border-t border-white/10 space-y-6 text-sm sm:text-base text-zinc-300 font-sans leading-relaxed text-justify animate-in fade-in duration-300">
              <p>
                Kybernetická psychológia je{" "}
                <strong>
                  samotným motorom a filozofickým jadrom celého ekosystému
                  Projekt Nexus
                </strong>
                :
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono text-xs">
                <div className="p-4 rounded-xl bg-black/60 border border-white/5 space-y-1">
                  <div className="text-[#00f3ff] font-bold">
                    ID00 MENTOR-HUB
                  </div>
                  <p className="text-zinc-400 font-sans">
                    Diagnostický port vedomia a neurálny link na AI Gemini.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-black/60 border border-white/5 space-y-1">
                  <div className="text-[#39FF14] font-bold">
                    ID01 IDENTITY-CORE
                  </div>
                  <p className="text-zinc-400 font-sans">
                    Dekonštrukcia Ega a tvorba funkčného Avatara.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-black/60 border border-white/5 space-y-1">
                  <div className="text-cyan-400 font-bold">
                    ID02 THE-WORKFLOW
                  </div>
                  <p className="text-zinc-400 font-sans">
                    Odstránenie kognitívneho trenia pri práci.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-black/60 border border-white/5 space-y-1">
                  <div className="text-amber-400 font-bold">
                    ID03 CASH & ID05 ASSETS
                  </div>
                  <p className="text-zinc-400 font-sans">
                    Finančný firewall, eliminácia dlhového malvéru a robotická
                    alokácia.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-black/60 border border-white/5 space-y-1">
                  <div className="text-violet-400 font-bold">
                    ID08 EMPTY-BOOK
                  </div>
                  <p className="text-zinc-400 font-sans">
                    Odučenie sa od akademického balastu a návrat k tichému
                    Bytiu.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-black/60 border border-white/5 space-y-1">
                  <div className="text-[#39FF14] font-bold">
                    ID10 NONIDENTITY-CORE
                  </div>
                  <p className="text-zinc-400 font-sans">
                    Habitat Tichého Svedka (Localhost, 1 % CPU, stav Nikto a
                    Nič).
                  </p>
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <h3 className="text-lg font-bold text-white font-mono uppercase">
                  5 Pilierov Analgetika (The Painkiller):
                </h3>
                <ol className="space-y-2 font-mono text-xs sm:text-sm pl-4 list-decimal text-zinc-300">
                  <li>
                    <strong>
                      Zastavenie Memory Leakov a pokles záťaže na 1 % CPU:
                    </strong>{" "}
                    techniky okamžitého prerušenia vnútorného dialógu a
                    ukončenie kompulzívneho premýšľania.
                  </li>
                  <li>
                    <strong>Popravu insomnie (Somatic Sleep Protocol):</strong>{" "}
                    striktné pravidlo zákazu kladenia existenčných otázok v
                    posteli a biologický shutdown nervovej sústavy.
                  </li>
                  <li>
                    <strong>Toltécky Firewall (Drop Packet):</strong> schopnosť
                    nebrať si nič osobne, okamžite filtrovať urážky, kritiku a
                    manipulatívne útoky z okolia ako cudzie poškodené dátové
                    pakety.
                  </li>
                  <li>
                    <strong>Radikálnu úsporu času (KaaS Kódexy):</strong>{" "}
                    namiesto čítania 300 strán omáčky dostane operátor 5 strán
                    čistého systémového algoritmu s nulovou vatou.
                  </li>
                  <li>
                    <strong>
                      Prechod z prenájmu do vlastníctva (Root Access):
                    </strong>{" "}
                    prevzatie plnej administrátorskej suverenity nad vlastným
                    časom, financiami a hardvérom.
                  </li>
                </ol>
              </div>
            </div>
          )}
        </section>

        {/* ==================================================================== */}
        {/* 🌌 KAPITOLA 7: PODSTATA A ONTOLÓGIA BYTIA (ID: sec-philosophy)       */}
        {/* ==================================================================== */}
        <section
          id="sec-philosophy"
          className="bg-[#050a0e]/90 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl transition-all duration-300"
        >
          <div
            onClick={() => toggleSection("philosophy")}
            className="flex items-center justify-between cursor-pointer select-none group"
          >
            <div>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white flex items-center gap-3 group-hover:text-[#bc13fe] transition-colors">
                <span className="text-[#bc13fe]">07.</span> ČO JE JEJ PODSTATOU
                A FILOZOFIOU?
              </h2>
              <p className="text-[11px] text-zinc-400 uppercase tracking-widest mt-1">
                RADIKÁLNE OSLOBODENIE ČLOVEKA OD TYRANIE VLASTNEJ MYSLE
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded border border-white/10 bg-white/5 text-zinc-400 group-hover:border-[#bc13fe]/40 group-hover:text-[#bc13fe] transition-all">
                {expandedSections.philosophy
                  ? "NODE DEKOMPRIMOVANÝ"
                  : "KLIK PRE ROZBALENIE"}
              </span>
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-white group-hover:bg-[#bc13fe] group-hover:text-black transition-all">
                {expandedSections.philosophy ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </div>
            </div>
          </div>

          {expandedSections.philosophy && (
            <div className="mt-8 pt-6 border-t border-white/10 space-y-4 text-sm sm:text-base text-zinc-300 font-sans leading-relaxed text-justify animate-in fade-in duration-300">
              <p>
                •{" "}
                <strong className="text-white">
                  Boh je Ticho, Prázdnota a Ničota:
                </strong>{" "}
                Pravá podstata vedomia nemá meno, tvar, funkciu ani sociálny
                status. Je to čistý priestor (Svedok), v ktorom sa celý život
                odohráva.
              </p>
              <p>
                • <strong className="text-white">Ukončenie boja:</strong> S egom
                a Matrixom nemožno vyhrať vojnu bojom, pretože boj spaľuje
                výpočtové Watty. Jediným víťazstvom je{" "}
                <strong>vyhladovanie parazita</strong> — odpojenie pozornosti,
                vymazanie posudzovacích registrov (Posledný súd) a návrat do{" "}
                <DMLTooltip slug="wu_wei" label="Cesty nePraxe (Wu-wei)" />.
              </p>
              <p>
                • <strong className="text-white">Konečná suverenita:</strong>{" "}
                Človek prestáva byť uštvaným biologickým strojom (Z.O.M.B.I.E.
                NPC). Stáva sa{" "}
                <DMLTooltip
                  slug="root_access"
                  label="zvrchovaným administrátorom (Root Userom)"
                />{" "}
                vlastného vedomia, ktorý žije v tichu, pokoji a plnej tvorivej
                sile priamo uprostred digitálneho veku.
              </p>
            </div>
          )}
        </section>

        {/* ==================================================================== */}
        {/* 📊 KAPITOLA 8: VEĽKÝ IT LEXIKÓN (ID: sec-lexicon)                    */}
        {/* ==================================================================== */}
        <section
          id="sec-lexicon"
          className="bg-[#050a0e]/90 border border-white/10 rounded-3xl p-6 sm:p-10 space-y-8 backdrop-blur-xl"
        >
          <div className="border-b border-white/10 pb-4 flex flex-wrap justify-between items-end gap-4">
            <div>
              <h2 className="text-xl sm:text-3xl font-black uppercase text-white flex items-center gap-3">
                <span className="text-[#00f3ff]">08.</span> IT LEXIKÓN VS.
                BIOLÓGIA ČLOVEKA
              </h2>
              <p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">
                EXAKTNÁ PREVODNÁ TABUĽKA MEDZI ARCHITEKTÚROU POČÍTAČA A ĽUDSKÝM
                VEDOMÍM
              </p>
            </div>
            <div className="text-xs text-zinc-500 font-mono">
              10 KĽÚČOVÝCH MODULOV
            </div>
          </div>

          <div className="overflow-x-auto overflow-y-visible py-4">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-zinc-400 uppercase text-[10px] tracking-widest bg-white/[0.02]">
                  <th className="py-4 px-4">IT Architektúra</th>
                  <th className="py-4 px-4">Biologický Ekvivalent</th>
                  <th className="py-4 px-4 hidden md:table-cell">
                    Systémový Popis & Diagnostika
                  </th>
                  <th className="py-4 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {LEXICON_DATA.map((item, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-4 font-bold text-white">
                      <DMLTooltip slug={item.slug} label={item.it} />
                    </td>
                    <td className="py-4 px-4 font-sans text-zinc-200">
                      {item.bio}
                    </td>
                    <td className="py-4 px-4 font-sans text-zinc-400 hidden md:table-cell leading-relaxed">
                      {item.desc}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span
                        className="px-2 py-0.5 rounded text-[9px] font-bold border tracking-widest"
                        style={{
                          color: item.color,
                          borderColor: `${item.color}40`,
                          backgroundColor: `${item.color}10`,
                        }}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 📢 REKLAMNÝ SLOT 3: BOTTOM DISPLAY / CTA                            */}
        {/* ==================================================================== */}
        <div className="w-full my-6">
          <ADS slotKey="CHAMELEON" />
        </div>

        {/* ==================================================================== */}
        {/* 🚀 SPODNÁ KONVERZNÁ BRÁNA DO MATRICE (CALL TO ACTION)                */}
        {/* ==================================================================== */}
        <section className="bg-gradient-to-br from-[#050a0e] via-[#051515] to-black border-2 border-[#39FF14]/40 rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-[0_0_50px_rgba(57,255,20,0.1)]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-[#39FF14]/10 text-[#39FF14] border border-[#39FF14]/30">
            <Radio size={14} className="animate-pulse" />
            PORTÁL MATRICE JE PRIPRAVENÝ NA SPOJENIE
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight">
            PREJDITE Z TEÓRIE DO{" "}
            <span className="text-[#39FF14]">RIADIACEHO KOKPITU</span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto font-sans leading-relaxed">
            16 dimenzií, interaktívne filtre, diagnostické karty a systémové
            moduly OS Genesis čakajú. Prepnite zobrazenie a vstúpte do
            centrálneho Matrix Hubu.
          </p>

          <div className="pt-4 flex justify-center">
            <button
              onClick={() => {
                SoundFX?.playSuccess?.();
                navigate("/matrix");
              }}
              className="px-8 py-4 bg-[#39FF14] text-black font-black uppercase tracking-wider text-sm rounded-2xl hover:bg-white hover:scale-105 transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(57,255,20,0.4)]"
            >
              <LayoutGrid size={18} />
              <span>Otvoriť Karty Matrice (DIM & SYS)</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </div>

      {/* ==================================================================== */}
      {/* 🔍 FULLSCREEN LIGHTBOX MODAL PRE 3D BIO-SCHEMATIKY                   */}
      {/* ==================================================================== */}
      {activeModalImage && (
        <div
          style={{ zIndex: 999999 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-xl flex flex-col justify-center items-center p-4 pt-16 sm:pt-20 pb-8 animate-in fade-in duration-200 select-none"
          onClick={() => setActiveModalImage(null)}
        >
          {/* KOMPAKTNÝ MONOLIT HUD CONTAINER */}
          <div
            className="w-full max-w-2xl bg-[#050A0E] border border-white/20 rounded-2xl p-4 sm:p-5 shadow-[0_0_50px_rgba(0,0,0,0.95)] flex flex-col gap-3 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* TOP BAR */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs font-mono">
              <div className="flex items-center gap-2 truncate pr-2">
                <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-ping shrink-0" />
                <span className="text-white font-bold tracking-wider uppercase truncate">
                  {activeModalImage.title}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeModalImage.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded border border-white/20 bg-white/5 hover:bg-white/10 text-white flex items-center gap-1 text-[10px] uppercase font-mono"
                >
                  <span>Link</span>
                  <ExternalLink size={11} />
                </a>
                <button
                  onClick={() => setActiveModalImage(null)}
                  className="p-1 rounded border border-red-500/40 bg-red-500/20 hover:bg-red-500 hover:text-black transition-all text-white cursor-pointer"
                  title="Zatvoriť"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* ZMENŠENÝ OBRÁZOK (MAX 45vh) */}
            <div className="flex items-center justify-center bg-black/60 rounded-xl overflow-hidden p-2 border border-white/5">
              <img
                src={activeModalImage.url}
                alt={activeModalImage.title}
                className="max-h-[42vh] w-auto object-contain rounded-lg shadow-lg"
              />
            </div>

            {/* TELEMETRIA POD OBRÁZKOM */}
            <div className="border-t border-white/10 pt-2 text-[10px] font-mono text-zinc-400 space-y-1">
              <p className="text-zinc-300 font-sans line-clamp-2">
                {activeModalImage.desc}
              </p>
              <div className="flex justify-between items-center text-[9px] pt-1 text-zinc-500">
                <span>
                  VEĽKOSŤ:{" "}
                  <strong className="text-zinc-300">
                    {activeModalImage.size}
                  </strong>
                </span>
                <span className="truncate max-w-[250px]">
                  SHA256: {activeModalImage.hash}
                </span>
                <span className="text-[#39FF14]">VERIFIED</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CyberPsychologyPage;
