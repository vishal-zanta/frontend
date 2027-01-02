import React, { createContext, useState, useContext } from "react";

export const checkPermissionManual = (validPermissions, permission) => {
  if (validPermissions.includes("ALL")) return true;
  if (!permission) return false;
  if (Array.isArray(permission)) {
    return permission.some((p) => validPermissions.includes(p));
  }
  return validPermissions.includes(permission);
};

const authContext = createContext(null);

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);

  const hasPermission = (permission) => {
    const validPermissions = profile?.role?.permissions || [];
    return checkPermissionManual(validPermissions, permission);
  };

  return (
    <authContext.Provider value={{ profile, setProfile, hasPermission }}>
      {children}
    </authContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(authContext);
  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
};
