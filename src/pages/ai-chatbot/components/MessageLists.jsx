import React, { useEffect, useRef } from "react";
import MessageBox from "./MessageBox";
import { scrollToBottom } from "../helpers";

const MessageLists = ({
  messages,
  sendMessageFn,
  onRateMessage,
  isRating,
  onRetryMessage,
  isRetrying,
}) => {
  const timerRef = useRef(null);
  useEffect(() => {
    const message = messages[messages.length - 1];
    const idx = messages.length - 1;
    if (message) {
      const id = `#msg-${message.id}-${message.isLoading ? "loader" : message.isOutgoing ? "outgoing" : "incoming"}-${idx}`;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      scrollToBottom(id, true, "ai-chat-bot-message-container");
    }
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [messages]);

  return (
    <div
      id="ai-chat-bot-message-container"
      className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3 bg-muted/20 overscroll-contain"
    >
      {messages.map((message, idx) => (
        <MessageBox
          key={`${message.id}-${idx}`}
          message={message}
          idx={idx}
          onOptionClick={sendMessageFn}
          onRateMessage={onRateMessage}
          isRating={isRating}
          onRetryMessage={onRetryMessage}
          isRetrying={isRetrying}
        />
      ))}
    </div>
  );
};

export default MessageLists;
