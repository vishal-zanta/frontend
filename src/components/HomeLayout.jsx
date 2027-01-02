import React from "react";
import { PORTAL_META, DASHBOARD_KPIS } from "@/lib/biharData";
import { useLanguage } from "@/context/LanguageContext";
import "@/pages/sahyog-variants/2/sahyog-variation-2.css";
import Header from "@/pages/sahyog-variants/2/components/Header";
import Footer from "@/pages/sahyog-variants/2/components/Footer";
import Disclaimer from "@/pages/sahyog-variants/2/components/Disclaimer";
import AvailbleDept from "@/components/AvailbleDept";

const HomeLayout = ({
  children,
  isHidePhoto = false,
  isLightOnly = false,
  showAvailableDepts = false,
}) => {
  const { t } = useLanguage();
  return (
    <div
      className={`${isLightOnly ? "light-only bg-slate-50 " : ""}min-h-screen relative bg-gradient-to-br from-slate-50 via-blue-50/30 to-sky-50 ${!isLightOnly ? "dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 " : ""}overflow-x-hidden transition-colors`}
    >
      {/* Header */}
      {/* <div className="relative z-20 bg-gradient-to-r from-blue-950 via-blue-800 to-blue-600 dark:from-slate-900 dark:via-blue-950 dark:to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-sm">
              <img
                src={biharGovtLogo}
                alt={t("Government of Bihar", "बिहार सरकार")}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-xl font-bold">
                {t(PORTAL_META.name, "सहयोग हेल्पलाइन पोर्टल")}
              </div>
              {PORTAL_META.dept ? (
                <div className="text-sm text-white/70">{PORTAL_META.dept}</div>
              ) : null}
            </div>
          </div>

          <a
            href={CITIZEN_URL}
            // target=""
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-all shadow-xs border border-white/20 cursor-pointer active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>{t("Home Page", "मुख्य पृष्ठ")}</span>
          </a>

        
        </div>
      </div> */}

      {/* Tagline banner */}
      {/* <div className="relative z-20 bg-blue-50 dark:bg-slate-900/80 border-b border-blue-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between text-sm">
          <span className="text-blue-800 dark:text-blue-300 font-medium">
            {t(PORTAL_META.tagline, "सुशासन ही जनसेवा - बिहार सरकार")}
          </span>
          <div className="flex items-center gap-3 text-xs text-blue-600 dark:text-blue-400">
         
          <LangSelector />
          </div>
        </div>
      </div> */}

      {/* SVG Icon Definitions for Sahyog Variant 2 Footer */}
      {/* <svg className="symbols" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <symbol id="phone" viewBox="0 0 24 24">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
          </symbol>
          <symbol id="mail" viewBox="0 0 24 24">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 6 10 7 10-7" />
          </symbol>
        </defs>
      </svg> */}

      <div style={{ minHeight: "auto" }} className="sahyog-variant-2 bg-white border-b border-[#d8dedf]">
        <Header />
      </div>

      {/* Main content - CM card on left, Login form on right */}
      <div
        className={`relative ${isHidePhoto ? "max-w-full" : "max-w-6xl"} mx-auto px-4 sm:px-6 py-8 sm:py-12`}
      >
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
            {/* <div className="flex flex-col items-center text-center p-4 w-full max-w-sm">
            <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden bg-white/80 dark:bg-slate-900/80 shadow-md border border-slate-200/80 dark:border-slate-800 mb-4 flex items-center justify-center">
              <img
                src={cmPhoto}
                alt={t("Shri Samrat Choudhary", "श्री सम्राट चौधरी")}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <h2 className="text-2xl font-bold text-[#00388c] dark:text-blue-400 tracking-tight">
              {t("Shri Samrat Choudhary", "श्री सम्राट चौधरी")}
            </h2>
            <p className="text-base font-semibold text-[#b82218] dark:text-red-400 mt-1">
              {t("Honourable Chief Minister", "माननीय मुख्यमंत्री")}
            </p>
            <p className="text-sm text-muted-foreground mt-0.5 font-medium">
               {t("Government of Bihar", "बिहार सरकार")}
            </p>
          </div> */}
          {/* Right Side - Login */}
          <div
            className={`w-full ${isHidePhoto ? "max-w-7xl" : "max-w-md"} flex flex-col items-center`}
          >
            {children}
          </div>
        </div>

        {showAvailableDepts && (
          <div className="mt-6">
            <AvailbleDept isLightOnly={isLightOnly} />
          </div>
        )}

        <div className="text-center mt-12 text-xs text-muted-foreground">
          {t(
            `${PORTAL_META.name} - ${PORTAL_META.version} - Government of Bihar - All Rights Reserved`,
            `सहयोग हेल्पलाइन पोर्टल - ${PORTAL_META.version} - बिहार सरकार - सर्वाधिकार सुरक्षित`,
          )}
        </div>
      </div>

      <div style={{ minHeight: "auto" }} className="sahyog-variant-2">
        <Footer />
        <Disclaimer />
      </div>
    </div>
  );
};

export default HomeLayout;