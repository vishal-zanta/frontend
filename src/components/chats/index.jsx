import React, { useState } from "react";
import { BookOpen, MessageSquareDot } from "lucide-react";
import ChatPanel from "./ChatPanel";
import FloatingChatButton from "./FloatingChatButton";
import KnowledgeBasePanel from "@/components/knowledge-base-search/KnowledgeBasePanel";
import { useGetProfile } from "@/hooks/query/useGetProfile";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ChatWidget() {
  const [activeView, setActiveView] = useState(null); // null | "menu" | "chat" | "knowledge"
  const { data: profileRes } = useGetProfile();
  const { profiledata } = useAuth();
  const { t } = useLanguage();
  const currentUserId = profileRes?.data?.data?._id;

  const canUseKnowledgeBase = Boolean(
    profiledata?.isAdmin || profiledata?.isCRM,
  );
  const isOpen = activeView !== null;

  const handleToggle = () => {
    if (isOpen) {
      setActiveView(null);
    } else {
      setActiveView(canUseKnowledgeBase ? "menu" : "chat");
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end gap-2">
      {/* Panel */}
      <div
        className={`transition-all duration-300 origin-bottom-right p-4 ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-4 pointer-events-none"
        }`}
      >
        {activeView === "menu" && (
          <div className="w-64 bg-card border border-border rounded-2xl shadow-2xl p-2 space-y-1.5">
            <button
              type="button"
              onClick={() => setActiveView("knowledge")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted text-left transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-foreground">
                  {t("Knowledge Base", "ज्ञानकोष")}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {t("Search SOPs, guides & policies", "SOP, गाइड और नीतियाँ खोजें")}
                </div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setActiveView("chat")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted text-left transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <MessageSquareDot className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-foreground">
                  {t("Messages", "संदेश")}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {t("Team chat & conversations", "टीम चैट और बातचीत")}
                </div>
              </div>
            </button>
          </div>
        )}

        {activeView === "chat" && (
          <ChatPanel
            onClose={(fn) => {
              setActiveView(null);
              fn && fn();
            }}
            currentUserId={currentUserId}
          />
        )}

        {activeView === "knowledge" && (
          <KnowledgeBasePanel onClose={() => setActiveView(null)} />
        )}
      </div>

      {/* Floating button */}
      <FloatingChatButton isOpen={isOpen} onClick={handleToggle} />
    </div>
  );
}


