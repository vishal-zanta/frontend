import React from "react";
import HeroSection from "./components/HeroSection";
import GrievanceStats from "./components/GrievanceStats";
import FeaturesAndFlow from "./components/FeaturesAndFlow";

export default function SahyogHomePage() {
  return (
    <div className="w-full">
      <HeroSection />
      <GrievanceStats />
      <FeaturesAndFlow />
    </div>
  );
}
