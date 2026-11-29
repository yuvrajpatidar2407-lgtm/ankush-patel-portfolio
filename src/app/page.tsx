import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { EducationSection } from "@/components/EducationSection";
import { LegalJourneySection } from "@/components/LegalJourneySection";
import { YuvaSansadSection } from "@/components/YuvaSansadSection";
import { LeadershipAndVisionSection } from "@/components/LeadershipAndVisionSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { GallerySection } from "@/components/GallerySection";
import { ConnectAndContactSection } from "@/components/ConnectAndContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <LegalJourneySection />
        <YuvaSansadSection />
        <LeadershipAndVisionSection />
        <AchievementsSection />
        <GallerySection />
        <ConnectAndContactSection />
      </main>
      <Footer />
    </div>
  );
}
