import React from "react";
import HomeLayout from "@/components/HomeLayout";
import CitizenLogin from "./CitizenLogin";

export default function CitizenPortalHome() {
  return (
    <HomeLayout isLightOnly showAvailableDepts>
      <CitizenLogin />
    </HomeLayout>
  );
}
