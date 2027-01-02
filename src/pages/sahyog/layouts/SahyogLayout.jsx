import React from "react";
import { Outlet } from "react-router-dom";
import TopBar from "./TopBar";
import HeaderBranding from "./HeaderBranding";
import MainNavbar from "./MainNavbar";
import Footer from "./Footer";
import AiChatBot from "@/pages/ai-chatbot";

export default function SahyogLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-[#1C4D8D] selection:text-white light-only">
      <TopBar />
      <HeaderBranding />
      <MainNavbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <AiChatBot />
    </div>
  );
}
