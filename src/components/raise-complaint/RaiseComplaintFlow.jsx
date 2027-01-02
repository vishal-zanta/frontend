import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Building2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import RhfWrapper from "@/components/RhfWrapper";
import { useLanguage } from "@/context/LanguageContext";
import { getErrorToast, getSuccessToast } from "@/utils/helpers";
import { QUERY_KEYS } from "@/utils/constants";
import { postComplaint, postExternalComplaint } from "@/api/complaint.api";
import { postCitizenComplaints } from "@/api/citizenComplaint.api";
import { postCitizenExternalComplaint } from "@/api/externalDept.api";
import { departmentsList, getExternalDepartment } from "@/utils/departments";

import { useRaiseComplaintData } from "./hooks";
import { defaultValues, getGrievanceSchema } from "./schema";
import { getFormData } from "./helpers";

import CitizenInfoSection from "./components/CitizenInfoSection";
import ClassificationSection from "./components/ClassificationSection";
import LocationDetailsSection from "./components/LocationDetailsSection";
import ImpactSection from "./components/ImpactSection";
import AddressSection from "./components/AddressSection";
import CommunicationSection from "./components/CommunicationSection";
import AttachmentsSection from "./components/AttachmentsSection";
import ButtonsFooter from "./components/ButtonsFooter";
import DepartmentSelectionScreen from "./components/DepartmentSelectionScreen";
import SuccessScreen from "./components/SuccessScreen";

export default function RaiseComplaintFlow({
  role = "crm",
  profile = null,
  showChannel = true,
  grievanceMaxUploadSizeMB = 1,
}) {
  const isCitizen = role === "citizen";
  const { t, lang, isHindi } = useLanguage();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const [step, setStep] = useState(1);
  const [selectedDept, setSelectedDept] = useState(
    () => searchParams.get("dept") || "",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [externalComplaintId, setExternalComplaintId] = useState(null);

  const {
    departmentOptions,
    departmentsLoading,
    grievanceNatureOptions,
    affectedBeneficiaryOptions,
    naturesLoading,
    allChannels,
    complaintSourcesLoading,
  } = useRaiseComplaintData(lang, { includeChannels: !isCitizen });

  const inmailState = !isCitizen ? location.state?.INITIAL_INMAILS : null;
  const initialInmailRef = useRef(inmailState);
  if (!isCitizen && inmailState && !initialInmailRef.current) {
    initialInmailRef.current = inmailState;
  }
  const initialInmail = !isCitizen
    ? initialInmailRef.current || inmailState
    : null;

  useEffect(() => {
    const deptParam = searchParams.get("dept");
    if (deptParam && deptParam !== selectedDept) {
      setSelectedDept(deptParam);
    } else if (!deptParam && selectedDept) {
      setSelectedDept("");
    }
  }, [searchParams]);

  const handleSelectDept = (key) => {
    setSelectedDept(key);
    setStep(1);
    setSearchParams(
      (params) => {
        if (key) {
          params.set("dept", key);
        } else {
          params.delete("dept");
        }
        return params;
      },
      {
        replace: true,
        state:
          !isCitizen && (location.state || initialInmail)
            ? location.state || { INITIAL_INMAILS: initialInmail }
            : undefined,
      },
    );
  };

  const allDepartmentBoxes = useMemo(() => {
    const externalBoxes = departmentsList
      .filter((d) => !d.isHide)
      .map((d) => ({
        id: d.key,
        key: d.key,
        name: d.name,
        nameHindi: d.nameHindi || d.name,
        isExternal: true,
      }));

    const internalBoxes = (departmentOptions || []).map((d) => ({
      id: d.value,
      key: d.value,
      name: d.label,
      nameHindi: d.titleHindi || d.nameHindi || d.label,
      isExternal: false,
    }));

    return isCitizen
      ? [...internalBoxes, ...externalBoxes]
      : [...externalBoxes, ...internalBoxes];
  }, [departmentOptions, isCitizen]);

  const filteredDepartments = useMemo(() => {
    if (!searchQuery.trim()) return allDepartmentBoxes;
    const q = searchQuery.toLowerCase().trim();
    return allDepartmentBoxes.filter(
      (d) =>
        d.name?.toLowerCase().includes(q) ||
        d.nameHindi?.toLowerCase().includes(q),
    );
  }, [allDepartmentBoxes, searchQuery]);

  const selectedExternalDept = useMemo(() => {
    if (!selectedDept) return null;
    return getExternalDepartment(selectedDept);
  }, [selectedDept]);

  const selectedDepartmentItem = useMemo(() => {
    if (!selectedDept) return null;
    return (
      allDepartmentBoxes.find(
        (d) => d.key === selectedDept || d.id === selectedDept,
      ) || null
    );
  }, [selectedDept, allDepartmentBoxes]);

  const validationSchema = useMemo(
    () => getGrievanceSchema(isCitizen),
    [isCitizen],
  );

  const formInitialValues = useMemo(() => {
    let base = { ...defaultValues };

    if (isCitizen) {
      return {
        ...base,
        citizenInfo: {
          ...base.citizenInfo,
          fullName: profile?.fullName || "",
          email: profile?.email || "",
          mobile: profile?.mobile || "",
        },
        classification: {
          ...base.classification,
          department: selectedDept || "",
        },
      };
    }

    if (allChannels) {
      const voiceChannel = allChannels.find((v) => v?.label === "Voice")?.value;
      if (voiceChannel) {
        base.channel = voiceChannel;
      }
    }

    if (initialInmail) {
      const email =
        initialInmail.fromEmail ||
        (typeof initialInmail.from === "string" &&
        initialInmail.from.includes("<")
          ? initialInmail.from.match(/<([^>]+)>/)?.[1]
          : initialInmail.from) ||
        initialInmail.email ||
        "";
      const fullName =
        initialInmail.fromName ||
        (typeof initialInmail.from === "string"
          ? initialInmail.from.split("<")[0].trim()
          : "");
      const emailBody =
        initialInmail.body ||
        initialInmail.content ||
        initialInmail.text ||
        initialInmail.html ||
        "";

      base = {
        ...base,
        channel:
          allChannels?.find((v) => v?.label === "Email")?.value || base.channel,
        citizenInfo: {
          ...base.citizenInfo,
          fullName: fullName || base.citizenInfo.fullName,
          email,
        },
        evidence: {
          ...base.evidence,
          details: emailBody,
        },
        emailId: initialInmail?.id,
      };
    }

    return {
      ...base,
      classification: {
        ...base.classification,
        department: selectedDept || "",
      },
    };
  }, [isCitizen, profile, initialInmail, allChannels, selectedDept]);

  const fileInputRef = useRef(null);
  const [attachments, setAttachments] = useState([]);
  const [fileError, setFileError] = useState("");
  const MAX_FILE_SIZE = grievanceMaxUploadSizeMB * 1024 * 1024;

  const handleFileChange = (e) => {
    setFileError("");
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const allowedMimeTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "video/mp4",
      "audio/mpeg",
    ];

    const invalidTypeFile = files.find(
      (f) => !allowedMimeTypes.includes(f.type),
    );
    if (invalidTypeFile) {
      const errMsg = t(
        "Invalid file type. Only JPEG, PNG, WEBP, MP4, and MP3 are allowed.",
        "अमान्य फ़ाइल प्रकार। केवल JPEG, PNG, WEBP, MP4 और MP3 की अनुमति है।",
      );
      setFileError(errMsg);
      getErrorToast({ message: errMsg });
      return;
    }

    const oversized = files.find((f) => f.size > MAX_FILE_SIZE);
    if (oversized) {
      const errMsg = t(
        `File too large. Max ${grievanceMaxUploadSizeMB} MB.`,
        `फ़ाइल बहुत बड़ी है। अधिकतम ${grievanceMaxUploadSizeMB} MB।`,
      );
      setFileError(errMsg);
      getErrorToast({ message: errMsg });
      return;
    }

    setAttachments((prev) => [...prev, ...files]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const [submitted, setSubmitted] = useState([false, null]);

  const postComplaintMutation = useMutation({
    mutationFn: (body) =>
      isCitizen ? postCitizenComplaints(body) : postComplaint(body),
    onSuccess: (res) => {
      getSuccessToast(
        t("Complaint registered successfully", "शिकायत सफलतापूर्वक दर्ज की गई"),
      );
      if (isCitizen) {
        qc.invalidateQueries({ queryKey: ["grievance"] });
      } else {
        qc.invalidateQueries({ queryKey: [QUERY_KEYS.COMPLAINTS_OFFICER] });
        qc.invalidateQueries({ queryKey: [QUERY_KEYS.COMPLAINTS_ALL] });
      }
      setSubmitted([true, res]);
    },
    onError: (err) => {
      getErrorToast(err);
    },
  });

  const postExternalComplaintMutation = useMutation({
    mutationFn: (payload) =>
      isCitizen
        ? postCitizenExternalComplaint(payload)
        : postExternalComplaint(payload),
    onSuccess: (res) => {
      const extId =
        res?.data?.data?.internalId || res?.data?.data?.externalComplaintId;
      getSuccessToast(
        t("Complaint registered successfully", "शिकायत सफलतापूर्वक दर्ज की गई"),
        extId,
      );
      if (isCitizen) {
        qc.invalidateQueries({ queryKey: ["external-grievances"] });
      } else {
        qc.invalidateQueries({ queryKey: [QUERY_KEYS.EXTERNAL_COMPLAINTS] });
      }
      setExternalComplaintId(extId || null);
      setSubmitted([true, res]);
    },
    onError: (err) => {
      getErrorToast(err);
    },
  });

  const handleSubmit = (formDataValues) => {
    const formData = getFormData(formDataValues, attachments, {
      isCitizen,
      ...(!isCitizen
        ? { emailId: searchParams.get("inmail") || initialInmail?.id }
        : {}),
    });
    postComplaintMutation.mutate(formData);
  };

  if (submitted?.[0] || submitted === true) {
    return (
      <SuccessScreen
        role={role}
        t={t}
        externalComplaintId={externalComplaintId}
        data={Array.isArray(submitted) ? submitted[1] : null}
        grievanceNatureOptions={grievanceNatureOptions}
        onReset={() => {
          setSubmitted([false, null]);
          setExternalComplaintId(null);
          setAttachments([]);
          setFileError("");
          setSelectedDept("");
          setSearchParams((params) => {
            params.delete("dept");
            return params;
          });
        }}
      />
    );
  }

  if (!selectedDept) {
    return (
      <DepartmentSelectionScreen
        role={role}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filteredDepartments={filteredDepartments}
        departmentsLoading={departmentsLoading}
        onSelectDept={handleSelectDept}
        onBack={() => navigate(-1)}
      />
    );
  }

  const selectedDeptTitle = selectedDepartmentItem
    ? isHindi && selectedDepartmentItem.nameHindi
      ? selectedDepartmentItem.nameHindi
      : selectedDepartmentItem.name
    : selectedDept;

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (selectedExternalDept) {
                handleSelectDept("");
              } else if (step > 1) {
                setStep((prev) => prev - 1);
              } else {
                handleSelectDept("");
              }
            }}
            className="p-2 rounded-lg border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            title={t("Back", "पीछे जाएं")}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">
              {t("Register Complaint", "शिकायत दर्ज करें")}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-xl px-3 py-1.5">
          <Building2 className="w-4 h-4 text-primary shrink-0" />
          <div className="text-xs">
            <span className="text-muted-foreground font-medium mr-1">
              {t("Department:", "विभाग:")}
            </span>
            <span className="font-semibold text-foreground capitalize">
              {selectedDeptTitle}
            </span>
          </div>
        </div>
      </div>

      {selectedExternalDept?.component ? (
        <selectedExternalDept.component
          selectedDept={selectedExternalDept.key}
          role={role}
          profile={profile}
          onSuccess={(payload) => postExternalComplaintMutation.mutate(payload)}
          isLoading={postExternalComplaintMutation.isPending}
        />
      ) : (
        <RhfWrapper
          key={isCitizen ? `${selectedDept}-${profile?.mobile || ""}` : selectedDept}
          initialValues={formInitialValues}
          isValidation
          validationSchema={validationSchema}
          validationOn="onChange"
          onSubmit={handleSubmit}
          className="!space-y-4 !sm:space-y-6"
        >
          <FormWizard
            t={t}
            lang={lang}
            isCitizen={isCitizen}
            showChannel={showChannel}
            departmentOptions={departmentOptions}
            departmentsLoading={departmentsLoading}
            grievanceNatureOptions={grievanceNatureOptions}
            naturesLoading={naturesLoading}
            affectedBeneficiaryOptions={affectedBeneficiaryOptions}
            fileInputRef={fileInputRef}
            attachments={attachments}
            fileError={fileError}
            handleFileChange={handleFileChange}
            removeAttachment={removeAttachment}
            postComplaintMutation={postComplaintMutation}
            allChannels={allChannels}
            complaintSourcesLoading={complaintSourcesLoading}
            grievanceMaxUploadSizeMB={grievanceMaxUploadSizeMB}
            step={step}
            setStep={setStep}
          />
        </RhfWrapper>
      )}
    </div>
  );
}

function FormWizard({
  t,
  lang,
  isCitizen,
  showChannel,
  departmentOptions,
  departmentsLoading,
  grievanceNatureOptions,
  naturesLoading,
  affectedBeneficiaryOptions,
  fileInputRef,
  attachments,
  fileError,
  handleFileChange,
  removeAttachment,
  postComplaintMutation,
  allChannels,
  complaintSourcesLoading,
  grievanceMaxUploadSizeMB,
  step = 1,
  setStep,
}) {
  const methods = useFormContext();

  const steps = [
    {
      id: 1,
      label: t("Basic Info", "बुनियादी जानकारी"),
      description: t("Citizen details", "नागरिक का विवरण"),
    },
    {
      id: 2,
      label: t("Location", "स्थान"),
      description: t("Address details", "पता का विवरण"),
    },
    {
      id: 3,
      label: t("Complaint Details", "शिकायत विवरण"),
      description: t("Category & description", "श्रेणी और विवरण"),
    },
  ];

  const handleNext = async () => {
    let isValid = false;
    if (step === 1) {
      const step1Fields = [
        ...(isCitizen ? [] : ["channel"]),
        "citizenInfo.fullName",
        "citizenInfo.mobile",
        "citizenInfo.alternateMobile",
        "citizenInfo.email",
        "communication.feedbackConsent",
      ];
      isValid = await methods.trigger(step1Fields);
    } else if (step === 2) {
      isValid = await methods.trigger([
        "citizenInfo.address.isUrban",
        "citizenInfo.address.addressLine",
        "citizenInfo.address.district",
        "citizenInfo.address.block",
        "citizenInfo.address.panchayat",
        "citizenInfo.address.village",
        "citizenInfo.address.thana",
        "citizenInfo.address.urbanPanchayat",
        "citizenInfo.address.ward",
        "citizenInfo.address.landmark",
        "citizenInfo.address.pincode",
        "address.isUrban",
        "address.state",
        "address.city",
        "address.addressLine",
        "address.addressLine2",
        "address.district",
        "address.block",
        "address.panchayat",
        "address.village",
        "address.thana",
        "address.urbanPanchayat",
        "address.ward",
        "address.landmark",
        "address.pincode",
      ]);
    }
    if (isValid) {
      setStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Stepper Header */}
      <div className="relative flex justify-between items-center max-w-3xl mx-auto mb-8 px-4">
        <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-muted rounded-full -z-10">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {steps.map((s) => {
          const isActive = step === s.id;
          const isCompleted = step > s.id;
          return (
            <div key={s.id} className="flex flex-col items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                  isCompleted
                    ? "bg-emerald-500 text-white shadow-md border-2 border-emerald-500"
                    : isActive
                      ? "bg-blue-600 text-white shadow-lg ring-4 ring-primary/20 border-2 border-blue-600"
                      : "bg-muted text-muted-foreground border-2 border-border"
                }`}
              >
                {isCompleted ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  s.id
                )}
              </div>
              <div className="text-center">
                <p
                  className={`text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-blue-600"
                      : isCompleted
                        ? "text-emerald-600"
                        : "text-muted-foreground"
                  }`}
                >
                  {s.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <div>
        {step === 1 && (
          <div className="space-y-6">
            <CitizenInfoSection
              t={t}
              isCitizen={isCitizen}
              showChannel={showChannel}
              allChannels={allChannels}
              complaintSourcesLoading={complaintSourcesLoading}
            />
            <CommunicationSection t={t} />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <AddressSection t={t} />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <ClassificationSection
              departmentOptions={departmentOptions}
              departmentsLoading={departmentsLoading}
              grievanceNatureOptions={grievanceNatureOptions}
              naturesLoading={naturesLoading}
              t={t}
              lang={lang}
              isDepartmentFixed={true}
              isCitizen={isCitizen}
            />
            <LocationDetailsSection t={t} />
            <ImpactSection
              affectedBeneficiaryOptions={affectedBeneficiaryOptions}
              t={t}
            />
            <AttachmentsSection
              fileInputRef={fileInputRef}
              attachments={attachments}
              fileError={fileError}
              handleFileChange={handleFileChange}
              removeAttachment={removeAttachment}
              t={t}
              grievanceMaxUploadSizeMB={grievanceMaxUploadSizeMB}
            />
          </div>
        )}
      </div>

      <ButtonsFooter
        step={step}
        handleBack={handleBack}
        handleNext={handleNext}
        isSubmitting={postComplaintMutation.isPending}
        t={t}
      />
    </div>
  );
}
