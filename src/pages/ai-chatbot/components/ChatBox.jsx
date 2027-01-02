import React, { useCallback, useEffect, useState } from "react";
import ChatBoxHeader from "./ChatBoxHeader";
import MessageLists from "./MessageLists";
import MessageInput from "./MessageInput";
import {
  formatWelcomeMessage,
  mapApiMessageToChatMessage,
} from "../helpers";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getChatHistory,
  rateChatMessage,
  retryChatMessage,
  sendChatMsg,
} from "../api";
import { getErrorToast } from "@/utils/helpers";

const generateUUID = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

const ChatBox = ({ onClose, onReset, welcomeData }) => {
  const ss = sessionStorage.getItem("chat-session-id");
  const [sessionId, setSessionId] = useState(() => ss ?? null);
  const { data: chatHistoryMessages } = useQuery({
    queryKey: ["chat-messages", sessionId],
    queryFn: () => getChatHistory(sessionId),
    enabled: !!sessionId,
  });

  const [messages, setMessages] = useState([]);

  const rateMessageMutation = useMutation({
    mutationFn: rateChatMessage,
    onSuccess: (_res, variables) => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === variables.messageId
            ? { ...msg, rating: { helpful: variables.helpful } }
            : msg,
        ),
      );
    },
    onError: (error) => {
      getErrorToast(error);
    },
  });

  const handleRateMessage = useCallback(
    (messageId, helpful) => {
      rateMessageMutation.mutate({ messageId, helpful });
    },
    [rateMessageMutation],
  );

  const retryMessageMutation = useMutation({
    mutationFn: retryChatMessage,
    onSuccess: () => {},
    onError: (error) => {
      getErrorToast(error);
    },
  });

  const handleRetryMessage = useCallback(
    (messageId) => {
      retryMessageMutation.mutate(messageId);
    },
    [retryMessageMutation],
  );

  const sendMessageMutation = useMutation({
    mutationFn: ({ sessionId: sid, message }) =>
      sendChatMsg({ sessionId: sid, message }),
    onSuccess: (res, variables) => {
      const { __replacedId } = variables;
      const apiMsg = res?.data?.data?.message ?? res?.data?.message;

      if (apiMsg && typeof apiMsg === "object" && apiMsg.role === "user") {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === __replacedId && m.isOutgoing
              ? mapApiMessageToChatMessage(apiMsg)
              : m,
          ),
        );
      }
    },
    onError: (error) => {
      getErrorToast(error);
      setMessages((prev) => prev.filter((msg) => !msg.isLoading));
    },
  });

  const connectToSSE = () => {
    const sseBase =
      String(import.meta.env.VITE_BASE_URL).replace(/\/api\/v1\/?$/, "") +
      "/api";
    const es = new EventSource(`${sseBase}/chat/stream/${sessionId}`);

    es.addEventListener("message.created", (event) => {
      try {
        const parsedData = JSON.parse(event.data);
        const mapped = mapApiMessageToChatMessage(parsedData);
        if (mapped.isOutgoing) return;
        const welcomeMsg = formatWelcomeMessage(welcomeData);

        setMessages((prev) => {
          const withoutLoader = prev.filter((msg) => !msg.isLoading);
          if (withoutLoader.some((msg) => msg.id === mapped.id)) {
            return withoutLoader;
          }
          return [
            ...withoutLoader,
            mapped,
            ...(!mapped.isAnswered && welcomeMsg ? [welcomeMsg] : []),
          ];
        });
      } catch (err) {
        console.error("Failed to parse message.created event:", err);
      }
    });

    es.addEventListener("message.status", (event) => {
      try {
        const parsedData = JSON.parse(event.data);
        if (parsedData.messageId) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === parsedData.messageId
                ? { ...m, status: parsedData.status }
                : m,
            ),
          );
        }
      } catch {}
    });

    return es;
  };

  useEffect(() => {
    let es = null;
    if (sessionId) {
      es = connectToSSE();
    } else {
      const randomId = generateUUID();
      setSessionId(randomId);
      sessionStorage.setItem("chat-session-id", randomId);
    }
    return () => {
      if (es) es.close();
    };
  }, [sessionId]);

  const generateNewSession = useCallback(() => {
    const randomId = generateUUID();
    setSessionId(randomId);
    sessionStorage.setItem("chat-session-id", randomId);
  }, []);

  useEffect(() => {
    if (sessionId) {
      const welcomeMsg = formatWelcomeMessage(welcomeData);
      if (
        chatHistoryMessages?.messages &&
        Array.isArray(chatHistoryMessages.messages) &&
        chatHistoryMessages.messages.length > 0
      ) {
        let appendWelcomeMsg = false;
        const mappedMsgs = chatHistoryMessages.messages.map(
          mapApiMessageToChatMessage,
        );
        const incomingMsgs = [...mappedMsgs].filter((m) => !m.isOutgoing);
        const lastIncomingMsg = incomingMsgs[incomingMsgs.length - 1];
        if (lastIncomingMsg && !lastIncomingMsg.isAnswered) {
          appendWelcomeMsg = true;
        }

        setMessages([
          ...(welcomeMsg ? [welcomeMsg] : []),
          ...mappedMsgs,
          ...(appendWelcomeMsg && welcomeMsg ? [welcomeMsg] : []),
        ]);
      } else {
        setMessages(welcomeMsg ? [welcomeMsg] : []);
      }
    }
  }, [sessionId, chatHistoryMessages, welcomeData]);

  const sendMessageFn = useCallback(
    (messageText) => {
      const trimmed = messageText.trim();
      if (!trimmed || !sessionId) return;
      const id = `${Date.now()}-user`;

      const userMessage = {
        id,
        text: trimmed,
        isOutgoing: true,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      const loaderMessage = {
        id: "loader",
        text: "",
        isOutgoing: false,
        isLoading: true,
      };

      setMessages((prev) => [
        ...prev.filter((msg) => !msg.isLoading),
        userMessage,
        loaderMessage,
      ]);

      sendMessageMutation.mutate({
        sessionId,
        message: trimmed,
        __replacedId: id,
      });
    },
    [sessionId, sendMessageMutation],
  );

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-[1100] w-[95vw] sm:w-[510px] h-[680px] max-h-[88vh] bg-card rounded-2xl border border-border shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 light-only">
      <ChatBoxHeader
        onClose={onClose}
        onReset={onReset ?? generateNewSession}
      />
      <MessageLists
        messages={messages}
        sendMessageFn={sendMessageFn}
        onRateMessage={handleRateMessage}
        isRating={rateMessageMutation.isPending}
        onRetryMessage={handleRetryMessage}
        isRetrying={retryMessageMutation.isPending}
      />
      <MessageInput sendMessageFn={sendMessageFn} />
    </div>
  );
};

export default ChatBox;
