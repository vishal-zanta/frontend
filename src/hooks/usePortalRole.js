import { useAuth } from "@/context/AuthContext";
import { useProfile } from "@/context/ProfileContext";

/**
 * Resolves the active portal identity and role flags by combining
 * AuthContext (staff: admin/officer/CRM/CCE/CCS) and ProfileContext (citizen).
 */
export function usePortalRole() {
  const auth = useAuth();
  const citizenCtx = useProfile();

  const staffProfile = auth?.profile || null;
  const profiledata = auth?.profiledata || {};
  const citizenProfile = citizenCtx?.profile || null;

  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "";

  const isCitizenPath =
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/complaint" ||
    pathname.startsWith("/citizen") ||
    pathname.startsWith("/sahyog");

  const hasStaffProfile = Boolean(
    staffProfile?.role?.designationEnglish || staffProfile?._id || staffProfile,
  );

  const isCitizen =
    isCitizenPath || (Boolean(citizenProfile) && !hasStaffProfile);
  const isStaff = hasStaffProfile && !isCitizen;

  const isAdmin = isStaff && Boolean(profiledata?.isAdmin);
  const isCRM = isStaff && Boolean(profiledata?.isCRM);
  const isOfficer = isStaff && Boolean(profiledata?.isOfficer);
  const isCCE = isStaff && Boolean(profiledata?.isCCE);
  const isCCS = isStaff && Boolean(profiledata?.isCCS);
  const isMultiRoles = isStaff && Boolean(profiledata?.isMultiRoles);

  const role = isCitizen
    ? "citizen"
    : isStaff
      ? profiledata?.role || null
      : null;

  const portal = isCitizen
    ? "citizen"
    : isAdmin
      ? "admin"
      : isCRM
        ? "crm"
        : isOfficer
          ? "officer"
          : null;

  return {
    role,
    portal,
    isCitizen,
    isStaff,
    isAdmin,
    isCRM,
    isOfficer,
    isCCE,
    isCCS,
    isMultiRoles,
    profile: isCitizen ? citizenProfile : staffProfile,
    staffProfile,
    citizenProfile,
    hasPermission: auth?.hasPermission,
    hasRolePermission: auth?.hasRolePermission,
  };
}

export default usePortalRole;
