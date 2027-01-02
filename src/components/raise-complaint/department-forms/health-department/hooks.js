import { useEffect, useState } from "react";
import { getMappedMasterData, getDistrictMappedData } from "./helpers";
import { postFormFields } from "@/lib/idb";
import { checkIdbDataExpiry } from "../../helpers";
import {
  getExternalMasterData,
  getExternalDistrictData,
  getCitizenExternalMasterData,
  getCitizenExternalDistrictData,
} from "@/api/externalDept.api";
import { usePortalRole } from "@/hooks/usePortalRole";

export const usePostPreCall = (departmentCode = "HEALTH", isCitizenFlag) => {
  const [fields, setFields] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;

  async function getDataFromApis() {
    const fetchMaster = isCitizen
      ? getCitizenExternalMasterData
      : getExternalMasterData;
    const fetchDistrict = isCitizen
      ? getCitizenExternalDistrictData
      : getExternalDistrictData;

    const [masterRes, districtRes] = await Promise.all([
      fetchMaster(departmentCode),
      fetchDistrict(departmentCode),
    ]);

    const mappedMasterData = getMappedMasterData(masterRes?.data?.data);
    const mappedDistrictData = getDistrictMappedData(districtRes?.data?.data);
    return { ...mappedDistrictData, ...mappedMasterData };
  }

  useEffect(() => {
    const getData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const { dataFromDb, isExpired } =
          await checkIdbDataExpiry(departmentCode);

        if (!dataFromDb || isExpired) {
          const mappedData = await getDataFromApis();
          await postFormFields(departmentCode, mappedData);
          setFields(mappedData);
        } else {
          setFields(dataFromDb?.fields || {});
        }
      } catch (err) {
        console.error("Error fetching external grievance data:", err);
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };

    getData();
  }, [departmentCode, isCitizen]);

  return {
    fields,
    isLoading,
    error,
  };
};
