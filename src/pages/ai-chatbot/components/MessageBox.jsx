import React from "react";
import {
  AlertCircle,
  Check,
  Clock,
  Loader2,
  Phone,
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import "./MessageBox.css";
import Markdown from "react-markdown";

const MessageBox = ({
  message,
  onOptionClick,
  onRateMessage,
  isRating,
  onRetryMessage,
  isRetrying,
  idx,
}) => {
  if (message.isLoading) {
    return (
      <div
        id={`msg-${message.id}-loader-${idx}`}
        className="flex flex-col items-start gap-1"
      >
        <div className="rounded-2xl rounded-tl-sm bg-card border border-border px-4 py-3 shadow-sm">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:-0.3s]" />
            <span className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:-0.15s]" />
            <span className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce" />
          </div>
        </div>
      </div>
    );
  }

  if (message.isWelcome) {
    return (
      <div
        id={`msg-${message.id}-incoming-${idx}`}
        className="flex flex-col items-start gap-1"
      >
        <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-card border border-border px-3.5 py-3 shadow-sm">
          <p className="text-xs text-foreground leading-relaxed font-medium">
            {message.text}
          </p>

          {message.options && message.options.length > 0 && (
            <div className="mt-3 flex flex-col gap-2">
              {message.options.map((option, optIdx) => (
                <div
                  key={optIdx}
                  onClick={() => onOptionClick?.(option)}
                  className="w-full text-left px-2.5 py-2 rounded-xl border border-border bg-muted/30 hover:bg-[#1C4D8D]/10 hover:border-[#1C4D8D]/40 text-xs leading-snug text-foreground transition-colors cursor-pointer shadow-2xs"
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>

        {message.timestamp && (
          <span className="text-[10px] text-muted-foreground px-1">
            {message.timestamp}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col gap-1 ${
        message.isOutgoing ? "items-end" : "items-start"
      }`}
      id={`msg-${message.id}-${message.isOutgoing ? "outgoing" : "incoming"}-${idx}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
          message.isOutgoing
            ? "bg-[#1C4D8D] text-white rounded-tr-sm"
            : "bg-card border border-border text-foreground rounded-tl-sm"
        }`}
      >
        <div className="whitespace-pre-wrap chat-message-text space-y-0 flex flex-col">
          <Markdown>{String(message.text || "")}</Markdown>
        </div>

        {!message.isOutgoing &&
          message.contacts &&
          message.contacts.length > 0 &&
          message.contacts[0]?.href && (
            <a
              href={message.contacts[0].href}
              title={
                message.contacts[0].label || message.contacts[0].value || "Call"
              }
              className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C4D8D]/10 hover:bg-[#1C4D8D]/20 text-[#1C4D8D] text-xs font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>
                {message.contacts[0].value ||
                  message.contacts[0].label ||
                  "Call"}
              </span>
            </a>
          )}
      </div>

      {!message.isOutgoing &&
        !message.isWelcome &&
        !message.isLoading &&
        message.rating?.helpful == null && (
          <div className="flex items-center gap-2 px-1 text-[11px] text-muted-foreground">
            <span>Is this reply helpful?</span>
            <button
              type="button"
              disabled={isRating}
              onClick={() => onRateMessage?.(message.id, true)}
              title="Helpful"
              aria-label="Thumbs up"
              className="p-1 rounded hover:bg-muted hover:text-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={isRating}
              onClick={() => onRateMessage?.(message.id, false)}
              title="Not helpful"
              aria-label="Thumbs down"
              className="p-1 rounded hover:bg-muted hover:text-destructive disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ThumbsDown className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

      {(message.timestamp || (message.isOutgoing && message.status)) && (
        <div className="flex items-center justify-end gap-1 px-1">
          {message.timestamp && (
            <span className="text-[10px] text-muted-foreground">
              {message.timestamp}
            </span>
          )}
          {message.isOutgoing && message.status === "pending" && (
            <Clock
              className="w-3 h-3 text-muted-foreground"
              aria-label="Pending"
            />
          )}
          {message.isOutgoing && message.status === "processing" && (
            <Loader2
              className="w-3 h-3 text-muted-foreground animate-spin"
              aria-label="Processing"
            />
          )}
          {message.isOutgoing && message.status === "sent" && (
            <Check className="w-3 h-3 text-emerald-500" aria-label="Sent" />
          )}
          {message.isOutgoing && message.status === "failed" && (
            <>
              <AlertCircle
                className="w-3 h-3 text-destructive"
                aria-label="Failed"
              />
              <button
                type="button"
                disabled={isRetrying}
                onClick={() => onRetryMessage?.(message.id)}
                title="Resend message"
                aria-label="Resend message"
                className="p-0.5 rounded hover:bg-muted text-destructive disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <RotateCcw
                  className={`w-3 h-3 ${isRetrying ? "animate-spin" : ""}`}
                />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default MessageBox;
