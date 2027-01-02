import React from "react";
import PortalLayout from "@/components/PortalLayout";
import CenterLayout from "@/components/CenterLayout";
import RaiseComplaintFlow from "@/components/raise-complaint/RaiseComplaintFlow";
import { useProfile } from "@/context/ProfileContext";
import { useGetConfig } from "@/hooks/query/useGetConfig";

export default function RaiseComplaint({ role = "citizen" }) {
  const { profile } = useProfile();
  const { data: configData } = useGetConfig();
  const grievanceMaxUploadSizeMB =
    configData?.data?.data?.grievanceMaxUploadSizeMB || 1;

  return (
    <PortalLayout role={role}>
      <CenterLayout>
        <RaiseComplaintFlow
          role={role}
          profile={profile}
          showChannel={false}
          grievanceMaxUploadSizeMB={grievanceMaxUploadSizeMB}
        />
      </CenterLayout>
    </PortalLayout>
  );
}
