"use client";

import { useState } from "react";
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

  function handleSelectService(subject: string) {
    setSelectedSubject(subject);
    setInquiryType("Freelance Project");
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="relative min-h-screen w-full">
      <SpatialCursor />
      <SpatialNav />
      <main>
        <HeroBento />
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
