import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Phone, ExternalLink } from "lucide-react";
import { useSahyogTranslation } from "../../translations";

export default function Faq() {
  const { t, lang } = useSahyogTranslation();
  const [expandedFaqs, setExpandedFaqs] = useState({
    0: true,
    1: true,
  });

  const toggleFaq = (index) => {
    setExpandedFaqs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleExpandAll = () => {
    const allOpen = {};
    t.faqs.items.forEach((_, idx) => {
      allOpen[idx] = true;
    });
    setExpandedFaqs(allOpen);
  };

  const handleCollapseAll = () => {
    setExpandedFaqs({});
  };

  return (
    <div
      className="w-full light-only min-h-screen"
      style={{
        background:
          "linear-gradient(150deg, #f8f1e4, #edf2f4 52%, #edf3ec)",
        color: "#14344c",
      }}
    >
      {/* Page Hero Header */}
      <section className="bg-gradient-to-r from-[#113859] to-[#255784] text-white py-10 px-4 sm:px-8 shadow-inner">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {t.faqs.title}
          </h1>
          <p className="text-xs sm:text-sm text-white/85 mt-2 max-w-2xl mx-auto font-normal">
            {t.faqs.subtitle}
          </p>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Top Controls: Question Counter & Expand / Collapse Buttons */}
          <div className="flex items-center justify-between gap-4 mb-6 pb-3 border-b border-[#d8dedf]">
            <span className="text-xs sm:text-sm font-semibold text-[#113859]">
              {lang === "hi"
                ? `कुल प्रश्न: ${t.faqs.items.length}`
                : `Total Questions: ${t.faqs.items.length}`}
            </span>

            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={handleExpandAll}
                className="px-3.5 py-1.5 rounded-lg bg-white border border-[#d8dedf] text-[#113859] hover:bg-[#faf7ee] font-semibold transition-colors cursor-pointer"
              >
                {lang === "hi" ? "सभी खोलें" : "Expand All"}
              </button>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="px-3.5 py-1.5 rounded-lg bg-white border border-[#d8dedf] text-[#113859] hover:bg-[#faf7ee] font-semibold transition-colors cursor-pointer"
              >
                {lang === "hi" ? "सभी बंद करें" : "Collapse All"}
              </button>
            </div>
          </div>

          {/* Questions List Accordion */}
          <div className="space-y-3.5">
            {t.faqs.items.map((item, idx) => {
              const isOpen = !!expandedFaqs[idx];

              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 bg-white overflow-hidden ${
                    isOpen
                      ? "border-[#255784] shadow-md ring-1 ring-[#113859]/10"
                      : "border-[#d8dedf] hover:border-[#255784]/50 shadow-2xs"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-[#faf7ee]/70 transition-colors"
                  >
                    <div className="flex items-start gap-3.5 flex-1">
                      <span
                        className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#113859] text-white"
                            : "bg-[#faf7ee] text-[#113859] border border-[#d8dedf]"
                        }`}
                      >
                        {idx + 1}
                      </span>

                      <div className="flex-1">
                        <h2
                          className={`text-sm sm:text-base font-bold leading-snug transition-colors ${
                            isOpen ? "text-[#113859]" : "text-[#14344c]"
                          }`}
                        >
                          {item.question.replace(/^\d+\.\s*/, "")}
                        </h2>
                      </div>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-[#113859]/10 text-[#113859] rotate-180"
                          : "bg-[#faf7ee] text-[#647684]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-[#d8dedf] bg-[#faf7ee]/50 text-xs sm:text-sm text-[#14344c] leading-relaxed animate-in fade-in-50 duration-200">
                      <div className="pl-10 space-y-2">
                        {item.answer.split("\n").map((line, lIdx) => {
                          if (line.startsWith("•") || line.startsWith("..")) {
                            return (
                              <div
                                key={lIdx}
                                className="flex items-start gap-2.5 py-0.5 text-[#14344c] font-medium pl-2"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#113859] mt-2 shrink-0"></span>
                                <span>{line.replace(/^[•.]+\s*/, "")}</span>
                              </div>
                            );
                          }
                          if (line.startsWith("*(")) {
                            return (
                              <div
                                key={lIdx}
                                className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium"
                              >
                                {line.replace(/\*/g, "")}
                              </div>
                            );
                          }
                          return (
                            <p
                              key={lIdx}
                              className="text-[#14344c] leading-relaxed font-normal"
                            >
                              {line}
                            </p>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Assistance Banner */}
          <div className="mt-12 bg-[#faf7ee] border border-[#d8dedf] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
            <div>
              <div className="flex items-center gap-2 text-[#f77b10] font-bold text-xs uppercase tracking-wider mb-1">
                <Phone className="w-4 h-4" />
                <span>
                  {lang === "hi"
                    ? "24×7 / 365 दिन नागरिक सहायता उपलब्ध"
                    : "24×7 / 365 Days Citizen Helpline Available"}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#113859]">
                {lang === "hi"
                  ? "क्या आपको अतिरिक्त सहायता चाहिए?"
                  : "Still Have Questions Or Need Help?"}
              </h3>
              <p className="text-xs text-[#647684] mt-1 max-w-md leading-relaxed">
                {lang === "hi"
                  ? "टोल-फ्री 1100 पर कॉल करें अथवा सीधे नागरिक पोर्टल पर अपनी शिकायत दर्ज करें।"
                  : "Call toll-free 1100 anytime to speak directly with an executive, or file a complaint online."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="tel:1100"
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#113859] hover:bg-[#255784] text-white font-bold text-xs shadow-md transition-all hover:scale-105 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#f77b10]" />
                <span>{lang === "hi" ? "कॉल 1100" : "Call 1100"}</span>
              </a>
              <Link
                to="/login"
                state={{ to: "/citizen/raise" }}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#f77b10] hover:bg-[#e06a05] text-white font-bold text-xs shadow-md transition-all hover:scale-105 cursor-pointer"
              >
                <span>
                  {lang === "hi" ? "शिकायत दर्ज करें" : "File Complaint"}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
