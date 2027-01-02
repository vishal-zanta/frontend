export function formatWelcomeMessage(welcomeData) {
  if (!welcomeData) return null;

  const greeting = welcomeData.greeting?.trim();
  const options = Array.isArray(welcomeData.options) ? welcomeData.options : [];

  if (!greeting && options.length === 0) return null;

  return {
    id: "welcome-message",
    text: greeting || "Namaste! How can we help?",
    isOutgoing: false,
    isWelcome: true,
    options,
    timestamp: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export function mapApiMessageToChatMessage(apiMsg) {
  const textValue =
    typeof apiMsg?.text === "string"
      ? apiMsg.text
      : typeof apiMsg?.message === "string"
        ? apiMsg.message
        : "";

  const createdAt = apiMsg?.createdAt ? new Date(apiMsg.createdAt) : new Date();

  return {
    id: String(apiMsg?._id ?? apiMsg?.id ?? Date.now()),
    text: textValue,
    isOutgoing: apiMsg?.role === "user",
    options: Array.isArray(apiMsg?.options) ? apiMsg.options : undefined,
    contacts: Array.isArray(apiMsg?.contacts) ? apiMsg.contacts : undefined,
    rating: apiMsg?.rating ?? { helpful: null },
    timestamp: createdAt.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
    isAnswered: apiMsg?.replyStatus === "answered",
    status: apiMsg?.status,
  };
}

export function scrollToBottom(
  id = "ai-chat-bot-message-container",
  isBoxId = false,
  containerId = "ai-chat-bot-message-container",
) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const cleanId = id.replace(/^#/, "");
      const element = isBoxId
        ? document.getElementById(cleanId)
        : document.querySelector(id) || document.getElementById(cleanId);

      if (element) {
        if (isBoxId) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "end",
            inline: "nearest",
          });
        } else {
          element.scrollTop = element.scrollHeight;
        }
        return;
      }

      const container = document.getElementById(containerId);
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    });
  });
}
