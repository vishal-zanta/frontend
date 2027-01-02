import React, { useMemo } from "react";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import Form from "./components/Form";
import RhfWrapper from "@/components/RhfWrapper";
import { useGetFieldsOptions } from "./hooks";
import { getFinalData } from "./helpers";
import validationSchema from "./schema";
import { useLanguage } from "@/context/LanguageContext";
import { formatMobile } from "../../helpers";
import { usePortalRole } from "@/hooks/usePortalRole";

const defaultValue = {
  externalRef: "",
  type: "COMPLAINT",
  categoryId: "",
  categoryOther: "",
  complaint: "",
  complainant: {
    name: "",
    mobile: "",
    shareNumberWithOfficer: false,
  },
  location: {
    districtCode: "",
    blockCode: "",
    clusterCode: "",
    panchayatCode: "",
    villageCode: "",
    schoolCode: "",
    teacherCode: "",
  },
  accused: {
    name: "",
    designation: "",
  },
  source: "",
  registeredAt: "",
};

const EducationDeptForm = ({
  onSuccess,
  isLoading,
  selectedDept = "EDUCATION",
  role,
  profile,
}) => {
  const { t } = useLanguage();
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen = role ? role === "citizen" : portalIsCitizen;

  const {
    fields,
    error,
    isLoading: isFieldsLoading,
  } = useGetFieldsOptions(selectedDept, isCitizen);

  const formattedMobile = useMemo(() => {
    return isCitizen ? formatMobile(profile?.mobile) : "";
  }, [isCitizen, profile?.mobile]);

  const formInitialValues = useMemo(() => {
    if (!isCitizen) return defaultValue;
    return {
      ...defaultValue,
      source: "HELPLINE",
      complainant: {
        ...defaultValue.complainant,
        name: profile?.fullName || "",
        mobile: formattedMobile,
      },
    };
  }, [isCitizen, profile?.fullName, formattedMobile]);

  return (
    <LoaderErrWrapper
      isLoading={isFieldsLoading}
      error={error}
      loadingText={t(
        "Loading form options...",
        "फ़ॉर्म विकल्प लोड हो रहे हैं...",
      )}
    >
      <RhfWrapper
        key={isCitizen ? formattedMobile + (profile?.fullName || "") : "crm"}
        initialValues={formInitialValues}
        onSubmit={(data) => {
          const finalData = getFinalData(data, selectedDept);
          if (onSuccess) {
            onSuccess(finalData);
          }
        }}
        onError={(err) => {
          console.log("Education Form Error:", err);
        }}
        isValidation={true}
        validationSchema={validationSchema}
      >
        <Form fields={fields} isLoading={isLoading} isCitizen={isCitizen} />
      </RhfWrapper>
    </LoaderErrWrapper>
  );
};

export default React.memo(EducationDeptForm);
