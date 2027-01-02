import React from "react";
import { Bot, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const LauncherButton = ({ onClick }) => {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 hover:from-blue-800 hover:to-indigo-950 text-white rounded-full shadow-2xl shadow-blue-900/40 border border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      title={t("Open Bihar Sahyog Assistant", "बिहार सहयोग सहायक खोलें")}
      aria-label={t(
        "Open AI Sahyog Helpline Assistant",
        "एआई सहयोग हेल्पलाइन सहायक खोलें",
      )}
    >
      <div className="relative">
        <Bot className="w-6 h-6 text-sky-300 transition-transform group-hover:rotate-6" />
        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-blue-900 animate-pulse" />
      </div>
      <div className="text-left hidden sm:block">
        <div className="text-xs font-bold leading-tight flex items-center gap-1">
          <span>{t("Sahyog AI Assistant", "सहयोग एआई सहायक")}</span>
          <Sparkles className="w-3 h-3 text-amber-300" />
        </div>
        <div className="text-[10px] text-blue-200/80 leading-none">
          {t("Bihar Helpline Assistant", "बिहार हेल्पलाइन सहायक")}
        </div>
      </div>
    </button>
  );
};

export default LauncherButton;
