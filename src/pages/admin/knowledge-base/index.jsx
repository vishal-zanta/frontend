import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { FileText, Phone, HelpCircle } from "lucide-react";
import { SectionTitle } from "@/components/ChartCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/context/LanguageContext";
import {
  useGetKnowledgeStatus,
  useGetKnowledgeQuestions,
  useGetKnowledgeContacts,
  useGetKnowledgeDocuments,
} from "./hooks";
import KnowledgeStatsCards from "./components/KnowledgeStatsCards";
import DocumentsTab from "./components/DocumentsTab";
import ContactsTab from "./components/ContactsTab";
import QuestionsTab from "./components/QuestionsTab";

const VALID_TABS = ["documents", "contacts", "questions"];

export default function KnowledgeBase() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");
  const activeTab = VALID_TABS.includes(tabParam) ? tabParam : "documents";

  const handleTabChange = (nextTab) => {
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev);
        params.set("tab", nextTab);
        return params;
      },
      { replace: true },
    );
  };

  const {
    data: statusData,
    isLoading: statusLoading,
    error: statusError,
  } = useGetKnowledgeStatus();

  const {
    data: questionsData,
    isLoading: questionsLoading,
    error: questionsError,
  } = useGetKnowledgeQuestions({}, { enabled: activeTab === "questions" });

  const {
    data: contactsData,
    isLoading: contactsLoading,
    error: contactsError,
  } = useGetKnowledgeContacts({}, { enabled: activeTab === "contacts" });

  const {
    data: documentsData,
    isLoading: documentsLoading,
    error: documentsError,
  } = useGetKnowledgeDocuments({}, { enabled: activeTab === "documents" });

  useEffect(() => {
    if (documentsData) {
      console.log("Knowledge Base Documents:", documentsData?.data);
    }
  }, [documentsData]);

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <SectionTitle
        title={t("Knowledge Base", "ज्ञानकोष")}
        subtitle={t(
          "Manage knowledge base documents, helpline contacts, and FAQ questions",
          "ज्ञानकोष दस्तावेज़, हेल्पलाइन संपर्क और अक्सर पूछे जाने वाले प्रश्न प्रबंधित करें",
        )}
      />

      <KnowledgeStatsCards
        statusData={statusData}
        isLoading={statusLoading}
        error={statusError}
      />

      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="space-y-4"
      >
        <TabsList className="bg-card border border-border p-1 h-auto flex-wrap">
          <TabsTrigger
            value="documents"
            className="flex items-center gap-1.5 text-xs sm:text-sm cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            {t("Documents", "दस्तावेज़")}
          </TabsTrigger>
          <TabsTrigger
            value="contacts"
            className="flex items-center gap-1.5 text-xs sm:text-sm cursor-pointer"
          >
            <Phone className="w-4 h-4" />
            {t("Contacts", "संपर्क")}
          </TabsTrigger>
          <TabsTrigger
            value="questions"
            className="flex items-center gap-1.5 text-xs sm:text-sm cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            {t("Questions", "प्रश्न")}
          </TabsTrigger>
        </TabsList>
      

        <TabsContent value="documents">
          <DocumentsTab
            documentsData={documentsData}
            isLoading={documentsLoading}
            error={documentsError}
          />
        </TabsContent>

        <TabsContent value="contacts">
          <ContactsTab
            contactsData={contactsData}
            isLoading={contactsLoading}
            error={contactsError}
          />
        </TabsContent>

        <TabsContent value="questions">
          <QuestionsTab
            questionsData={questionsData}
            isLoading={questionsLoading}
            error={questionsError}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
