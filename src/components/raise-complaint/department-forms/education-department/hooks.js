import { useEffect, useState } from "react";
import { checkIdbDataExpiry } from "../../helpers";
import {
  getExternalMasterData,
  getCitizenExternalMasterData,
} from "@/api/externalDept.api";
import { postFormFields } from "@/lib/idb";
import { usePortalRole } from "@/hooks/usePortalRole";

export const useGetFieldsOptions = (
  departmentCode = "EDUCATION",
  isCitizenFlag,
) => {
  const isLoading = false;
  const error = null;
  const [fields, setFields] = useState({});
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;
  const fetchMaster = isCitizen
    ? getCitizenExternalMasterData
    : getExternalMasterData;

  const types = ["categories", "districts", "sources"];

  useEffect(() => {
    async function getData() {
      try {
        if (!departmentCode) return;
        const { dataFromDb, isExpired } =
          await checkIdbDataExpiry(departmentCode);
        if (dataFromDb && !isExpired) {
          setFields(dataFromDb?.fields || {});
        } else {
          const data = await Promise.all(
            types.map((t) => fetchMaster(departmentCode, { type: t })),
          );
          const [categoriesData, districtsData, sourcesData] = data.map(
            (d) => d.data?.data,
          );
          const mappedData = {
            categoryId: (categoriesData || []).map((c) => ({
              label:
                c?.typeEng && c?.subTypeEng
                  ? `${c.typeEng}-${c.subTypeEng}`
                  : `${c?.type}-${c?.subType}`,
              value: c.categoryId,
              labelHindi: `${c?.type}-${c?.subType}`,
            })),
            districtCode: (districtsData || []).map((d) => ({
              label: d?.nameEng || d.districtName,
              value: d.districtCode,
              labelHindi: d?.nameHindi || d.districtName,
            })),
            source: (sourcesData || []).map((s) => ({
              label: s?.nameEng || s.source,
              labelHindi: s?.nameHindi || s.source,
              value: s.source,
            })),
            type: [
              { en: "COMPLAINT", hi: "शिकायत" },
              { en: "QUERY", hi: "प्रश्न" },
            ].map((v) => ({
              label: v.en,
              labelHindi: v.hi,
              value: v.en,
            })),
          };
          await postFormFields(departmentCode, mappedData);
          setFields(mappedData);
        }
      } catch (err) {
        console.error("Error in fields", err);
      }
    }

    getData();
  }, [departmentCode, isCitizen]);

  return { fields, isLoading, error };
};

export const useGetBlockOptions = (
  districtCode,
  departmentCode = "EDUCATION",
  isCitizenFlag,
) => {
  const [blockOptions, setBlockOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;
  const fetchMaster = isCitizen
    ? getCitizenExternalMasterData
    : getExternalMasterData;

  useEffect(() => {
    async function fetchBlockOptions() {
      if (!districtCode) {
        setBlockOptions([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchMaster(departmentCode, {
          type: "blocks",
          districtCode,
        });

        const blocksData = response?.data?.data || [];
        const formattedBlocks = Array.isArray(blocksData)
          ? blocksData.map((b) => ({
              label: b?.nameEng || b.blockName,
              value: b.blockCode,
              labelHindi: b?.nameHindi || b.blockName,
            }))
          : [];

        setBlockOptions(formattedBlocks);
      } catch (err) {
        console.error("Error in block options", err);
        setError(err);
        setBlockOptions([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchBlockOptions();
  }, [districtCode, departmentCode, isCitizen]);

  return { blockOptions, isLoading, error };
};

export const useGetPanchayatOptions = (
  blockCode,
  departmentCode = "EDUCATION",
  isCitizenFlag,
) => {
  const [panchayatOptions, setPanchayatOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;
  const fetchMaster = isCitizen
    ? getCitizenExternalMasterData
    : getExternalMasterData;

  useEffect(() => {
    async function fetchPanchayatOptions() {
      if (!blockCode) {
        setPanchayatOptions([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchMaster(departmentCode, {
          type: "panchayats",
          blockCode,
        });

        const panchayatsData = response?.data?.data || [];
        const formattedPanchayats = Array.isArray(panchayatsData)
          ? panchayatsData.map((p) => ({
              label: p?.nameEng || p.panchayatName,
              value: p.panchayatCode,
              labelHindi: p?.nameHindi || p.panchayatName,
            }))
          : [];

        setPanchayatOptions(formattedPanchayats);
      } catch (err) {
        console.error("Error in panchayat options", err);
        setError(err);
        setPanchayatOptions([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPanchayatOptions();
  }, [blockCode, departmentCode, isCitizen]);

  return { panchayatOptions, isLoading, error };
};

export const useGetVillageOptions = (
  blockCode,
  departmentCode = "EDUCATION",
  isCitizenFlag,
) => {
  const [villageOptions, setVillageOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;
  const fetchMaster = isCitizen
    ? getCitizenExternalMasterData
    : getExternalMasterData;

  useEffect(() => {
    async function fetchVillageOptions() {
      if (!blockCode) {
        setVillageOptions([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchMaster(departmentCode, {
          type: "villages",
          blockCode,
        });

        const villagesData = response?.data?.data || [];
        const formattedVillages = Array.isArray(villagesData)
          ? villagesData.map((v) => ({
              label: v?.nameEng || v.villageName,
              value: v.villageCode,
              labelHindi: v?.nameHindi || v.villageName,
            }))
          : [];

        setVillageOptions(formattedVillages);
      } catch (err) {
        console.error("Error in village options", err);
        setError(err);
        setVillageOptions([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchVillageOptions();
  }, [blockCode, departmentCode, isCitizen]);

  return { villageOptions, isLoading, error };
};

export const useGetSchoolOptions = (
  blockCode,
  departmentCode = "EDUCATION",
  isCitizenFlag,
) => {
  const [schoolOptions, setSchoolOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen =
    typeof isCitizenFlag === "boolean" ? isCitizenFlag : portalIsCitizen;
  const fetchMaster = isCitizen
    ? getCitizenExternalMasterData
    : getExternalMasterData;

  useEffect(() => {
    async function fetchSchoolOptions() {
      if (!blockCode) {
        setSchoolOptions([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchMaster(departmentCode, {
          type: "schools",
          blockCode,
        });

        const schoolsData = response?.data?.data || [];
        const formattedSchools = Array.isArray(schoolsData)
          ? schoolsData.map((s) => ({
              label: s?.nameEng || s.schoolName,
              value: s.schoolCode,
              labelHindi: s?.nameHindi || s.schoolName,
            }))
          : [];

        setSchoolOptions(formattedSchools);
      } catch (err) {
        console.error("Error in school options", err);
        setError(err);
        setSchoolOptions([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSchoolOptions();
  }, [blockCode, departmentCode, isCitizen]);

  return { schoolOptions, isLoading, error };
};

export const useGetPanchayatsOptions = useGetPanchayatOptions;
export const useGetVillagesOptions = useGetVillageOptions;
export const useGetSchoolsOptions = useGetSchoolOptions;
