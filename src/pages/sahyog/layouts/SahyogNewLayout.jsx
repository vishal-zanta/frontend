import React from "react";
import { Outlet } from "react-router-dom";
import Header from "@/pages/sahyog-variants/2/components/Header";
import "../../sahyog-variants/2/sahyog-variation-2.css";
import Footer from "@/pages/sahyog-variants/2/components/Footer";
import Disclaimer from "@/pages/sahyog-variants/2/components/Disclaimer";
import AiChatBot from "@/pages/ai-chatbot";

export default function SahyogNewLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-[#1C4D8D] selection:text-white light-only">
      <div style={{ minHeight: "auto" }} className="sahyog-variant-2">
        <Header />
      </div>

      {/* Main Content Body */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer & Red Disclaimer Banner */}
      <div style={{ minHeight: "auto" }} className="sahyog-variant-2">
        <svg className="symbols" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <symbol id="phone" viewBox="0 0 24 24">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
            </symbol>
            <symbol id="mail" viewBox="0 0 24 24">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m2 6 10 7 10-7" />
            </symbol>
          </defs>
        </svg>
        <Footer />
        <Disclaimer />
      </div>

      <AiChatBot />
    </div>
  );
}
