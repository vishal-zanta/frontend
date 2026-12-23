import React from "react";
import { Link } from "react-router-dom";
import { Phone, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardHeader({
  isSupervisor,
  profile,
  profiledata,
  t,
}) {
  return (
    <div className="bg-gradient-to-r from-blue-900 to-blue-600 rounded-xl xs:rounded-2xl p-3 xs:p-4 sm:p-5 md:p-6 text-white">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 xs:gap-4 sm:gap-6">
        <div className="space-y-1">
          <h1 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
            {t(
              isSupervisor ? "Team Scorecard" : "My Scorecard",
              isSupervisor ? "टीम स्कोरकार्ड" : "मेरा स्कोरकार्ड",
            )}
          </h1>
          <p className="text-xs xs:text-sm md:text-base capitalize text-white/80">
            {profile?.name} •{" "}
            {profile?.role?.designationEnglish || "CCE Agent"} •{" "}
            {t("Agent ID:", "एजेंट आईडी:")} {profile?.userCode || "-"}
            {profile?.shift?.time &&
              ` • ${t("Shift:", "शिफ्ट:")} ${profile.shift.time}`}
          </p>
        </div>
        {profiledata?.isCCE && (
          <div className="flex items-center gap-2 xs:gap-3 w-full sm:w-auto">
            {/* <Link to="/crm/incoming-call" className="flex-1 sm:flex-none">
              <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white text-xs xs:text-sm px-2.5 py-1.5 xs:px-3 xs:py-2 sm:px-4">
                <Phone className="w-3.5 h-3.5 xs:w-4 xs:h-4 mr-1 xs:mr-1.5" />{" "}
                {t("Incoming Call", "प्राप्त कॉल")}
              </Button>
            </Link> */}
            <Link to="/crm/raise" className="flex-1 sm:flex-none">
              <Button className="w-full bg-card text-primary hover:bg-white/90 text-xs xs:text-sm px-2.5 py-1.5 xs:px-3 xs:py-2 sm:px-4">
                <Headphones className="w-3.5 h-3.5 xs:w-4 xs:h-4 mr-1 xs:mr-1.5" />{" "}
                {t("Register Complaint", "शिकायत दर्ज करें")}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
