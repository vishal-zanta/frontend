import React from "react";
import HomeLayout from "@/components/HomeLayout";
import Login from "./Login";

export default function PortalHome() {
  return (
    <HomeLayout isLightOnly>
      <Login />
    </HomeLayout>
  );
}
