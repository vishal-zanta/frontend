import React, { useState } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const MessageInput = ({ sendMessageFn }) => {
  const { t } = useLanguage();
  const [text, setText] = useState("");

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendMessageFn(trimmed);
    setText("");
  };

  return (
    <div className="p-3 border-t border-border bg-card shrink-0">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder={t("Type a message...", "संदेश टाइप करें...")}
          className="flex-1 px-3 py-2 text-xs sm:text-sm bg-muted/40 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1C4D8D]/40"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!text.trim()}
          aria-label={t("Send message", "संदेश भेजें")}
          className="p-2.5 rounded-xl bg-[#1C4D8D] hover:bg-[#0D2E5C] disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
