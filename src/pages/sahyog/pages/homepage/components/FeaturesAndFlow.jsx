import React from "react";
import userFlow from "@/assets/user-flow-steps.webp";
import userFlowEng from "@/assets/user-flow-steps-eng.webp";
import userFlowHinPotrait from "@/assets/user-flow-steps-hin-potrait.webp";
import userFlowEnPotrait from "@/assets/user-flow-steps-en-potrait.webp";
import { useLanguage } from "@/context/LanguageContext";

export default function FeaturesAndFlow() {
  const { t } = useLanguage();

  return (
    <section className="bg-white" id="how-it-works">
      <img
        src={t(userFlowEnPotrait, userFlowHinPotrait)}
        alt="User flow steps"
        className="w-full h-auto block sm:hidden"
      />
      <img
        src={t(userFlowEng, userFlow)}
        alt="User flow steps"
        className="w-full h-auto hidden sm:block"
      />
    </section>
  );
}
