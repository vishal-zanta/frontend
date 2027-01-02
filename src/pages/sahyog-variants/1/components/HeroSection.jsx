import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { FileIcon, PhoneIcon, HeadsetIcon } from "./Icons";
import { content } from "./content";
import sahyogHeroV4 from "@/assets/sahyog-variants/1/sahyog-hero-v4.webp";
import heroSecondV7 from "@/assets/sahyog-variants/1/hero-second-v7.webp";

const HeroSection = () => {
  const { t } = useLanguage();

  const [activeVisual, setActiveVisual] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setActiveVisual((prev) => (prev === 0 ? 1 : 0));
    }, 4500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  return (
    <section
      id="hero-banner"
      className="relative overflow-hidden bg-[#10365e] text-white border-b-4 border-[#f57b18]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-label="Bihar Sahyog Helpline Hero"
    >
      <div className="relative w-full h-[220px] xs:h-[270px] sm:hidden bg-[#09203a] overflow-hidden">
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out pointer-events-none overflow-hidden ${
            activeVisual === 0 ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={activeVisual !== 0}
        >
          <img
            src={sahyogHeroV4}
            alt={t(
              "Bihar leadership greeting citizens",
              "बिहार के स्मारकों की पृष्ठभूमि में नमस्ते करते नेता",
            )}
            className="w-full h-full object-cover object-[70%_center]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10365e] via-transparent to-black/20 pointer-events-none" />
        </div>

        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out pointer-events-none overflow-hidden ${
            activeVisual === 1 ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={activeVisual !== 1}
        >
          <img
            src={heroSecondV7}
            alt={t(
              "Bihar public address",
              "बिहार की पृष्ठभूमि के साथ जनसभा को संबोधित करते नेता",
            )}
            className="w-full h-full object-cover object-[85%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10365e] via-transparent to-black/20 pointer-events-none" />
        </div>

        <div className="absolute z-20 bottom-3 right-3 bg-[#09294b]/90 backdrop-blur-xs border border-white/20 border-l-4 border-l-[#f57b18] rounded px-2.5 xs:px-3.5 py-1 xs:py-1.5 shadow-xl flex items-center justify-between gap-2.5 text-white">
          <span className="text-xs text-[#d5e4ee] leading-tight font-medium">
            {t("PUBLIC SERVICE.", "जनसेवा।")}
            <br />
            {t("OUR COMMITMENT.", "हमारा संकल्प।")}
          </span>
          <strong className="flex items-center gap-1 font-bold text-sm xs:text-base leading-tight shrink-0 text-[#ffc06a]">
            24×7
          </strong>
        </div>
      </div>

      <div className="hidden sm:block absolute inset-0 z-0">
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out pointer-events-none overflow-hidden ${
            activeVisual === 0 ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={activeVisual !== 0}
        >
          <img
            src={sahyogHeroV4}
            alt={t(
              "Bihar leadership greeting citizens",
              "बिहार के स्मारकों की पृष्ठभूमि में नमस्ते करते नेता",
            )}
            className="w-full h-full object-cover object-[65%_center] sm:object-[60%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051d3e]/95 via-[#07244b]/80 md:via-[#0a2b4e]/50 to-transparent" />
        </div>

        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out pointer-events-none overflow-hidden bg-gradient-to-br from-[#74357c] to-[#b77791] ${
            activeVisual === 1 ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={activeVisual !== 1}
        >
          <img
            src={heroSecondV7}
            alt={t(
              "Bihar public address",
              "बिहार की पृष्ठभूमि के साथ जनसभा को संबोधित करते नेता",
            )}
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091d3a]/95 via-[#0d2140]/85 md:via-[#142340]/60 to-transparent" />
        </div>

        <div className="absolute right-4 sm:right-8 bottom-4 md:bottom-6 z-20 flex items-center gap-4 bg-[#09294b]/85 backdrop-blur-md px-4 py-2.5 rounded-md border border-white/20 shadow-lg text-white">
          <span className="text-xs tracking-wider border-r border-white/30 pr-4 font-medium text-[#e4eef9]">
            {t(content.hero.commitment.en, content.hero.commitment.hi)}
          </span>
          <div className="flex items-center gap-2">
            <strong className="text-xl font-black text-[#ffc06a] leading-none">
              24×7
            </strong>
            <small className="text-xs font-medium text-white/90 leading-tight block">
              {t(content.hero.supportBadge.en, content.hero.supportBadge.hi)}
            </small>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 w-full">
        <div className="w-full sm:w-[62%] md:w-[60%] lg:w-[56%] py-6 xs:py-8 sm:py-16 lg:py-20 sm:min-h-[580px] lg:min-h-[620px] flex flex-col justify-center">
          <div className="max-w-[620px]">
            <div className="flex items-center gap-2 xs:gap-3 text-xs sm:text-sm font-semibold tracking-widest text-[#d0e0ef] uppercase mb-3 xs:mb-4 sm:mb-5">
              <span className="w-5 xs:w-8 h-[2px] bg-[#ffb35b] inline-block" />
              <span>{t(content.hero.eyebrow.en, content.hero.eyebrow.hi)}</span>
            </div>

            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black leading-[1.25] tracking-tight drop-shadow-md mb-3.5 xs:mb-4">
              <span>
                {t(content.hero.titleLine1.en, content.hero.titleLine1.hi)}
              </span>
              <br />
              <span>
                {t(content.hero.titleLine2.en, content.hero.titleLine2.hi)}
              </span>
              <br />
              <em className="not-italic text-[#ffc06a] whitespace-normal xs:whitespace-nowrap">
                {t(
                  content.hero.titleLine3Highlight.en,
                  content.hero.titleLine3Highlight.hi,
                )}
              </em>
            </h1>

            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-[#eef4fc] leading-relaxed max-w-[520px] mb-5 xs:mb-6 sm:mb-8">
              {t(content.hero.description.en, content.hero.description.hi)}
            </p>

            <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3.5 xs:gap-5 sm:gap-7 mb-5 xs:mb-6">
              <Link
                to="/login"
                state={{ to: "/citizen/raise" }}
                className="inline-flex items-center justify-center gap-2 xs:gap-2.5 min-h-[46px] xs:min-h-[50px] px-5 xs:px-6 py-2.5 xs:py-3 rounded-md font-bold text-sm xs:text-base bg-[#f57b18] hover:bg-[#e06d12] text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 text-center"
              >
                <FileIcon className="w-4 xs:w-5 h-4 xs:h-5 text-white shrink-0" />
                <span>
                  {t(content.hero.registerBtn.en, content.hero.registerBtn.hi)}
                </span>
              </Link>

              <a
                href={`tel:${content.hero.helplineNumber}`}
                className="flex items-center justify-center xs:justify-start gap-2.5 xs:gap-3 group py-1 xs:py-0"
                aria-label="Toll-free 1100"
              >
                <div className="w-9 h-9 xs:w-11 xs:h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-[#ffb757]/20 group-hover:border-[#ffb757] transition-all shrink-0">
                  <PhoneIcon className="w-5 xs:w-6 h-5 xs:h-6 text-[#ffb757]" />
                </div>
                <div>
                  <small className="block text-xs font-semibold tracking-wider text-[#cfdeec] uppercase">
                    {t(
                      content.hero.tollFreeLabel.en,
                      content.hero.tollFreeLabel.hi,
                    )}
                  </small>
                  <b className="block text-xl xs:text-2xl sm:text-3xl font-extrabold text-white leading-none tracking-wide group-hover:text-[#ffb757] transition-colors">
                    {content.hero.helplineNumber}
                  </b>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-2 xs:gap-2.5 text-xs sm:text-sm text-[#dce9f5]">
              <HeadsetIcon className="w-3.5 xs:w-4 h-3.5 xs:h-4 text-[#ffb757] shrink-0" />
              <span>
                {t(content.hero.assurance.en, content.hero.assurance.hi)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
