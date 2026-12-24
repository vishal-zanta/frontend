import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import LangSelector from "@/components/LangSelector";
import { CITIZEN_URL } from "@/utils/constants";

const Header = () => {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const citizenBase = CITIZEN_URL
    ? CITIZEN_URL.endsWith("/")
      ? CITIZEN_URL
      : `${CITIZEN_URL}/`
    : "/";

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="wrap header">
      <a
        href={citizenBase}
        target="_blank"
        rel="noopener noreferrer"
        className="brand"
        onClick={() => setMobileMenuOpen(false)}
      >
        <img
          src="/bihar-logo.png"
          alt={t("Government of Bihar", "बिहार सरकार")}
        />
        <div>
          <strong data-en="Bihar Sahyog Helpline">
            {t("Bihar Sahyog Helpline", "बिहार सहयोग हेल्पलाइन")}
          </strong>
          <span data-en="Government of Bihar">
            {t("Government of Bihar", "बिहार सरकार")}
          </span>
        </div>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={mobileMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMobileMenuOpen((prev) => !prev)}
        aria-label={
          mobileMenuOpen
            ? t("Close menu", "मेनू बंद करें")
            : t("Open menu", "मेनू खोलें")
        }
      >
        <span aria-hidden="true">☰</span>
        <span data-en="Menu">{t("Menu", "मेन्यू")}</span>
      </button>

      <nav
        id="primary-navigation"
        className={mobileMenuOpen ? "is-open" : ""}
        aria-label={t("Main navigation", "मुख्य नेविगेशन")}
      >
        <a
          href={`${citizenBase}sahyog/faq`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileMenuOpen(false)}
          data-en="FAQ"
        >
          {t("FAQ", "सामान्य प्रश्न (FAQ)")}
        </a>
        <a
          href={`${citizenBase}sahyog/sivir-dates`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileMenuOpen(false)}
          data-en="Sivir Dates"
        >
          {t("Sivir Dates", "शिविर तिथियां")}
        </a>
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          data-en="Department login"
        >
          {t("Department login", "विभागीय लॉगिन")}
        </Link>
        <Link
          to="/?role=cce"
          onClick={() => setMobileMenuOpen(false)}
          data-en="Citizen Support Login"
        >
          {t("Citizen Support Login", "नागरिक सहायता लॉगिन")}
        </Link>
        <a
          href={`${citizenBase}login`}
          target="_blank"
          rel="noopener noreferrer"
          className="login"
          onClick={() => setMobileMenuOpen(false)}
          data-en="Citizen login"
        >
          {t("Citizen login", "नागरिक लॉगिन")}
        </a>
        <div className="language nav-language">
          <span className="sr-only">{t("Select Language", "भाषा चुनें")}</span>
          <LangSelector
            className="border-0 shadow-none bg-transparent hover:bg-black/5 py-1 px-1.5"
            selectClassname="font-semibold text-xs text-[#113859]"
            globeClassname="text-[#113859] w-3.5 h-3.5"
          />
        </div>
      </nav>
    </header>
  );
};

export default Header;
