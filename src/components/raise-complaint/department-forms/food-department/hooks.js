import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { checkIdbDataExpiry } from "../../helpers";
import {
  getExternalMasterData,
  getCitizenExternalMasterData,
} from "@/api/externalDept.api";
import { postFormFields } from "@/lib/idb";
import { usePortalRole } from "@/hooks/usePortalRole";

const CACHE_TIME = 5 * 60 * 1000;

export const useGetFoodOptions = (deptOrConfig = "FOOD", isCitizenFlag) => {
  const departmentCode =
    typeof deptOrConfig === "string"
      ? deptOrConfig
      : deptOrConfig?.departmentCode || "FOOD";
  const explicitFlag =
    typeof deptOrConfig === "object" ? deptOrConfig?.isCitizen : isCitizenFlag;
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof explicitFlag === "boolean" ? explicitFlag : portalIsCitizen;

  const [options, setOptions] = useState({
    type: [],
    category: [],
    state: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const staticKeys = ["types", "categories", "states"];

  useEffect(() => {
    async function fetchStaticOptions() {
      setLoading(true);
      setError(null);
      try {
        const fetchMaster = isCitizen
          ? getCitizenExternalMasterData
          : getExternalMasterData;
        const { dataFromDb, isExpired } =
          await checkIdbDataExpiry(departmentCode);
        if (!dataFromDb || isExpired) {
          let res = await Promise.all(
            staticKeys.map((key) => fetchMaster(departmentCode, { type: key })),
          );
          res = res.map((r) => r?.data?.data);

          const stateList = Array.isArray(res?.[2]?.data)
            ? res[2].data
            : Array.isArray(res?.[2])
              ? res[2]
              : [];

          const mappedData = {
            type: (res?.[0] || []).map((v) => ({
              label: v.typeName,
              value: v.typeId,
              labelHindi: v?.nameHindi,
            })),
            category: (res?.[1]?.categories || res?.[1] || []).map((v) => ({
              label: v.categoryName,
              value: v.categoryId,
              labelHindi: v?.nameHindi,
            })),
            state: (stateList || []).map((v) => ({
              label: v.name,
              value: v.id,
              labelHindi: v?.nameHindi,
            })),
          };
          setOptions(mappedData);
          await postFormFields(departmentCode, mappedData);
        } else {
          setOptions({
            type: dataFromDb.fields?.type || [],
            category: dataFromDb.fields?.category || [],
            state: dataFromDb.fields?.state || [],
          });
        }
      } catch (err) {
        console.error("Error fetching static food options:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchStaticOptions();
  }, [departmentCode, isCitizen]);

  return {
    options,
    loading,
    isLoading: loading,
    error,
    setOptions,
  };
};

export const useGetFoodDistrictOptions = (
  stateId = 10,
  departmentCode = "FOOD",
  isCitizenFlag,
) => {
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;
  const fetchMaster = isCitizen
    ? getCitizenExternalMasterData
    : getExternalMasterData;

  const {
    data: districtOptions = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["food-districts", departmentCode, stateId, isCitizen],
    queryFn: async () => {
      const res = await fetchMaster(departmentCode, {
        type: "districts",
        stateId,
      });
      const resData = res?.data?.data;
      const list = Array.isArray(resData?.data)
        ? resData.data
        : Array.isArray(resData)
          ? resData
          : [];

      return list.map((v) => ({
        label: v.name || v.districtName || v.label,
        value: v.id ?? v.districtId ?? v.districtCode ?? v.value,
        labelHindi: v?.nameHindi || v?.name,
      }));
    },
    enabled: Boolean(stateId && departmentCode),
    staleTime: CACHE_TIME,
    gcTime: CACHE_TIME,
  });

  return {
    options: districtOptions,
    districtOptions,
    loading: isLoading,
    isLoading,
    error,
    refetch,
  };
};

export const useGetFoodBlockOptions = (
  districtId,
  departmentCode = "FOOD",
  isCitizenFlag,
) => {
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;
  const fetchMaster = isCitizen
    ? getCitizenExternalMasterData
    : getExternalMasterData;

  const {
    data: blockOptions = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["food-blocks", departmentCode, districtId, isCitizen],
    queryFn: async () => {
      const res = await fetchMaster(departmentCode, {
        type: "blocks",
        districtId,
      });
      const resData = res?.data?.data;
      const list = Array.isArray(resData?.data)
        ? resData.data
        : Array.isArray(resData)
          ? resData
          : [];

      return list.map((v) => ({
        label: v.name || v.blockName || v.label,
        value: v.id ?? v.blockId ?? v.blockCode ?? v.value,
        labelHindi: v?.nameHindi || v?.name,
      }));
    },
    enabled: Boolean(districtId && departmentCode),
    staleTime: CACHE_TIME,
    gcTime: CACHE_TIME,
  });

  return {
    options: blockOptions,
    blockOptions,
    loading: isLoading,
    isLoading,
    error,
    refetch,
  };
};

export const useGetFoodPanchayatOptions = (
  blockId,
  departmentCode = "FOOD",
  isCitizenFlag,
) => {
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;
  const fetchMaster = isCitizen
    ? getCitizenExternalMasterData
    : getExternalMasterData;

  const {
    data: panchayatOptions = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["food-panchayats", departmentCode, blockId, isCitizen],
    queryFn: async () => {
      const res = await fetchMaster(departmentCode, {
        type: "panchayats",
        blockId,
      });
      const resData = res?.data?.data;
      const list = Array.isArray(resData?.data)
        ? resData.data
        : Array.isArray(resData)
          ? resData
          : [];

      return list.map((v) => ({
        label: v.name || v.panchayatName || v.label,
        value: v.id ?? v.panchayatId ?? v.panchayatCode ?? v.value,
        labelHindi: v?.nameHindi || v?.name,
      }));
    },
    enabled: Boolean(blockId && departmentCode),
    staleTime: CACHE_TIME,
    gcTime: CACHE_TIME,
  });

  return {
    options: panchayatOptions,
    panchayatOptions,
    loading: isLoading,
    isLoading,
    error,
    refetch,
  };
};

export const useGetFoodVillageOptions = (
  panchayatId,
  departmentCode = "FOOD",
  isCitizenFlag,
) => {
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;
  const fetchMaster = isCitizen
    ? getCitizenExternalMasterData
    : getExternalMasterData;

  const {
    data: villageOptions = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["food-villages", departmentCode, panchayatId, isCitizen],
    queryFn: async () => {
      const res = await fetchMaster(departmentCode, {
        type: "villages",
        panchayatId,
      });
      const resData = res?.data?.data;
      const list = Array.isArray(resData?.data)
        ? resData.data
        : Array.isArray(resData)
          ? resData
          : [];

      return list.map((v) => ({
        label: v.name || v.villageName || v.label,
        value: v.id ?? v.villageId ?? v.villageCode ?? v.value,
        labelHindi: v?.nameHindi || v?.name,
      }));
    },
    enabled: Boolean(panchayatId && departmentCode),
    staleTime: CACHE_TIME,
    gcTime: CACHE_TIME,
  });

  return {
    options: villageOptions,
    villageOptions,
    loading: isLoading,
    isLoading,
    error,
    refetch,
  };
};

export const useGetDistrictOptions = useGetFoodDistrictOptions;
export const useGetBlockOptions = useGetFoodBlockOptions;
export const useGetPanchayatOptions = useGetFoodPanchayatOptions;
export const useGetPanchayatsOptions = useGetFoodPanchayatOptions;
export const useGetVillageOptions = useGetFoodVillageOptions;
export const useGetVillagesOptions = useGetFoodVillageOptions;
