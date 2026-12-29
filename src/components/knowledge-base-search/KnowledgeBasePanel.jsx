import React, { useState } from "react";
import { X, Search, BookOpen, Plus, Minus, Loader2 } from "lucide-react";
import Markdown from "react-markdown";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { useSearchKnowledgeDocument } from "@/pages/admin/knowledge-base/hooks";

export default function KnowledgeBasePanel({ onClose }) {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [topK, setTopK] = useState(3);
  const [submittedQuery, setSubmittedQuery] = useState("");

  const searchMutation = useSearchKnowledgeDocument();

  const handleTopKChange = (next) => {
    const num = Number(next);
    if (Number.isNaN(num)) return;
    setTopK(Math.min(10, Math.max(1, num)));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = search.trim();
    if (!trimmed) return;
    searchMutation.reset();
    setSubmittedQuery(trimmed);
    searchMutation.mutate({ query: trimmed, top_k: topK });
  };

  const searchResult = searchMutation.data?.data?.data;
  const answer = searchResult?.answer;
  const passages = Array.isArray(searchResult?.passages)
    ? searchResult.passages
    : [];

  return (
    <div
      className="absolute bottom-2 -right-3 xs:right-0 w-[min(400px,95vw)] bg-white rounded-2xl shadow-2xl border border-slate-200/60 overflow-hidden flex flex-col"
      style={{ height: "min(560px, 85vh)" }}
    >
      {/* Header matching ChatPanel */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-blue-950 to-blue-700 text-white shrink-0">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 opacity-90" />
          <span className="font-bold text-sm tracking-wide">
            {t("Knowledge Base", "ज्ञानकोष")}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onClose?.()}
          className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          aria-label={t("Close", "बंद करें")}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Top Search Input + top_k + Search Button */}
      <form
        onSubmit={handleSearch}
        className="p-3 border-b border-slate-200/80 bg-white flex flex-col gap-2 shrink-0"
      >
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t(
                "Search knowledge base...",
                "ज्ञानकोष में खोजें...",
              )}
              className="pl-9 pr-8 h-9 text-xs bg-white text-slate-900 border-slate-200"
              autoFocus
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSubmittedQuery("");
                  searchMutation.reset();
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label={t("Clear", "साफ़ करें")}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <Button
            type="submit"
            size="sm"
            className="h-9 px-3 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold shrink-0 cursor-pointer gap-1.5"
            disabled={searchMutation.isPending}
          >
            {searchMutation.isPending ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Search className="w-3.5 h-3.5" />
            )}
            <span>{t("Search", "खोजें")}</span>
          </Button>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-600">
          <span className="font-medium">
            {t("Max Passages", "अधिकतम अंश")}
          </span>
          <div className="inline-flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
            <button
              type="button"
              onClick={() => handleTopKChange(topK - 1)}
              disabled={topK <= 1 || searchMutation.isPending}
              className="h-7 w-7 flex items-center justify-center text-slate-700 hover:bg-slate-200/70 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              aria-label={t("Decrease top_k", "top_k घटाएं")}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="number"
              min={1}
              max={10}
              value={topK}
              onChange={(e) => handleTopKChange(e.target.value)}
              disabled={searchMutation.isPending}
              className="w-9 h-7 text-center text-xs font-semibold text-slate-900 bg-white border-x border-slate-200 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              aria-label="top_k"
            />
            <button
              type="button"
              onClick={() => handleTopKChange(topK + 1)}
              disabled={topK >= 10 || searchMutation.isPending}
              className="h-7 w-7 flex items-center justify-center text-slate-700 hover:bg-slate-200/70 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              aria-label={t("Increase top_k", "top_k बढ़ाएं")}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </form>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-50/50">
        {searchMutation.isPending ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
            <Loader2 className="w-8 h-8 text-blue-700 animate-spin mb-2" />
            <p className="text-xs font-medium text-slate-700">
              {t(
                `Searching for "${submittedQuery}"...`,
                `"${submittedQuery}" के लिए खोजा जा रहा है...`,
              )}
            </p>
          </div>
        ) : searchResult ? (
          <div className="space-y-4">
            {answer && (
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
                  {t("Answer", "उत्तर")}
                </p>
                <div className="text-xs text-slate-800 leading-relaxed space-y-1.5 [&_h3]:font-semibold [&_h3]:text-slate-900 [&_h3]:mt-2 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4 [&_strong]:font-semibold">
                  <Markdown>{String(answer || "")}</Markdown>
                </div>
              </div>
            )}

            {passages.length > 0 && (
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 px-0.5">
                  {t("Passages", "संबंधित अंश")} ({passages.length})
                </p>
                {passages.map((passage, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white border border-slate-200 p-3 shadow-sm space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-700">
                        {t("Passage", "अंश")} #{idx + 1}
                      </span>
                      {typeof passage?.score === "number" && (
                        <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-medium">
                          {Math.round(passage.score * 100)}%
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap space-y-1 [&_h3]:font-semibold [&_h3]:text-slate-900">
                      <Markdown>{String(passage?.text || "")}</Markdown>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!answer && passages.length === 0 && (
              <div className="py-12 text-center text-xs text-slate-500">
                {t("No results found.", "कोई परिणाम नहीं मिला।")}
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
            <BookOpen className="w-10 h-10 text-slate-300 mb-2" />
            <p className="text-xs font-medium text-slate-700">
              {t(
                "Type above and click Search",
                "ऊपर टाइप करें और खोजें पर क्लिक करें",
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
