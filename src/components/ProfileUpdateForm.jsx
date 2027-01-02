import React, { useState, useEffect } from "react";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCitizenProfile } from "@/api/citizenAuth.api";
import { getErrorToast, getSuccessToast, isAlpha } from "@/utils/helpers";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";

const profileSchema = z.object({
  fullName: z
    .string()
    .min(3, { message: "Full Name is required and more than 2 chars" }),
  email: z
    .string()
    .optional()
    .refine((val) => !val || z.string().email().safeParse(val).success, {
      message: "Invalid email address",
    }),
  preferredLanguage: z.string().optional(),
});

export default function ProfileUpdateForm({ onSuccess, initialData }) {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("English");
  const [address, setAddress] = useState({
    addressLine: "",
    district: "",
    block: "",
    panchayat: "",
    thana: "",
    pincode: "",
  });
  const [errors, setErrors] = useState({});

  const queryClient = useQueryClient();

  useEffect(() => {
    if (initialData) {
      setFullName(initialData.fullName || initialData.name || "");
      setEmail(initialData.email || "");
      setPreferredLanguage(initialData.preferredLanguage || "English");
      setAddress({
        addressLine: initialData.address?.addressLine || "",
        district: initialData.address?.district || "",
        block: initialData.address?.block || "",
        panchayat: initialData.address?.panchayat || "",
        thana: initialData.address?.thana || "",
        pincode: initialData.address?.pincode || "",
      });
    }
  }, [initialData]);

  const updateProfileMutation = useMutation({
    mutationFn: () => {
      const payload = {
        fullName,
        preferredLanguage,
        address,
      };
      if (email && email.trim() !== "") {
        payload.email = email.trim();
      }
      return updateCitizenProfile(payload);
    },
    onSuccess: (data) => {
      getSuccessToast(
        t("Profile updated successfully", "प्रोफ़ाइल सफलतापूर्वक अपडेट की गई"),
      );
      queryClient.invalidateQueries({ queryKey: ["citizen-auth-profile"] });
      onSuccess(data?.data?.data);
    },
    onError: (err) => {
      getErrorToast(err);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = profileSchema.safeParse({
      fullName,
      email,
      preferredLanguage,
    });

    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach((err) => {
        const path = err.path[0];
        if (path) fieldErrors[path] = err.message;
      });
      setErrors(fieldErrors);
      getErrorToast(result.error.errors[0].message);
      return;
    }

    setErrors({});
    updateProfileMutation.mutate();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label className="mb-1.5 block">
            {t("Full Name", "पूरा नाम")}
            <span className="text-destructive ml-0.5">*</span>
          </Label>
          <Input
            value={fullName}
            onChange={(e) => {
              if (isAlpha(e.target.value)) {
                setFullName(e.target.value);
                if (errors.fullName)
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
              }
            }}
            placeholder={t("Enter your full name", "अपना पूरा नाम दर्ज करें")}
          />
          {errors.fullName && (
            <p className="text-xs text-destructive mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <Label className="mb-1.5 block">{t("Email", "ईमेल")}</Label>
          <Input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email)
                setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder={t("Enter your email", "अपना ईमेल दर्ज करें")}
          />
          {errors.email && (
            <p className="text-xs text-destructive mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button
          type="submit"
          disabled={updateProfileMutation.isPending}
          className="bg-primary hover:bg-primary/95 transition-colors w-full"
        >
          {updateProfileMutation.isPending && (
            <span className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-1" />
          )}
          <Save className="w-4 h-4 mr-1" />
          {t("Save Profile", "प्रोफ़ाइल सहेजें")}
        </Button>
      </div>
    </form>
  );
}
