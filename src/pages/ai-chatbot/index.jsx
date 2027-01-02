import React, { useState } from "react";
import LauncherButton from "./components/LauncherButton";
import ChatBox from "./components/ChatBox";
import { useQuery } from "@tanstack/react-query";
import { getWelcomeMenu } from "./api";

const AiChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: welcomeData } = useQuery({
    queryKey: ["welcome-chat"],
    queryFn: getWelcomeMenu,
    staleTime: 1000 * 60 * 15,
    gcTime: 1000 * 60 * 15,
  });

  return (
    <>
      {!isOpen && <LauncherButton onClick={() => setIsOpen(true)} />}
      {isOpen && (
        <ChatBox welcomeData={welcomeData} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
};

export default AiChatBot;
