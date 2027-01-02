import React from "react";
import UtilityBar from "./components/UtilityBar";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import NoticeBanner from "./components/NoticeBanner";
import ImpactSection from "./components/ImpactSection";
import ServicesSection from "./components/ServicesSection";
import ProcessSection from "./components/ProcessSection";
import SupportSection from "./components/SupportSection";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import AiChatBot from "@/pages/ai-chatbot";

const SahyogPageVariant1 = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#162f47] antialiased selection:bg-[#ffb757]/30 selection:text-[#10365e] overflow-x-hidden light-only">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-[#204e83] focus:font-bold focus:shadow-lg focus:rounded-md focus:border focus:border-[#204e83]"
      >
        {t("Skip to main content", "मुख्य सामग्री पर जाएं")}
      </a>

      <UtilityBar />
      <Header />

      <main className="flex-1">
        <HeroSection />
        <NoticeBanner />
        <ImpactSection />
        <ServicesSection />
        <ProcessSection />
        <SupportSection />
        <AboutSection />
      </main>

      <Footer />
      <AiChatBot />
    </div>
  );
};

export default SahyogPageVariant1;
