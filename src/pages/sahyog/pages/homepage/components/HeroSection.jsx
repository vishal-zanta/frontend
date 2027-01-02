import React from "react";
import banner from "@/assets/slider-2.webp";
import bannerEng from "@/assets/slider-2-eng.webp";
import bannerPotrait from "@/assets/slider-2-hin-potrait.webp";
import bannerEngPotrait from "@/assets/slider-2-eng-potrait.webp";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="w-full bg-[#f1f5f9] border-b border-slate-200/80">
      <div className="mx-auto">
        <div className="relative w-full overflow-hidden shadow-xs">
          <img
            src={t(bannerEngPotrait, bannerPotrait)}
            alt="Bihar Sahyog Helpline - Government of Bihar"
            className="w-full h-auto object-cover block sm:hidden"
          />
          <img
            src={t(bannerEng, banner)}
            alt="Bihar Sahyog Helpline - Government of Bihar"
            className="w-full h-full object-cover hidden sm:block"
          />
        </div>
      </div>
    </section>
  );
}
