import { getFormsFields, IDB_VERSION } from "@/lib/idb";
import moment from "moment";
import { parsePhoneNumber } from "react-phone-number-input";

const toE164IndianMobile = (val) => {
  if (!val) return "";
  const str = String(val).trim();
  return str.startsWith("+") ? str : `+91${str}`;
};

export const getFormData = (data, attachments = [], extraObj = {}) => {
  const { isCitizen = false, ...restExtra } = extraObj || {};
  const formData = new FormData();

  if (!isCitizen && data.channel) {
    formData.append("channel", data.channel);
  }

  if (data.citizenInfo.fullName) {
    formData.append("citizenInfo[fullName]", data.citizenInfo.fullName);
  }
  formData.append(
    "citizenInfo[mobile]",
    isCitizen
      ? toE164IndianMobile(data.citizenInfo.mobile)
      : `+91${data.citizenInfo.mobile}`,
  );
  if (data.citizenInfo.alternateMobile) {
    formData.append(
      "citizenInfo[alternateMobile]",
      isCitizen
        ? toE164IndianMobile(data.citizenInfo.alternateMobile)
        : `+91${data.citizenInfo.alternateMobile}`,
    );
  }
  if (data.citizenInfo.email) {
    formData.append("citizenInfo[email]", data.citizenInfo.email);
  }

  const citizenAddr = data.citizenInfo?.address;
  if (citizenAddr) {
    formData.append(
      "citizenInfo[address][isUrban]",
      String(Boolean(citizenAddr.isUrban)),
    );
    if (citizenAddr.addressLine)
      formData.append("citizenInfo[address][addressLine]", citizenAddr.addressLine);
    if (citizenAddr.district)
      formData.append("citizenInfo[address][district]", citizenAddr.district);
    if (citizenAddr.urbanPanchayat)
      formData.append(
        "citizenInfo[address][urbanPanchayat]",
        citizenAddr.urbanPanchayat,
      );
    if (citizenAddr.ward)
      formData.append("citizenInfo[address][ward]", citizenAddr.ward);
    if (citizenAddr.block)
      formData.append("citizenInfo[address][block]", citizenAddr.block);
    if (citizenAddr.panchayat)
      formData.append("citizenInfo[address][panchayat]", citizenAddr.panchayat);
    if (citizenAddr.thana)
      formData.append("citizenInfo[address][thana]", citizenAddr.thana);
    if (citizenAddr.village)
      formData.append("citizenInfo[address][village]", citizenAddr.village);
    if (citizenAddr.landmark)
      formData.append("citizenInfo[address][landmark]", citizenAddr.landmark);
    if (citizenAddr.pincode)
      formData.append("citizenInfo[address][pincode]", citizenAddr.pincode);
  }

  formData.append("classification[service]", data.classification.service);
  formData.append("classification[department]", data.classification.department);
  formData.append("classification[nature]", data.classification.nature);

  if (!isCitizen) {
    if (data.classification.isSeasonal !== undefined) {
      formData.append(
        "classification[isSeasonal]",
        String(data.classification.isSeasonal ?? false),
      );
    }
    if (data.classification.seasonalType) {
      formData.append(
        "classification[seasonalType]",
        data.classification.seasonalType,
      );
    }
  }

  if (data.evidence?.details) {
    formData.append("evidence[details]", data.evidence.details);
  }

  if (isCitizen) {
    formData.append("impact[affectedBeneficiary]", data.impact.affectedBeneficiary);
    formData.append(
      "impact[vulnerability][seniorCitizen]",
      String(data.impact.vulnerability?.seniorCitizen ?? false),
    );
    formData.append(
      "impact[vulnerability][woman]",
      String(data.impact.vulnerability?.woman ?? false),
    );
    formData.append(
      "impact[vulnerability][personWithDisability]",
      String(data.impact.vulnerability?.personWithDisability ?? false),
    );
    formData.append(
      "impact[vulnerability][economicallyWeakerSection]",
      String(data.impact.vulnerability?.economicallyWeakerSection ?? false),
    );
    formData.append(
      "impact[vulnerability][general]",
      String(data.impact.vulnerability?.general ?? false),
    );
  } else {
    formData.append(
      "impact",
      JSON.stringify({
        affectedBeneficiary: data.impact.affectedBeneficiary,
        vulnerability: {
          seniorCitizen: Boolean(data.impact.vulnerability?.seniorCitizen ?? false),
          woman: Boolean(data.impact.vulnerability?.woman ?? false),
          personWithDisability: Boolean(
            data.impact.vulnerability?.personWithDisability ?? false,
          ),
          economicallyWeakerSection: Boolean(
            data.impact.vulnerability?.economicallyWeakerSection ?? false,
          ),
          general: Boolean(data.impact.vulnerability?.general ?? false),
        },
      }),
    );
  }

  formData.append(
    "communication[feedbackConsent]",
    String(data.communication?.feedbackConsent ?? false),
  );

  const addr = data.address;
  if (addr) {
    formData.append("address[isUrban]", String(Boolean(addr.isUrban)));
    if (addr.addressLine)
      formData.append("address[addressLine]", addr.addressLine);
    if (addr.addressLine2)
      formData.append("address[addressLine2]", addr.addressLine2);
    if (addr.state) formData.append("address[state]", addr.state);
    if (addr.city) formData.append("address[city]", addr.city);
    if (addr.district) formData.append("address[district]", addr.district);
    if (addr.urbanPanchayat)
      formData.append("address[urbanPanchayat]", addr.urbanPanchayat);
    if (addr.ward) formData.append("address[ward]", addr.ward);
    if (addr.block) formData.append("address[block]", addr.block);
    if (addr.panchayat) formData.append("address[panchayat]", addr.panchayat);
    if (addr.thana) formData.append("address[thana]", addr.thana);
    if (addr.village) formData.append("address[village]", addr.village);
    if (addr.landmark) formData.append("address[landmark]", addr.landmark);
    if (addr.pincode) formData.append("address[pincode]", addr.pincode);
  }

  if (typeof data.isCrpEqualPerAdd !== "undefined") {
    formData.append("isCrpEqualPerAdd", String(data.isCrpEqualPerAdd));
  }

  const loc = data.location;
  if (loc) {
    formData.append("location[isUrban]", String(Boolean(loc.isUrban)));
    if (loc.addressLine)
      formData.append("location[addressLine]", loc.addressLine);
    if (loc.district) formData.append("location[district]", loc.district);
    if (loc.urbanPanchayat)
      formData.append("location[urbanPanchayat]", loc.urbanPanchayat);
    if (loc.ward) formData.append("location[ward]", loc.ward);
    if (loc.block) formData.append("location[block]", loc.block);
    if (loc.panchayat) formData.append("location[panchayat]", loc.panchayat);
    if (loc.thana) formData.append("location[thana]", loc.thana);
    if (loc.village) formData.append("location[village]", loc.village);
    if (loc.landmark) formData.append("location[landmark]", loc.landmark);
    if (loc.pincode) formData.append("location[pincode]", loc.pincode);
  }

  if (Object.keys(restExtra).length > 0) {
    Object.entries(restExtra).forEach(([key, value]) => {
      value && formData.append(key, value);
    });
  }
  attachments.forEach((file) => formData.append("attachments[]", file));
  return formData;
};

export const convertJSONToFormdata = (data = {}) => {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    let modifiedValue = value;
    if (modifiedValue == null) {
      return;
    } else if (Array.isArray(modifiedValue)) {
      modifiedValue.forEach((item) => {
        formData.append(`${key}[]`, item);
      });
    } else if (
      typeof modifiedValue === "object" &&
      modifiedValue !== null &&
      !(modifiedValue instanceof File)
    ) {
      modifiedValue = JSON.stringify(modifiedValue);
    }
    formData.append(key, modifiedValue);
  });
  return formData;
};

export const checkIdbDataExpiry = async (departmentCode) => {
  const dataFromDb = await getFormsFields(departmentCode);
  const isExpired =
    (dataFromDb?.cachedAt &&
      moment(dataFromDb.cachedAt).isValid() &&
      moment().diff(moment(dataFromDb.cachedAt), "hours") >= 24 * 100) ||
    dataFromDb?.__version !== IDB_VERSION;

  return { dataFromDb, isExpired };
};

export const formatMobile = (mobile) => {
  if (!mobile) return "";
  try {
    const raw = String(mobile).trim();
    const parsed = parsePhoneNumber(raw.startsWith("+") ? raw : `+91${raw}`);
    if (parsed?.nationalNumber) {
      return parsed.nationalNumber;
    }
  } catch (e) {
    // fallback
  }
  const cleaned = String(mobile).replace(/\D/g, "");
  return cleaned.length > 10 ? cleaned.slice(-10) : cleaned;
};

export const finalMappedDataOfExternalDept = (
  departmentCode,
  mobile,
  departmentPayload,
) => {
  return {
    departmentCode,
    mobile,
    departmentPayload,
  };
};
