import React from "react";
import RhfInput from "@/components/rhfinputs/RhfInput";
import RhfMobileInput from "@/components/rhfinputs/RhfMobileInput";
import RhfSelect from "@/components/rhfinputs/RhfSelect";
import FormSection from "./FormSection";

export default function CitizenInfoSection({
  t,
  allChannels = [],
  complaintSourcesLoading = false,
  isCitizen = false,
  showChannel = true,
}) {
  return (
    <FormSection title={t("Applicant Information", "शिकायतकर्ता का विवरण")}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RhfInput
          name="citizenInfo.fullName"
          label={t("Full Name", "पूरा नाम")}
          placeholder={t("Enter your full name", "अपना पूरा नाम दर्ज करें")}
          isLettersAllowed
          maxLength={50}
          required
        />

        {isCitizen ? (
          <>
            <RhfMobileInput
              name="citizenInfo.mobile"
              label={t("Mobile Number", "मोबाइल नंबर")}
              placeholder={t("10-digit mobile number", "10 अंकों का मोबाइल नंबर")}
              required
              disabled={true}
            />
            <RhfMobileInput
              name="citizenInfo.alternateMobile"
              label={t("Alternate Mobile", "वैकल्पिक मोबाइल")}
              placeholder={t("Optional alternate number", "वैकल्पिक नंबर")}
            />
          </>
        ) : (
          <>
            <RhfInput
              name="citizenInfo.mobile"
              label={t("Mobile Number", "मोबाइल नंबर")}
              placeholder={t("10-digit mobile number", "10 अंकों का मोबाइल नंबर")}
              required
              isNumsOnly={true}
              maxLength={10}
            />
            <RhfInput
              name="citizenInfo.alternateMobile"
              label={t("Alternate Mobile", "वैकल्पिक मोबाइल")}
              placeholder={t("Optional alternate number", "वैकल्पिक नंबर")}
              isNumsOnly={true}
              maxLength={10}
            />
          </>
        )}

        <RhfInput
          name="citizenInfo.email"
          label={t("Email", "ईमेल")}
          placeholder="example@email.com"
          type="email"
          maxLength={50}
        />

        {!isCitizen && showChannel && (
          <RhfSelect
            name="channel"
            label={t("Channel", "चैनल")}
            placeholder={
              complaintSourcesLoading
                ? t("Loading...", "लोड हो रहा है...")
                : t("Select channel", "चैनल चुनें")
            }
            options={allChannels}
            required
          />
        )}
      </div>
    </FormSection>
  );
}
