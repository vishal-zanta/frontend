import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useProfile } from "@/context/ProfileContext";
import { getCitizenProfile } from "@/api/citizenAuth.api";
import FullScreenLoader from "@/components/FullScreenLoader";
import {
  deleteCitizenTokenFromStorage,
  getCitizenTokenFromStorage,
} from "@/lib/axios";

export default function CitizenProtectedRoute({ children }) {
  const { setProfile } = useProfile();
  const token = getCitizenTokenFromStorage();

  const { data, isLoading, error } = useQuery({
    queryKey: ["citizen-auth-profile"],
    queryFn: getCitizenProfile,
    retry: false,
    enabled: !!token,
  });

  useEffect(() => {
    if (isLoading || error || !data) return;
    setProfile(data?.data?.data);
  }, [isLoading, error, data, setProfile]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (error || !data) {
    deleteCitizenTokenFromStorage();
    return <Navigate to="/login" replace state={{ redirect: false }} />;
  }

  return children;
}
