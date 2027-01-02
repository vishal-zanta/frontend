import React, { useMemo } from "react";
import RhfWrapper from "@/components/RhfWrapper";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import { useLanguage } from "@/context/LanguageContext";
import Form from "./components/Form";
import schema from "./schema";
import { usePostPreCall } from "./hooks";
import { getFinalFormData } from "./helpers";
import { formatMobile } from "../../helpers";
import { usePortalRole } from "@/hooks/usePortalRole";

const defaultValues = {
  tenantId: "bh.health",
  dateOfIncident: "",
  locationOfIncident: "",
  complainantType: "",
  grievanceType: "",
  serviceCode: "",
  institutionType: "",
  institutionName: "",
  grievanceAgainstWhom: "",
  description: "",
  additionalDetail: {},
  source: "web",
  address: {
    state: "BH",
    division: "",
    region: "",
    district: "",
    block: "",
    village: "",
    locality: {
      code: "",
      name: "",
    },
    geoLocation: {},
  },
  citizen: {
    name: "",
    type: "CITIZEN",
    emailId: null,
    locale: null,
    mobileNumber: "",
    gender: "",
    roles: [
      {
        id: null,
        name: "Citizen",
        code: "CITIZEN",
        tenantId: "bh.health",
      },
    ],
    active: true,
    tenantId: "bh.health",
    permanentCity: null,
  },
};

const HealthDepartmentForm = ({
  onSuccess,
  isLoading,
  selectedDept = "HEALTH",
  role,
  profile,
}) => {
  const { t } = useLanguage();
  const { isCitizen: portalIsCitizen } = usePortalRole();
  const isCitizen = role ? role === "citizen" : portalIsCitizen;
  const {
    fields,
    isLoading: isFormOptionsLoading,
    error,
  } = usePostPreCall(selectedDept || "HEALTH", isCitizen);

  const formattedMobile = useMemo(() => {
    return isCitizen ? formatMobile(profile?.mobile) : "";
  }, [isCitizen, profile?.mobile]);

  const formInitialValues = useMemo(() => {
    if (!isCitizen) return defaultValues;
    return {
      ...defaultValues,
      citizen: {
        ...defaultValues.citizen,
        name: profile?.fullName || "",
        mobileNumber: formattedMobile,
      },
    };
  }, [isCitizen, profile?.fullName, formattedMobile]);

  return (
    <LoaderErrWrapper
      isLoading={isFormOptionsLoading}
      error={error}
      loadingText={t(
        "Loading fields options....",
        "फ़ील्ड विकल्प लोड हो रहे हैं...",
      )}
    >
      <RhfWrapper
        key={isCitizen ? formattedMobile + (profile?.fullName || "") : "crm"}
        initialValues={formInitialValues}
        isValidation
        validationSchema={schema}
        validationOn="onChange"
        onSubmit={(data) => {
          const finalData = getFinalFormData(
            data,
            fields,
            selectedDept || "HEALTH",
          );
          onSuccess(finalData);
        }}
        className="!space-y-4 !sm:space-y-6"
      >
        <Form fields={fields} isLoading={isLoading} isCitizen={isCitizen} />
      </RhfWrapper>
    </LoaderErrWrapper>
  );
};

export default React.memo(HealthDepartmentForm);
