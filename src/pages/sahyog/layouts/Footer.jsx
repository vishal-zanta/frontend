import React from "react";
import { Phone, Mail, MapPin, ShieldCheck, AlertCircle } from "lucide-react";
import { useSahyogTranslation } from "../translations";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useSahyogTranslation();
  const { t: translate } = useLanguage();

  return (
    <>
      <footer
        className="bg-[#0b1329] text-slate-300 pt-14 pb-8 border-t border-slate-800 text-xs"
        id="contact"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-slate-800/80">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-base text-white tracking-tight">
                  {t.header.title}
                </span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed font-normal">
                {t.footer.portalDesc}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4 tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>{t.footer.contactUs}</span>
              </h4>
              <ul className="space-y-3 text-slate-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-semibold text-white">
                    {t.footer.tollFree}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <a
                    href="mailto:sahyoghelpline@bihar.gov.in"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    sahyoghelpline@bihar.gov.in
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>{t.footer.stateCallCenter}</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4 tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>{t.footer.addressTitle}</span>
              </h4>
              <div className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong className="text-white font-medium">
                    {t.footer.addressText[0]}
                  </strong>
                  <br />
                  {t.footer.addressText[1]}
                  <br />
                  {t.footer.addressText[2]}
                  <br />
                  {t.footer.addressText[3]}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-center sm:text-left text-xs">
            <div>{t.footer.copyright}</div>
            <div className="flex items-center gap-2">
              <span>
                {translate("Designed & Developed by", "द्वारा डिज़ाइन एवं विकसित")}
              </span>
              <span className="font-bold text-white bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                {t.footer.developedBy}
              </span>
            </div>
          </div>
        </div>
      </footer>

      <div className="bg-red-700 text-white py-2.5 px-4 text-center text-xs font-semibold tracking-wide border-t border-red-800 shadow-inner">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-200 shrink-0" />
          <p className="leading-snug">{t.footer.disclaimer}</p>
        </div>
      </div>
    </>
  );
}
