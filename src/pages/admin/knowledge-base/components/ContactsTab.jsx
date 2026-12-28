import React, { useState } from "react";
import {
  Phone,
  Smartphone,
  Globe,
  Building2,
  ExternalLink,
  Eye,
} from "lucide-react";
import MyTable from "@/components/MyTable";
import EditDialog from "@/components/EditDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import useIsMobile from "@/hooks/useIsMobile";
import { useLanguage } from "@/context/LanguageContext";

const getKindIcon = (kind = "") => {
  const lower = String(kind).toLowerCase();
  if (lower === "phone") return Phone;
  if (lower === "app") return Smartphone;
  return Globe;
};

const getKindBadgeClass = (kind = "") => {
  const lower = String(kind).toLowerCase();
  if (lower === "phone") {
    return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
  }
  if (lower === "app") {
    return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
  }
  return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20";
};

export default function ContactsTab({ contactsData, isLoading, error }) {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [viewContact, setViewContact] = useState(null);

  const contacts = Array.isArray(contactsData?.data?.data)
    ? contactsData.data.data
    : [];

  const tableHeaders = [
    { id: "kind", label: t("Type", "प्रकार"), className: "w-28" },
    { id: "value", label: t("Contact", "संपर्क") },
    { id: "department", label: t("Department", "विभाग") },
    { id: "purpose", label: t("Purpose", "उद्देश्य") },
    {
      id: "action",
      label: t("Action", "कार्रवाई"),
      className: "w-20 text-right",
    },
  ];

  const tableBody = contacts.map((contact) => {
    const Icon = getKindIcon(contact.kind);
    return {
      kind: {
        render: () => (
          <Badge
            variant="outline"
            className={`text-[10px] uppercase tracking-wider inline-flex items-center gap-1 ${getKindBadgeClass(contact.kind)}`}
          >
            <Icon className="w-3 h-3" />
            {contact.kind || "-"}
          </Badge>
        ),
      },
      value: {
        render: () =>
          contact.href ? (
            <a
              href={contact.href}
              className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>{contact.value}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          ) : (
            <span className="text-sm font-semibold text-foreground">
              {contact.value || "-"}
            </span>
          ),
      },
      department: {
        render: () => (
          <div
            className="max-w-xs truncate text-xs text-foreground"
            title={contact.department || "-"}
          >
            {contact.department || "-"}
          </div>
        ),
      },
      purpose: {
        render: () => (
          <div
            className="max-w-xs truncate text-xs text-muted-foreground"
            title={contact.purpose || "-"}
          >
            {contact.purpose || "-"}
          </div>
        ),
      },
      action: {
        className: "text-right",
        render: () => (
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="h-8 w-8 cursor-pointer"
            title={t("View Details", "विवरण देखें")}
            onClick={() => setViewContact(contact)}
          >
            <Eye className="w-4 h-4" />
          </Button>
        ),
      },
    };
  });

  return (
    <>
      <LoaderErrWrapper
        isLoading={isLoading}
        error={error?.response?.data?.message || error?.message}
      >
        {contacts.length === 0 ? (
          <div className="bg-card rounded-xl border border-border p-8 text-center text-sm text-muted-foreground">
            {t("No contacts found.", "कोई संपर्क नहीं मिला।")}
          </div>
        ) : isMobile ? (
          <div className="grid grid-cols-1 gap-3">
            {contacts.map((contact, idx) => {
              const Icon = getKindIcon(contact.kind);
              return (
                <div
                  key={`${contact.value}-${idx}`}
                  className="bg-card rounded-xl border border-border p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className={`text-[10px] uppercase tracking-wider flex items-center gap-1 ${getKindBadgeClass(contact.kind)}`}
                    >
                      <Icon className="w-3 h-3" />
                      {contact.kind || "-"}
                    </Badge>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 cursor-pointer"
                      title={t("View Details", "विवरण देखें")}
                      onClick={() => setViewContact(contact)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="text-sm font-bold text-foreground">
                    {contact.value || "-"}
                  </div>
                  {contact.department && (
                    <div className="flex items-start gap-2 text-xs text-foreground">
                      <Building2 className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                      <span>{contact.department}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <MyTable tableHeaders={tableHeaders} tableBody={tableBody} />
          </div>
        )}
      </LoaderErrWrapper>

      {viewContact && (
        <EditDialog
          isHideFooter
          onClose={() => setViewContact(null)}
          title={t("Contact Details", "संपर्क विवरण")}
          bodyClassname="max-w-lg"
        >
          <div className="pb-5 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2 bg-muted/40 border border-border rounded-lg p-3">
              <Badge
                variant="outline"
                className={`text-[10px] uppercase tracking-wider ${getKindBadgeClass(viewContact.kind)}`}
              >
                {viewContact.kind || "-"}
              </Badge>
              {viewContact.href ? (
                <a
                  href={viewContact.href}
                  className="text-sm font-bold text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>{viewContact.value}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-sm font-bold text-foreground">
                  {viewContact.value || "-"}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div className="text-[11px] text-muted-foreground font-medium">
                {t("Department", "विभाग")}
              </div>
              <div className="text-sm text-foreground bg-muted/30 border border-border rounded-lg p-2.5">
                {viewContact.department || "-"}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] text-muted-foreground font-medium">
                {t("Purpose", "उद्देश्य")}
              </div>
              <div className="text-sm text-foreground bg-muted/30 border border-border rounded-lg p-2.5">
                {viewContact.purpose || "-"}
              </div>
            </div>

            {viewContact.href && (
              <div className="space-y-1">
                <div className="text-[11px] text-muted-foreground font-medium">
                  {t("Link", "लिंक")}
                </div>
                <div className="text-xs font-mono text-muted-foreground bg-muted/30 border border-border rounded-lg p-2.5 break-all">
                  {viewContact.href}
                </div>
              </div>
            )}
          </div>
        </EditDialog>
      )}
    </>
  );
}
