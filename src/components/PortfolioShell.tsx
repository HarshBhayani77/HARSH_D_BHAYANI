"use client";

import { useEffect, useState } from "react";
import { CommandPalette } from "@/components/CommandPalette";
import { HeroParticleGlobe } from "@/components/HeroParticleGlobe";
import { SpatialCursor } from "@/components/SpatialCursor";
import { SpatialNav } from "@/components/SpatialNav";
import { HeroBento } from "@/components/HeroBento";
import { ProjectsBento } from "@/components/ProjectsBento";
import { ServicesBento } from "@/components/ServicesBento";
import { StackBento } from "@/components/StackBento";
import { AboutBento } from "@/components/AboutBento";
import { ContactBento } from "@/components/ContactBento";

export function PortfolioShell() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [inquiryType, setInquiryType] = useState("");
  const [commandOpen, setCommandOpen] = useState(false);
  const [hoverSurat, setHoverSurat] = useState(false);
  const [showcaseMode, setShowcaseMode] = useState<"portrait" | "globe">("portrait");

  useEffect(() => {
    const handleGlobalShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleGlobalShortcut);
    return () => window.removeEventListener("keydown", handleGlobalShortcut);
  }, []);

  function handleSelectService(subject: string) {
    setSelectedSubject(subject);
    setInquiryType("Freelance Project");
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="relative min-h-screen w-full">
      <HeroParticleGlobe externalHot={hoverSurat} showcaseMode={showcaseMode} />
      <SpatialCursor />
      <SpatialNav onOpenCommand={() => setCommandOpen(true)} />
      {commandOpen && <CommandPalette onClose={() => setCommandOpen(false)} />}
      <main className="relative z-10 pb-20 md:pb-0">
        <HeroBento
          hoverSurat={hoverSurat}
          onHoverSuratChange={setHoverSurat}
          showcaseMode={showcaseMode}
          onShowcaseModeChange={setShowcaseMode}
        />
        <ProjectsBento />
        <StackBento />
        <ServicesBento onSelectService={handleSelectService} />
        <AboutBento />
        <ContactBento
          subject={selectedSubject}
          onSubjectChange={setSelectedSubject}
          inquiryType={inquiryType}
          onInquiryTypeChange={setInquiryType}
        />
      </main>
    </div>
  );
}
