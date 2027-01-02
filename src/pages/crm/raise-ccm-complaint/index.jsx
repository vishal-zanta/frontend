import React from "react";
import RaiseComplaintFlow from "@/components/raise-complaint/RaiseComplaintFlow";
import { useAuth } from "@/context/AuthContext";
import useGetFileSize from "@/hooks/query/useGetFileSize";

export default function CRMRaiseComplaint() {
  const { profiledata } = useAuth();
  const { data } = useGetFileSize();
  const grievanceMaxUploadSizeMB = data?.data?.grievanceMaxUploadSizeMB || 1;

  return (
    <RaiseComplaintFlow
      role="crm"
      showChannel={!profiledata?.isCCE}
      grievanceMaxUploadSizeMB={grievanceMaxUploadSizeMB}
    />
  );
}
