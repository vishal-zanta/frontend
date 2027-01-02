import React from "react";
import { Bot, RotateCcw, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ChatBoxHeader = ({ onReset, onClose }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-r from-[#1C4D8D] to-[#0D2E5C] text-white p-3.5 sm:p-4 flex items-center justify-between shrink-0 shadow-sm">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="relative w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/20 shrink-0">
          <Bot className="w-5 h-5 text-sky-300" />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-blue-950" />
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-xs sm:text-sm tracking-tight truncate flex items-center gap-1.5">
            <span>{t("Bihar Sahyog Assistant", "बिहार सहयोग सहायक")}</span>
          </h3>
          <span className="text-[10px] text-sky-200/90 flex items-center gap-1">
            {t("Online • Sahyog Helpline", "ऑनलाइन • सहयोग हेल्पलाइन")}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onReset}
          title={t("Reset Chat", "चैट रीसेट करें")}
          className="p-1.5 hover:bg-white/15 rounded-lg text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onClose}
          title={t("Close Chat", "चैट बंद करें")}
          className="p-1.5 hover:bg-white/15 rounded-lg text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatBoxHeader;
